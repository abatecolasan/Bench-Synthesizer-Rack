import { i as __toESM, n as __exportAll } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Play, i as Shuffle, o as Dices, r as Square, t as X } from "../_libs/lucide-react.mjs";
import { n as previewPathPrefix } from "./router-DLj6dy_g.mjs";
import { t as create } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-cOaZgpD5.js
var routes_cOaZgpD5_exports = /* @__PURE__ */ __exportAll({
	component: () => Home,
	n: () => host,
	t: () => boot
});
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SOURCES = [
	{
		id: "rhy1",
		label: "RHY 1",
		group: "Clocks"
	},
	{
		id: "rhy2",
		label: "RHY 2",
		group: "Clocks"
	},
	{
		id: "rhy3",
		label: "RHY 3",
		group: "Clocks"
	},
	{
		id: "rhy4",
		label: "RHY 4",
		group: "Clocks"
	},
	{
		id: "clock",
		label: "CLOCK",
		group: "Clocks"
	},
	{
		id: "seq1",
		label: "SEQ 1",
		group: "Curves"
	},
	{
		id: "seq2",
		label: "SEQ 2",
		group: "Curves"
	},
	{
		id: "eg1",
		label: "EG VCA",
		group: "Curves"
	},
	{
		id: "eg2",
		label: "EG VCF",
		group: "Curves"
	},
	{
		id: "osc1",
		label: "OSC 1",
		group: "Audio"
	},
	{
		id: "osc2",
		label: "OSC 2",
		group: "Audio"
	}
];
var DESTS = [
	{
		id: "vco1",
		label: "VCO 1",
		kind: "add"
	},
	{
		id: "vco2",
		label: "VCO 2",
		kind: "add"
	},
	{
		id: "cutoff",
		label: "CUTOFF",
		kind: "add"
	},
	{
		id: "res",
		label: "RES",
		kind: "add"
	},
	{
		id: "vca",
		label: "VCA",
		kind: "add"
	},
	{
		id: "pw1",
		label: "PW 1",
		kind: "add"
	},
	{
		id: "pw2",
		label: "PW 2",
		kind: "add"
	},
	{
		id: "eg1trig",
		label: "VCA TRIG",
		kind: "replace"
	},
	{
		id: "eg2trig",
		label: "VCF TRIG",
		kind: "replace"
	},
	{
		id: "seq1clk",
		label: "SEQ 1 CLK",
		kind: "replace"
	},
	{
		id: "seq2clk",
		label: "SEQ 2 CLK",
		kind: "replace"
	},
	{
		id: "seq1rst",
		label: "SEQ 1 RST",
		kind: "replace"
	},
	{
		id: "seq2rst",
		label: "SEQ 2 RST",
		kind: "replace"
	}
];
var SOURCE_IDS = new Set(SOURCES.map((s) => s.id));
var DEST_IDS = new Set(DESTS.map((d) => d.id));
function destKind(id) {
	return DESTS.find((d) => d.id === id)?.kind ?? "add";
}
var SCALES = [
	{
		id: "chromatic",
		label: "Chromatic",
		intervals: [
			0,
			1,
			2,
			3,
			4,
			5,
			6,
			7,
			8,
			9,
			10,
			11
		]
	},
	{
		id: "major",
		label: "Major",
		intervals: [
			0,
			2,
			4,
			5,
			7,
			9,
			11
		]
	},
	{
		id: "minor",
		label: "Natural Minor",
		intervals: [
			0,
			2,
			3,
			5,
			7,
			8,
			10
		]
	},
	{
		id: "harmonic",
		label: "Harmonic Minor",
		intervals: [
			0,
			2,
			3,
			5,
			7,
			8,
			11
		]
	},
	{
		id: "dorian",
		label: "Dorian",
		intervals: [
			0,
			2,
			3,
			5,
			7,
			9,
			10
		]
	},
	{
		id: "phrygian",
		label: "Phrygian",
		intervals: [
			0,
			1,
			3,
			5,
			7,
			8,
			10
		]
	},
	{
		id: "mixolydian",
		label: "Mixolydian",
		intervals: [
			0,
			2,
			4,
			5,
			7,
			9,
			10
		]
	},
	{
		id: "penta",
		label: "Major Pentatonic",
		intervals: [
			0,
			2,
			4,
			7,
			9
		]
	},
	{
		id: "pentamin",
		label: "Minor Pentatonic",
		intervals: [
			0,
			3,
			5,
			7,
			10
		]
	},
	{
		id: "hirajoshi",
		label: "Hirajoshi",
		intervals: [
			0,
			2,
			3,
			7,
			8
		]
	},
	{
		id: "whole",
		label: "Whole Tone",
		intervals: [
			0,
			2,
			4,
			6,
			8,
			10
		]
	},
	{
		id: "octa",
		label: "Octatonic",
		intervals: [
			0,
			1,
			3,
			4,
			6,
			7,
			9,
			10
		]
	}
];
var NOTE_NAMES = [
	"C",
	"C#",
	"D",
	"D#",
	"E",
	"F",
	"F#",
	"G",
	"G#",
	"A",
	"A#",
	"B"
];
function scaleById(id) {
	return SCALES.find((s) => s.id === id) ?? SCALES.find((s) => s.id === "minor");
}
function degreeToSemis(degree, intervals) {
	const n = intervals.length || 1;
	const sign = degree < 0 ? -1 : 1;
	const d = Math.abs(Math.round(degree));
	const oct = Math.floor(d / n);
	const i = d % n;
	return sign * (oct * 12 + intervals[i]);
}
function quantizeMidi(midi, intervals, root) {
	const pc = ((midi - root) % 12 + 12) % 12;
	const base = midi - pc;
	let best = intervals[0];
	let bestD = Math.abs(best - pc);
	for (let k = 0; k < intervals.length; k++) {
		const d = Math.abs(intervals[k] - pc);
		if (d < bestD) {
			bestD = d;
			best = intervals[k];
		}
	}
	if (Math.abs(12 - pc) < bestD) return base + 12;
	return base + best;
}
function voiceMidi(note, degree, scaleId, root, quant) {
	const intervals = scaleById(scaleId).intervals;
	let midi = note + degreeToSemis(degree, intervals);
	if (quant) midi = quantizeMidi(midi, intervals, root);
	return midi;
}
function midiName(midi) {
	const n = Math.round(midi);
	const pc = (n % 12 + 12) % 12;
	const oct = Math.floor(n / 12) - 1;
	return `${NOTE_NAMES[pc]}${oct}`;
}
function formatDegree(d) {
	const n = Math.round(d);
	if (n === 0) return "0";
	return n > 0 ? `+${n}` : `−${Math.abs(n)}`;
}
function subLabel(n) {
	switch (Math.round(n)) {
		case 1: return "UNISON";
		case 2: return "OCT DOWN";
		case 3: return "JUST 12TH";
		case 4: return "2 OCT";
		case 5: return "JUST 17TH";
		case 6: return "JUST 19TH";
		case 7: return "HARM 7";
		case 8: return "3 OCT";
		default: return "UNDERTONE";
	}
}
function formatHz(cutoff01) {
	const hz = 28 * Math.pow(500, Math.min(1, Math.max(0, cutoff01)));
	if (hz < 1e3) return `${Math.round(hz)} Hz`;
	return `${(hz / 1e3).toFixed(1)} kHz`;
}
function formatTime(seconds) {
	if (seconds < 1) return `${Math.round(seconds * 1e3)} ms`;
	return `${seconds.toFixed(2)} s`;
}
function formatSigned(v) {
	const n = Math.round(v * 100);
	if (n > 0) return `+${n}`;
	return `${n}`;
}
function ratioFor(patch, which) {
	const divs = patch.rhythms.filter((r) => which === 1 ? r.to1 : r.to2).map((r) => r.div);
	if (divs.length === 0) return "HOLD";
	return divs.join(" : ");
}
function skeleton() {
	return {
		bpm: 100,
		pulse: 2,
		root: 9,
		scale: "minor",
		oscQuant: true,
		volume: .72,
		drive: 1.7,
		vcaMode: "eg",
		voices: [{
			note: 45,
			cents: 0,
			wave: "saw",
			pw: .5,
			sub1: 2,
			sub2: 5,
			level: .8,
			sub1Level: .42,
			sub2Level: .28,
			seqToOsc: true,
			steps: [
				0,
				2,
				4,
				1
			],
			length: 4
		}, {
			note: 52,
			cents: -6,
			wave: "square",
			pw: .48,
			sub1: 3,
			sub2: 7,
			level: .58,
			sub1Level: .34,
			sub2Level: .22,
			seqToOsc: true,
			steps: [
				0,
				-1,
				2,
				3
			],
			length: 4
		}],
		rhythms: [
			{
				div: 3,
				to1: true,
				to2: false
			},
			{
				div: 4,
				to1: true,
				to2: false
			},
			{
				div: 3,
				to1: false,
				to2: true
			},
			{
				div: 5,
				to1: false,
				to2: true
			}
		],
		filter: {
			cutoff: .48,
			res: .28,
			egAmount: .62
		},
		eg: [{
			attack: .004,
			decay: .28
		}, {
			attack: .012,
			decay: .48
		}],
		delay: {
			div: "1/8",
			mix: .2,
			fb: .34
		},
		cables: [],
		playing: false
	};
}
function tweak(mut) {
	const p = JSON.parse(JSON.stringify(skeleton()));
	mut(p);
	return p;
}
var PRESETS = [
	{
		name: "Three Against Four",
		blurb: "3:4 against 3:5 in A minor",
		patch: skeleton()
	},
	{
		name: "Sevenfold",
		blurb: "5:7 and 3:4, odd undertones, D phrygian",
		patch: tweak((p) => {
			p.bpm = 78;
			p.pulse = 1;
			p.root = 2;
			p.scale = "phrygian";
			p.rhythms = [
				{
					div: 5,
					to1: true,
					to2: false
				},
				{
					div: 7,
					to1: true,
					to2: false
				},
				{
					div: 3,
					to1: false,
					to2: true
				},
				{
					div: 4,
					to1: false,
					to2: true
				}
			];
			p.voices[0].note = 38;
			p.voices[0].sub1 = 5;
			p.voices[0].sub2 = 7;
			p.voices[0].steps = [
				0,
				1,
				4,
				-2
			];
			p.voices[0].cents = 4;
			p.voices[1].note = 45;
			p.voices[1].wave = "saw";
			p.voices[1].sub1 = 7;
			p.voices[1].sub2 = 9;
			p.voices[1].steps = [
				0,
				3,
				1,
				5
			];
			p.filter.cutoff = .36;
			p.filter.res = .4;
			p.filter.egAmount = .4;
			p.eg[0].decay = .62;
			p.eg[1].attack = .08;
			p.eg[1].decay = 1.1;
			p.delay.div = "1/4";
			p.delay.mix = .24;
		})
	},
	{
		name: "Pluck Lattice",
		blurb: "Short decays, 2:3 against 4:5, pentatonic",
		patch: tweak((p) => {
			p.bpm = 118;
			p.pulse = 4;
			p.scale = "pentamin";
			p.rhythms = [
				{
					div: 2,
					to1: true,
					to2: false
				},
				{
					div: 3,
					to1: true,
					to2: false
				},
				{
					div: 4,
					to1: false,
					to2: true
				},
				{
					div: 5,
					to1: false,
					to2: true
				}
			];
			p.voices[0].sub1 = 2;
			p.voices[0].sub2 = 3;
			p.voices[0].steps = [
				0,
				2,
				4,
				2
			];
			p.voices[1].note = 57;
			p.voices[1].wave = "saw";
			p.voices[1].sub1 = 2;
			p.voices[1].sub2 = 3;
			p.voices[1].steps = [
				0,
				1,
				3,
				4
			];
			p.filter.cutoff = .58;
			p.filter.egAmount = .85;
			p.filter.res = .18;
			p.eg[0].attack = .002;
			p.eg[0].decay = .09;
			p.eg[1].attack = .002;
			p.eg[1].decay = .14;
			p.delay.div = "1/16";
			p.delay.mix = .26;
			p.drive = 2.1;
		})
	},
	{
		name: "Just Octaves",
		blurb: "÷2 and ÷4 only, C major arpeggio",
		patch: tweak((p) => {
			p.root = 0;
			p.scale = "major";
			p.bpm = 104;
			p.pulse = 2;
			p.voices[0].note = 48;
			p.voices[0].wave = "square";
			p.voices[0].sub1 = 2;
			p.voices[0].sub2 = 4;
			p.voices[0].sub1Level = .5;
			p.voices[0].sub2Level = .32;
			p.voices[0].steps = [
				0,
				2,
				4,
				7
			];
			p.voices[1].note = 55;
			p.voices[1].cents = 0;
			p.voices[1].wave = "square";
			p.voices[1].sub1 = 2;
			p.voices[1].sub2 = 4;
			p.voices[1].steps = [
				0,
				-2,
				2,
				4
			];
			p.rhythms = [
				{
					div: 2,
					to1: true,
					to2: false
				},
				{
					div: 4,
					to1: true,
					to2: false
				},
				{
					div: 3,
					to1: false,
					to2: true
				},
				{
					div: 6,
					to1: false,
					to2: true
				}
			];
			p.filter.cutoff = .44;
			p.eg[0].decay = .36;
		})
	},
	{
		name: "Slow Drones",
		blurb: "VCA open, 8:12 against 7:9, hirajoshi",
		patch: tweak((p) => {
			p.vcaMode = "drone";
			p.bpm = 64;
			p.pulse = 1;
			p.root = 2;
			p.scale = "hirajoshi";
			p.voices[0].note = 38;
			p.voices[0].sub1 = 3;
			p.voices[0].sub2 = 5;
			p.voices[0].steps = [
				0,
				1,
				0,
				2
			];
			p.voices[1].note = 45;
			p.voices[1].cents = 7;
			p.voices[1].wave = "saw";
			p.voices[1].sub1 = 5;
			p.voices[1].sub2 = 7;
			p.voices[1].steps = [
				0,
				-1,
				1,
				0
			];
			p.rhythms = [
				{
					div: 8,
					to1: true,
					to2: false
				},
				{
					div: 12,
					to1: true,
					to2: false
				},
				{
					div: 7,
					to1: false,
					to2: true
				},
				{
					div: 9,
					to1: false,
					to2: true
				}
			];
			p.filter.cutoff = .3;
			p.filter.res = .48;
			p.filter.egAmount = .32;
			p.eg[0].attack = .4;
			p.eg[0].decay = 1.6;
			p.eg[1].attack = .35;
			p.eg[1].decay = 2.2;
			p.delay.div = "1/2";
			p.delay.mix = .28;
			p.delay.fb = .42;
		})
	},
	{
		name: "Odd Undertones",
		blurb: "÷5 ÷7 ÷9 ÷11 and 3:5 against 7:11",
		patch: tweak((p) => {
			p.root = 4;
			p.scale = "phrygian";
			p.bpm = 92;
			p.pulse = 2;
			p.voices[0].note = 40;
			p.voices[0].sub1 = 5;
			p.voices[0].sub2 = 7;
			p.voices[0].sub1Level = .48;
			p.voices[0].sub2Level = .36;
			p.voices[0].steps = [
				0,
				1,
				3,
				2
			];
			p.voices[1].note = 52;
			p.voices[1].sub1 = 9;
			p.voices[1].sub2 = 11;
			p.voices[1].steps = [
				0,
				4,
				-1,
				2
			];
			p.rhythms = [
				{
					div: 3,
					to1: true,
					to2: false
				},
				{
					div: 5,
					to1: true,
					to2: false
				},
				{
					div: 7,
					to1: false,
					to2: true
				},
				{
					div: 11,
					to1: false,
					to2: true
				}
			];
			p.filter.cutoff = .42;
			p.filter.res = .34;
			p.eg[0].decay = .4;
			p.eg[1].decay = .7;
		})
	},
	{
		name: "Clockwork",
		blurb: "Bright G major, 2:3 against 4:6",
		patch: tweak((p) => {
			p.root = 7;
			p.scale = "major";
			p.bpm = 126;
			p.pulse = 2;
			p.voices[0].note = 43;
			p.voices[0].sub1 = 2;
			p.voices[0].sub2 = 3;
			p.voices[0].steps = [
				0,
				2,
				4,
				2
			];
			p.voices[1].note = 50;
			p.voices[1].cents = 3;
			p.voices[1].wave = "saw";
			p.voices[1].sub1 = 2;
			p.voices[1].sub2 = 4;
			p.voices[1].steps = [
				0,
				4,
				1,
				3
			];
			p.rhythms = [
				{
					div: 2,
					to1: true,
					to2: false
				},
				{
					div: 3,
					to1: true,
					to2: false
				},
				{
					div: 4,
					to1: false,
					to2: true
				},
				{
					div: 6,
					to1: false,
					to2: true
				}
			];
			p.filter.cutoff = .64;
			p.filter.res = .16;
			p.filter.egAmount = .48;
			p.eg[0].decay = .16;
			p.eg[1].decay = .22;
			p.delay.mix = .14;
			p.drive = 1.4;
		})
	},
	{
		name: "Hollow Fifths",
		blurb: "Stacked just fifths, D minor, square",
		patch: tweak((p) => {
			p.root = 2;
			p.scale = "minor";
			p.bpm = 88;
			p.pulse = 2;
			p.voices[0].note = 38;
			p.voices[0].wave = "square";
			p.voices[0].pw = .38;
			p.voices[0].sub1 = 3;
			p.voices[0].sub2 = 6;
			p.voices[0].sub1Level = .5;
			p.voices[0].sub2Level = .28;
			p.voices[0].steps = [
				0,
				2,
				3,
				5
			];
			p.voices[1].note = 50;
			p.voices[1].cents = 0;
			p.voices[1].wave = "square";
			p.voices[1].pw = .62;
			p.voices[1].sub1 = 3;
			p.voices[1].sub2 = 6;
			p.voices[1].steps = [
				0,
				-2,
				2,
				4
			];
			p.rhythms = [
				{
					div: 4,
					to1: true,
					to2: false
				},
				{
					div: 6,
					to1: true,
					to2: false
				},
				{
					div: 3,
					to1: false,
					to2: true
				},
				{
					div: 5,
					to1: false,
					to2: true
				}
			];
			p.filter.cutoff = .4;
			p.filter.res = .46;
			p.eg[0].decay = .5;
			p.eg[1].decay = .8;
		})
	}
];
function clonePatch(p) {
	return JSON.parse(JSON.stringify(p));
}
function num$3(v, fallback, min, max) {
	return Math.min(max, Math.max(min, typeof v === "number" && Number.isFinite(v) ? v : fallback));
}
function int(v, fallback, min, max) {
	return Math.round(num$3(v, fallback, min, max));
}
var WAVES = /* @__PURE__ */ new Set([
	"saw",
	"square",
	"tri"
]);
var DELAYS = /* @__PURE__ */ new Set([
	"off",
	"1/16",
	"1/8",
	"1/8d",
	"1/4",
	"1/2"
]);
var PULSES = /* @__PURE__ */ new Set([
	1,
	2,
	4,
	8
]);
function sanitizePatch(input) {
	const base = skeleton();
	if (!input || typeof input !== "object") return base;
	const src = input;
	base.bpm = int(src.bpm, base.bpm, 40, 240);
	base.pulse = PULSES.has(src.pulse) ? src.pulse : base.pulse;
	base.root = int(src.root, base.root, 0, 11);
	base.scale = SCALES.some((s) => s.id === src.scale) ? src.scale : base.scale;
	base.oscQuant = typeof src.oscQuant === "boolean" ? src.oscQuant : base.oscQuant;
	base.volume = num$3(src.volume, base.volume, 0, 1);
	base.drive = num$3(src.drive, base.drive, .3, 8);
	base.vcaMode = src.vcaMode === "drone" ? "drone" : "eg";
	base.playing = false;
	if (Array.isArray(src.voices)) for (let i = 0; i < 2; i++) {
		const v = src.voices[i];
		if (!v) continue;
		const b = base.voices[i];
		b.note = num$3(v.note, b.note, 24, 84);
		b.cents = int(v.cents, b.cents, -50, 50);
		b.wave = WAVES.has(v.wave) ? v.wave : b.wave;
		b.pw = num$3(v.pw, b.pw, .08, .92);
		b.sub1 = int(v.sub1, b.sub1, 1, 16);
		b.sub2 = int(v.sub2, b.sub2, 1, 16);
		b.level = num$3(v.level, b.level, 0, 1);
		b.sub1Level = num$3(v.sub1Level, b.sub1Level, 0, 1);
		b.sub2Level = num$3(v.sub2Level, b.sub2Level, 0, 1);
		b.seqToOsc = typeof v.seqToOsc === "boolean" ? v.seqToOsc : b.seqToOsc;
		b.length = int(v.length, b.length, 1, 4);
		if (Array.isArray(v.steps)) for (let s = 0; s < 4; s++) b.steps[s] = int(v.steps[s], b.steps[s], -8, 8);
	}
	if (Array.isArray(src.rhythms)) for (let i = 0; i < 4; i++) {
		const r = src.rhythms[i];
		if (!r) continue;
		base.rhythms[i].div = int(r.div, base.rhythms[i].div, 1, 16);
		base.rhythms[i].to1 = !!r.to1;
		base.rhythms[i].to2 = !!r.to2;
	}
	if (src.filter && typeof src.filter === "object") {
		base.filter.cutoff = num$3(src.filter.cutoff, base.filter.cutoff, 0, 1);
		base.filter.res = num$3(src.filter.res, base.filter.res, 0, 1);
		base.filter.egAmount = num$3(src.filter.egAmount, base.filter.egAmount, -1, 1);
	}
	if (Array.isArray(src.eg)) for (let i = 0; i < 2; i++) {
		const e = src.eg[i];
		if (!e) continue;
		base.eg[i].attack = num$3(e.attack, base.eg[i].attack, .001, 2);
		base.eg[i].decay = num$3(e.decay, base.eg[i].decay, .02, 4);
	}
	if (src.delay && typeof src.delay === "object") {
		base.delay.div = DELAYS.has(src.delay.div) ? src.delay.div : base.delay.div;
		base.delay.mix = num$3(src.delay.mix, base.delay.mix, 0, .85);
		base.delay.fb = num$3(src.delay.fb, base.delay.fb, 0, .8);
	}
	base.cables = [];
	if (Array.isArray(src.cables)) for (const raw of src.cables) {
		if (!raw || typeof raw !== "object") continue;
		const c = raw;
		if (typeof c.from !== "string" || typeof c.to !== "string") continue;
		if (!SOURCE_IDS.has(c.from) || !DEST_IDS.has(c.to)) continue;
		base.cables.push({
			id: typeof c.id === "string" ? c.id : `c${base.cables.length}`,
			from: c.from,
			to: c.to,
			amount: num$3(c.amount, .7, -1, 1)
		});
		if (base.cables.length >= 8) break;
	}
	return base;
}
function randomDivisors(patch) {
	const pool = [
		2,
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		11,
		12,
		16
	];
	const next = clonePatch(patch);
	next.rhythms = next.rhythms.map((r) => ({
		...r,
		div: pool[Math.floor(Math.random() * pool.length)] ?? 4
	}));
	return next;
}
function randomSteps(patch) {
	const deg = () => Math.floor(Math.random() * 9) - 4;
	const next = clonePatch(patch);
	next.voices = next.voices.map((v) => ({
		...v,
		steps: [
			deg(),
			deg(),
			deg(),
			deg()
		]
	}));
	return next;
}
function oddSubs(patch) {
	const odds = [
		3,
		5,
		7,
		9,
		11,
		13
	];
	const pick = () => odds[Math.floor(Math.random() * odds.length)] ?? 5;
	const next = clonePatch(patch);
	next.voices = next.voices.map((v) => ({
		...v,
		sub1: pick(),
		sub2: pick()
	}));
	return next;
}
function unisonSteps(patch) {
	const next = clonePatch(patch);
	next.voices = next.voices.map((v) => ({
		...v,
		steps: [
			0,
			0,
			0,
			0
		]
	}));
	return next;
}
var cableSerial = 0;
function makeCable(from, to, amount = .7) {
	cableSerial += 1;
	return {
		id: `c${Date.now().toString(36)}${cableSerial}`,
		from,
		to,
		amount
	};
}
var KEY$5 = "undertone-patch-v1";
var useSynth = create((set) => ({
	patch: clonePatch(PRESETS[0].patch),
	powered: false,
	presetName: PRESETS[0].name,
	dirty: false,
	ready: false,
	update: (recipe) => set((s) => ({
		patch: recipe(s.patch),
		dirty: true
	})),
	setPlaying: (playing) => set((s) => ({ patch: {
		...s.patch,
		playing
	} })),
	setVolume: (volume) => set((s) => ({ patch: {
		...s.patch,
		volume
	} })),
	loadPreset: (name) => set((s) => {
		const found = PRESETS.find((p) => p.name === name);
		if (!found) return s;
		const patch = clonePatch(found.patch);
		patch.volume = s.patch.volume;
		patch.playing = s.patch.playing;
		return {
			patch,
			presetName: name,
			dirty: false
		};
	}),
	markPowered: (powered) => set({ powered }),
	hydrate: () => {
		if (useSynth.getState().ready || typeof window === "undefined") return;
		set((s) => {
			try {
				const raw = localStorage.getItem(KEY$5);
				if (!raw) return { ready: true };
				const saved = JSON.parse(raw);
				const name = PRESETS.some((p) => p.name === saved.presetName) ? saved.presetName : s.presetName;
				return {
					patch: sanitizePatch(saved.patch),
					presetName: name,
					dirty: !!saved.dirty,
					ready: true
				};
			} catch {
				return { ready: true };
			}
		});
	}
}));
function persistSynth() {
	if (typeof window === "undefined") return;
	const s = useSynth.getState();
	if (!s.ready) return;
	localStorage.setItem(KEY$5, JSON.stringify({
		patch: {
			...s.patch,
			playing: false
		},
		presetName: s.presetName,
		dirty: s.dirty
	}));
}
var meter = {
	last: {
		pulsesFired: 0,
		step: [0, 0],
		eg: [0, 0],
		peak: 0,
		notes: [45, 52],
		playing: false
	},
	listeners: /* @__PURE__ */ new Set(),
	pending: false,
	listen(fn) {
		this.listeners.add(fn);
	},
	unlisten(fn) {
		this.listeners.delete(fn);
	},
	push(next) {
		this.last = next;
		if (this.pending) return;
		this.pending = true;
		const flush = () => {
			this.pending = false;
			for (const fn of this.listeners) fn(this.last);
		};
		if (typeof requestAnimationFrame === "function") requestAnimationFrame(flush);
		else flush();
	}
};
function useMeter() {
	const [current, setCurrent] = (0, import_react.useState)(meter.last);
	(0, import_react.useEffect)(() => {
		const fn = (next) => setCurrent(next);
		meter.listen(fn);
		return () => meter.unlisten(fn);
	}, []);
	return current;
}
function toEngine$1(patch) {
	return {
		...patch,
		intervals: [...scaleById(patch.scale).intervals]
	};
}
var UndertoneEngine = class {
	ctx = null;
	node = null;
	unsub = null;
	async start() {
		const { boot } = await import("./host-CikhKx00.mjs");
		await boot();
	}
	async resume() {
		const { boot } = await import("./host-CikhKx00.mjs");
		await boot();
	}
	async suspend() {}
	send() {
		this.node?.port.postMessage({
			type: "patch",
			patch: toEngine$1(useSynth.getState().patch)
		});
	}
};
new UndertoneEngine();
var hz = (label, min, max) => ({
	label,
	min,
	max,
	step: 1,
	digits: 0,
	suffix: "Hz"
});
var ms = (label, min, max) => ({
	label,
	min,
	max,
	step: 1,
	digits: 0,
	suffix: "ms"
});
var amt = (label) => ({
	label,
	min: 0,
	max: 1,
	step: .01,
	digits: 2,
	suffix: ""
});
var PARTS = [
	{
		id: "kick",
		label: "Kick",
		short: "KCK",
		knobs: [
			hz("Pitch", 36, 180),
			amt("Bend"),
			ms("Decay", 40, 900),
			amt("Click")
		]
	},
	{
		id: "snare",
		label: "Snare",
		short: "SNR",
		knobs: [
			hz("Tune", 90, 360),
			amt("Snap"),
			ms("Decay", 40, 500),
			amt("Color")
		]
	},
	{
		id: "lo",
		label: "Lo tom",
		short: "LT",
		knobs: [
			hz("Pitch", 50, 180),
			amt("Bend"),
			ms("Decay", 40, 700),
			amt("Tone")
		]
	},
	{
		id: "hi",
		label: "Hi tom",
		short: "HT",
		knobs: [
			hz("Pitch", 90, 320),
			amt("Bend"),
			ms("Decay", 30, 500),
			amt("Tone")
		]
	},
	{
		id: "ch",
		label: "Closed hat",
		short: "CH",
		knobs: [
			hz("Pitch", 180, 900),
			ms("Decay", 8, 180),
			amt("Color"),
			amt("Metal")
		]
	},
	{
		id: "oh",
		label: "Open hat",
		short: "OH",
		knobs: [
			hz("Pitch", 180, 900),
			ms("Decay", 80, 900),
			amt("Color"),
			amt("Metal")
		]
	},
	{
		id: "clap",
		label: "Clap",
		short: "CP",
		knobs: [
			amt("Body"),
			ms("Decay", 40, 400),
			ms("Spread", 8, 40),
			amt("Color")
		]
	},
	{
		id: "clave",
		label: "Clave",
		short: "CL",
		knobs: [
			hz("Pitch", 400, 2800),
			ms("Decay", 8, 120),
			amt("Click"),
			amt("Tone")
		]
	},
	{
		id: "agogo",
		label: "Agogo",
		short: "AG",
		knobs: [
			hz("Pitch", 280, 1400),
			amt("Interval"),
			ms("Decay", 30, 400),
			amt("Bright")
		]
	},
	{
		id: "crash",
		label: "Crash",
		short: "CR",
		knobs: [
			hz("Pitch", 140, 700),
			ms("Decay", 150, 1800),
			amt("Metal"),
			amt("Color")
		]
	}
];
function emptyRow() {
	return Array.from({ length: 16 }, () => false);
}
function part(p, level = .8, pan = 0) {
	return {
		on: emptyRow(),
		accent: emptyRow(),
		double: emptyRow(),
		length: 16,
		level,
		pan,
		mute: false,
		p
	};
}
function blankKit() {
	return {
		bpm: 108,
		swing: .12,
		stutter: 0,
		stutterTime: .45,
		volume: .85,
		playing: false,
		parts: [
			part([
				68,
				.62,
				260,
				.4
			], .95, 0),
			part([
				190,
				.72,
				170,
				.66
			], .72, .05),
			part([
				92,
				.4,
				300,
				.35
			], .7, -.35),
			part([
				168,
				.34,
				220,
				.4
			], .66, .4),
			part([
				420,
				32,
				.72,
				.45
			], .45, .15),
			part([
				390,
				380,
				.6,
				.5
			], .5, .2),
			part([
				.35,
				160,
				16,
				.55
			], .55, 0),
			part([
				1680,
				28,
				.35,
				.2
			], .48, -.15),
			part([
				640,
				.55,
				140,
				.4
			], .46, .45),
			part([
				320,
				800,
				.5,
				.48
			], .55, 0)
		]
	};
}
function paint(kit, index, pattern, length = 16) {
	const row = kit.parts[index];
	row.length = length;
	for (let i = 0; i < 16; i++) {
		const mark = pattern[i] ?? ".";
		row.on[i] = mark === "x" || mark === "X";
		row.accent[i] = mark === "X";
	}
}
function floorKit() {
	const kit = blankKit();
	paint(kit, 0, "X...x...X...x...");
	paint(kit, 1, "....x.......x...");
	paint(kit, 4, "xxxxxxxxxxxxxxxx");
	paint(kit, 5, "......x.......x.");
	paint(kit, 6, "....x.......x...");
	kit.parts[6].level = .28;
	return kit;
}
function offbeatKit() {
	const kit = blankKit();
	kit.bpm = 96;
	kit.swing = .28;
	kit.parts[0].p = [
		52,
		.78,
		420,
		.22
	];
	paint(kit, 0, "X.......x.......");
	paint(kit, 1, "........x.......");
	paint(kit, 2, "..............x.");
	paint(kit, 5, "..x...x...x...x.");
	paint(kit, 4, "x.x.x.x.x.x.x.x.");
	kit.parts[5].level = .62;
	return kit;
}
function polyrhythmKit() {
	const kit = blankKit();
	kit.bpm = 112;
	kit.swing = 0;
	paint(kit, 0, "X...x...x...x...", 16);
	paint(kit, 1, "....x...x...", 12);
	paint(kit, 4, "xxxxxxxxxx", 10);
	paint(kit, 7, "x..x...", 7);
	paint(kit, 8, "x.....x...", 10);
	kit.parts[7].level = .62;
	kit.parts[8].level = .4;
	return kit;
}
function shopKit() {
	const kit = blankKit();
	kit.bpm = 124;
	kit.stutter = .35;
	kit.stutterTime = .3;
	kit.parts[0].p = [
		78,
		.4,
		120,
		.7
	];
	paint(kit, 0, "X..x.x..X..x.x..");
	paint(kit, 1, "....x.......x...");
	paint(kit, 4, "x.x.x.x.x.x.x.x.");
	paint(kit, 7, "x...x...x...x...");
	paint(kit, 8, "..X.......X.....");
	paint(kit, 9, "X...............");
	kit.parts[9].level = .4;
	return kit;
}
var KITS = [
	{
		name: "Floor",
		blurb: "Kick on the beat, hats on every step, snare and clap answering.",
		kit: floorKit()
	},
	{
		name: "Offbeat",
		blurb: "Slow kick, swung open hat on the offbeats.",
		kit: offbeatKit()
	},
	{
		name: "Three Over Four",
		blurb: "Kick in 16, snare in 12, hat in 10, clave in 7.",
		kit: polyrhythmKit()
	},
	{
		name: "Shop",
		blurb: "Short kick, clave, agogo, a crash, and a little stutter.",
		kit: shopKit()
	}
];
function cloneKit(kit) {
	return {
		...kit,
		playing: false,
		parts: kit.parts.map((row) => ({
			...row,
			on: [...row.on],
			accent: [...row.accent],
			double: [...row.double],
			p: [...row.p]
		}))
	};
}
function bools(value, fallback) {
	if (!Array.isArray(value)) return [...fallback];
	return Array.from({ length: 16 }, (_, i) => !!value[i]);
}
function num$2(value, fallback, min, max) {
	const n = typeof value === "number" ? value : Number(value);
	if (!Number.isFinite(n)) return fallback;
	return Math.min(max, Math.max(min, n));
}
function sanitizeKit(input) {
	const base = floorKit();
	if (!input || typeof input !== "object") return base;
	const raw = input;
	base.bpm = Math.round(num$2(raw.bpm, base.bpm, 40, 240));
	base.swing = num$2(raw.swing, base.swing, 0, .9);
	base.stutter = num$2(raw.stutter, base.stutter, 0, 1);
	base.stutterTime = num$2(raw.stutterTime, base.stutterTime, 0, 1);
	base.volume = num$2(raw.volume, base.volume, 0, 1);
	base.playing = false;
	if (!Array.isArray(raw.parts)) return base;
	base.parts = base.parts.map((fallback, index) => {
		const row = raw.parts?.[index];
		if (!row) return fallback;
		const spec = PARTS[index];
		const p = Array.isArray(row.p) ? row.p : fallback.p;
		const next = [
			0,
			0,
			0,
			0
		];
		for (let k = 0; k < 4; k++) {
			const knob = spec.knobs[k];
			next[k] = num$2(p[k], fallback.p[k], knob.min, knob.max);
		}
		return {
			on: bools(row.on, fallback.on),
			accent: bools(row.accent, fallback.accent),
			double: bools(row.double, fallback.double),
			length: Math.round(num$2(row.length, fallback.length, 1, 16)),
			level: num$2(row.level, fallback.level, 0, 1),
			pan: num$2(row.pan, fallback.pan, -1, 1),
			mute: !!row.mute,
			p: next
		};
	});
	return base;
}
var KEY$4 = "rivet-kit-v1";
var useRivet = create((set) => ({
	kit: cloneKit(KITS[0].kit),
	powered: false,
	presetName: KITS[0].name,
	dirty: false,
	ready: false,
	selected: 0,
	writeMode: "step",
	update: (recipe) => set((s) => ({
		kit: recipe(s.kit),
		dirty: true
	})),
	setPlaying: (playing) => set((s) => ({ kit: {
		...s.kit,
		playing
	} })),
	setVolume: (volume) => set((s) => ({ kit: {
		...s.kit,
		volume
	} })),
	loadPreset: (name) => set((s) => {
		const found = KITS.find((item) => item.name === name);
		if (!found) return s;
		const kit = cloneKit(found.kit);
		kit.volume = s.kit.volume;
		kit.playing = s.kit.playing;
		return {
			kit,
			presetName: name,
			dirty: false
		};
	}),
	markPowered: (powered) => set({ powered }),
	select: (selected) => set({ selected }),
	setWriteMode: (writeMode) => set({ writeMode }),
	toggleCell: (step) => set((s) => {
		const parts = s.kit.parts.map((part, index) => {
			if (index !== s.selected) return part;
			const on = [...part.on];
			const accent = [...part.accent];
			const double = [...part.double ?? part.on.map(() => false)];
			if (s.writeMode === "accent") {
				if (!on[step]) on[step] = true;
				accent[step] = !accent[step];
			} else if (s.writeMode === "double") {
				if (!on[step]) on[step] = true;
				double[step] = !double[step];
			} else if (on[step]) {
				on[step] = false;
				accent[step] = false;
				double[step] = false;
			} else on[step] = true;
			return {
				...part,
				on,
				accent,
				double
			};
		});
		return {
			kit: {
				...s.kit,
				parts
			},
			dirty: true
		};
	}),
	printStep: (index, step, accent, doubled = false) => set((s) => {
		const at = step | 0;
		if (at < 0 || at > 15) return s.selected === index ? s : { selected: index };
		const current = s.kit.parts[index];
		if (!current || at >= current.length) return s.selected === index ? s : { selected: index };
		if (doubled) {
			if (current.on[at] && current.double?.[at]) return s.selected === index ? s : { selected: index };
		} else if (current.on[at] && (!accent || current.accent[at])) return s.selected === index ? s : { selected: index };
		const parts = s.kit.parts.map((row, i) => {
			if (i !== index) return row;
			const on = [...row.on];
			const marks = [...row.accent];
			const doubles = [...row.double ?? row.on.map(() => false)];
			on[at] = true;
			if (accent) marks[at] = true;
			if (doubled) doubles[at] = true;
			return {
				...row,
				on,
				accent: marks,
				double: doubles
			};
		});
		return {
			kit: {
				...s.kit,
				parts
			},
			dirty: true,
			selected: index
		};
	}),
	setPart: (index, recipe) => set((s) => {
		const parts = s.kit.parts.map((part, i) => i === index ? recipe(part) : part);
		return {
			kit: {
				...s.kit,
				parts
			},
			dirty: true
		};
	}),
	hydrate: () => {
		if (useRivet.getState().ready || typeof window === "undefined") return;
		set((s) => {
			try {
				const raw = localStorage.getItem(KEY$4);
				if (!raw) return { ready: true };
				const saved = JSON.parse(raw);
				const name = KITS.some((item) => item.name === saved.presetName) ? saved.presetName : s.presetName;
				const selected = Number.isFinite(saved.selected) ? Math.round(Math.min(9, Math.max(0, saved.selected))) : s.selected;
				return {
					kit: sanitizeKit(saved.kit),
					presetName: name,
					dirty: !!saved.dirty,
					selected,
					writeMode: saved.writeMode === "accent" ? "accent" : saved.writeMode === "double" ? "double" : "step",
					ready: true
				};
			} catch {
				return { ready: true };
			}
		});
	}
}));
function persistRivet() {
	if (typeof window === "undefined") return;
	const s = useRivet.getState();
	if (!s.ready) return;
	localStorage.setItem(KEY$4, JSON.stringify({
		kit: {
			...s.kit,
			playing: false
		},
		presetName: s.presetName,
		dirty: s.dirty,
		selected: s.selected,
		writeMode: s.writeMode
	}));
}
var rivetMeter = {
	last: {
		peak: 0,
		step: 0,
		env: [
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0
		],
		playing: false,
		triggers: 0
	},
	listeners: /* @__PURE__ */ new Set(),
	pending: false,
	listen(fn) {
		this.listeners.add(fn);
	},
	unlisten(fn) {
		this.listeners.delete(fn);
	},
	push(next) {
		this.last = next;
		if (this.pending) return;
		this.pending = true;
		const flush = () => {
			this.pending = false;
			for (const fn of this.listeners) fn(this.last);
		};
		if (typeof requestAnimationFrame === "function") requestAnimationFrame(flush);
		else flush();
	}
};
function useRivetMeter() {
	const [current, setCurrent] = (0, import_react.useState)(rivetMeter.last);
	(0, import_react.useEffect)(() => {
		const fn = (next) => setCurrent(next);
		rivetMeter.listen(fn);
		return () => rivetMeter.unlisten(fn);
	}, []);
	return current;
}
function toEngine(kit) {
	return kit;
}
var RivetEngine = class {
	ctx = null;
	node = null;
	unsub = null;
	async start() {
		const { boot } = await import("./host-CikhKx00.mjs");
		await boot();
	}
	async resume() {
		const { boot } = await import("./host-CikhKx00.mjs");
		await boot();
	}
	async suspend() {}
	send() {
		this.node?.port.postMessage({
			type: "patch",
			patch: toEngine(useRivet.getState().kit)
		});
	}
};
new RivetEngine();
var MODULE_IDS = [
	"undertone",
	"rivet",
	"latch",
	"tread",
	"maze",
	"loom",
	"ratchet",
	"desk"
];
var MODULES = [
	{
		id: "undertone",
		label: "Undertone",
		short: "UT",
		cable: "cable-ut",
		title: "UNDERTONE",
		subtitle: "UT-4 · Semi-modular"
	},
	{
		id: "rivet",
		label: "Rivet",
		short: "RV",
		cable: "cable-rv",
		title: "RIVET",
		subtitle: "RV-10 · Drum synthesis"
	},
	{
		id: "latch",
		label: "Latch",
		short: "LT",
		cable: "cable-lt",
		title: "LATCH",
		subtitle: "LT-32 · Sequenced oscillator"
	},
	{
		id: "tread",
		label: "Tread",
		short: "TR",
		cable: "cable-tr",
		title: "TREAD",
		subtitle: "TR-8 · Dual drum voice"
	},
	{
		id: "maze",
		label: "Maze",
		short: "MZ",
		cable: "cable-mz",
		title: "MAZE",
		subtitle: "MZ-2 · Generative pair"
	},
	{
		id: "loom",
		label: "Loom",
		short: "LM",
		cable: "cable-lm",
		title: "LOOM",
		subtitle: "LM-4 · Paraphonic"
	},
	{
		id: "ratchet",
		label: "Ratchet",
		short: "RT",
		cable: "cable-rt",
		title: "RATCHET",
		subtitle: "Clocks"
	},
	{
		id: "desk",
		label: "Desk",
		short: "DK",
		cable: "cable-dk",
		title: "DESK",
		subtitle: "Mix, echo, and reverb"
	}
];
var VOICE_IDS = [
	"undertone",
	"rivet",
	"latch",
	"tread",
	"maze",
	"loom"
];
function moduleMeta(id) {
	return MODULES.find((item) => item.id === id) ?? MODULES[0];
}
function cableId(from, to) {
	return `${from}>${to}`;
}
function isVoice$1(id) {
	return id !== "desk" && id !== "ratchet";
}
var KEY$3 = "bench-clock-v2";
function freshArmed(on) {
	return {
		undertone: on,
		rivet: false,
		latch: false,
		tread: false,
		maze: false,
		loom: false
	};
}
var useClock = create((set) => ({
	bpm: 108,
	playing: false,
	startFrame: 0,
	armed: freshArmed(false),
	ready: false,
	setBpm: (bpm) => set({ bpm: Math.round(Math.min(240, Math.max(40, bpm))) }),
	setPlaying: (playing, startFrame) => set({
		playing,
		startFrame: startFrame ?? 0
	}),
	arm: (id, on) => set((s) => ({ armed: {
		...s.armed,
		[id]: on
	} })),
	hydrate: () => {
		if (useClock.getState().ready || typeof window === "undefined") return;
		set((s) => {
			try {
				const raw = localStorage.getItem(KEY$3);
				if (!raw) return {
					ready: true,
					armed: freshArmed(false)
				};
				const saved = JSON.parse(raw);
				const armed = freshArmed(false);
				for (const id of VOICE_IDS) if (saved.armed && id in saved.armed) armed[id] = !!saved.armed[id];
				else if (id === "loom") armed.loom = !!saved.armed?.prism;
				const bpm = typeof saved.bpm === "number" ? saved.bpm : s.bpm;
				return {
					bpm: Math.round(Math.min(240, Math.max(40, bpm))),
					armed,
					playing: false,
					ready: true
				};
			} catch {
				return { ready: true };
			}
		});
	}
}));
function persistClock() {
	if (typeof window === "undefined") return;
	const s = useClock.getState();
	if (!s.ready) return;
	localStorage.setItem(KEY$3, JSON.stringify({
		bpm: s.bpm,
		armed: s.armed
	}));
}
function isVoice(id) {
	return isVoice$1(id);
}
var KEY$2 = "bench-desk-v1";
var VERB_MACHINES = [
	{
		id: "room",
		label: "Room",
		hint: "Short and close. A small room with little wash."
	},
	{
		id: "hall",
		label: "Hall",
		hint: "A long, smooth hall. The default."
	},
	{
		id: "plate",
		label: "Plate",
		hint: "Bright and dense, like a metal plate."
	},
	{
		id: "bloom",
		label: "Bloom",
		hint: "The tail swells in after the note, instead of hitting at once."
	},
	{
		id: "cloud",
		label: "Cloud",
		hint: "Huge, dark, and slowly moving."
	},
	{
		id: "shimmer",
		label: "Shimmer",
		hint: "The tail is pitched up an octave and fed back into the hall."
	},
	{
		id: "chorale",
		label: "Chorale",
		hint: "A moderate tail with a strong chorus in the tank."
	}
];
function strip(level, pan = 0) {
	return {
		level,
		pan,
		mute: false,
		send: 0,
		verb: 0
	};
}
function fresh() {
	return {
		undertone: strip(.8),
		rivet: strip(.75),
		latch: strip(.7, -.15),
		tread: strip(.7, .15),
		maze: strip(.65, -.3),
		loom: strip(.6, .3)
	};
}
function num$1(value, fallback, min, max) {
	const n = typeof value === "number" ? value : Number(value);
	if (!Number.isFinite(n)) return fallback;
	return Math.min(max, Math.max(min, n));
}
function machine(value) {
	return VERB_MACHINES.some((item) => item.id === value) ? value : "hall";
}
var useDesk = create((set) => ({
	channels: fresh(),
	master: .85,
	drive: .15,
	delay: .22,
	delayMix: .12,
	feedback: .25,
	verb: .42,
	verbDecay: .62,
	verbSize: .7,
	verbTone: .52,
	verbColor: .55,
	verbMachine: "hall",
	ready: false,
	setChannel: (id, partial) => set((s) => ({ channels: {
		...s.channels,
		[id]: {
			...s.channels[id],
			...partial
		}
	} })),
	setMaster: (partial) => set(partial),
	hydrate: () => {
		if (useDesk.getState().ready || typeof window === "undefined") return;
		set((s) => {
			try {
				const raw = localStorage.getItem(KEY$2);
				if (!raw) return { ready: true };
				const saved = JSON.parse(raw);
				const channels = fresh();
				const rows = { ...saved.channels ?? {} };
				if (!rows.loom && rows.prism) rows.loom = rows.prism;
				for (const id of VOICE_IDS) {
					const row = rows[id];
					if (!row) continue;
					channels[id] = {
						level: num$1(row.level, channels[id].level, 0, 1),
						pan: num$1(row.pan, channels[id].pan, -1, 1),
						mute: !!row.mute,
						send: num$1(row.send, channels[id].send, 0, 1),
						verb: num$1(row.verb, 0, 0, 1)
					};
				}
				return {
					channels,
					master: num$1(saved.master, s.master, 0, 1),
					drive: num$1(saved.drive, s.drive, 0, 1),
					delay: num$1(saved.delay, s.delay, .02, .9),
					delayMix: num$1(saved.delayMix, s.delayMix, 0, .8),
					feedback: num$1(saved.feedback, s.feedback, 0, .75),
					verb: num$1(saved.verb, s.verb, 0, 1),
					verbDecay: num$1(saved.verbDecay, s.verbDecay, 0, 1),
					verbSize: num$1(saved.verbSize, s.verbSize, 0, 1),
					verbTone: num$1(saved.verbTone, s.verbTone, 0, 1),
					verbColor: num$1(saved.verbColor, s.verbColor, 0, 1),
					verbMachine: machine(saved.verbMachine),
					ready: true
				};
			} catch {
				return { ready: true };
			}
		});
	}
}));
function persistDesk() {
	if (typeof window === "undefined") return;
	const s = useDesk.getState();
	if (!s.ready) return;
	localStorage.setItem(KEY$2, JSON.stringify({
		channels: s.channels,
		master: s.master,
		drive: s.drive,
		delay: s.delay,
		delayMix: s.delayMix,
		feedback: s.feedback,
		verb: s.verb,
		verbDecay: s.verbDecay,
		verbSize: s.verbSize,
		verbTone: s.verbTone,
		verbColor: s.verbColor,
		verbMachine: s.verbMachine
	}));
}
var WHITE = {
	KeyA: 0,
	KeyS: 2,
	KeyD: 4,
	KeyF: 5,
	KeyG: 7,
	KeyH: 9,
	KeyJ: 11,
	KeyK: 12,
	KeyL: 14,
	Semicolon: 16
};
var BLACK = {
	KeyW: 1,
	KeyE: 3,
	KeyT: 6,
	KeyY: 8,
	KeyU: 10,
	KeyO: 13,
	KeyP: 15
};
function empty() {
	return {
		held: [],
		sustained: []
	};
}
function sounding(hand, pedal) {
	if (!pedal) return hand.held;
	return [.../* @__PURE__ */ new Set([...hand.held, ...hand.sustained])];
}
function add(list, note) {
	return list.includes(note) ? list : [...list, note];
}
function drop(list, note) {
	return list.filter((item) => item !== note);
}
var usePlay = create((set, get) => ({
	latch: empty(),
	loom: empty(),
	pedal: false,
	bend: 0,
	octave: 3,
	target: "loom",
	keys: {},
	devices: [],
	midi: "idle",
	setTarget: (target) => set({ target }),
	noteOn: (target, note) => {
		set((s) => {
			const midi = Math.round(Math.min(127, Math.max(0, note)));
			const hand = s[target];
			return { [target]: {
				held: add(hand.held, midi),
				sustained: drop(hand.sustained, midi)
			} };
		});
		played();
	},
	noteOff: (target, note) => {
		set((s) => {
			const midi = Math.round(note);
			const hand = s[target];
			return { [target]: {
				held: drop(hand.held, midi),
				sustained: s.pedal ? add(hand.sustained, midi) : drop(hand.sustained, midi)
			} };
		});
		played();
	},
	setPedal: (on) => {
		set((s) => ({
			pedal: on,
			latch: on ? s.latch : {
				held: s.latch.held,
				sustained: []
			},
			loom: on ? s.loom : {
				held: s.loom.held,
				sustained: []
			}
		}));
		played();
	},
	setBend: (bend) => {
		set({ bend: Math.min(2, Math.max(-2, bend)) });
		played();
	},
	shiftOctave: (dir) => set((s) => ({ octave: Math.min(7, Math.max(0, s.octave + dir)) })),
	pressKey: (code, target) => {
		if (code === "KeyZ") {
			get().shiftOctave(-1);
			return null;
		}
		if (code === "KeyX") {
			get().shiftOctave(1);
			return null;
		}
		const semi = WHITE[code] ?? BLACK[code];
		if (semi === void 0) return null;
		const note = 12 * (get().octave + 1) + semi;
		if (get().keys[code] === note) return note;
		set((s) => ({ keys: {
			...s.keys,
			[code]: note
		} }));
		get().noteOn(target, note);
		return note;
	},
	releaseKey: (code, target) => {
		const note = get().keys[code];
		if (note === void 0) return;
		set((s) => {
			const keys = { ...s.keys };
			delete keys[code];
			return { keys };
		});
		get().noteOff(target, note);
	},
	releaseKeys: (target) => {
		const notes = Object.values(get().keys);
		set({ keys: {} });
		for (const note of notes) get().noteOff(target, note);
	},
	setMidi: (midi, devices) => set({
		midi,
		devices: devices ?? get().devices
	})
}));
function notesFor(target) {
	const s = usePlay.getState();
	return sounding(s[target], s.pedal);
}
function pianoSemi(code) {
	return WHITE[code] ?? BLACK[code];
}
var played = () => {};
function onPlayed(fn) {
	played = fn;
}
var midiBound = false;
async function openMidi() {
	if (midiBound || typeof navigator === "undefined") return;
	if (!navigator.requestMIDIAccess) {
		usePlay.getState().setMidi("missing");
		return;
	}
	try {
		const midi = await navigator.requestMIDIAccess();
		midiBound = true;
		const listen = () => {
			const names = [];
			midi.inputs.forEach((input) => {
				names.push(input.name || "MIDI");
				input.onmidimessage = (event) => {
					const data = event.data;
					if (!data || data.length < 2) return;
					const cmd = data[0] & 240;
					const note = data[1];
					const vel = data.length > 2 ? data[2] : 0;
					const target = usePlay.getState().target;
					if (cmd === 144 && vel > 0) usePlay.getState().noteOn(target, note);
					else if (cmd === 128 || cmd === 144 && vel === 0) usePlay.getState().noteOff(target, note);
					else if (cmd === 176 && note === 64) usePlay.getState().setPedal(vel >= 64);
					else if (cmd === 224 && data.length > 2) {
						const value = (data[2] << 7 | data[1]) - 8192;
						usePlay.getState().setBend(value / 8192 * 2);
					}
				};
			});
			usePlay.getState().setMidi(names.length ? "open" : "missing", names);
		};
		listen();
		midi.onstatechange = listen;
	} catch {
		midiBound = false;
		usePlay.getState().setMidi("blocked");
	}
}
/** Module outputs you can patch into the desk reverb. */
var AUDIO_FROMS = [
	{
		id: "undertone",
		label: "Undertone",
		hint: "Undertone’s VCA."
	},
	{
		id: "latch",
		label: "Latch",
		hint: "Latch’s VCA, after its filter and envelope."
	},
	{
		id: "rivet",
		label: "Rivet",
		hint: "Rivet’s drum mix."
	},
	{
		id: "tread",
		label: "Tread",
		hint: "Tread’s dual drum voice."
	},
	{
		id: "maze",
		label: "Maze",
		hint: "Maze’s generative pair."
	},
	{
		id: "loom",
		label: "Loom",
		hint: "Loom’s paraphonic mix, after the shared filter."
	}
];
var AUDIO_TOS = [{
	id: "desk",
	label: "Desk verb",
	hint: "Into Desk’s reverb. Mix, decay, and the room are on Desk. Mute the dry channel if you want only the wash."
}];
var CLOCK_FROMS = [
	{
		id: "16",
		label: "16th",
		hint: "One pulse per sequencer step at Ratchet’s tempo."
	},
	{
		id: "8",
		label: "8th",
		hint: "Half as fast as the 16th clock. Steps last twice as long."
	},
	{
		id: "4",
		label: "Quarter",
		hint: "A pulse every quarter note."
	},
	{
		id: "2",
		label: "Half",
		hint: "A pulse every half note. Slow patterns, long drones between steps."
	}
];
var CLOCK_TOS = [
	{
		id: "undertone",
		label: "Undertone",
		hint: "Steps Undertone’s rhythm generators. No cable, no pulse."
	},
	{
		id: "rivet",
		label: "Rivet",
		hint: "Steps every Rivet voice. Length still lets a voice loop early."
	},
	{
		id: "latch",
		label: "Latch",
		hint: "Steps Latch’s sequence and arp. The keyboard still plays with no clock."
	},
	{
		id: "tread",
		label: "Tread",
		hint: "Steps Tread’s pitch and velocity rows."
	},
	{
		id: "maze",
		label: "Maze",
		hint: "Steps both Maze lanes. Lane B can still divide this clock."
	},
	{
		id: "loom",
		label: "Loom",
		hint: "Steps Loom’s 32-step sequence. Held keys play with no clock."
	}
];
var FROM = new Set(AUDIO_FROMS.map((item) => item.id));
var TO = new Set(AUDIO_TOS.map((item) => item.id));
var CLOCK_FROM = new Set(CLOCK_FROMS.map((item) => item.id));
var CLOCK_TO = new Set(CLOCK_TOS.map((item) => item.id));
function takeCables(value, from, to, limit, oneDest) {
	if (!Array.isArray(value)) return [];
	const cables = [];
	const seen = /* @__PURE__ */ new Set();
	const dests = /* @__PURE__ */ new Set();
	for (const raw of value) {
		if (!raw || typeof raw !== "object") continue;
		const row = raw;
		if (typeof row.from !== "string" || typeof row.to !== "string") continue;
		if (!from.has(row.from) || !to.has(row.to)) continue;
		const id = cableId(row.from, row.to);
		if (seen.has(id)) continue;
		if (oneDest && dests.has(row.to)) {
			const prev = cables.findIndex((cable) => cable.to === row.to);
			if (prev >= 0) cables.splice(prev, 1);
		}
		seen.add(id);
		dests.add(row.to);
		const amount = typeof row.amount === "number" && Number.isFinite(row.amount) ? row.amount : .65;
		cables.push({
			id,
			from: row.from,
			to: row.to,
			amount: Math.min(1, Math.max(0, amount))
		});
		if (cables.length >= limit) break;
	}
	return cables;
}
function cleanRoutes(value) {
	return takeCables(value, FROM, TO, 12, false);
}
function cleanClocks(value) {
	return takeCables(value, CLOCK_FROM, CLOCK_TO, 6, true);
}
function defaultClocks() {
	return VOICE_IDS.map((to) => ({
		id: cableId("16", to),
		from: "16",
		to,
		amount: 1
	}));
}
var useRoutes = create((set) => ({
	cables: [],
	clocks: defaultClocks(),
	setCables: (cables) => set({ cables: cleanRoutes(cables) }),
	setClocks: (clocks) => set({ clocks: cleanClocks(clocks) })
}));
function clockDivision(from) {
	if (from === "8") return 2;
	if (from === "4") return 4;
	if (from === "2") return 8;
	return 1;
}
function clockFor(id) {
	return useRoutes.getState().clocks.find((cable) => cable.to === id);
}
var KEYS = {
	latch: "latch-patch-v1",
	tread: "tread-patch-v1",
	maze: "maze-patch-v1",
	loom: "loom-patch-v1"
};
function row(pattern, length, fallback = 0) {
	const steps = Array.from({ length }, () => fallback);
	const gates = Array.from({ length }, () => false);
	for (let i = 0; i < length; i++) {
		const mark = pattern[i];
		gates[i] = mark === "x" || mark === "X";
		if (mark === "X") steps[i] = fallback + 12;
	}
	return {
		steps,
		gates
	};
}
function latchBass() {
	const { steps, gates } = row("x..x..x.x..x....", 32, 0);
	steps[0] = 0;
	steps[3] = 0;
	steps[6] = 7;
	steps[8] = 3;
	steps[11] = 10;
	return {
		volume: .75,
		wave: "saw",
		pw: .5,
		cutoff: .42,
		res: .28,
		egAmt: .45,
		attack: .004,
		decay: .22,
		sustain: false,
		lfoRate: .28,
		lfoWave: "triangle",
		glide: .35,
		clockDiv: 1,
		steps,
		gates,
		glides: Array.from({ length: 32 }, (_, i) => i === 11),
		cables: [{
			id: cableId("eg", "cut"),
			from: "eg",
			to: "cut",
			amount: .7
		}],
		arp: false,
		arpMode: "up",
		arpOct: 1,
		arpRate: 2,
		arpGate: .55
	};
}
function latchPulse() {
	const base = latchBass();
	base.wave = "pulse";
	base.pw = .3;
	base.clockDiv = 2;
	base.cutoff = .55;
	base.cables = [{
		id: cableId("lfo", "pw"),
		from: "lfo",
		to: "pw",
		amount: .55
	}, {
		id: cableId("eg", "cut"),
		from: "eg",
		to: "cut",
		amount: .4
	}];
	return base;
}
var LATCH_PRESETS = [{
	name: "Bass row",
	blurb: "A 32-step bass line. The envelope opens the filter.",
	patch: latchBass()
}, {
	name: "Pulse walk",
	blurb: "Pulse wave, slower steps, the LFO moves the width.",
	patch: latchPulse()
}];
function treadKit() {
	return {
		volume: .8,
		tune: 36,
		interval: .45,
		mix: .4,
		noise: .22,
		fm: .15,
		cutoff: .32,
		res: .4,
		vcoDecay: 90,
		vcoAmt: .55,
		vcfDecay: 220,
		vcfAmt: .6,
		vcaDecay: 140,
		pitches: [
			0,
			0,
			12,
			0,
			7,
			0,
			15,
			3
		],
		vels: [
			1,
			.35,
			.8,
			.3,
			.9,
			.25,
			.7,
			.4
		],
		cables: []
	};
}
function treadMetal() {
	const kit = treadKit();
	kit.tune = 48;
	kit.noise = .55;
	kit.fm = .45;
	kit.vcaDecay = 70;
	kit.pitches = [
		12,
		0,
		19,
		7,
		0,
		24,
		7,
		12
	];
	return kit;
}
var TREAD_PRESETS = [{
	name: "Thump",
	blurb: "Low dual oscillator, short pitch drop, velocity on every step.",
	patch: treadKit()
}, {
	name: "Metal",
	blurb: "Higher tune, more noise and FM.",
	patch: treadMetal()
}];
function mazeDrift() {
	return {
		volume: .7,
		tune: 45,
		lenA: 8,
		lenB: 5,
		divB: 2,
		corruptA: .04,
		corruptB: .18,
		spread: .35,
		mix: .55,
		fold: .4,
		cutoff: .46,
		egAmt: .35,
		decay: .28
	};
}
function mazeFold() {
	const patch = mazeDrift();
	patch.fold = .85;
	patch.corruptA = .22;
	patch.corruptB = .3;
	patch.cutoff = .6;
	return patch;
}
var MAZE_PRESETS = [{
	name: "Drift",
	blurb: "Two lanes of different lengths. Lane B corrupts faster.",
	patch: mazeDrift()
}, {
	name: "Folded",
	blurb: "The wavefolder is pushed and both lanes flip often.",
	patch: mazeFold()
}];
function loomDrift() {
	const gates = Array.from({ length: 32 }, (_, i) => i % 8 === 0);
	return {
		volume: .72,
		wave: "saw",
		pw: .5,
		root: 48,
		intervals: [
			7,
			12,
			19
		],
		spread: .35,
		cutoff: .34,
		res: .18,
		egAmt: .42,
		attack: .08,
		decay: .45,
		sustain: .8,
		release: 1.1,
		steps: Array.from({ length: 32 }, (_, i) => i % 16 === 0 ? 0 : i % 16 === 8 ? 7 : 0),
		gates
	};
}
function loomPulse() {
	const patch = loomDrift();
	patch.wave = "pulse";
	patch.pw = .32;
	patch.intervals = [
		3,
		10,
		15
	];
	patch.cutoff = .48;
	return patch;
}
var LOOM_PRESETS = [{
	name: "Fifths",
	blurb: "Four oscillators stacked in fifths. A slow filter. The sequence taps the root.",
	patch: loomDrift()
}, {
	name: "Pulse stack",
	blurb: "Pulse waves a minor third apart. A little more filter.",
	patch: loomPulse()
}];
function clone(value) {
	return JSON.parse(JSON.stringify(value));
}
function makeStore(key, initial, presets) {
	return create((set, get) => ({
		patch: clone(initial),
		presetName: presets[0]?.name ?? "",
		dirty: false,
		ready: false,
		update: (recipe) => set((s) => ({
			patch: recipe(s.patch),
			dirty: true
		})),
		loadPreset: (name) => set((s) => {
			const found = presets.find((item) => item.name === name);
			if (!found) return s;
			return {
				patch: clone(found.patch),
				presetName: name,
				dirty: false
			};
		}),
		hydrate: () => {
			if (get().ready || typeof window === "undefined") return;
			set((s) => {
				try {
					const raw = localStorage.getItem(key);
					if (!raw) return { ready: true };
					const saved = JSON.parse(raw);
					if (!saved.patch) return { ready: true };
					return {
						patch: {
							...clone(initial),
							...saved.patch
						},
						presetName: presets.some((item) => item.name === saved.presetName) ? saved.presetName : s.presetName,
						dirty: !!saved.dirty,
						ready: true
					};
				} catch {
					return { ready: true };
				}
			});
		}
	}));
}
var useLatch = makeStore(KEYS.latch, latchBass(), LATCH_PRESETS);
var useTread = makeStore(KEYS.tread, treadKit(), TREAD_PRESETS);
var useMaze = makeStore(KEYS.maze, mazeDrift(), MAZE_PRESETS);
var useLoom = makeStore(KEYS.loom, loomDrift(), LOOM_PRESETS);
function persistVoice(key, read) {
	if (typeof window === "undefined") return;
	const s = read();
	if (!s.ready) return;
	localStorage.setItem(KEYS[key], JSON.stringify({
		patch: s.patch,
		presetName: s.presetName,
		dirty: s.dirty
	}));
}
var FILES = {
	undertone: "/undertone-processor.js",
	rivet: "/rivet-processor.js",
	latch: "/latch-processor.js",
	tread: "/tread-processor.js",
	maze: "/maze-processor.js",
	loom: "/loom-processor.js"
};
function undertonePatch() {
	const patch = useSynth.getState().patch;
	return {
		...patch,
		intervals: [...scaleById(patch.scale).intervals]
	};
}
function driveCurve(amount) {
	const n = 256;
	const curve = new Float32Array(n);
	const k = 1 + amount * 14;
	for (let i = 0; i < n; i++) {
		const x = i / 255 * 2 - 1;
		curve[i] = Math.tanh(x * k);
	}
	return curve;
}
var BenchHost = class {
	ctx = null;
	nodes = /* @__PURE__ */ new Map();
	gains = /* @__PURE__ */ new Map();
	pans = /* @__PURE__ */ new Map();
	sends = /* @__PURE__ */ new Map();
	verbs = /* @__PURE__ */ new Map();
	routeGains = /* @__PURE__ */ new Map();
	dry = /* @__PURE__ */ new Map();
	verbNode = null;
	verbReturn = null;
	master = null;
	shaper = null;
	delay = null;
	delayMix = null;
	feedback = null;
	bound = false;
	booting = null;
	strikes = /* @__PURE__ */ new Set();
	frameNow() {
		if (!this.ctx) return 0;
		return Math.max(0, Math.round(this.ctx.currentTime * this.ctx.sampleRate));
	}
	hit(voice, accent = false, doubled = false) {
		const node = this.nodes.get("rivet");
		if (!node) return;
		const v = voice | 0;
		if (v < 0 || v > 9) return;
		node.port.postMessage({
			type: "hit",
			voice: v,
			accent: !!accent,
			double: !!doubled
		});
	}
	onStrike(fn) {
		this.strikes.add(fn);
		return () => {
			this.strikes.delete(fn);
		};
	}
	patchFor(id) {
		if (id === "undertone") return undertonePatch();
		if (id === "rivet") return useRivet.getState().kit;
		if (id === "latch") return useLatch.getState().patch;
		if (id === "tread") return useTread.getState().patch;
		if (id === "maze") return useMaze.getState().patch;
		return useLoom.getState().patch;
	}
	flush(id) {
		const node = this.nodes.get(id);
		if (!node) return;
		const clock = useClock.getState();
		const cable = clockFor(id);
		const play = usePlay.getState();
		const patch = {
			...this.patchFor(id),
			bpm: clock.bpm / clockDivision(cable?.from),
			playing: clock.playing && clock.armed[id] && !!cable,
			syncFrame: clock.startFrame
		};
		if (id === "latch") {
			const notes = notesFor("latch");
			patch.live = notes.length ? notes[notes.length - 1] : -1;
			patch.bend = play.bend;
		}
		if (id === "loom") {
			patch.notes = notesFor("loom").slice(0, 4);
			patch.bend = play.bend;
		}
		node.port.postMessage({
			type: "patch",
			patch
		});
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
			if (send) send.gain.value = strip.mute ? 0 : strip.send * .8;
			const verb = this.verbs.get(id);
			if (verb) verb.gain.value = strip.mute ? 0 : (strip.verb || 0) * .9;
		}
		if (this.master) this.master.gain.value = desk.master;
		if (this.shaper) this.shaper.curve = driveCurve(desk.drive);
		if (this.delay) this.delay.delayTime.value = desk.delay;
		if (this.delayMix) this.delayMix.gain.value = desk.delayMix;
		if (this.feedback) this.feedback.gain.value = desk.feedback;
		if (this.verbReturn) this.verbReturn.gain.value = desk.verb;
		if (this.verbNode) this.verbNode.port.postMessage({
			type: "patch",
			patch: {
				machine: desk.verbMachine,
				decay: desk.verbDecay,
				size: desk.verbSize,
				tone: desk.verbTone,
				color: desk.verbColor
			}
		});
	}
	applyRoutes() {
		if (!this.ctx) return;
		const cables = useRoutes.getState().cables;
		const now = this.ctx.currentTime;
		for (const [key, gain] of this.routeGains) {
			const hit = cables.find((cable) => `${cable.from}>${cable.to}` === key);
			const level = hit ? Math.min(1, Math.max(0, hit.amount)) * .85 : 0;
			gain.gain.setTargetAtTime(level, now, .02);
		}
	}
	bind() {
		if (this.bound) return;
		this.bound = true;
		useClock.subscribe(() => this.broadcast());
		useSynth.subscribe(() => this.flush("undertone"));
		useRivet.subscribe(() => this.flush("rivet"));
		useLatch.subscribe(() => this.flush("latch"));
		useTread.subscribe(() => this.flush("tread"));
		useMaze.subscribe(() => this.flush("maze"));
		useLoom.subscribe(() => this.flush("loom"));
		useDesk.subscribe(() => this.applyDesk());
		useRoutes.subscribe(() => {
			this.applyRoutes();
			this.broadcast();
		});
	}
	onMeter(id, data) {
		if (data?.type !== "meter" || !data.meter) return;
		if (id === "undertone") meter.push(data.meter);
		if (id === "rivet") rivetMeter.push(data.meter);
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
	async start() {
		const ctx = new AudioContext({ latencyHint: "interactive" });
		await ctx.resume();
		const prefix = previewPathPrefix(window.location.hostname, window.location.pathname) ?? "";
		for (const id of VOICE_IDS) await ctx.audioWorklet.addModule(`${prefix}${FILES[id]}`);
		await ctx.audioWorklet.addModule(`${prefix}/reverb-processor.js`);
		const sum = ctx.createGain();
		const shaper = ctx.createWaveShaper();
		const master = ctx.createGain();
		const delay = ctx.createDelay(1.2);
		const delayMix = ctx.createGain();
		const feedback = ctx.createGain();
		const verbBus = ctx.createGain();
		const verb = new AudioWorkletNode(ctx, "reverb", {
			numberOfInputs: 1,
			numberOfOutputs: 1,
			outputChannelCount: [2]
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
				numberOfInputs: 0,
				numberOfOutputs: 1,
				outputChannelCount: [2]
			});
			node.port.onmessage = (event) => {
				const data = event.data;
				if (!data) return;
				if (data.type === "meter") this.onMeter(id, data);
				else if (id === "rivet" && data.type === "struck" && typeof data.voice === "number") {
					const step = typeof data.step === "number" ? data.step : -1;
					for (const fn of this.strikes) fn(data.voice, step, !!data.accent, !!data.double);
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
			const tap = ctx.createGain();
			gain.connect(tap);
			const route = ctx.createGain();
			route.gain.value = 0;
			tap.connect(route);
			route.connect(verbBus);
			this.routeGains.set(`${id}>desk`, route);
		}
		this.ctx = ctx;
		this.master = master;
		this.shaper = shaper;
		this.delay = delay;
		this.delayMix = delayMix;
		this.feedback = feedback;
		this.verbNode = verb;
		this.verbReturn = verbReturn;
		this.bind();
		this.broadcast();
		this.applyDesk();
		this.applyRoutes();
	}
};
var host = new BenchHost();
onPlayed(() => {
	if (!host.ctx) host.boot();
	else host.broadcast();
});
function boot() {
	return host.boot();
}
var KEY$1 = "bench-machine-v2";
var useBench = create((set) => ({
	machine: "undertone",
	booted: false,
	setMachine: (machine) => {
		set({ machine });
		if (typeof window !== "undefined") localStorage.setItem(KEY$1, machine);
	},
	hydrate: () => {
		if (useBench.getState().booted || typeof window === "undefined") return;
		const raw = localStorage.getItem(KEY$1);
		const named = raw === "prism" ? "loom" : raw;
		set({
			machine: named && MODULE_IDS.includes(named) ? named : useBench.getState().machine,
			booted: true
		});
	}
}));
var KEY = "bench-session-v1";
var LIB = "bench-experiments-v1";
var MAX_EXPERIMENTS = 16;
var LEGACY = [
	"undertone-patch-v1",
	"rivet-kit-v1",
	"latch-patch-v1",
	"tread-patch-v1",
	"maze-patch-v1",
	"loom-patch-v1",
	"prism-patch-v1",
	"bench-desk-v1",
	"bench-clock-v2",
	"bench-machine-v2"
];
var useSession = create(() => ({
	restored: false,
	kept: false
}));
var useLibrary = create(() => ({
	items: [],
	note: ""
}));
var bound = false;
var dirty = false;
var timer = 0;
function num(value, min, max, fallback) {
	const n = typeof value === "number" ? value : Number(value);
	if (!Number.isFinite(n)) return fallback;
	return Math.min(max, Math.max(min, n));
}
function merge(base, saved) {
	const next = JSON.parse(JSON.stringify(base));
	if (!saved || typeof saved !== "object") return next;
	for (const [key, value] of Object.entries(saved)) {
		if (value === void 0 || value === null) continue;
		next[key] = value;
	}
	return next;
}
function named(list, saved, fallback) {
	return typeof saved === "string" && list.some((item) => item.name === saved) ? saved : fallback;
}
function cleanCables(value) {
	if (!Array.isArray(value)) return [];
	const cables = [];
	for (const raw of value) {
		if (!raw || typeof raw !== "object") continue;
		const row = raw;
		if (typeof row.from !== "string" || typeof row.to !== "string") continue;
		cables.push({
			id: typeof row.id === "string" ? row.id : `${row.from}>${row.to}`,
			from: row.from,
			to: row.to,
			amount: num(row.amount, -1, 1, .65)
		});
		if (cables.length >= 12) break;
	}
	return cables;
}
function numList(value, length, fallback, min, max) {
	if (!Array.isArray(value) || value.length !== length) return fallback.slice();
	return value.map((item, index) => num(item, min, max, fallback[index] ?? 0));
}
function boolList(value, length, fallback) {
	if (!Array.isArray(value) || value.length !== length) return fallback.slice();
	return value.map(Boolean);
}
function latchPatch(saved) {
	const base = latchBass();
	const patch = merge(base, saved);
	patch.volume = num(patch.volume, 0, 1, base.volume);
	patch.pw = num(patch.pw, .08, .92, base.pw);
	patch.cutoff = num(patch.cutoff, 0, 1, base.cutoff);
	patch.res = num(patch.res, 0, .9, base.res);
	patch.egAmt = num(patch.egAmt, 0, 1, base.egAmt);
	patch.attack = num(patch.attack, .001, .4, base.attack);
	patch.decay = num(patch.decay, .02, 1.5, base.decay);
	patch.lfoRate = num(patch.lfoRate, 0, 1, base.lfoRate);
	patch.glide = num(patch.glide, 0, 1, base.glide);
	patch.wave = patch.wave === "pulse" ? "pulse" : "saw";
	patch.lfoWave = patch.lfoWave === "square" ? "square" : "triangle";
	patch.clockDiv = patch.clockDiv === 2 || patch.clockDiv === 4 ? patch.clockDiv : 1;
	patch.sustain = !!patch.sustain;
	patch.steps = numList(patch.steps, 32, base.steps, 0, 36);
	patch.gates = boolList(patch.gates, 32, base.gates);
	patch.glides = boolList(patch.glides, 32, base.glides);
	patch.cables = cleanCables(patch.cables);
	patch.arp = !!patch.arp;
	patch.arpMode = [
		"up",
		"down",
		"updown",
		"order",
		"converge",
		"random"
	].includes(patch.arpMode) ? patch.arpMode : "up";
	patch.arpOct = patch.arpOct === 2 || patch.arpOct === 3 ? patch.arpOct : 1;
	patch.arpRate = patch.arpRate === 1 || patch.arpRate === 4 || patch.arpRate === 8 ? patch.arpRate : 2;
	patch.arpGate = num(patch.arpGate, .08, .98, base.arpGate);
	return patch;
}
function treadPatch(saved) {
	const base = treadKit();
	const patch = merge(base, saved);
	patch.volume = num(patch.volume, 0, 1, base.volume);
	patch.tune = num(patch.tune, 24, 72, base.tune);
	patch.interval = num(patch.interval, 0, 1, base.interval);
	patch.mix = num(patch.mix, 0, 1, base.mix);
	patch.noise = num(patch.noise, 0, 1, base.noise);
	patch.fm = num(patch.fm, 0, 1, base.fm);
	patch.cutoff = num(patch.cutoff, 0, 1, base.cutoff);
	patch.res = num(patch.res, 0, 1, base.res);
	patch.vcoDecay = num(patch.vcoDecay, 20, 600, base.vcoDecay);
	patch.vcoAmt = num(patch.vcoAmt, 0, 1, base.vcoAmt);
	patch.vcfDecay = num(patch.vcfDecay, 20, 800, base.vcfDecay);
	patch.vcfAmt = num(patch.vcfAmt, 0, 1, base.vcfAmt);
	patch.vcaDecay = num(patch.vcaDecay, 20, 800, base.vcaDecay);
	patch.pitches = numList(patch.pitches, 8, base.pitches, 0, 36);
	patch.vels = numList(patch.vels, 8, base.vels, 0, 1);
	patch.cables = cleanCables(patch.cables);
	return patch;
}
function mazePatch(saved) {
	const base = mazeDrift();
	const patch = merge(base, saved);
	patch.volume = num(patch.volume, 0, 1, base.volume);
	patch.tune = num(patch.tune, 24, 72, base.tune);
	patch.lenA = Math.round(num(patch.lenA, 1, 16, base.lenA));
	patch.lenB = Math.round(num(patch.lenB, 1, 16, base.lenB));
	patch.divB = Math.round(num(patch.divB, 1, 4, base.divB));
	patch.corruptA = num(patch.corruptA, 0, 1, base.corruptA);
	patch.corruptB = num(patch.corruptB, 0, 1, base.corruptB);
	patch.spread = num(patch.spread, 0, 1, base.spread);
	patch.mix = num(patch.mix, 0, 1, base.mix);
	patch.fold = num(patch.fold, 0, 1, base.fold);
	patch.cutoff = num(patch.cutoff, 0, 1, base.cutoff);
	patch.egAmt = num(patch.egAmt, 0, 1, base.egAmt);
	patch.decay = num(patch.decay, .02, 1.2, base.decay);
	return patch;
}
function loomPatch(saved) {
	const base = loomDrift();
	const patch = merge(base, saved);
	patch.volume = num(patch.volume, 0, 1, base.volume);
	patch.root = Math.round(num(patch.root, 36, 84, base.root));
	patch.spread = num(patch.spread, 0, 1, base.spread);
	patch.pw = num(patch.pw, .08, .92, base.pw);
	patch.cutoff = num(patch.cutoff, 0, 1, base.cutoff);
	patch.res = num(patch.res, 0, 1, base.res);
	patch.egAmt = num(patch.egAmt, 0, 1, base.egAmt);
	patch.attack = num(patch.attack, .001, 2, base.attack);
	patch.decay = num(patch.decay, .02, 2, base.decay);
	patch.sustain = num(patch.sustain, 0, 1, base.sustain);
	patch.release = num(patch.release, .02, 4, base.release);
	patch.wave = patch.wave === "pulse" ? "pulse" : "saw";
	patch.intervals = numList(patch.intervals, 3, base.intervals, 0, 24);
	patch.steps = numList(patch.steps, 32, base.steps, 0, 36);
	patch.gates = boolList(patch.gates, 32, base.gates);
	return patch;
}
function blankArmed() {
	return {
		undertone: false,
		rivet: false,
		latch: false,
		tread: false,
		maze: false,
		loom: false
	};
}
function armedFrom(saved) {
	const armed = blankArmed();
	if (!saved || typeof saved !== "object") return armed;
	const row = saved;
	for (const id of VOICE_IDS) if (id in row) armed[id] = !!row[id];
	else if (id === "loom") armed.loom = !!row.prism;
	return armed;
}
function isModule(value) {
	return typeof value === "string" && MODULE_IDS.includes(value);
}
function seal() {
	if (!useSynth.getState().ready) useSynth.setState({ ready: true });
	if (!useRivet.getState().ready) useRivet.setState({ ready: true });
	if (!useLatch.getState().ready) useLatch.setState({ ready: true });
	if (!useTread.getState().ready) useTread.setState({ ready: true });
	if (!useMaze.getState().ready) useMaze.setState({ ready: true });
	if (!useLoom.getState().ready) useLoom.setState({ ready: true });
	if (!useClock.getState().ready) useClock.setState({ ready: true });
	if (!useDesk.getState().ready) useDesk.setState({ ready: true });
	if (!useBench.getState().booted) useBench.setState({ booted: true });
}
function deskFrom(saved) {
	const current = useDesk.getState();
	const channels = { ...current.channels };
	const savedChannels = saved?.channels ?? {};
	if (!savedChannels.loom && savedChannels.prism) savedChannels.loom = savedChannels.prism;
	for (const id of VOICE_IDS) {
		const row = savedChannels[id];
		if (!row) continue;
		channels[id] = {
			level: num(row.level, 0, 1, channels[id].level),
			pan: num(row.pan, -1, 1, channels[id].pan),
			mute: !!row.mute,
			send: num(row.send, 0, 1, channels[id].send),
			verb: num(row.verb, 0, 1, channels[id].verb ?? 0)
		};
	}
	useDesk.setState({
		channels,
		master: num(saved?.master, 0, 1, current.master),
		drive: num(saved?.drive, 0, 1, current.drive),
		delay: num(saved?.delay, .02, .9, current.delay),
		delayMix: num(saved?.delayMix, 0, .8, current.delayMix),
		feedback: num(saved?.feedback, 0, .75, current.feedback),
		verb: num(saved?.verb, 0, 1, current.verb),
		verbDecay: num(saved?.verbDecay, 0, 1, current.verbDecay),
		verbSize: num(saved?.verbSize, 0, 1, current.verbSize),
		verbTone: num(saved?.verbTone, 0, 1, current.verbTone),
		verbColor: num(saved?.verbColor, 0, 1, current.verbColor),
		verbMachine: VERB_MACHINES.some((item) => item.id === saved?.verbMachine) ? saved.verbMachine : current.verbMachine,
		ready: true
	});
}
function apply(snap) {
	const requested = snap.machine === "prism" ? "loom" : snap.machine;
	const machine = isModule(requested) ? requested : useBench.getState().machine;
	useBench.setState({
		machine,
		booted: true
	});
	useClock.setState({
		bpm: Math.round(num(snap.clock?.bpm, 40, 240, useClock.getState().bpm)),
		armed: armedFrom(snap.clock?.armed),
		playing: false,
		ready: true
	});
	deskFrom(snap.desk);
	useSynth.setState({
		patch: sanitizePatch(snap.undertone?.patch),
		presetName: named(PRESETS, snap.undertone?.presetName, useSynth.getState().presetName),
		dirty: !!snap.undertone?.dirty,
		ready: true
	});
	const rivet = useRivet.getState();
	useRivet.setState({
		kit: sanitizeKit(snap.rivet?.kit),
		presetName: named(KITS, snap.rivet?.presetName, rivet.presetName),
		dirty: !!snap.rivet?.dirty,
		selected: Math.round(num(snap.rivet?.selected, 0, 9, rivet.selected)),
		writeMode: snap.rivet?.writeMode === "accent" ? "accent" : snap.rivet?.writeMode === "double" ? "double" : "step",
		ready: true
	});
	useLatch.setState({
		patch: latchPatch(snap.latch?.patch),
		presetName: named(LATCH_PRESETS, snap.latch?.presetName, useLatch.getState().presetName),
		dirty: !!snap.latch?.dirty,
		ready: true
	});
	useTread.setState({
		patch: treadPatch(snap.tread?.patch),
		presetName: named(TREAD_PRESETS, snap.tread?.presetName, useTread.getState().presetName),
		dirty: !!snap.tread?.dirty,
		ready: true
	});
	useMaze.setState({
		patch: mazePatch(snap.maze?.patch),
		presetName: named(MAZE_PRESETS, snap.maze?.presetName, useMaze.getState().presetName),
		dirty: !!snap.maze?.dirty,
		ready: true
	});
	useLoom.setState({
		patch: loomPatch(snap.loom?.patch),
		presetName: named(LOOM_PRESETS, snap.loom?.presetName, useLoom.getState().presetName),
		dirty: !!snap.loom?.dirty,
		ready: true
	});
	useRoutes.getState().setCables(cleanRoutes(snap.routes));
	useRoutes.getState().setClocks(snap.clocks === void 0 ? defaultClocks() : cleanClocks(snap.clocks));
}
function capture() {
	const clock = useClock.getState();
	const desk = useDesk.getState();
	const synth = useSynth.getState();
	const rivet = useRivet.getState();
	const latch = useLatch.getState();
	const tread = useTread.getState();
	const maze = useMaze.getState();
	const loom = useLoom.getState();
	return {
		v: 1,
		machine: useBench.getState().machine,
		clock: {
			bpm: clock.bpm,
			armed: clock.armed
		},
		desk: {
			channels: desk.channels,
			master: desk.master,
			drive: desk.drive,
			delay: desk.delay,
			delayMix: desk.delayMix,
			feedback: desk.feedback,
			verb: desk.verb,
			verbDecay: desk.verbDecay,
			verbSize: desk.verbSize,
			verbTone: desk.verbTone,
			verbColor: desk.verbColor,
			verbMachine: desk.verbMachine
		},
		routes: useRoutes.getState().cables,
		clocks: useRoutes.getState().clocks,
		undertone: {
			patch: {
				...synth.patch,
				playing: false
			},
			presetName: synth.presetName,
			dirty: synth.dirty
		},
		rivet: {
			kit: {
				...rivet.kit,
				playing: false
			},
			presetName: rivet.presetName,
			dirty: rivet.dirty,
			selected: rivet.selected,
			writeMode: rivet.writeMode
		},
		latch: {
			patch: latch.patch,
			presetName: latch.presetName,
			dirty: latch.dirty
		},
		tread: {
			patch: tread.patch,
			presetName: tread.presetName,
			dirty: tread.dirty
		},
		maze: {
			patch: maze.patch,
			presetName: maze.presetName,
			dirty: maze.dirty
		},
		loom: {
			patch: loom.patch,
			presetName: loom.presetName,
			dirty: loom.dirty
		}
	};
}
function write() {
	if (typeof window === "undefined") return;
	try {
		localStorage.setItem(KEY, JSON.stringify(capture()));
		persistSynth();
		persistRivet();
		persistClock();
		persistDesk();
		persistVoice("latch", () => useLatch.getState());
		persistVoice("tread", () => useTread.getState());
		persistVoice("maze", () => useMaze.getState());
		persistVoice("loom", () => useLoom.getState());
		localStorage.setItem("bench-machine-v2", useBench.getState().machine);
	} catch {}
}
function flushNow() {
	if (!dirty) return;
	window.clearTimeout(timer);
	dirty = false;
	write();
	useSession.setState({ kept: true });
}
function schedule() {
	dirty = true;
	window.clearTimeout(timer);
	timer = window.setTimeout(flushNow, 80);
}
function legacy() {
	useSynth.getState().hydrate();
	useRivet.getState().hydrate();
	useLatch.getState().hydrate();
	useTread.getState().hydrate();
	useMaze.getState().hydrate();
	useLoom.getState().hydrate();
	useClock.getState().hydrate();
	useDesk.getState().hydrate();
	useBench.getState().hydrate();
	if (!localStorage.getItem("bench-clock-v2") && localStorage.getItem("undertone-patch-v1")) {
		const bpm = useSynth.getState().patch.bpm;
		if (typeof bpm === "number") useClock.setState({ bpm: Math.round(num(bpm, 40, 240, 108)) });
	}
	seal();
}
function restoreAll() {
	let raw = null;
	try {
		raw = localStorage.getItem(KEY);
		if (raw) {
			const snap = JSON.parse(raw);
			if (snap && snap.v === 1) {
				apply(snap);
				seal();
				return "session";
			}
		}
	} catch {
		raw = null;
	}
	const hadLegacy = LEGACY.some((key) => localStorage.getItem(key));
	legacy();
	if (hadLegacy) {
		dirty = true;
		flushNow();
	}
	return hadLegacy ? "legacy" : "fresh";
}
function cleanName(raw) {
	return raw.replace(/[\u0000-\u001f]/g, "").trim().replace(/\s+/g, " ").slice(0, 40);
}
function unusedName(items) {
	const names = new Set(items.map((item) => item.name.toLowerCase()));
	for (let n = 1; n < 100; n++) {
		const label = `Experiment ${n}`;
		if (!names.has(label.toLowerCase())) return label;
	}
	return `Experiment ${items.length + 1}`;
}
function loadLibrary() {
	if (typeof window === "undefined") return;
	try {
		const raw = localStorage.getItem(LIB);
		if (!raw) return;
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return;
		const items = [];
		for (const row of parsed) {
			if (!row || typeof row !== "object") continue;
			const rec = row;
			if (typeof rec.id !== "string" || typeof rec.name !== "string" || !rec.snap || rec.snap.v !== 1) continue;
			items.push({
				id: rec.id,
				name: rec.name.slice(0, 40),
				at: typeof rec.at === "number" ? rec.at : 0,
				snap: rec.snap
			});
			if (items.length >= MAX_EXPERIMENTS) break;
		}
		if (items.length) useLibrary.setState({ items });
	} catch {}
}
function writeLibrary(items) {
	localStorage.setItem(LIB, JSON.stringify(items));
}
function saveExperiment(name) {
	if (typeof window === "undefined") return;
	const items = useLibrary.getState().items;
	const label = cleanName(name) || unusedName(items);
	const snap = JSON.parse(JSON.stringify(capture()));
	const existing = items.find((item) => item.name.toLowerCase() === label.toLowerCase());
	let next;
	let note;
	if (existing) {
		next = [{
			...existing,
			name: label,
			at: Date.now(),
			snap
		}, ...items.filter((item) => item.id !== existing.id)];
		note = `Replaced ${label}.`;
	} else if (items.length >= MAX_EXPERIMENTS) {
		useLibrary.setState({ note: "Sixteen experiments is the shelf. Remove one to save another." });
		return;
	} else {
		next = [{
			id: `e${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
			name: label,
			at: Date.now(),
			snap
		}, ...items];
		note = `Saved ${label}.`;
	}
	try {
		writeLibrary(next);
	} catch {
		useLibrary.setState({ note: "This device couldn't store another experiment." });
		return;
	}
	useLibrary.setState({
		items: next,
		note
	});
}
function recallExperiment(id) {
	const item = useLibrary.getState().items.find((entry) => entry.id === id);
	if (!item || item.snap?.v !== 1) return;
	apply(item.snap);
	dirty = true;
	flushNow();
	useLibrary.setState({ note: `Brought back ${item.name}. The clock is stopped.` });
}
function removeExperiment(id) {
	const items = useLibrary.getState().items.filter((entry) => entry.id !== id);
	try {
		writeLibrary(items);
	} catch {
		useLibrary.setState({ note: "Couldn't remove that experiment from this device." });
		return;
	}
	useLibrary.setState({
		items,
		note: "Removed."
	});
}
function bindSession() {
	if (typeof window === "undefined" || bound) return;
	bound = true;
	if (restoreAll() !== "fresh") useSession.setState({ restored: true });
	loadLibrary();
	useSynth.subscribe(schedule);
	useRivet.subscribe(schedule);
	useLatch.subscribe(schedule);
	useTread.subscribe(schedule);
	useMaze.subscribe(schedule);
	useLoom.subscribe(schedule);
	useClock.subscribe(schedule);
	useDesk.subscribe(schedule);
	useRoutes.subscribe(schedule);
	useBench.subscribe(schedule);
	window.addEventListener("pagehide", flushNow);
	window.addEventListener("beforeunload", flushNow);
	document.addEventListener("visibilitychange", () => {
		if (document.visibilityState === "hidden") flushNow();
	});
}
function Experiments() {
	const items = useLibrary((s) => s.items);
	const note = useLibrary((s) => s.note);
	const [name, setName] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "plate p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-lg tracking-widest text-fg uppercase",
				children: "Experiments"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm leading-relaxed text-muted",
				children: "Save every module together — patterns, knobs, cables, tempo, and the desk — then come back to that experiment. The bench still keeps the last thing you were doing. Recall stops the clock."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-3 flex gap-2",
				onSubmit: (event) => {
					event.preventDefault();
					saveExperiment(name);
					setName("");
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Experiment name"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "field",
						value: name,
						maxLength: 40,
						placeholder: "Name this experiment",
						autoComplete: "off",
						onChange: (event) => setName(event.target.value)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "h-11 shrink-0 rounded-sm border border-line bg-inset px-4 font-display text-sm tracking-widest text-fg uppercase",
					children: "Save"
				})]
			}),
			note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				"aria-live": "polite",
				children: note
			}) : null,
			items.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 flex flex-col gap-1",
				children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-11 min-w-0 flex-1 truncate rounded-sm border border-line bg-inset px-3 text-left font-display text-sm tracking-widest text-fg uppercase",
						"aria-label": `Recall ${item.name}`,
						onClick: () => recallExperiment(item.id),
						children: item.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-11 shrink-0 rounded-sm border border-line bg-inset px-3 font-display text-sm tracking-widest text-fg uppercase",
						"aria-label": `Remove ${item.name}`,
						onClick: () => removeExperiment(item.id),
						children: "Remove"
					})]
				}, item.id))
			}) : null
		]
	});
}
function cn$7(...parts) {
	return parts.filter(Boolean).join(" ");
}
function Frame({ module, children }) {
	const meta = moduleMeta(module);
	const playing = useClock((s) => s.playing);
	const armed = useClock((s) => s.armed);
	const restored = useSession((s) => s.restored);
	const kept = useSession((s) => s.kept);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useLayoutEffect)(() => {
		bindSession();
	}, []);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			if (event.code !== "Space" || module === "rivet") return;
			const target = event.target;
			const tag = target?.tagName;
			if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || tag === "BUTTON") return;
			if (target?.getAttribute("role") === "slider") return;
			event.preventDefault();
			togglePlay();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [module]);
	async function togglePlay() {
		if (busy) return;
		setBusy(true);
		setError(null);
		try {
			await host.boot();
			const clock = useClock.getState();
			if (!clock.playing) {
				if (isVoice(module) && !clock.armed[module] && !Object.values(clock.armed).some(Boolean)) useClock.getState().arm(module, true);
				useClock.getState().setPlaying(true, host.frameNow());
			} else useClock.getState().setPlaying(false, clock.startFrame);
			host.broadcast();
		} catch (err) {
			setError(err instanceof Error ? err.message : "Audio failed to start");
		} finally {
			setBusy(false);
		}
	}
	function toggleRun() {
		if (!isVoice(module)) return;
		const on = !useClock.getState().armed[module];
		useClock.getState().arm(module, on);
		if (on && useClock.getState().playing) host.broadcast();
	}
	const thisArmed = isVoice(module) ? armed[module] : true;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: cn$7("min-h-dvh bg-bg px-2 py-2 pb-8 text-fg xl:px-4 xl:py-4", meta.cable),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "faceplate faceplate-wide mx-auto flex w-full max-w-5xl flex-col gap-3 px-3 py-4 xl:px-5 xl:py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-1 overflow-x-auto",
					role: "tablist",
					"aria-label": "Modules",
					children: MODULES.map((item) => {
						const on = item.id === "desk" || item.id === "ratchet" ? true : armed[item.id];
						const selected = module === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "tab",
							"aria-selected": selected,
							className: cn$7("inline-flex h-11 shrink-0 items-center gap-2 rounded-sm border px-3 font-display text-sm tracking-widest uppercase", item.cable, selected ? "btn-on" : "border-line bg-inset text-fg"),
							onClick: () => useBench.getState().setMachine(item.id),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cn$7("led", on && !selected && playing && "led-run", on && !selected && !playing && "led-on", selected && on && "bg-chassis"),
								"aria-hidden": true
							}), item.short]
						}, item.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "plate p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: cn$7("flex h-14 w-full items-center justify-center gap-2 rounded-sm border font-display text-lg tracking-widest uppercase", playing ? "btn-on" : "border-line bg-inset text-fg"),
							onClick: () => void togglePlay(),
							disabled: busy,
							children: [playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, {
								size: 16,
								"aria-hidden": true
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
								size: 18,
								"aria-hidden": true
							}), busy ? "Powering" : playing ? "Stop" : "Play"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 flex flex-wrap items-end gap-4",
							children: isVoice(module) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": thisArmed,
								className: cn$7("h-11 rounded-sm border px-4 font-display text-sm tracking-widest uppercase", thisArmed ? "btn-on" : "border-line bg-inset text-fg"),
								onClick: toggleRun,
								children: [
									meta.label,
									" ",
									thisArmed ? "on" : "off"
								]
							}) : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-sm leading-relaxed text-muted",
							children: [
								"Play runs the transport. Tempo and the clocks that step each module are on Ratchet. Turning a module off stops only that sequencer. Latch and Loom keyboards still play. Mute on Desk silences a channel. Switching panels does not stop the others. ",
								restored ? "Picked up where you left off. " : "",
								"Knobs, cables, and patterns stay on this device",
								kept ? " — kept." : "."
							]
						}),
						error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-spice",
							children: error
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Experiments, {}),
				children
			]
		})
	});
}
var WHITES = [
	0,
	2,
	4,
	5,
	7,
	9,
	11,
	12,
	14,
	16
];
var BLACKS = [
	{
		semi: 1,
		left: "7%"
	},
	{
		semi: 3,
		left: "17%"
	},
	{
		semi: 6,
		left: "37%"
	},
	{
		semi: 8,
		left: "47%"
	},
	{
		semi: 10,
		left: "57%"
	},
	{
		semi: 13,
		left: "77%"
	},
	{
		semi: 15,
		left: "87%"
	}
];
function cn$6(...parts) {
	return parts.filter(Boolean).join(" ");
}
function KeysListen({ target }) {
	(0, import_react.useEffect)(() => {
		if (target) {
			usePlay.getState().setTarget(target);
			openMidi();
		}
		if (!target) return;
		const down = (event) => {
			const tag = event.target?.tagName;
			if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
			if (event.repeat && event.code !== "KeyZ" && event.code !== "KeyX") return;
			if (pianoSemi(event.code) === void 0 && event.code !== "KeyZ" && event.code !== "KeyX") return;
			event.preventDefault();
			usePlay.getState().pressKey(event.code, target);
		};
		const up = (event) => {
			usePlay.getState().releaseKey(event.code, target);
		};
		const blur = () => usePlay.getState().releaseKeys(target);
		window.addEventListener("keydown", down);
		window.addEventListener("keyup", up);
		window.addEventListener("blur", blur);
		return () => {
			usePlay.getState().releaseKeys(target);
			window.removeEventListener("keydown", down);
			window.removeEventListener("keyup", up);
			window.removeEventListener("blur", blur);
		};
	}, [target]);
	return null;
}
function Keyboard({ target }) {
	const octave = usePlay((s) => s.octave);
	const hand = usePlay((s) => s[target]);
	const pedal = usePlay((s) => s.pedal);
	const midi = usePlay((s) => s.midi);
	const devices = usePlay((s) => s.devices);
	const sounding = new Set(pedal ? [...hand.held, ...hand.sustained] : hand.held);
	const base = 12 * (octave + 1);
	const midiLine = midi === "open" ? devices.join(", ") : midi === "blocked" ? "MIDI permission blocked" : midi === "missing" ? "No MIDI keyboard found" : "Checking MIDI";
	function down(semi) {
		usePlay.getState().noteOn(target, base + semi);
	}
	function up(semi) {
		usePlay.getState().noteOff(target, base + semi);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "plate p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex flex-wrap items-baseline justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg tracking-widest text-fg uppercase",
					children: "Keyboard"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-display text-xs tracking-widest text-dim",
					children: [
						midiName(base),
						" – ",
						midiName(base + 16)
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-3 text-sm leading-relaxed text-muted",
				children: [
					"A row plays the white keys, starting on C. W E T Y U O P are the black keys. Z and X move the octave. Notes, the sustain pedal, and the pitch wheel are read on every MIDI channel while this panel is open. No knobs are mapped. ",
					midiLine,
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex gap-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-11 rounded-sm border border-line bg-inset px-3 font-display text-sm tracking-widest text-fg uppercase",
						onClick: () => usePlay.getState().shiftOctave(-1),
						children: "Oct −"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-11 rounded-sm border border-line bg-inset px-3 font-display text-sm tracking-widest text-fg uppercase",
						onClick: () => usePlay.getState().shiftOctave(1),
						children: "Oct +"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-11 rounded-sm border border-line bg-inset px-3 font-display text-sm tracking-widest text-fg uppercase",
						onClick: () => void openMidi(),
						children: "MIDI"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative h-36 select-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-full gap-1",
					children: WHITES.map((semi) => {
						const note = base + semi;
						const on = sounding.has(note);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": midiName(note),
							"aria-pressed": on,
							className: cn$6("h-full flex-1 rounded-sm border", on ? "btn-on" : "border-line bg-fg"),
							onPointerDown: (event) => {
								event.currentTarget.setPointerCapture(event.pointerId);
								down(semi);
							},
							onPointerUp: () => up(semi),
							onPointerCancel: () => up(semi)
						}, semi);
					})
				}), BLACKS.map((key) => {
					const note = base + key.semi;
					const on = sounding.has(note);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": midiName(note),
						"aria-pressed": on,
						style: { left: key.left },
						className: cn$6("absolute top-0 z-10 h-20 w-[7%] -translate-x-1/2 rounded-sm border", on ? "btn-on" : "border-line bg-chassis"),
						onPointerDown: (event) => {
							event.currentTarget.setPointerCapture(event.pointerId);
							down(key.semi);
						},
						onPointerUp: () => up(key.semi),
						onPointerCancel: () => up(key.semi)
					}, key.semi);
				})]
			})
		]
	});
}
function cn$5(...parts) {
	return parts.filter(Boolean).join(" ");
}
function JackPlate({ title, mark, sources, dests, cables, onChange, hintStart, replaceDest = false }) {
	const [armed, setArmed] = (0, import_react.useState)(null);
	const [hint, setHint] = (0, import_react.useState)(hintStart);
	const armedLabel = sources.find((item) => item.id === armed)?.label;
	const inputs = dests;
	function connect(to) {
		if (!armed) return;
		const id = cableId(armed, to);
		const existing = cables.find((cable) => cable.id === id);
		if (replaceDest) {
			const rest = cables.filter((cable) => cable.to !== to);
			onChange(existing ? rest : [...rest, {
				id,
				from: armed,
				to,
				amount: 1
			}]);
		} else onChange(existing ? cables.filter((cable) => cable.id !== id) : [...cables, {
			id,
			from: armed,
			to,
			amount: .65
		}]);
		setArmed(null);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "plate p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-baseline justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg tracking-widest text-fg uppercase",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-display text-xs tracking-widest text-dim",
					children: mark
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "path-line mb-3 text-sm leading-relaxed text-fg",
				children: hint
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 font-display text-xs tracking-widest text-muted uppercase",
				children: "Outputs"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-3 flex flex-wrap gap-1",
				children: sources.map((jack) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: cn$5("h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase", armed === jack.id ? "btn-on" : "border-line bg-inset text-fg"),
					onClick: () => setArmed((current) => current === jack.id ? null : jack.id),
					onPointerEnter: () => setHint(jack.hint),
					onFocus: () => setHint(jack.hint),
					children: jack.label
				}, jack.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 font-display text-xs tracking-widest text-muted uppercase",
				children: armedLabel ? `Into — ${armedLabel}` : "Inputs"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-1",
				children: inputs.map((jack) => {
					const cable = cables.find((item) => item.to === jack.id);
					const used = replaceDest ? !!cable : cables.some((item) => item.to === jack.id && (!armed || item.from === armed));
					const label = replaceDest && cable ? `${jack.label} · ${sources.find((item) => item.id === cable.from)?.label ?? cable.from}` : jack.label;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: !armed,
						className: cn$5("h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase", used ? "jack-on bg-inset text-fg" : "border-line bg-inset text-fg", !armed && "opacity-80"),
						onClick: () => connect(jack.id),
						onPointerEnter: () => setHint(jack.hint),
						onFocus: () => setHint(jack.hint),
						children: label
					}, jack.id);
				})
			}),
			cables.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-3 h-11 rounded-sm border border-line bg-inset px-3 font-display text-sm tracking-widest text-fg uppercase",
				onClick: () => onChange([]),
				children: "Clear cables"
			}) : null
		]
	});
}
function AudioBay() {
	const cables = useRoutes((s) => s.cables);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JackPlate, {
		title: "Audio",
		mark: "Between modules",
		hintStart: "Arm an output, then tap Desk verb. The dry channel stays up. Mute it on Desk if you want only the wash.",
		sources: AUDIO_FROMS.map((jack) => ({
			id: jack.id,
			label: jack.label,
			hint: jack.hint
		})),
		dests: AUDIO_TOS.map((jack) => ({
			id: jack.id,
			label: jack.label,
			hint: jack.hint
		})),
		cables,
		onChange: (next) => useRoutes.getState().setCables(next)
	});
}
function Bay({ title, sources, dests, cables, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3 xl:sticky xl:top-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JackPlate, {
			title,
			mark: "Jacks",
			hintStart: "Hover a jack to read the path.",
			sources,
			dests,
			cables,
			onChange
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBay, {})]
	});
}
function PathBay({ title, paths }) {
	const [hint, setHint] = (0, import_react.useState)("Hover a jack to read the path.");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3 xl:sticky xl:top-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "plate p-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg tracking-widest text-fg uppercase",
						children: title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-xs tracking-widest text-dim",
						children: "Normalled"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-3 text-sm leading-relaxed text-fg",
					children: hint
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-col gap-1",
					children: paths.map((jack) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "jack-on h-11 rounded-sm border bg-inset px-3 text-left font-display text-sm tracking-widest text-fg uppercase",
						onPointerEnter: () => setHint(jack.hint),
						onFocus: () => setHint(jack.hint),
						children: jack.label
					}, jack.id))
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBay, {})]
	});
}
function cn$4(...parts) {
	return parts.filter(Boolean).join(" ");
}
function clamp01(v) {
	return Math.min(1, Math.max(0, v));
}
function snap(value, step, min, max) {
	const n = Math.round(value / step) * step;
	const decimals = (step.toString().split(".")[1] || "").length;
	const fixed = Number(n.toFixed(Math.min(6, decimals)));
	return Math.min(max, Math.max(min, fixed));
}
function Knob({ label, value, min, max, step, onChange, format, size = "md", scale = "lin", hot = false, readout, caption }) {
	const origin = (0, import_react.useRef)(null);
	const toT = (v) => {
		if (scale === "log") {
			if (v <= 0 || min <= 0) return 0;
			return clamp01(Math.log(v / min) / Math.log(max / min));
		}
		return clamp01((v - min) / (max - min || 1));
	};
	const fromT = (t) => {
		const c = clamp01(t);
		if (scale === "log") return min * Math.pow(max / min, c);
		return min + c * (max - min);
	};
	const shown = format ? format(value) : String(value);
	const angle = -140 + toT(value) * 280;
	const commit = (next) => onChange(snap(next, step, min, max));
	const onPointerDown = (event) => {
		event.currentTarget.setPointerCapture(event.pointerId);
		origin.current = {
			y: event.clientY,
			t: toT(value)
		};
	};
	const onPointerMove = (event) => {
		if (!origin.current) return;
		const px = max - min <= 32 && scale === "lin" ? 220 : 160;
		const fine = event.shiftKey ? .25 : 1;
		const t = origin.current.t + (origin.current.y - event.clientY) / px * fine;
		commit(fromT(t));
	};
	const end = () => {
		origin.current = null;
	};
	const onKeyDown = (event) => {
		const dir = event.key === "ArrowUp" || event.key === "ArrowRight" ? 1 : event.key === "ArrowDown" || event.key === "ArrowLeft" ? -1 : 0;
		if (dir) {
			event.preventDefault();
			commit(value + dir * step * (event.shiftKey ? 4 : 1));
		} else if (event.key === "Home") {
			event.preventDefault();
			commit(min);
		} else if (event.key === "End") {
			event.preventDefault();
			commit(max);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-w-0 flex-col items-center gap-1",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "slider",
				tabIndex: 0,
				"aria-label": label,
				"aria-valuemin": min,
				"aria-valuemax": max,
				"aria-valuenow": value,
				"aria-valuetext": shown,
				"aria-orientation": "vertical",
				className: cn$4("knob relative touch-none select-none rounded-full", size === "sm" && "size-12", size === "md" && "size-14", size === "lg" && "size-16", hot && "knob-hot"),
				onPointerDown,
				onPointerMove,
				onPointerUp: end,
				onPointerCancel: end,
				onKeyDown,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "knob-rotor",
					style: { "--a": `${angle}deg` },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "knob-pip" })
				}), readout ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "pointer-events-none absolute inset-0 grid place-items-center font-display text-base leading-none text-fg tabular-nums",
					children: readout
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "max-w-full truncate text-center font-display text-xs tracking-widest text-muted uppercase",
				children: label
			}),
			caption === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "max-w-full truncate text-center text-xs tabular-nums text-fg",
				children: shown
			}) : caption ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "max-w-full truncate text-center text-xs tabular-nums text-muted",
				children: caption
			}) : null
		]
	});
}
function cn$3(...parts) {
	return parts.filter(Boolean).join(" ");
}
function scramble(index) {
	useRivet.getState().setPart(index, (part) => {
		const on = part.on.map(() => Math.random() < .32);
		const accent = on.map((hit) => hit && Math.random() < .3);
		const double = on.map((hit) => hit && Math.random() < .22);
		return {
			...part,
			on,
			accent,
			double
		};
	});
}
function voiceOf(code) {
	if (code === "Space") return 0;
	const prefix = code.startsWith("Digit") ? "Digit" : code.startsWith("Numpad") ? "Numpad" : "";
	if (!prefix) return -1;
	const n = Number(code.slice(prefix.length));
	return Number.isInteger(n) && n >= 0 && n <= 9 ? n : -1;
}
function playVoice(voice) {
	const mode = useRivet.getState().writeMode;
	useRivet.getState().select(voice);
	const go = () => {
		if (!useClock.getState().armed.rivet) useClock.getState().arm("rivet", true);
		host.hit(voice, mode === "accent", mode === "double");
	};
	if (host.ctx?.state === "running") {
		go();
		return Promise.resolve();
	}
	return host.boot().then(go);
}
function Rivet() {
	const kit = useRivet((s) => s.kit);
	const presetName = useRivet((s) => s.presetName);
	const dirty = useRivet((s) => s.dirty);
	const ready = useRivet((s) => s.ready);
	const selected = useRivet((s) => s.selected);
	const writeMode = useRivet((s) => s.writeMode);
	const live = useRivetMeter();
	const sounding = useClock((s) => s.playing && s.armed.rivet);
	const [lit, setLit] = (0, import_react.useState)(() => Array.from({ length: 10 }, () => false));
	const [playError, setPlayError] = (0, import_react.useState)(null);
	const timers = (0, import_react.useRef)([]);
	const lastHit = (0, import_react.useRef)(Array.from({ length: 10 }, () => 0));
	const playRef = (0, import_react.useRef)(() => {});
	function light(voice) {
		window.clearTimeout(timers.current[voice]);
		setLit((prev) => {
			if (prev[voice]) return prev;
			const next = prev.slice();
			next[voice] = true;
			return next;
		});
		timers.current[voice] = window.setTimeout(() => {
			setLit((prev) => {
				if (!prev[voice]) return prev;
				const next = prev.slice();
				next[voice] = false;
				return next;
			});
		}, 160);
	}
	playRef.current = (voice) => {
		const now = performance.now();
		if (now - (lastHit.current[voice] ?? 0) < 40) return;
		lastHit.current[voice] = now;
		light(voice);
		playVoice(voice).catch((err) => {
			setPlayError(err instanceof Error ? err.message : "Audio failed to start");
		});
	};
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
			const voice = voiceOf(event.code);
			if (voice < 0) return;
			const target = event.target;
			const tag = target?.tagName;
			if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || target?.isContentEditable) return;
			if (target?.getAttribute("role") === "slider") return;
			event.preventDefault();
			playRef.current(voice);
		};
		window.addEventListener("keydown", onKey);
		const off = host.onStrike((voice, step, accent, doubled) => {
			if (step >= 0) useRivet.getState().printStep(voice, step, accent, doubled);
		});
		return () => {
			window.removeEventListener("keydown", onKey);
			off();
			for (const id of timers.current) window.clearTimeout(id);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		useRivet.getState().hydrate();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		const id = window.setTimeout(persistRivet, 200);
		return () => window.clearTimeout(id);
	}, [
		kit,
		presetName,
		dirty,
		ready,
		selected,
		writeMode
	]);
	const spec = PARTS[selected] ?? PARTS[0];
	const part = kit.parts[selected] ?? kit.parts[0];
	const preset = KITS.find((item) => item.name === presetName);
	const playhead = sounding && live.playing ? live.step % part.length : -1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-start justify-between gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "screw mt-1",
						"aria-hidden": true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-4xl leading-none tracking-widest text-fg xl:text-5xl",
							children: "RIVET"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-display text-sm tracking-widest text-muted uppercase",
							children: "RV-10 · Drum synthesis"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-1 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn$3("led", sounding && "led-run"),
							"aria-hidden": true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "screw",
							"aria-hidden": true
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "plate order-1 p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mb-2 font-display text-lg tracking-widest text-fg uppercase",
						children: "Kits"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-1 xl:grid-cols-4",
						children: KITS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": presetName === item.name && !dirty,
							className: cn$3("h-11 rounded-sm border px-2 font-display text-sm tracking-widest uppercase", presetName === item.name && !dirty ? "btn-on" : "border-line bg-inset text-fg"),
							onClick: () => useRivet.getState().loadPreset(item.name),
							children: item.name
						}, item.name))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed text-muted",
						children: dirty ? "Pattern edited. Loading a kit replaces the steps and the voice settings." : preset?.blurb
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bench-split order-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "plate p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2 sm:grid-cols-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Swing",
										min: 0,
										max: .9,
										step: .01,
										value: kit.swing,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (swing) => useRivet.getState().update((k) => ({
											...k,
											swing
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Stutter",
										min: 0,
										max: 1,
										step: .01,
										value: kit.stutter,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (stutter) => useRivet.getState().update((k) => ({
											...k,
											stutter
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Repeat",
										min: 0,
										max: 1,
										step: .01,
										value: kit.stutterTime,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (stutterTime) => useRivet.getState().update((k) => ({
											...k,
											stutterTime
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Level",
										min: 0,
										max: 1,
										step: .01,
										value: kit.volume,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (volume) => useRivet.getState().setVolume(volume)
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-relaxed text-muted",
								children: "Ten synthesized drums. Each voice can loop a different number of steps. Stutter repeats every hit. A double is two full hits in one step. Accent hits harder, and an accented agogo plays the higher bell."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "plate p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-5 gap-1",
									"aria-label": "Play drums",
									children: PARTS.map((item, index) => {
										const hot = lit[index] || (live.env[index] ?? 0) > .08;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"aria-label": `${item.label}, key ${index === 0 ? "0 or space" : String(index)}`,
											"aria-pressed": hot,
											className: cn$3("flex h-11 touch-manipulation flex-col items-center justify-center rounded-sm border font-display uppercase select-none", hot ? "btn-on" : "border-line bg-inset text-fg"),
											onPointerDown: (event) => {
												if (event.button !== 0) return;
												event.preventDefault();
												playRef.current(index);
											},
											onClick: () => playRef.current(index),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-base leading-none",
												children: index
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs leading-none tracking-widest",
												children: item.short
											})]
										}, item.id);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm leading-relaxed text-muted",
									children: "Keys 0–9 play the ten drums. Space is kick, same as 0. While the clock is running, a tap prints onto that voice’s steps. Double plays the diddle you are writing."
								}),
								playError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-spice",
									children: playError
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 flex gap-1 overflow-x-auto pb-1",
									role: "tablist",
									"aria-label": "Voices",
									children: PARTS.map((item, index) => {
										const hot = (live.env[index] ?? 0) > .08;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											role: "tab",
											"aria-selected": selected === index,
											className: cn$3("inline-flex h-11 shrink-0 items-center gap-2 rounded-sm border px-3 font-display text-sm tracking-widest uppercase", selected === index ? "btn-on" : "border-line bg-inset text-fg"),
											onClick: () => useRivet.getState().select(index),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: cn$3("led", hot && "led-on", selected === index && hot && "bg-chassis"),
												"aria-hidden": true
											}), item.short]
										}, item.id);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex items-baseline justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "font-display text-lg tracking-widest text-fg uppercase",
										children: [
											selected,
											" · ",
											spec.label
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display text-xs tracking-widest text-dim",
										children: part.mute ? "Muted" : `${part.length} steps`
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 grid grid-cols-4 gap-1 sm:grid-cols-8",
									"aria-label": `${spec.label} steps`,
									children: part.on.map((on, step) => {
										const accent = part.accent[step];
										const doubled = !!part.double?.[step];
										const inLoop = step < part.length;
										const here = playhead === step;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-pressed": on,
											"aria-label": `Step ${step + 1}${accent ? ", accent" : ""}${doubled ? ", double" : ""}`,
											disabled: !inLoop,
											className: cn$3("flex h-11 items-center justify-center rounded-sm border font-display text-sm tabular-nums", !inLoop && "opacity-30", on && accent && "btn-on", on && !accent && "jack-on bg-inset text-fg", !on && "border-line bg-inset text-dim", here && "outline outline-2 outline-offset-2 outline-fg"),
											onClick: () => useRivet.getState().toggleCell(step),
											children: doubled ? `${step + 1}²` : step + 1
										}, step);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 grid grid-cols-3 gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-pressed": writeMode === "step",
											className: cn$3("h-11 rounded-sm border font-display text-sm tracking-widest uppercase", writeMode === "step" ? "btn-on" : "border-line bg-inset text-fg"),
											onClick: () => useRivet.getState().setWriteMode("step"),
											children: "Steps"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-pressed": writeMode === "accent",
											className: cn$3("h-11 rounded-sm border font-display text-sm tracking-widest uppercase", writeMode === "accent" ? "btn-on" : "border-line bg-inset text-fg"),
											onClick: () => useRivet.getState().setWriteMode("accent"),
											children: "Accent"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-pressed": writeMode === "double",
											className: cn$3("h-11 rounded-sm border font-display text-sm tracking-widest uppercase", writeMode === "double" ? "btn-on" : "border-line bg-inset text-fg"),
											onClick: () => useRivet.getState().setWriteMode("double"),
											children: "Double"
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "plate p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-3 sm:grid-cols-4",
								children: [
									spec.knobs.map((knob, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: knob.label,
										min: knob.min,
										max: knob.max,
										step: knob.step,
										value: part.p[index] ?? knob.min,
										format: (v) => knob.suffix === "" ? `${Math.round(v * 100)}` : `${Math.round(v)}`,
										caption: knob.suffix || void 0,
										onChange: (value) => useRivet.getState().setPart(selected, (row) => {
											const p = [...row.p];
											p[index] = value;
											return {
												...row,
												p
											};
										})
									}, knob.label)),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Level",
										min: 0,
										max: 1,
										step: .01,
										value: part.level,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (level) => useRivet.getState().setPart(selected, (row) => ({
											...row,
											level
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Pan",
										min: -1,
										max: 1,
										step: .01,
										value: part.pan,
										format: (v) => Math.abs(v) < .05 ? "C" : v < 0 ? `L${Math.round(-v * 100)}` : `R${Math.round(v * 100)}`,
										onChange: (pan) => useRivet.getState().setPart(selected, (row) => ({
											...row,
											pan
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Length",
										min: 1,
										max: 16,
										step: 1,
										value: part.length,
										readout: String(part.length),
										caption: "steps",
										onChange: (length) => useRivet.getState().setPart(selected, (row) => ({
											...row,
											length
										}))
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 grid grid-cols-2 gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": part.mute,
									className: cn$3("h-11 rounded-sm border font-display text-sm tracking-widest uppercase", part.mute ? "btn-on" : "border-line bg-inset text-fg"),
									onClick: () => useRivet.getState().setPart(selected, (row) => ({
										...row,
										mute: !row.mute
									})),
									children: part.mute ? "Unmute" : "Mute"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-line bg-inset font-display text-sm tracking-widest text-fg uppercase",
									onClick: () => scramble(selected),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dices, {
										size: 16,
										"aria-hidden": true
									}), "Steps"]
								})]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PathBay, {
					title: "Patchbay",
					paths: [
						{
							id: "seq",
							label: "Clock → Steps",
							hint: "Ratchet steps every voice when a clock is patched here. Length makes that voice loop early, so the parts can disagree."
						},
						{
							id: "choke",
							label: "Hat choke",
							hint: "A closed hat cuts the open hat. An open hat cuts the closed hat."
						},
						{
							id: "acc",
							label: "Accent → Level",
							hint: "Accent hits harder. On the agogo, accent plays the higher bell. A double takes the accent on both notes."
						},
						{
							id: "dbl",
							label: "Double → 32nd",
							hint: "A doubled step strikes on the beat and again halfway through it. Stutter stays off that step, so you hear two notes, not a buzz."
						},
						{
							id: "mix",
							label: "Voices → Desk",
							hint: "Each voice has level and pan, then the mix leaves on the brass cable into Rivet’s Desk channel."
						}
					]
				})]
			})
		]
	});
}
function cn$2(...parts) {
	return parts.filter(Boolean).join(" ");
}
function Head({ title, subtitle }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "flex items-center justify-between gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "screw",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-4xl leading-none tracking-widest text-fg xl:text-5xl",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 font-display text-sm tracking-widest text-muted uppercase",
					children: subtitle
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "screw",
				"aria-hidden": true
			})
		]
	});
}
function Presets({ name, dirty, blurb, items, onLoad }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "plate p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mb-2 font-display text-lg tracking-widest text-fg uppercase",
				children: "Presets"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-1",
				children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": name === item.name && !dirty,
					className: cn$2("h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase", name === item.name && !dirty ? "btn-on" : "border-line bg-inset text-fg"),
					onClick: () => onLoad(item.name),
					children: item.name
				}, item.name))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm leading-relaxed text-muted",
				children: dirty ? "Edited. Loading a preset replaces these settings." : blurb
			})
		]
	});
}
function Latch() {
	const patch = useLatch((s) => s.patch);
	const presetName = useLatch((s) => s.presetName);
	const dirty = useLatch((s) => s.dirty);
	const ready = useLatch((s) => s.ready);
	const [page, setPage] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		useLatch.getState().hydrate();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		const id = window.setTimeout(() => persistVoice("latch", () => useLatch.getState()), 200);
		return () => window.clearTimeout(id);
	}, [
		patch,
		presetName,
		dirty,
		ready
	]);
	const preset = LATCH_PRESETS.find((item) => item.name === presetName);
	const start = page * 8;
	function setPatch(recipe) {
		useLatch.getState().update(recipe);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {
				title: "LATCH",
				subtitle: "LT-32 · Sequenced oscillator"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presets, {
				name: presetName,
				dirty,
				blurb: preset?.blurb,
				items: LATCH_PRESETS,
				onLoad: (name) => useLatch.getState().loadPreset(name)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bench-split",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "plate p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mb-3 font-display text-lg tracking-widest text-fg uppercase",
									children: "Voice"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-3 flex flex-wrap gap-1",
									children: [
										["saw", "pulse"].map((wave) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-pressed": patch.wave === wave,
											className: cn$2("h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase", patch.wave === wave ? "btn-on" : "border-line bg-inset text-fg"),
											onClick: () => setPatch((p) => ({
												...p,
												wave
											})),
											children: wave
										}, wave)),
										[
											1,
											2,
											4
										].map((div) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-pressed": patch.clockDiv === div,
											className: cn$2("h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase", patch.clockDiv === div ? "btn-on" : "border-line bg-inset text-fg"),
											onClick: () => setPatch((p) => ({
												...p,
												clockDiv: div
											})),
											children: div === 1 ? "1/16" : div === 2 ? "1/8" : "1/4"
										}, div)),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-pressed": patch.sustain,
											className: cn$2("h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase", patch.sustain ? "btn-on" : "border-line bg-inset text-fg"),
											onClick: () => setPatch((p) => ({
												...p,
												sustain: !p.sustain
											})),
											children: "Sustain"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-3 gap-3 xl:grid-cols-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "Width",
											min: .08,
											max: .92,
											step: .01,
											value: patch.pw,
											format: (v) => `${Math.round(v * 100)}`,
											onChange: (pw) => setPatch((p) => ({
												...p,
												pw
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "Cutoff",
											min: 0,
											max: 1,
											step: .01,
											value: patch.cutoff,
											format: (v) => `${Math.round(v * 100)}`,
											onChange: (cutoff) => setPatch((p) => ({
												...p,
												cutoff
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "Res",
											min: 0,
											max: .9,
											step: .01,
											value: patch.res,
											format: (v) => `${Math.round(v * 100)}`,
											onChange: (res) => setPatch((p) => ({
												...p,
												res
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "EG amt",
											min: 0,
											max: 1,
											step: .01,
											value: patch.egAmt,
											format: (v) => `${Math.round(v * 100)}`,
											onChange: (egAmt) => setPatch((p) => ({
												...p,
												egAmt
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "Attack",
											min: .001,
											max: .4,
											step: .001,
											value: patch.attack,
											format: (v) => `${Math.round(v * 1e3)}`,
											caption: "ms",
											onChange: (attack) => setPatch((p) => ({
												...p,
												attack
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "Decay",
											min: .02,
											max: 1.5,
											step: .01,
											value: patch.decay,
											format: (v) => `${Math.round(v * 1e3)}`,
											caption: "ms",
											onChange: (decay) => setPatch((p) => ({
												...p,
												decay
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "LFO",
											min: 0,
											max: 1,
											step: .01,
											value: patch.lfoRate,
											format: (v) => `${Math.round(v * 100)}`,
											onChange: (lfoRate) => setPatch((p) => ({
												...p,
												lfoRate
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "Glide",
											min: 0,
											max: 1,
											step: .01,
											value: patch.glide,
											format: (v) => `${Math.round(v * 100)}`,
											onChange: (glide) => setPatch((p) => ({
												...p,
												glide
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "Level",
											min: 0,
											max: 1,
											step: .01,
											value: patch.volume,
											format: (v) => `${Math.round(v * 100)}`,
											onChange: (volume) => setPatch((p) => ({
												...p,
												volume
											}))
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Keyboard, { target: "latch" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "plate p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-3 flex items-baseline justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-lg tracking-widest text-fg uppercase",
										children: "Arp"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display text-xs tracking-widest text-dim",
										children: "Not on the original"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-3 text-sm leading-relaxed text-muted",
									children: "Gated steps are the notes. The arp walks them, faster than the sequence. Roll writes a new set and turns the arp on."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-3 flex flex-wrap gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": patch.arp,
										className: cn$2("h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase", patch.arp ? "btn-on" : "border-line bg-inset text-fg"),
										onClick: () => setPatch((p) => ({
											...p,
											arp: !p.arp
										})),
										children: patch.arp ? "Arp on" : "Arp off"
									}), [
										["up", "Up"],
										["down", "Down"],
										["updown", "Up/Dn"],
										["order", "Order"],
										["converge", "In"],
										["random", "Random"]
									].map(([mode, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": patch.arpMode === mode,
										className: cn$2("h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase", patch.arpMode === mode ? "btn-on" : "border-line bg-inset text-fg"),
										onClick: () => setPatch((p) => ({
											...p,
											arpMode: mode,
											arp: true
										})),
										children: label
									}, mode))]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-3 flex flex-wrap gap-1",
									children: [
										[
											1,
											2,
											3
										].map((oct) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"aria-pressed": patch.arpOct === oct,
											className: cn$2("h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase", patch.arpOct === oct ? "btn-on" : "border-line bg-inset text-fg"),
											onClick: () => setPatch((p) => ({
												...p,
												arpOct: oct
											})),
											children: [oct, " oct"]
										}, oct)),
										[
											1,
											2,
											4,
											8
										].map((rate) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"aria-pressed": patch.arpRate === rate,
											className: cn$2("h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase", patch.arpRate === rate ? "btn-on" : "border-line bg-inset text-fg"),
											onClick: () => setPatch((p) => ({
												...p,
												arpRate: rate
											})),
											children: [rate, "×"]
										}, rate)),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "h-11 rounded-sm border border-line bg-inset px-3 font-display text-sm tracking-widest text-fg uppercase",
											onClick: () => setPatch((p) => {
												const scale = [
													0,
													3,
													5,
													7,
													10,
													12,
													15
												];
												const steps = p.steps.map(() => scale[Math.floor(Math.random() * scale.length)]);
												const gates = p.gates.map((_, i) => i % 5 === 0 || Math.random() < .4);
												return {
													...p,
													steps,
													gates,
													arp: true,
													arpMode: "random"
												};
											}),
											children: "Roll"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
									label: "Gate",
									min: .08,
									max: .98,
									step: .01,
									value: patch.arpGate,
									format: (v) => `${Math.round(v * 100)}`,
									onChange: (arpGate) => setPatch((p) => ({
										...p,
										arpGate
									}))
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "plate p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-3 flex items-baseline justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-lg tracking-widest text-fg uppercase",
										children: "32 steps"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-display text-xs tracking-widest text-dim",
										children: ["Page ", page + 1]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-3 grid grid-cols-4 gap-1",
									children: [
										0,
										1,
										2,
										3
									].map((index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: cn$2("h-11 rounded-sm border font-display text-sm tracking-widest uppercase", page === index ? "btn-on" : "border-line bg-inset text-fg"),
										onClick: () => setPage(index),
										children: [
											index * 8 + 1,
											"–",
											index * 8 + 8
										]
									}, index))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-4 gap-2 xl:grid-cols-8",
									children: Array.from({ length: 8 }, (_, offset) => {
										const index = start + offset;
										const on = !!patch.gates[index];
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
												label: `${index + 1}`,
												size: "sm",
												min: 0,
												max: 24,
												step: 1,
												value: patch.steps[index] ?? 0,
												readout: String(patch.steps[index] ?? 0),
												caption: "st",
												onChange: (value) => setPatch((p) => {
													const steps = [...p.steps];
													steps[index] = value;
													return {
														...p,
														steps
													};
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-pressed": on,
												className: cn$2("h-11 w-full rounded-sm border font-display text-xs tracking-widest uppercase", on ? "btn-on" : "border-line bg-inset text-fg"),
												onClick: () => setPatch((p) => {
													const gates = [...p.gates];
													gates[index] = !gates[index];
													return {
														...p,
														gates
													};
												}),
												children: on ? "On" : "Off"
											})]
										}, index);
									})
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bay, {
					title: "Patchbay",
					sources: [
						{
							id: "lfo",
							label: "LFO",
							hint: "LFO output. Triangle or square, from the LFO rate knob."
						},
						{
							id: "eg",
							label: "EG",
							hint: "Envelope output. Attack and decay from the voice. Normalled into the filter amount."
						},
						{
							id: "seq",
							label: "SEQ",
							hint: "Sequencer pitch. Normalled to the oscillator. A cable adds it somewhere else too."
						}
					],
					dests: [
						{
							id: "vco",
							label: "VCO",
							hint: "Oscillator pitch. The sequence is always the normal. A cable adds more pitch."
						},
						{
							id: "pw",
							label: "Width",
							hint: "Pulse width. Normal is the Width knob."
						},
						{
							id: "cut",
							label: "Cutoff",
							hint: "Filter cutoff. Normal is the EG amount knob. A cable adds on top."
						},
						{
							id: "vca",
							label: "VCA",
							hint: "Loudness. Normal is the envelope. A cable adds to that level."
						}
					],
					cables: patch.cables,
					onChange: (cables) => setPatch((p) => ({
						...p,
						cables
					}))
				})]
			})
		]
	});
}
function Tread() {
	const patch = useTread((s) => s.patch);
	const presetName = useTread((s) => s.presetName);
	const dirty = useTread((s) => s.dirty);
	const ready = useTread((s) => s.ready);
	(0, import_react.useEffect)(() => {
		useTread.getState().hydrate();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		const id = window.setTimeout(() => persistVoice("tread", () => useTread.getState()), 200);
		return () => window.clearTimeout(id);
	}, [
		patch,
		presetName,
		dirty,
		ready
	]);
	const preset = TREAD_PRESETS.find((item) => item.name === presetName);
	function setPatch(recipe) {
		useTread.getState().update(recipe);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {
				title: "TREAD",
				subtitle: "TR-8 · Dual drum voice"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presets, {
				name: presetName,
				dirty,
				blurb: preset?.blurb,
				items: TREAD_PRESETS,
				onLoad: (name) => useTread.getState().loadPreset(name)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bench-split",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "plate p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-3 font-display text-lg tracking-widest text-fg uppercase",
								children: "Oscillators"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-3 xl:grid-cols-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Tune",
										min: 24,
										max: 72,
										step: 1,
										value: patch.tune,
										format: (v) => String(Math.round(v)),
										caption: "note",
										onChange: (tune) => setPatch((p) => ({
											...p,
											tune
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Interval",
										min: 0,
										max: 1,
										step: .01,
										value: patch.interval,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (interval) => setPatch((p) => ({
											...p,
											interval
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Mix",
										min: 0,
										max: 1,
										step: .01,
										value: patch.mix,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (mix) => setPatch((p) => ({
											...p,
											mix
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Noise",
										min: 0,
										max: 1,
										step: .01,
										value: patch.noise,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (noise) => setPatch((p) => ({
											...p,
											noise
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "FM",
										min: 0,
										max: 1,
										step: .01,
										value: patch.fm,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (fm) => setPatch((p) => ({
											...p,
											fm
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Level",
										min: 0,
										max: 1,
										step: .01,
										value: patch.volume,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (volume) => setPatch((p) => ({
											...p,
											volume
										}))
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "plate p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-3 font-display text-lg tracking-widest text-fg uppercase",
								children: "Decays"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-3 xl:grid-cols-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Pitch",
										min: 20,
										max: 600,
										step: 1,
										value: patch.vcoDecay,
										format: (v) => String(Math.round(v)),
										caption: "ms",
										onChange: (vcoDecay) => setPatch((p) => ({
											...p,
											vcoDecay
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "P amt",
										min: 0,
										max: 1,
										step: .01,
										value: patch.vcoAmt,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (vcoAmt) => setPatch((p) => ({
											...p,
											vcoAmt
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Filter",
										min: 20,
										max: 800,
										step: 1,
										value: patch.vcfDecay,
										format: (v) => String(Math.round(v)),
										caption: "ms",
										onChange: (vcfDecay) => setPatch((p) => ({
											...p,
											vcfDecay
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "F amt",
										min: 0,
										max: 1,
										step: .01,
										value: patch.vcfAmt,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (vcfAmt) => setPatch((p) => ({
											...p,
											vcfAmt
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Amp",
										min: 20,
										max: 800,
										step: 1,
										value: patch.vcaDecay,
										format: (v) => String(Math.round(v)),
										caption: "ms",
										onChange: (vcaDecay) => setPatch((p) => ({
											...p,
											vcaDecay
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Cutoff",
										min: 0,
										max: 1,
										step: .01,
										value: patch.cutoff,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (cutoff) => setPatch((p) => ({
											...p,
											cutoff
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Res",
										min: 0,
										max: 1,
										step: .01,
										value: patch.res,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (res) => setPatch((p) => ({
											...p,
											res
										}))
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "plate p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mb-3 font-display text-lg tracking-widest text-fg uppercase",
									children: "8 steps"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-4 gap-2 xl:grid-cols-8",
									children: patch.pitches.map((pitch, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: `P ${index + 1}`,
										size: "sm",
										min: 0,
										max: 36,
										step: 1,
										value: pitch,
										readout: String(Math.round(pitch)),
										caption: "st",
										onChange: (value) => setPatch((p) => {
											const pitches = [...p.pitches];
											pitches[index] = value;
											return {
												...p,
												pitches
											};
										})
									}, index))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 grid grid-cols-4 gap-2 xl:grid-cols-8",
									children: patch.vels.map((vel, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: `V ${index + 1}`,
										size: "sm",
										min: 0,
										max: 1,
										step: .01,
										value: vel,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (value) => setPatch((p) => {
											const vels = [...p.vels];
											vels[index] = value;
											return {
												...p,
												vels
											};
										})
									}, index))
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bay, {
					title: "Patchbay",
					sources: [
						{
							id: "vcoeg",
							label: "Pitch EG",
							hint: "Pitch envelope. Normalled into oscillator pitch by the P amt knob."
						},
						{
							id: "vcfeg",
							label: "Filter EG",
							hint: "Filter envelope. Normalled into cutoff by the F amt knob."
						},
						{
							id: "vel",
							label: "Velocity",
							hint: "Step velocity. Normalled into the amplifier and the filter depth."
						}
					],
					dests: [
						{
							id: "pitch",
							label: "Pitch",
							hint: "Adds the chosen output to oscillator pitch, on top of the normal."
						},
						{
							id: "cut",
							label: "Cutoff",
							hint: "Adds the chosen output to filter cutoff, on top of the normal."
						},
						{
							id: "amp",
							label: "Amp",
							hint: "Adds the chosen output to loudness, on top of velocity."
						}
					],
					cables: patch.cables || [],
					onChange: (cables) => setPatch((p) => ({
						...p,
						cables
					}))
				})]
			})
		]
	});
}
function Maze() {
	const patch = useMaze((s) => s.patch);
	const presetName = useMaze((s) => s.presetName);
	const dirty = useMaze((s) => s.dirty);
	const ready = useMaze((s) => s.ready);
	(0, import_react.useEffect)(() => {
		useMaze.getState().hydrate();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		const id = window.setTimeout(() => persistVoice("maze", () => useMaze.getState()), 200);
		return () => window.clearTimeout(id);
	}, [
		patch,
		presetName,
		dirty,
		ready
	]);
	const preset = MAZE_PRESETS.find((item) => item.name === presetName);
	const set = useMaze.getState().update;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {
				title: "MAZE",
				subtitle: "MZ-2 · Generative pair"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presets, {
				name: presetName,
				dirty,
				blurb: preset?.blurb,
				items: MAZE_PRESETS,
				onLoad: (name) => useMaze.getState().loadPreset(name)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bench-split",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 xl:grid xl:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "plate p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-3 font-display text-lg tracking-widest text-fg uppercase",
								children: "Lane A"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Length",
										min: 1,
										max: 16,
										step: 1,
										value: patch.lenA,
										readout: String(patch.lenA),
										caption: "steps",
										onChange: (lenA) => set((p) => ({
											...p,
											lenA
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Corrupt",
										min: 0,
										max: 1,
										step: .01,
										value: patch.corruptA,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (corruptA) => set((p) => ({
											...p,
											corruptA
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Tune",
										min: 24,
										max: 72,
										step: 1,
										value: patch.tune,
										format: (v) => String(Math.round(v)),
										caption: "note",
										onChange: (tune) => set((p) => ({
											...p,
											tune
										}))
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "plate p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-3 font-display text-lg tracking-widest text-fg uppercase",
								children: "Lane B"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Length",
										min: 1,
										max: 16,
										step: 1,
										value: patch.lenB,
										readout: String(patch.lenB),
										caption: "steps",
										onChange: (lenB) => set((p) => ({
											...p,
											lenB
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Corrupt",
										min: 0,
										max: 1,
										step: .01,
										value: patch.corruptB,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (corruptB) => set((p) => ({
											...p,
											corruptB
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Divide",
										min: 1,
										max: 4,
										step: 1,
										value: patch.divB,
										readout: String(patch.divB),
										caption: "clk",
										onChange: (divB) => set((p) => ({
											...p,
											divB
										}))
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "plate p-3 xl:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-3 font-display text-lg tracking-widest text-fg uppercase",
								children: "Folder and filter"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-3 xl:grid-cols-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Spread",
										min: 0,
										max: 1,
										step: .01,
										value: patch.spread,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (spread) => set((p) => ({
											...p,
											spread
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Mix",
										min: 0,
										max: 1,
										step: .01,
										value: patch.mix,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (mix) => set((p) => ({
											...p,
											mix
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Fold",
										min: 0,
										max: 1,
										step: .01,
										value: patch.fold,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (fold) => set((p) => ({
											...p,
											fold
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Cutoff",
										min: 0,
										max: 1,
										step: .01,
										value: patch.cutoff,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (cutoff) => set((p) => ({
											...p,
											cutoff
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "EG amt",
										min: 0,
										max: 1,
										step: .01,
										value: patch.egAmt,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (egAmt) => set((p) => ({
											...p,
											egAmt
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Decay",
										min: .02,
										max: 1.2,
										step: .01,
										value: patch.decay,
										format: (v) => `${Math.round(v * 1e3)}`,
										caption: "ms",
										onChange: (decay) => set((p) => ({
											...p,
											decay
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
										label: "Level",
										min: 0,
										max: 1,
										step: .01,
										value: patch.volume,
										format: (v) => `${Math.round(v * 100)}`,
										onChange: (volume) => set((p) => ({
											...p,
											volume
										}))
									})
								]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PathBay, {
					title: "Patchbay",
					paths: [
						{
							id: "a",
							label: "Lane A → Osc A",
							hint: "Lane A’s low bits pick a pentatonic step and tune oscillator A. That normal is always on."
						},
						{
							id: "b",
							label: "Lane B → Osc B",
							hint: "Lane B tunes oscillator B. Divide slows that lane against the clock Ratchet has patched in."
						},
						{
							id: "fold",
							label: "Mix → Folder",
							hint: "Both oscillators mix, then the folder reflects the wave. Fold sets how hard."
						},
						{
							id: "eg",
							label: "EG → Filter",
							hint: "Each clock tick opens the filter by EG amt, then the decay lets it close."
						},
						{
							id: "out",
							label: "Filter → Desk",
							hint: "The filtered mix leaves on the rose cable into this module’s Desk channel."
						}
					]
				})]
			})
		]
	});
}
function Desk() {
	const channels = useDeskChannels();
	const master = useDeskMaster();
	const verbs = useVerbMachines();
	const verbKnobs = useVerbKnobs();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {
			title: "DESK",
			subtitle: "Mix, echo, and reverb"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bench-split",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "plate p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-3 font-display text-lg tracking-widest text-fg uppercase",
							children: "Channels"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "desk-strips",
							children: channels
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "plate p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-3 font-display text-lg tracking-widest text-fg uppercase",
							children: "Master"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-3 gap-3 xl:grid-cols-5",
							children: master
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "plate p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-3 font-display text-lg tracking-widest text-fg uppercase",
								children: "Reverb"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-3 text-sm leading-relaxed text-muted",
								children: "Plate is a tight bright tank. Hall opens wider. Shimmer pitches the tail up an octave and a fifth. Cloud stretches from scattered echoes into a long wash. Mute a channel and its dry sound, send, and patch cables all stop."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-3 flex flex-wrap gap-1",
								children: verbs
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-3 xl:grid-cols-5",
								children: verbKnobs
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PathBay, {
				title: "Patchbay",
				paths: [
					{
						id: "ut",
						label: "Undertone → Ch",
						hint: "Undertone’s output is normalled into the spice channel. Mute and level are on the strip."
					},
					{
						id: "rv",
						label: "Rivet → Ch",
						hint: "Rivet’s output is normalled into the brass channel."
					},
					{
						id: "lt",
						label: "Latch → Ch",
						hint: "Latch’s output is normalled into the green channel."
					},
					{
						id: "tr",
						label: "Tread → Ch",
						hint: "Tread’s output is normalled into the amber channel."
					},
					{
						id: "mz",
						label: "Maze → Ch",
						hint: "Maze’s output is normalled into the rose channel."
					},
					{
						id: "lm",
						label: "Loom → Ch",
						hint: "Loom’s output is normalled into the steel channel."
					},
					{
						id: "send",
						label: "Send → Delay",
						hint: "Each strip’s send taps that channel into the master delay."
					},
					{
						id: "verb",
						label: "Verb → Tank",
						hint: "Each strip’s Verb knob, or a cable into Desk verb, feeds the reverb. The room, decay, and shimmer are here."
					}
				]
			})]
		})]
	});
}
function useDeskChannels() {
	const channels = useDesk((s) => s.channels);
	const setChannel = useDesk((s) => s.setChannel);
	return [
		["undertone", "UT"],
		["rivet", "RV"],
		["latch", "LT"],
		["tread", "TR"],
		["maze", "MZ"],
		["loom", "LM"]
	].map(([id, label]) => {
		const strip = channels[id];
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "inset-well flex flex-col gap-2 p-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-center font-display text-sm tracking-widest text-fg uppercase",
					children: label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
					label: "Level",
					size: "sm",
					min: 0,
					max: 1,
					step: .01,
					value: strip.level,
					format: (v) => `${Math.round(v * 100)}`,
					onChange: (level) => setChannel(id, { level })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
					label: "Pan",
					size: "sm",
					min: -1,
					max: 1,
					step: .01,
					value: strip.pan,
					format: (v) => Math.abs(v) < .05 ? "C" : v < 0 ? `L${Math.round(-v * 100)}` : `R${Math.round(v * 100)}`,
					onChange: (pan) => setChannel(id, { pan })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
					label: "Send",
					size: "sm",
					min: 0,
					max: 1,
					step: .01,
					value: strip.send,
					format: (v) => `${Math.round(v * 100)}`,
					onChange: (send) => setChannel(id, { send })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
					label: "Verb",
					size: "sm",
					min: 0,
					max: 1,
					step: .01,
					value: strip.verb,
					format: (v) => `${Math.round(v * 100)}`,
					onChange: (verb) => setChannel(id, { verb })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": strip.mute,
					className: cn$2("h-11 rounded-sm border font-display text-xs tracking-widest uppercase", strip.mute ? "btn-on" : "border-line bg-inset text-fg"),
					onClick: () => setChannel(id, { mute: !strip.mute }),
					children: strip.mute ? "Muted" : "Mute"
				})
			]
		}, id);
	});
}
function useDeskMaster() {
	const master = useDesk((s) => s.master);
	const drive = useDesk((s) => s.drive);
	const delay = useDesk((s) => s.delay);
	const delayMix = useDesk((s) => s.delayMix);
	const feedback = useDesk((s) => s.feedback);
	const setMaster = useDesk((s) => s.setMaster);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
			label: "Level",
			min: 0,
			max: 1,
			step: .01,
			value: master,
			format: (v) => `${Math.round(v * 100)}`,
			onChange: (value) => setMaster({ master: value })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
			label: "Drive",
			min: 0,
			max: 1,
			step: .01,
			value: drive,
			format: (v) => `${Math.round(v * 100)}`,
			onChange: (value) => setMaster({ drive: value })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
			label: "Delay",
			min: .02,
			max: .9,
			step: .01,
			value: delay,
			format: (v) => `${Math.round(v * 1e3)}`,
			caption: "ms",
			onChange: (value) => setMaster({ delay: value })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
			label: "Repeat",
			min: 0,
			max: .75,
			step: .01,
			value: feedback,
			format: (v) => `${Math.round(v * 100)}`,
			onChange: (value) => setMaster({ feedback: value })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
			label: "Echo",
			min: 0,
			max: .8,
			step: .01,
			value: delayMix,
			format: (v) => `${Math.round(v * 100)}`,
			onChange: (value) => setMaster({ delayMix: value })
		})
	] });
}
function useVerbKnobs() {
	const verb = useDesk((s) => s.verb);
	const decay = useDesk((s) => s.verbDecay);
	const size = useDesk((s) => s.verbSize);
	const tone = useDesk((s) => s.verbTone);
	const color = useDesk((s) => s.verbColor);
	const machine = useDesk((s) => s.verbMachine);
	const setMaster = useDesk((s) => s.setMaster);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
			label: "Mix",
			min: 0,
			max: 1,
			step: .01,
			value: verb,
			format: (v) => `${Math.round(v * 100)}`,
			onChange: (value) => setMaster({ verb: value })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
			label: "Decay",
			min: 0,
			max: 1,
			step: .01,
			value: decay,
			format: (v) => `${Math.round(v * 100)}`,
			onChange: (value) => setMaster({ verbDecay: value })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
			label: "Size",
			min: 0,
			max: 1,
			step: .01,
			value: size,
			format: (v) => `${Math.round(v * 100)}`,
			onChange: (value) => setMaster({ verbSize: value })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
			label: "Tone",
			min: 0,
			max: 1,
			step: .01,
			value: tone,
			format: (v) => `${Math.round(v * 100)}`,
			onChange: (value) => setMaster({ verbTone: value })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
			label: "Color",
			min: 0,
			max: 1,
			step: .01,
			value: color,
			format: (v) => `${Math.round(v * 100)}`,
			caption: colorCaption(machine),
			onChange: (value) => setMaster({ verbColor: value })
		})
	] });
}
function colorCaption(machine) {
	if (machine === "shimmer") return "regen";
	if (machine === "cloud") return "diffuse";
	if (machine === "chorale") return "motion";
	return "color";
}
function useVerbMachines() {
	const machine = useDesk((s) => s.verbMachine);
	const setMaster = useDesk((s) => s.setMaster);
	return VERB_MACHINES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-pressed": machine === item.id,
		title: item.hint,
		className: cn$2("h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase", machine === item.id ? "btn-on" : "border-line bg-inset text-fg"),
		onClick: () => setMaster({ verbMachine: item.id }),
		onPointerEnter: (event) => {
			event.currentTarget.title = item.hint;
		},
		children: item.label
	}, item.id));
}
function cn$1(...parts) {
	return parts.filter(Boolean).join(" ");
}
function Loom() {
	const patch = useLoom((s) => s.patch);
	const presetName = useLoom((s) => s.presetName);
	const dirty = useLoom((s) => s.dirty);
	const ready = useLoom((s) => s.ready);
	const [page, setPage] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		useLoom.getState().hydrate();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		const id = window.setTimeout(() => persistVoice("loom", () => useLoom.getState()), 200);
		return () => window.clearTimeout(id);
	}, [
		patch,
		presetName,
		dirty,
		ready
	]);
	const preset = LOOM_PRESETS.find((item) => item.name === presetName);
	const set = useLoom.getState().update;
	const start = page * 8;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "plate p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl tracking-widest text-fg uppercase",
					children: "Loom"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "LM-4 · Paraphonic"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "plate p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-2 flex flex-wrap gap-1",
					children: LOOM_PRESETS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": presetName === item.name && !dirty,
						className: cn$1("h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase", presetName === item.name && !dirty ? "btn-on" : "border-line bg-inset text-fg"),
						onClick: () => useLoom.getState().loadPreset(item.name),
						children: item.name
					}, item.name))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: dirty ? "Patch edited." : preset?.blurb
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bench-split",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "plate p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mb-3 font-display text-lg tracking-widest text-fg uppercase",
									children: "Four oscillators"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-3 flex gap-1",
									children: ["saw", "pulse"].map((wave) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": patch.wave === wave,
										className: cn$1("h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase", patch.wave === wave ? "btn-on" : "border-line bg-inset text-fg"),
										onClick: () => set((p) => ({
											...p,
											wave
										})),
										children: wave
									}, wave))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-3 gap-3 xl:grid-cols-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "Root",
											min: 36,
											max: 72,
											step: 1,
											value: patch.root,
											readout: midiName(patch.root),
											caption: "note",
											onChange: (root) => set((p) => ({
												...p,
												root
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "2nd",
											min: 0,
											max: 24,
											step: 1,
											value: patch.intervals[0] ?? 7,
											readout: String(patch.intervals[0] ?? 7),
											caption: "st",
											onChange: (value) => set((p) => ({
												...p,
												intervals: [
													value,
													p.intervals[1] ?? 12,
													p.intervals[2] ?? 19
												]
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "3rd",
											min: 0,
											max: 24,
											step: 1,
											value: patch.intervals[1] ?? 12,
											readout: String(patch.intervals[1] ?? 12),
											caption: "st",
											onChange: (value) => set((p) => ({
												...p,
												intervals: [
													p.intervals[0] ?? 7,
													value,
													p.intervals[2] ?? 19
												]
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "4th",
											min: 0,
											max: 24,
											step: 1,
											value: patch.intervals[2] ?? 19,
											readout: String(patch.intervals[2] ?? 19),
											caption: "st",
											onChange: (value) => set((p) => ({
												...p,
												intervals: [
													p.intervals[0] ?? 7,
													p.intervals[1] ?? 12,
													value
												]
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "Spread",
											min: 0,
											max: 1,
											step: .01,
											value: patch.spread,
											format: (v) => `${Math.round(v * 100)}`,
											onChange: (spread) => set((p) => ({
												...p,
												spread
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "Width",
											min: .08,
											max: .92,
											step: .01,
											value: patch.pw,
											format: (v) => `${Math.round(v * 100)}`,
											onChange: (pw) => set((p) => ({
												...p,
												pw
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "Cutoff",
											min: 0,
											max: 1,
											step: .01,
											value: patch.cutoff,
											format: (v) => `${Math.round(v * 100)}`,
											onChange: (cutoff) => set((p) => ({
												...p,
												cutoff
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "Res",
											min: 0,
											max: .9,
											step: .01,
											value: patch.res,
											format: (v) => `${Math.round(v * 100)}`,
											onChange: (res) => set((p) => ({
												...p,
												res
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "EG amt",
											min: 0,
											max: 1,
											step: .01,
											value: patch.egAmt,
											format: (v) => `${Math.round(v * 100)}`,
											onChange: (egAmt) => set((p) => ({
												...p,
												egAmt
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "Attack",
											min: .001,
											max: 1.5,
											step: .001,
											value: patch.attack,
											format: (v) => `${Math.round(v * 1e3)}`,
											caption: "ms",
											onChange: (attack) => set((p) => ({
												...p,
												attack
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "Decay",
											min: .02,
											max: 2,
											step: .01,
											value: patch.decay,
											format: (v) => `${Math.round(v * 1e3)}`,
											caption: "ms",
											onChange: (decay) => set((p) => ({
												...p,
												decay
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "Sustain",
											min: 0,
											max: 1,
											step: .01,
											value: patch.sustain,
											format: (v) => `${Math.round(v * 100)}`,
											onChange: (sustain) => set((p) => ({
												...p,
												sustain
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "Release",
											min: .02,
											max: 4,
											step: .01,
											value: patch.release,
											format: (v) => `${Math.round(v * 1e3)}`,
											caption: "ms",
											onChange: (release) => set((p) => ({
												...p,
												release
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
											label: "Level",
											min: 0,
											max: 1,
											step: .01,
											value: patch.volume,
											format: (v) => `${Math.round(v * 100)}`,
											onChange: (volume) => set((p) => ({
												...p,
												volume
											}))
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm leading-relaxed text-muted",
									children: "One filter and one envelope for all four oscillators. A held chord replaces the interval stack. One note keeps the stack, spread a few cents apart."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Keyboard, { target: "loom" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "plate p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-3 flex items-baseline justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-lg tracking-widest text-fg uppercase",
										children: "32 steps"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-display text-xs tracking-widest text-dim",
										children: ["Page ", page + 1]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-3 text-sm text-muted",
									children: "Needs a Ratchet clock. Each step offsets the root. Held keys take over until you let go."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-3 grid grid-cols-4 gap-1",
									children: [
										0,
										1,
										2,
										3
									].map((index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: cn$1("h-11 rounded-sm border font-display text-sm tracking-widest uppercase", page === index ? "btn-on" : "border-line bg-inset text-fg"),
										onClick: () => setPage(index),
										children: [
											index * 8 + 1,
											"–",
											index * 8 + 8
										]
									}, index))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-4 gap-2 xl:grid-cols-8",
									children: Array.from({ length: 8 }, (_, offset) => {
										const index = start + offset;
										const on = !!patch.gates[index];
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
												label: `${index + 1}`,
												size: "sm",
												min: 0,
												max: 24,
												step: 1,
												value: patch.steps[index] ?? 0,
												readout: String(patch.steps[index] ?? 0),
												caption: "st",
												onChange: (value) => set((p) => {
													const steps = [...p.steps];
													steps[index] = value;
													return {
														...p,
														steps
													};
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-pressed": on,
												className: cn$1("h-11 w-full rounded-sm border font-display text-xs tracking-widest uppercase", on ? "btn-on" : "border-line bg-inset text-fg"),
												onClick: () => set((p) => {
													const gates = [...p.gates];
													gates[index] = !gates[index];
													return {
														...p,
														gates
													};
												}),
												children: on ? "On" : "Off"
											})]
										}, index);
									})
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PathBay, {
					title: "Patchbay",
					paths: [
						{
							id: "osc",
							label: "4 osc → Mix",
							hint: "Four oscillators sum before one filter. Intervals stack on the lowest note unless you hold a chord."
						},
						{
							id: "eg",
							label: "EG → Filter",
							hint: "The shared envelope opens the filter by EG amt, then settles at Sustain."
						},
						{
							id: "seq",
							label: "Seq → Root",
							hint: "A Ratchet clock advances the 32 steps. A gated step offsets the root. Keys override the sequence."
						},
						{
							id: "vca",
							label: "Mix → Desk",
							hint: "The filtered mix leaves on Loom’s Desk channel. Verb and Send are on that strip."
						}
					]
				})]
			})
		]
	});
}
function Ratchet() {
	const bpm = useClock((s) => s.bpm);
	const clocks = useRoutes((s) => s.clocks);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "plate p-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-2xl tracking-widest text-fg uppercase",
				children: "Ratchet"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Clocks"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bench-split",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "plate p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mb-3 font-display text-lg tracking-widest text-fg uppercase",
						children: "Tempo"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
						label: "Tempo",
						size: "lg",
						min: 40,
						max: 240,
						step: 1,
						value: bpm,
						readout: String(bpm),
						caption: "BPM",
						onChange: (next) => useClock.getState().setBpm(next)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed text-muted",
						children: "Play starts and stops the transport. A module only steps if one of these clocks is patched into it. Pull the cable and that sequencer holds. Keyboards on Latch and Loom still play."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JackPlate, {
				title: "Clock bay",
				mark: "RT",
				sources: CLOCK_FROMS.map((jack) => ({
					id: jack.id,
					label: jack.label,
					hint: jack.hint
				})),
				dests: CLOCK_TOS.map((jack) => ({
					id: jack.id,
					label: jack.label,
					hint: jack.hint
				})),
				cables: clocks,
				replaceDest: true,
				hintStart: "Arm a clock, then tap a module. A new clock replaces the one already there. Tap the same pair again to pull it.",
				onChange: (next) => useRoutes.getState().setClocks(next)
			})]
		})]
	});
}
var COLS = 24;
function hit(rhythms, index, pulse) {
	if (pulse < 0) return false;
	return pulse % (rhythms[index]?.div || 1) === 0;
}
function seqHit(rhythms, which, pulse) {
	if (pulse < 0) return false;
	return rhythms.some((rhythm, index) => {
		return (which === 1 ? rhythm.to1 : rhythm.to2) && hit(rhythms, index, pulse);
	});
}
function Scope({ rhythms, cables, playing }) {
	const live = useMeter();
	const start = (playing && live.pulsesFired > 0 ? live.pulsesFired - 1 : 23) - 23;
	const patched1 = cables.some((cable) => cable.to === "seq1clk");
	const patched2 = cables.some((cable) => cable.to === "seq2clk");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative flex h-full flex-col justify-between gap-1 px-2 py-1.5",
		children: [!playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "absolute top-1 right-2 font-display text-xs tracking-widest text-dim",
			children: "PREVIEW"
		}) : null, [
			{
				label: "R1",
				on: (pulse) => hit(rhythms, 0, pulse)
			},
			{
				label: "R2",
				on: (pulse) => hit(rhythms, 1, pulse)
			},
			{
				label: "R3",
				on: (pulse) => hit(rhythms, 2, pulse)
			},
			{
				label: "R4",
				on: (pulse) => hit(rhythms, 3, pulse)
			},
			{
				label: "S1",
				on: (pulse) => !patched1 && seqHit(rhythms, 1, pulse)
			},
			{
				label: "S2",
				on: (pulse) => !patched2 && seqHit(rhythms, 2, pulse)
			}
		].map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-h-0 flex-1 items-center gap-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "w-6 shrink-0 font-display text-xs tracking-widest text-muted",
				children: row.label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "scope-row h-full min-w-0 flex-1",
				children: Array.from({ length: COLS }, (_, col) => {
					const pulse = start + col;
					const on = row.on(pulse);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex h-full items-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: on ? `block h-full w-full rounded-sm bg-spice ${playing && col === 23 ? "opacity-100" : "opacity-80"}` : "block h-0.5 w-full rounded-sm bg-line" })
					}, col);
				})
			})]
		}, row.label))]
	});
}
function cn(...parts) {
	return parts.filter(Boolean).join(" ");
}
function Plate({ index, title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "plate p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex items-baseline justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-lg tracking-widest text-fg uppercase",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-display text-xs tracking-widest text-dim",
				children: index
			})]
		}), children]
	});
}
function Btn({ children, pressed, onClick, className, disabled, label, onEnter }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-pressed": pressed,
		"aria-label": label,
		disabled,
		onClick,
		onPointerEnter: onEnter,
		onFocus: onEnter,
		className: cn("inline-flex h-11 items-center justify-center gap-2 rounded-sm border px-3 font-display text-sm tracking-widest uppercase", pressed ? "btn-on" : "border-line bg-inset text-fg", disabled && "opacity-40", className),
		children
	});
}
function setVoice(index, partial) {
	useSynth.getState().update((p) => {
		const voices = [index === 0 ? {
			...p.voices[0],
			...partial
		} : p.voices[0], index === 1 ? {
			...p.voices[1],
			...partial
		} : p.voices[1]];
		return {
			...p,
			voices
		};
	});
}
function SoundingNote({ index }) {
	const live = useMeter();
	const fallback = useSynth((s) => {
		const voice = s.patch.voices[index];
		const degree = voice.seqToOsc ? voice.steps[0] : 0;
		return voiceMidi(voice.note + voice.cents / 100, degree, s.patch.scale, s.patch.root, s.patch.oscQuant);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "font-display text-3xl leading-none tracking-widest text-fg tabular-nums",
		children: midiName(live.playing ? live.notes[index] : fallback)
	});
}
function VoiceCard({ index }) {
	const voice = useSynth((s) => s.patch.voices[index]);
	const scale = useSynth((s) => s.patch.scale);
	const root = useSynth((s) => s.patch.root);
	const quant = useSynth((s) => s.patch.oscQuant);
	const ratio = useSynth((s) => ratioFor(s.patch, index === 0 ? 1 : 2));
	const live = useMeter();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Plate, {
		index: index === 0 ? "VCO 1" : "VCO 2",
		title: index === 0 ? "Sequencer 1" : "Sequencer 2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-xs tracking-widest text-muted uppercase",
					children: "Polyrhythm"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-4xl leading-none tracking-widest text-spice",
					children: ratio
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-right",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-xs tracking-widest text-muted uppercase",
						children: "Sounding"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SoundingNote, { index })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex flex-wrap items-end gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
						label: "Freq",
						size: "lg",
						min: 24,
						max: 84,
						step: 1,
						value: voice.note,
						readout: midiName(voice.note),
						caption: "",
						format: (v) => midiName(v),
						onChange: (note) => setVoice(index, { note })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
						label: "Fine",
						size: "sm",
						min: -50,
						max: 50,
						step: 1,
						value: voice.cents,
						format: (v) => `${v > 0 ? "+" : ""}${v} ct`,
						onChange: (cents) => setVoice(index, { cents })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-36 flex-1 flex-col gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-xs tracking-widest text-muted uppercase",
							children: "Wave"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-3 gap-1",
							children: [
								"saw",
								"square",
								"tri"
							].map((wave) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								pressed: voice.wave === wave,
								onClick: () => setVoice(index, { wave }),
								children: wave === "square" ? "Sqr" : wave
							}, wave))
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 grid grid-cols-3 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
						label: "Width",
						size: "sm",
						min: .08,
						max: .92,
						step: .01,
						value: voice.pw,
						format: (v) => `${Math.round(v * 100)}`,
						onChange: (pw) => setVoice(index, { pw })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
						label: "Sub 1",
						size: "md",
						min: 1,
						max: 16,
						step: 1,
						value: voice.sub1,
						readout: String(voice.sub1),
						caption: subLabel(voice.sub1),
						onChange: (sub1) => setVoice(index, { sub1 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
						label: "Sub 2",
						size: "md",
						min: 1,
						max: 16,
						step: 1,
						value: voice.sub2,
						readout: String(voice.sub2),
						caption: subLabel(voice.sub2),
						onChange: (sub2) => setVoice(index, { sub2 })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					pressed: voice.seqToOsc,
					onClick: () => setVoice(index, { seqToOsc: !voice.seqToOsc }),
					children: voice.seqToOsc ? "Seq drives pitch" : "Seq pitch off"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-4 gap-2",
				children: voice.steps.map((degree, step) => {
					const note = midiName(voiceMidi(voice.note + voice.cents / 100, voice.seqToOsc ? degree : 0, scale, root, quant));
					const active = live.playing && live.step[index] === step && step < voice.length;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
						label: `Step ${step + 1}`,
						size: "md",
						min: -8,
						max: 8,
						step: 1,
						value: degree,
						hot: active,
						readout: formatDegree(degree),
						caption: step < voice.length ? note : "off",
						onChange: (next) => {
							const steps = [...voice.steps];
							steps[step] = next;
							setVoice(index, { steps });
						}
					}, step);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 font-display text-xs tracking-widest text-muted uppercase",
					children: "Length"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-4 gap-1",
					children: [
						1,
						2,
						3,
						4
					].map((len) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						pressed: voice.length === len,
						onClick: () => setVoice(index, { length: len }),
						children: len
					}, len))
				})]
			})
		]
	});
}
function RhythmBank() {
	const rhythms = useSynth((s) => s.patch.rhythms);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Plate, {
		index: "CLK ×4",
		title: "Rhythm generators",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-2 gap-3 sm:grid-cols-4",
			children: rhythms.map((rhythm, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "inset-well flex flex-col items-center gap-2 px-2 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
					label: `Rhy ${index + 1}`,
					size: "lg",
					min: 1,
					max: 16,
					step: 1,
					value: rhythm.div,
					readout: String(rhythm.div),
					caption: `÷${rhythm.div}`,
					onChange: (div) => useSynth.getState().update((p) => {
						const next = p.rhythms.map((r, i) => i === index ? {
							...r,
							div
						} : r);
						return {
							...p,
							rhythms: next
						};
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid w-full grid-cols-2 gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						pressed: rhythm.to1,
						label: `Assign rhythm ${index + 1} to sequencer 1`,
						onClick: () => useSynth.getState().update((p) => {
							const next = p.rhythms.map((r, i) => i === index ? {
								...r,
								to1: !r.to1
							} : r);
							return {
								...p,
								rhythms: next
							};
						}),
						children: "S1"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						pressed: rhythm.to2,
						label: `Assign rhythm ${index + 1} to sequencer 2`,
						onClick: () => useSynth.getState().update((p) => {
							const next = p.rhythms.map((r, i) => i === index ? {
								...r,
								to2: !r.to2
							} : r);
							return {
								...p,
								rhythms: next
							};
						}),
						children: "S2"
					})]
				})]
			}, index))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm leading-relaxed text-muted",
			children: "Each generator fires every N master pulses. S1 and S2 send that clock to a sequencer. 3 and 4 together are a 3-against-4."
		})]
	});
}
function EnvReadout() {
	const live = useMeter();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mb-3 grid grid-cols-2 gap-3",
		children: [["VCA", live.eg[0]], ["VCF", live.eg[1]]].map(([label, level]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-1 flex justify-between font-display text-xs tracking-widest text-muted uppercase",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "tabular-nums",
				children: Math.round(Number(level) * 100)
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "env-bar",
			"aria-hidden": true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: `${Math.round(Number(level) * 100)}%` } })
		})] }, String(label)))
	});
}
function SoundPanel() {
	const filter = useSynth((s) => s.patch.filter);
	const eg = useSynth((s) => s.patch.eg);
	const drive = useSynth((s) => s.patch.drive);
	const vcaMode = useSynth((s) => s.patch.vcaMode);
	const delay = useSynth((s) => s.patch.delay);
	const voices = useSynth((s) => s.patch.voices);
	const levels = [
		voices[0].level,
		voices[0].sub1Level,
		voices[0].sub2Level,
		voices[1].level,
		voices[1].sub1Level,
		voices[1].sub2Level
	];
	const labels = [
		"Osc 1",
		"Sub 1A",
		"Sub 1B",
		"Osc 2",
		"Sub 2A",
		"Sub 2B"
	];
	const setLevel = (i, value) => {
		const key = [
			"level",
			"sub1Level",
			"sub2Level"
		][i % 3];
		setVoice(i < 3 ? 0 : 1, { [key]: value });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-3 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Plate, {
			index: "VCF",
			title: "Filter and envelopes",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnvReadout, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 grid grid-cols-3 gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
							label: "Cutoff",
							size: "lg",
							min: 0,
							max: 1,
							step: .01,
							value: filter.cutoff,
							format: formatHz,
							onChange: (cutoff) => useSynth.getState().update((p) => ({
								...p,
								filter: {
									...p.filter,
									cutoff
								}
							}))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
							label: "Res",
							size: "md",
							min: 0,
							max: 1,
							step: .01,
							value: filter.res,
							format: (v) => `${Math.round(v * 100)}`,
							onChange: (res) => useSynth.getState().update((p) => ({
								...p,
								filter: {
									...p.filter,
									res
								}
							}))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
							label: "EG amt",
							size: "md",
							min: -1,
							max: 1,
							step: .01,
							value: filter.egAmount,
							format: formatSigned,
							onChange: (egAmount) => useSynth.getState().update((p) => ({
								...p,
								filter: {
									...p.filter,
									egAmount
								}
							}))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-3 sm:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
							label: "VCA atk",
							size: "sm",
							scale: "log",
							min: .001,
							max: 1.5,
							step: .001,
							value: eg[0].attack,
							format: formatTime,
							onChange: (attack) => useSynth.getState().update((p) => ({
								...p,
								eg: [{
									...p.eg[0],
									attack
								}, p.eg[1]]
							}))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
							label: "VCA dec",
							size: "sm",
							scale: "log",
							min: .02,
							max: 4,
							step: .001,
							value: eg[0].decay,
							format: formatTime,
							onChange: (decay) => useSynth.getState().update((p) => ({
								...p,
								eg: [{
									...p.eg[0],
									decay
								}, p.eg[1]]
							}))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
							label: "VCF atk",
							size: "sm",
							scale: "log",
							min: .001,
							max: 1.5,
							step: .001,
							value: eg[1].attack,
							format: formatTime,
							onChange: (attack) => useSynth.getState().update((p) => ({
								...p,
								eg: [p.eg[0], {
									...p.eg[1],
									attack
								}]
							}))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
							label: "VCF dec",
							size: "sm",
							scale: "log",
							min: .02,
							max: 4,
							step: .001,
							value: eg[1].decay,
							format: formatTime,
							onChange: (decay) => useSynth.getState().update((p) => ({
								...p,
								eg: [p.eg[0], {
									...p.eg[1],
									decay
								}]
							}))
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Plate, {
			index: "MIX",
			title: "Mixer and echo",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-3 text-sm text-muted",
					children: "Voices sum, then drive, filter, VCA, echo."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-4 grid grid-cols-3 gap-2 sm:grid-cols-6",
					children: labels.map((label, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
						label,
						size: "sm",
						min: 0,
						max: 1,
						step: .01,
						value: levels[i] ?? 0,
						format: (v) => `${Math.round(v * 100)}`,
						onChange: (value) => setLevel(i, value)
					}, label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 flex flex-wrap items-end gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
						label: "Drive",
						size: "sm",
						min: .4,
						max: 6,
						step: .01,
						value: drive,
						format: (v) => v.toFixed(1),
						onChange: (next) => useSynth.getState().update((p) => ({
							...p,
							drive: next
						}))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-2 font-display text-xs tracking-widest text-muted uppercase",
						children: "VCA"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							pressed: vcaMode === "eg",
							onClick: () => useSynth.getState().update((p) => ({
								...p,
								vcaMode: "eg"
							})),
							children: "EG"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							pressed: vcaMode === "drone",
							onClick: () => useSynth.getState().update((p) => ({
								...p,
								vcaMode: "drone"
							})),
							children: "Drone"
						})]
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "mb-2 block font-display text-xs tracking-widest text-muted uppercase",
					htmlFor: "echo-time",
					children: "Echo time"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					id: "echo-time",
					className: "panel-select mb-3",
					value: delay.div,
					onChange: (event) => useSynth.getState().update((p) => ({
						...p,
						delay: {
							...p.delay,
							div: event.target.value
						}
					})),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "off",
							children: "Off"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "1/16",
							children: "1/16"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "1/8",
							children: "1/8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "1/8d",
							children: "1/8 dotted"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "1/4",
							children: "1/4"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "1/2",
							children: "1/2"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
						label: "Echo",
						size: "sm",
						min: 0,
						max: .85,
						step: .01,
						value: delay.mix,
						format: (v) => `${Math.round(v * 100)}`,
						onChange: (mix) => useSynth.getState().update((p) => ({
							...p,
							delay: {
								...p.delay,
								mix
							}
						}))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
						label: "Repeat",
						size: "sm",
						min: 0,
						max: .8,
						step: .01,
						value: delay.fb,
						format: (v) => `${Math.round(v * 100)}`,
						onChange: (fb) => useSynth.getState().update((p) => ({
							...p,
							delay: {
								...p.delay,
								fb
							}
						}))
					})]
				})
			]
		})]
	});
}
function Patchbay() {
	const cables = useSynth((s) => s.patch.cables);
	const rhythms = useSynth((s) => s.patch.rhythms);
	const track1 = useSynth((s) => s.patch.voices[0].seqToOsc);
	const track2 = useSynth((s) => s.patch.voices[1].seqToOsc);
	const [armed, setArmed] = (0, import_react.useState)(null);
	const [hint, setHint] = (0, import_react.useState)("Hover a jack to read the path. Pitch normals stay put. A cable into a clock or trigger replaces that normal.");
	const normals = (0, import_react.useMemo)(() => {
		const seq1 = cables.some((c) => c.to === "seq1clk");
		const seq2 = cables.some((c) => c.to === "seq2clk");
		const eg1 = cables.some((c) => c.to === "eg1trig");
		const eg2 = cables.some((c) => c.to === "eg2trig");
		const r1 = rhythms.filter((r) => r.to1).map((r) => `÷${r.div}`);
		const r2 = rhythms.filter((r) => r.to2).map((r) => `÷${r.div}`);
		return [
			track1 ? "SEQ 1 → VCO 1" : "SEQ 1 pitch open",
			track2 ? "SEQ 2 → VCO 2" : "SEQ 2 pitch open",
			seq1 ? "SEQ 1 clock patched" : `SEQ 1 clock ${r1.join(" + ") || "idle"}`,
			seq2 ? "SEQ 2 clock patched" : `SEQ 2 clock ${r2.join(" + ") || "idle"}`,
			eg1 ? "VCA trig patched" : "VCA trig every step",
			eg2 ? "VCF trig patched" : "VCF trig every step"
		];
	}, [
		cables,
		rhythms,
		track1,
		track2
	]);
	const connect = (to) => {
		if (!armed) return;
		useSynth.getState().update((p) => {
			const existing = p.cables.find((c) => c.from === armed && c.to === to);
			if (existing) return {
				...p,
				cables: p.cables.filter((c) => c.id !== existing.id)
			};
			if (p.cables.length >= 8) return p;
			return {
				...p,
				cables: [...p.cables, makeCable(armed, to, destKind(to) === "replace" ? 1 : .65)]
			};
		});
		setArmed(null);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Plate, {
		index: "32",
		title: "Patchbay",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-3 text-sm leading-relaxed text-fg",
				children: hint
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-3 flex flex-wrap gap-1",
				children: normals.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "inset-well px-2 py-1 font-display text-xs tracking-widest text-muted uppercase",
					children: line
				}, line))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 font-display text-xs tracking-widest text-muted uppercase",
					children: "From"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-1",
					children: SOURCES.map((source) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						pressed: armed === source.id,
						label: source.label,
						onClick: () => setArmed((current) => current === source.id ? null : source.id),
						onEnter: () => setHint(`${source.label} output. Tap it, then tap an input.`),
						children: source.label
					}, source.id))
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 font-display text-xs tracking-widest text-muted uppercase",
					children: armed ? `Into — ${armed}` : "Into"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-1",
					children: DESTS.map((dest) => {
						const used = cables.some((c) => c.to === dest.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							pressed: used,
							disabled: !armed,
							label: dest.label,
							onClick: () => connect(dest.id),
							onEnter: () => setHint(used ? `${dest.label} is patched. ${dest.kind === "replace" ? "This cable replaces the normal." : "This cable adds to the normal."}` : `${dest.label} input. ${dest.kind === "replace" ? "A cable here replaces the normal." : "A cable here adds to the normal."}`),
							children: dest.label
						}, dest.id);
					})
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 flex flex-col gap-2",
				children: cables.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "text-sm text-muted",
					children: "No cables. The instrument is fully normalled."
				}) : cables.map((cable) => {
					const from = SOURCES.find((s) => s.id === cable.from)?.label ?? cable.from;
					const dest = DESTS.find((d) => d.id === cable.to);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "inset-well flex flex-wrap items-center gap-3 px-2 py-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-36 font-display text-sm tracking-widest text-fg uppercase",
								children: [
									from,
									" → ",
									dest?.label
								]
							}),
							dest?.kind === "add" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
								label: "Amount",
								size: "sm",
								min: -1,
								max: 1,
								step: .01,
								value: cable.amount,
								format: formatSigned,
								onChange: (amount) => useSynth.getState().update((p) => ({
									...p,
									cables: p.cables.map((c) => c.id === cable.id ? {
										...c,
										amount
									} : c)
								}))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs tracking-widest text-spice uppercase",
								children: "Replaces normal"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ml-auto inline-flex size-11 items-center justify-center rounded-sm border border-line text-fg",
								"aria-label": `Remove ${from} to ${dest?.label}`,
								onClick: () => useSynth.getState().update((p) => ({
									...p,
									cables: p.cables.filter((c) => c.id !== cable.id)
								})),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
									size: 16,
									"aria-hidden": true
								})
							})
						]
					}, cable.id);
				})
			}),
			cables.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					onClick: () => useSynth.getState().update((p) => ({
						...p,
						cables: []
					})),
					children: "Clear cables"
				})
			}) : null
		]
	});
}
function PeakLed() {
	const live = useMeter();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("led", live.peak > .08 && "led-on"),
		"aria-hidden": true
	});
}
function PulseProbe() {
	const live = useMeter();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		id: "pulse-probe",
		className: "sr-only",
		"data-pulse": live.pulsesFired
	});
}
function Instrument() {
	const patch = useSynth((s) => s.patch);
	const presetName = useSynth((s) => s.presetName);
	const dirty = useSynth((s) => s.dirty);
	const ready = useSynth((s) => s.ready);
	const sounding = useClock((s) => s.playing && s.armed.undertone);
	(0, import_react.useEffect)(() => {
		useSynth.getState().hydrate();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		const id = window.setTimeout(persistSynth, 200);
		return () => window.clearTimeout(id);
	}, [
		patch,
		presetName,
		dirty,
		ready
	]);
	const preset = PRESETS.find((item) => item.name === presetName);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-start justify-between gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "screw mt-1",
						"aria-hidden": true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-4xl leading-none tracking-widest text-fg xl:text-5xl",
							children: "UNDERTONE"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-display text-sm tracking-widest text-muted uppercase",
							children: "UT-4 · Semi-modular"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-1 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("led", sounding && "led-run"),
							"aria-hidden": true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "screw",
							"aria-hidden": true
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "plate order-2 p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-end gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
							label: "Level",
							size: "md",
							min: 0,
							max: 1,
							step: .01,
							value: patch.volume,
							format: (v) => `${Math.round(v * 100)}`,
							onChange: (volume) => useSynth.getState().setVolume(volume)
						}), sounding ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PeakLed, {}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-2 font-display text-xs tracking-widest text-muted uppercase",
							children: "Clock · pulses per beat"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-4 gap-1 xl:max-w-md",
							children: [
								1,
								2,
								4,
								8
							].map((rate) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								pressed: patch.pulse === rate,
								onClick: () => useSynth.getState().update((p) => ({
									...p,
									pulse: rate
								})),
								children: [rate, "×"]
							}, rate))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm leading-relaxed text-muted",
						children: [dirty ? "Your saved patch is loaded." : "Starts from 3-against-4, A minor.", " Play is the transport above. Tempo is on Ratchet, and this module steps only when a clock is patched into it. Drag a knob up to raise it."]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bench-split order-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "inset-well h-44 overflow-hidden",
							"aria-label": "Polyrhythm display",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scope, {
								rhythms: patch.rhythms,
								cables: patch.cables,
								playing: sounding
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PulseProbe, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RhythmBank, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 lg:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceCard, { index: 0 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceCard, { index: 1 })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SoundPanel, {})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Patchbay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBay, {})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "order-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Plate, {
					index: "KEY",
					title: "Scale and presets",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-2 block font-display text-xs tracking-widest text-muted uppercase",
								htmlFor: "root",
								children: "Root"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								id: "root",
								className: "panel-select",
								value: patch.root,
								onChange: (event) => useSynth.getState().update((p) => ({
									...p,
									root: Number(event.target.value)
								})),
								children: NOTE_NAMES.map((name, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: index,
									children: name
								}, name))
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-2 block font-display text-xs tracking-widest text-muted uppercase",
								htmlFor: "scale",
								children: "Scale"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								id: "scale",
								className: "panel-select",
								value: patch.scale,
								onChange: (event) => useSynth.getState().update((p) => ({
									...p,
									scale: event.target.value
								})),
								children: SCALES.map((scale) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: scale.id,
									children: scale.label
								}, scale.id))
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								pressed: patch.oscQuant,
								onClick: () => useSynth.getState().update((p) => ({
									...p,
									oscQuant: !p.oscQuant
								})),
								children: patch.oscQuant ? "Quantize on" : "Quantize off"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "mt-4 mb-2 block font-display text-xs tracking-widest text-muted uppercase",
							htmlFor: "preset",
							children: ["Preset ", dirty ? "· edited" : ""]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							id: "preset",
							className: "panel-select",
							value: presetName,
							onChange: (event) => useSynth.getState().loadPreset(event.target.value),
							children: PRESETS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item.name,
								children: item.name
							}, item.name))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: preset?.blurb
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
									onClick: () => useSynth.getState().update(randomDivisors),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shuffle, {
										size: 15,
										"aria-hidden": true
									}), " Rhythms"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
									onClick: () => useSynth.getState().update(randomSteps),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dices, {
										size: 15,
										"aria-hidden": true
									}), " Steps"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
									onClick: () => useSynth.getState().update(oddSubs),
									children: "Odd subs"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
									onClick: () => useSynth.getState().update(unisonSteps),
									children: "Unison steps"
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "plate order-4 p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
					className: "cursor-pointer font-display text-lg tracking-widest text-fg uppercase",
					children: "How the polyrhythm works"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-col gap-3 text-sm leading-relaxed text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Each voice is a main oscillator plus two undertones. An undertone divides that oscillator by a whole number. ÷2 is an octave down. ÷3 is an octave and a just fifth down. ÷5 and ÷7 are the strange ones." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The clock is the tempo. Rhythm generators count that clock and fire every N pulses. Sequencer 1 starts wired to rhythms 1 and 2, sequencer 2 to rhythms 3 and 4. If both of a pair are active, the sequence steps on either hit — 3 against 4 repeats every 12 clocks." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Both envelopes retrigger whenever either sequencer steps, so you hear the polyrhythm in the pluck, not only in the pitch. The patchbay is there when you want a rhythm to open the filter, reset a sequence, or frequency-modulate the other voice instead." })
					]
				})]
			})
		]
	});
}
function Home() {
	const machine = useBench((s) => s.machine);
	(0, import_react.useEffect)(() => {
		useBench.getState().hydrate();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		module: machine,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeysListen, { target: machine === "latch" || machine === "loom" ? machine : null }),
			machine === "undertone" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instrument, {}) : null,
			machine === "rivet" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rivet, {}) : null,
			machine === "latch" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Latch, {}) : null,
			machine === "tread" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tread, {}) : null,
			machine === "maze" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maze, {}) : null,
			machine === "loom" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loom, {}) : null,
			machine === "ratchet" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ratchet, {}) : null,
			machine === "desk" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Desk, {}) : null
		]
	});
}
//#endregion
export { Home as component, host as n, routes_cOaZgpD5_exports as r, boot as t };
