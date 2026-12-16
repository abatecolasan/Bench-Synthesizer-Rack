import { previewPathPrefix } from "@/lib/preview-path-prefix";
import { meter } from "@/lib/undertone/audio";
import { scaleById } from "@/lib/undertone/theory";
import { useSynth } from "@/lib/undertone/store";
import { rivetMeter } from "@/lib/rivet/audio";
import { useRivet } from "@/lib/rivet/store";
import { useClock } from "@/lib/bench/clock";
import { useDesk } from "@/lib/bench/desk";
import { VOICE_IDS, type VoiceId } from "@/lib/bench/modules";
import { useRoutes } from "@/lib/bench/routes";
import { useLatch, useMaze, usePrism, useTread } from "@/lib/modules/voices";

const FILES: Record<VoiceId, string> = {
  undertone: "/undertone-processor.js",
  rivet: "/rivet-processor.js",
  latch: "/latch-processor.js",
  tread: "/tread-processor.js",
  maze: "/maze-processor.js",
  prism: "/prism-processor.js",
};

function undertonePatch() {
  const patch = useSynth.getState().patch;
  return { ...patch, intervals: [...scaleById(patch.scale).intervals] };
}

function driveCurve(amount: number) {
  const n = 256;
  const curve = new Float32Array(n);
  const k = 1 + amount * 14;
  for (let i = 0; i < n; i++) {
    const x = (i / (n - 1)) * 2 - 1;
    curve[i] = Math.tanh(x * k);
  }
  return curve;
}

class BenchHost {
  ctx: AudioContext | null = null;
  private nodes = new Map<VoiceId, AudioWorkletNode>();
  private gains = new Map<VoiceId, GainNode>();
  private pans = new Map<VoiceId, StereoPannerNode>();
  private sends = new Map<VoiceId, GainNode>();
  private verbs = new Map<VoiceId, GainNode>();
  private routeGains = new Map<string, GainNode>();
  private dry = new Map<VoiceId, GainNode>();
  private prismBus: GainNode | null = null;
  private verbNode: AudioWorkletNode | null = null;
  private verbReturn: GainNode | null = null;
  private master: GainNode | null = null;
  private shaper: WaveShaperNode | null = null;
  private delay: DelayNode | null = null;
  private delayMix: GainNode | null = null;
  private feedback: GainNode | null = null;
  private mod: MediaStreamAudioSourceNode | null = null;
  private mic: MediaStream | null = null;
  private bound = false;
  private booting: Promise<void> | null = null;
  private strikes = new Set<(voice: number, step: number, accent: boolean) => void>();

  frameNow() {
    if (!this.ctx) return 0;
    return Math.max(0, Math.round(this.ctx.currentTime * this.ctx.sampleRate));
  }

  hit(voice: number, accent = false) {
    const node = this.nodes.get("rivet");
    if (!node) return;
    const v = voice | 0;
    if (v < 0 || v > 9) return;
    node.port.postMessage({ type: "hit", voice: v, accent: !!accent });
  }

  onStrike(fn: (voice: number, step: number, accent: boolean) => void) {
    this.strikes.add(fn);
    return () => {
      this.strikes.delete(fn);
    };
  }

  private patchFor(id: VoiceId) {
    if (id === "undertone") return undertonePatch();
    if (id === "rivet") return useRivet.getState().kit;
    if (id === "latch") return useLatch.getState().patch;
    if (id === "tread") return useTread.getState().patch;
    if (id === "maze") return useMaze.getState().patch;
    return usePrism.getState().patch;
  }

  flush(id: VoiceId) {
    const node = this.nodes.get(id);
    if (!node) return;
    const clock = useClock.getState();
    const patch = {
      ...this.patchFor(id),
      bpm: clock.bpm,
      playing: clock.playing && clock.armed[id],
      syncFrame: clock.startFrame,
    };
    if (id === "prism") {
      (patch as { ext?: boolean }).ext = useRoutes.getState().cables.some((cable) => cable.to === "prism");
    }
    node.port.postMessage({ type: "patch", patch });
  }

  broadcast() {
    for (const id of VOICE_IDS) this.flush(id);
  }

  applyDesk() {
    if (!this.ctx) return;
    const desk = useDesk.getState();
    for (const id of VOICE_IDS) {
      const strip = desk.channels[id];
      const gain = this.gains.get(id);
      const pan = this.pans.get(id);
      const send = this.sends.get(id);
      if (gain) gain.gain.value = strip.mute ? 0 : strip.level;
      if (pan) pan.pan.value = strip.pan;
      if (send) send.gain.value = strip.mute ? 0 : strip.send * 0.8;
      const verb = this.verbs.get(id);
      if (verb) verb.gain.value = strip.mute ? 0 : (strip.verb || 0) * 0.9;
    }
    if (this.master) this.master.gain.value = desk.master;
    if (this.shaper) this.shaper.curve = driveCurve(desk.drive);
    if (this.delay) this.delay.delayTime.value = desk.delay;
    if (this.delayMix) this.delayMix.gain.value = desk.delayMix;
    if (this.feedback) this.feedback.gain.value = desk.feedback;
    if (this.verbReturn) this.verbReturn.gain.value = desk.verb;
    if (this.verbNode) {
      this.verbNode.port.postMessage({
        type: "patch",
        patch: {
          machine: desk.verbMachine,
          decay: desk.verbDecay,
          size: desk.verbSize,
          tone: desk.verbTone,
          color: desk.verbColor,
        },
      });
    }
  }

  applyRoutes() {
    if (!this.ctx) return;
    const cables = useRoutes.getState().cables;
    const now = this.ctx.currentTime;
    for (const [key, gain] of this.routeGains) {
      const hit = cables.find((cable) => `${cable.from}>${cable.to}` === key);
      const intoFilter = key.endsWith(">prism");
      const level = hit ? Math.min(1, Math.max(0, hit.amount)) * (intoFilter ? 1 : 0.85) : 0;
      gain.gain.setTargetAtTime(level, now, 0.02);
    }
    for (const id of VOICE_IDS) {
      const thru = this.dry.get(id);
      if (!thru) continue;
      const taken = id !== "prism" && cables.some((cable) => cable.from === id && cable.to === "prism");
      thru.gain.setTargetAtTime(taken ? 0 : 1, now, 0.03);
    }
    this.flush("prism");
  }

  private bind() {
    if (this.bound) return;
    this.bound = true;
    useClock.subscribe(() => this.broadcast());
    useSynth.subscribe(() => this.flush("undertone"));
    useRivet.subscribe(() => this.flush("rivet"));
    useLatch.subscribe(() => this.flush("latch"));
    useTread.subscribe(() => this.flush("tread"));
    useMaze.subscribe(() => this.flush("maze"));
    usePrism.subscribe(() => this.flush("prism"));
    useDesk.subscribe(() => this.applyDesk());
    useRoutes.subscribe(() => this.applyRoutes());
  }

  private onMeter(id: VoiceId, data: { type?: string; meter?: never }) {
    if (data?.type !== "meter" || !data.meter) return;
    if (id === "undertone") meter.push(data.meter as never);
    if (id === "rivet") rivetMeter.push(data.meter as never);
  }

  async boot() {
    if (this.ctx) {
      if (this.ctx.state !== "running") await this.ctx.resume();
      this.bind();
      this.broadcast();
      this.applyDesk();
      this.applyRoutes();
      return;
    }
    if (this.booting) return this.booting;
    this.booting = this.start();
    try {
      await this.booting;
    } finally {
      this.booting = null;
    }
  }

  private async start() {
    const ctx = new AudioContext({ latencyHint: "interactive" });
    await ctx.resume();
    const prefix = previewPathPrefix(window.location.hostname, window.location.pathname) ?? "";
    for (const id of VOICE_IDS) {
      await ctx.audioWorklet.addModule(`${prefix}${FILES[id]}`);
    }
    await ctx.audioWorklet.addModule(`${prefix}/reverb-processor.js`);
    const sum = ctx.createGain();
    const shaper = ctx.createWaveShaper();
    const master = ctx.createGain();
    const delay = ctx.createDelay(1.2);
    const delayMix = ctx.createGain();
    const feedback = ctx.createGain();
    const prismBus = ctx.createGain();
    prismBus.channelCount = 2;
    prismBus.channelCountMode = "explicit";
    prismBus.channelInterpretation = "speakers";
    const verbBus = ctx.createGain();
    const verb = new AudioWorkletNode(ctx, "reverb", {
      numberOfInputs: 1,
      numberOfOutputs: 1,
      outputChannelCount: [2],
    });
    const verbReturn = ctx.createGain();
    sum.connect(shaper);
    shaper.connect(master);
    delay.connect(delayMix);
    delayMix.connect(master);
    delay.connect(feedback);
    feedback.connect(delay);
    verbBus.connect(verb);
    verb.connect(verbReturn);
    verbReturn.connect(master);
    master.connect(ctx.destination);

    for (const id of VOICE_IDS) {
      const node = new AudioWorkletNode(ctx, id, {
        numberOfInputs: id === "prism" ? 1 : 0,
        numberOfOutputs: 1,
        outputChannelCount: [2],
        ...(id === "prism"
          ? { channelCount: 2, channelCountMode: "explicit" as const, channelInterpretation: "speakers" as const }
          : {}),
      });
      node.port.onmessage = (event: MessageEvent<{ type?: string; meter?: never; voice?: number; step?: number; accent?: boolean }>) => {
        const data = event.data;
        if (!data) return;
        if (data.type === "meter") this.onMeter(id, data);
        else if (id === "rivet" && data.type === "struck" && typeof data.voice === "number") {
          const step = typeof data.step === "number" ? data.step : -1;
          for (const fn of this.strikes) fn(data.voice, step, !!data.accent);
        }
      };
      const gain = ctx.createGain();
      const pan = ctx.createStereoPanner();
      const thru = ctx.createGain();
      const send = ctx.createGain();
      const verbSend = ctx.createGain();
      node.connect(gain);
      gain.connect(pan);
      pan.connect(thru);
      thru.connect(sum);
      gain.connect(send);
      send.connect(delay);
      gain.connect(verbSend);
      verbSend.connect(verbBus);
      verbSend.gain.value = 0;
      this.nodes.set(id, node);
      this.gains.set(id, gain);
      this.pans.set(id, pan);
      this.dry.set(id, thru);
      this.sends.set(id, send);
      this.verbs.set(id, verbSend);
      if (id !== "prism") {
        const tap = ctx.createGain();
        gain.connect(tap);
        for (const to of ["prism", "desk"] as const) {
          const route = ctx.createGain();
          route.gain.value = 0;
          tap.connect(route);
          route.connect(to === "prism" ? prismBus : verbBus);
          this.routeGains.set(`${id}>${to}`, route);
        }
      } else {
        const tap = ctx.createGain();
        gain.connect(tap);
        const route = ctx.createGain();
        route.gain.value = 0;
        tap.connect(route);
        route.connect(verbBus);
        this.routeGains.set("prism>desk", route);
      }
    }
    prismBus.connect(this.nodes.get("prism")!);
    this.ctx = ctx;
    this.master = master;
    this.shaper = shaper;
    this.delay = delay;
    this.delayMix = delayMix;
    this.feedback = feedback;
    this.prismBus = prismBus;
    this.verbNode = verb;
    this.verbReturn = verbReturn;
    this.bind();
    this.broadcast();
    this.applyDesk();
    this.applyRoutes();
  }

  async setMic(on: boolean) {
    await this.boot();
    if (!on) {
      this.mod?.disconnect();
      this.mod = null;
      this.mic?.getTracks().forEach((track) => track.stop());
      this.mic = null;
      return;
    }
    if (!this.ctx || !navigator.mediaDevices?.getUserMedia) throw new Error("This browser has no microphone input");
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false } });
    this.mod?.disconnect();
    this.mic?.getTracks().forEach((track) => track.stop());
    const src = this.ctx.createMediaStreamSource(stream);
    if (this.prismBus) src.connect(this.prismBus);
    this.mod = src;
    this.mic = stream;
  }

  get micOn() {
    return !!this.mic;
  }
}

export const host = new BenchHost();

export function boot() {
  return host.boot();
}
