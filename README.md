# Bench

A rack of six instruments, a clock module, and a mixer. You can leave them running and move between panels without the music stopping, then mix them on the Desk.

## The rack

On a phone the controls stack. On a wide screen the patchbay sits to the right of the knobs, the way a hardware faceplate does. Each module has its own cable color, and hovering or focusing a jack tells you what that path does.

Nothing starts by itself. Press Play when you want the sequencers to run. Tempo, from 40 to 240, lives on Ratchet. A sequencer only steps if a Ratchet clock is patched into that module. The button under Play turns only the module you are looking at on or off. Ratchet and the Desk have no on/off of their own. The small lights on the other tabs stay lit for modules that are still in the song.

Knobs, cables, patterns, tempo, and which modules are armed stay on this device when you leave. The transport does not. Come back and press Play. That memory is not an account: it lives in this browser, and clearing the site’s saved data clears it.

## How to play

1. Open a module and press Play. If nothing else is armed, that module turns on with the transport. If others are already on, Play only starts it.
2. Clocks are already normalled: a 16th from Ratchet into every instrument. Open Ratchet to change the tempo, move a module to the 8th, quarter, or half clock, or pull a cable so that sequencer holds.
3. Turn on the other modules you want in the song. Switch tabs freely. They keep sounding.
4. Drag a knob up to raise it and down to lower it. Hold Shift while dragging for a finer move. With a knob focused, the arrow keys step it. Home and End jump to the ends.
5. On Latch or Loom, play the on-screen keys, the computer keyboard, or a MIDI keyboard. The A row is the white keys starting on C. W E T Y U O P are the black keys. Z and X move the octave. MIDI notes, the sustain pedal, and the pitch wheel are read on every channel. Knobs are not mapped to MIDI.
6. Set levels on the Desk last. Each strip is Level, Pan, Send, Verb, and Mute. Mute on the Desk is a mix mute. Off on a module stops that sequencer from following its clock. The keyboards still play.

On every module except Rivet, the spacebar starts and stops, unless you are typing in a field or adjusting a knob. On Rivet, space is the kick. Use the Play button there.

## Experiments

Under Play, name a take and press Save. That stores the whole bench together: every pattern, knob, cable, the tempo, which clocks are patched, which modules are armed, and the Desk. Tap the name to bring that experiment back. Recall stops the clock, so it returns quiet, and it opens the module you were on when you saved. Saving the same name again replaces that take. An empty name becomes Experiment 1, Experiment 2, and so on. The shelf holds sixteen. Remove one to save another.

The bench still keeps whatever you were doing last, on its own. An experiment is a named snapshot beside that. Loading a kit or a preset replaces only that one instrument.

## Modules

### Undertone — UT-4

A semi-modular polyrhythm synth. Two voices, each a main oscillator plus two undertones. An undertone divides that oscillator by a whole number. ÷1 is unison, ÷2 is an octave down, ÷3 is a just twelfth down, and ÷5 and ÷7 are the stranger intervals. The caption under Sub 1 and Sub 2 names the interval. Waves are saw, square, and triangle. Width sets the pulse width of the square.

The clock above the rhythms is whatever Ratchet has patched in. Pulses per beat (1×, 2×, 4×, 8×) decides how fine Undertone counts that tempo. Four rhythm generators each fire every N of those pulses. S1 and S2 send a generator to sequencer 1 or 2. Both can be on. If a pair is active, the sequence steps on either hit, so 3 against 4 repeats every 12 clocks. Sequencer 1 starts on rhythms 1 and 2, sequencer 2 on 3 and 4.

Each sequencer is four steps, degrees from −8 to +8, with a length of 1 to 4. Seq drives pitch lets those degrees move the oscillator. Turn it off and the voice holds its Freq. Root and Scale, plus Quantize, pull the sounding notes onto a scale. Both envelopes retrigger whenever either sequencer steps, so the polyrhythm shows up in the pluck, not only in the pitch. VCA can follow that envelope or sit open as a drone.

The mixer is Osc 1, its two undertones, Osc 2, and its two undertones, then drive, the filter, the VCA, and a tempo-synced echo (off, 1/16, 1/8, dotted 1/8, 1/4, 1/2).

The patchbay starts fully normalled. Tap an output, then an input. Eight cables at most. VCO, cutoff, resonance, VCA, and pulse width add to what is already there, and those cables have an amount. A cable into a clock, a trigger, or a reset replaces that normal. Pitch from a sequencer stays connected even when you patch the sequence somewhere else. Hover a jack to read the path. Clear cables returns to the normals.

| Outputs | Inputs that add | Inputs that replace |
|---|---|---|
| RHY 1–4, CLOCK | VCO 1, VCO 2 | SEQ 1 CLK, SEQ 2 CLK |
| SEQ 1, SEQ 2 | CUTOFF, RES | SEQ 1 RST, SEQ 2 RST |
| EG VCA, EG VCF | VCA, PW 1, PW 2 | VCA TRIG, VCF TRIG |
| OSC 1, OSC 2 | | |

Presets: Three Against Four, Sevenfold, Pluck Lattice, Just Octaves, Slow Drones, Odd Undertones, Clockwork, Hollow Fifths. Rhythms shuffles the divisions. Steps rolls new sequencer degrees. Odd subs picks the stranger undertones. Unison steps lines the two sequencers up. The strip above the rhythms draws who is firing.

### Rivet — RV-10

Ten synthesized drums on one clock. Each voice has its own 16 steps, and Length can be shorter, so the parts fall out of phase. Three Over Four is the kit that shows this: kick in 16, snare in 12, hat in 10, clave in 7.

Kits sit at the top: Floor, Offbeat, Three Over Four, Shop. Loading one replaces the steps and the voice settings. Swing delays the off-sixteenths. Stutter repeats a hit inside its step, on every drum. Repeat sets how fast those repeats are. Level is the whole kit.

Play it from the number row, the number pad, or the pads on screen.

| Key | Drum | Knobs |
|---|---|---|
| 0 or space | Kick | Pitch, Bend, Decay, Click |
| 1 | Snare | Tune, Snap, Decay, Color |
| 2 | Lo tom | Pitch, Bend, Decay, Tone |
| 3 | Hi tom | Pitch, Bend, Decay, Tone |
| 4 | Closed hat | Pitch, Decay, Color, Metal |
| 5 | Open hat | Pitch, Decay, Color, Metal |
| 6 | Clap | Body, Decay, Spread, Color |
| 7 | Clave | Pitch, Decay, Click, Tone |
| 8 | Agogo | Pitch, Interval, Decay, Bright |
| 9 | Crash | Pitch, Decay, Metal, Color |

While the clock is running, a tap prints onto that drum’s step. The pad lights, and the playhead outlines the step. Steps writes a normal hit. Accent writes a harder one. Double writes a diddle: the step strikes, then strikes again halfway through, and both notes take the accent if the step has one. A step marked with a small 2 is a double. On the agogo, accent is the higher bell. A closed hat cuts the open hat, and the open hat cuts the closed hat. While the clock is stopped you still hear the drum, and Double still plays both notes, but the pattern is left alone. If the clock is already running and Rivet was off, the first tap turns Rivet on, so the kit joins the song.

Tap a step to toggle it. In Double, the tap turns the diddle on or off and leaves a single hit in place. Steps past Length are dim. Mute silences one voice. The Steps button next to Mute scrambles that voice’s pattern. Each voice also has Level and Pan before the mix leaves on the brass cable into the Desk.

The bay on the right is normalled, not a place you run new cables. It reads Clock to Steps, Hat choke, Accent to Level, Double to 32nd, and Voices to Desk.

### Latch — LT-32

One oscillator for bass lines, repeating figures, and notes you play by hand. Saw or pulse. The step rate is 1/16, 1/8, or 1/4 of the clock Ratchet has patched in. Sustain holds a gated step open instead of letting it decay.

The keyboard plays with the clock stopped or running. A held note takes the pitch and opens the envelope until you let go. The computer keyboard and any MIDI keyboard do the same while this panel is open. The pitch wheel bends about two semitones. The sustain pedal holds notes you have released.

Width, Cutoff, Res, and EG amt shape the tone. Attack and Decay are the envelope. LFO is a triangle from the rate knob. Glide slews between notes. Level is this voice before the Desk.

Thirty-two steps, shown eight at a time. Each step is a pitch in semitones, 0 through 24, and a gate. Off steps are silent. On steps play that pitch. A key overrides the sequence until you release it.

The patchbay adds to the normals. Tap an output, then an input. The sequence is always the oscillator’s pitch. A cable adds more. The envelope is already the filter amount. The Width knob is already the pulse width. The envelope is already the loudness.

| Output | What it is | Useful into |
|---|---|---|
| LFO | The triangle | Width, Cutoff, VCO |
| EG | Attack and decay | Cutoff, VCA, VCO |
| SEQ | The step pitch | VCO, Cutoff |

Presets: Bass row, a 32-step line with the envelope opening the filter. Pulse walk, a pulse wave on slower steps with the LFO moving the width.

### Tread — TR-8

One drum voice made of two oscillators, noise, and three decays, stepped through eight hits. It is for kicks, toms, and metallic percussion rather than a full kit. Use it beside Rivet when you want a second, more patchable drum.

Tune sets the note. Interval sets how far the second oscillator sits from the first. Mix blends them. Noise and FM roughen the hit. Pitch decay and P amt are the pitch drop. Filter decay and F amt open the filter, then let it close. Amp decay is the length of the hit. Cutoff and Res sit under that.

Eight pitch knobs, P 1 through P 8, are semitones above the tune, from 0 to 36. Eight velocity knobs, V 1 through V 8, are how hard each step hits. Velocity is already normalled into the amplifier and the filter depth.

The patchbay adds on top of those normals.

| Output | Normal | Also useful into |
|---|---|---|
| Pitch EG | Oscillator pitch, by P amt | Cutoff, Amp |
| Filter EG | Cutoff, by F amt | Pitch, Amp |
| Velocity | Amp and filter depth | Pitch, Cutoff |

Presets: Thump, low and short with velocity on every step. Metal, higher, with more noise and FM.

### Maze — MZ-2

Two oscillators tuned by two looping lanes that slowly rewrite themselves. Lane A always tunes oscillator A. Lane B tunes oscillator B. The low bits of each lane pick a pentatonic step. You do not program the notes. You set how long each lane is and how often it corrupts.

Length is 1 to 16 steps. Different lengths are the polyrhythm. Corrupt is the chance, each time that lane advances, that a bit flips and the melody changes. Divide slows lane B against the clock Ratchet has patched in: 1 is every tick, 4 is every fourth. Tune is the center note. Spread pulls the two oscillators apart. Mix balances them. Fold reflects the summed wave back on itself. Each clock tick opens the filter by EG amt, then Decay lets it close.

The bay is normalled: Lane A to Osc A, Lane B to Osc B, Mix to Folder, EG to Filter, and Filter out on the rose cable to the Desk.

Presets: Drift, two lengths with lane B corrupting faster. Folded, the folder pushed and both lanes flipping often.

### Loom — LM-4

Four oscillators, one filter, and one envelope, for chords and drones. Saw or pulse. Root sets the bottom of the stack. 2nd, 3rd, and 4th are semitone intervals above it. Spread pulls the oscillators a few cents apart. One held note keeps that stack. Two, three, or four held notes replace it. The computer keyboard and any MIDI keyboard play while this panel is open, with the clock stopped or running.

Thirty-two steps, eight at a time. Each step offsets the root, and a gate lets that step sound. The sequence only advances when a Ratchet clock is patched into Loom. Held keys take over until you let go.

The shared envelope opens the filter by EG amt, then settles at Sustain and releases when the notes stop. Level is this voice before the Desk.

Presets: Fifths, a slow filter and a sequence that taps the root. Pulse stack, pulse waves a minor third apart.

### Ratchet

Tempo, and four clocks: 16th, 8th, quarter, and half. Play starts the transport. A module steps only if one of these clocks is patched into it. A new clock replaces the one already on that module. Tap the same pair again, or Clear cables, to pull it. With no cable, that sequencer holds. The keyboards on Latch and Loom still play.

The rack starts with a 16th patched into every instrument, so pressing Play still moves the sequencers.

### Desk

Six strips, one per instrument: Undertone, Rivet, Latch, Tread, Maze, Loom. Each has Level, Pan, Send, Verb, and Mute. Send taps that channel into one shared delay. Verb taps it into the reverb. The master is Level, Drive, Delay time, Repeat, Echo, and the reverb: room, decay, size, tone, color, and the machine (room, hall, plate, bloom, cloud, shimmer, chorale). Drive shapes the whole sum.

The audio bay can also send a module into Desk’s reverb. The dry channel stays up until you mute it.

A practical balance: keep the instrument Levels moderate, set the picture with the strips, then bring the master up until it is loud without flattening. If the sum is harsh, lower Drive before you lower everything else.

## Changelog

### 16 December 2026 — Prism out, Loom and Ratchet in

Prism, the ten-band filter, and the microphone are gone. The Desk no longer has a shared filter insert. An old Prism strip, and a session that was sitting on Prism, open as Loom.

Loom is four oscillators through one filter and one envelope. Saw or pulse, three intervals, a spread in cents, and attack, decay, sustain, and release. A 32-step sequence offsets the root. One held note keeps that interval stack. Two or more notes replace it. The keys play with the clock stopped or running, and they override the sequence until you let go. Presets are Fifths and Pulse stack.

Ratchet holds the tempo, from 40 to 240, and four clocks: 16th, 8th, quarter, and half. Each instrument takes one. A 16th starts patched into all six, so Play still runs the sequencers. Pull a cable and that sequencer holds. A new clock replaces the one already there.

Latch has the same keyboard. A held note stays open instead of decaying, including while the clock is stopped, and the keys override the sequence and the arp. The Glide knob slews those notes.

On the computer, the A row is the white keys starting on C. W E T Y U O P are the black keys. Z and X move the octave. MIDI reads notes, the sustain pedal, and the pitch wheel on every channel, into whichever of Latch or Loom is open. Nothing is mapped to knobs.

Play starts and stops the sequencers. Turning a module off stops only that sequencer. The keyboards still play. Mute on the Desk is what silences a channel.

### 16 December 2026 — Rivet doubles

Double, beside Steps and Accent, marks one step as a diddle. That drum strikes on the beat and again halfway through the step. Swing still stretches the step, and the second hit stays in the middle. Both notes are full hits. If the step is also accented, both are accented. Stutter does not pile on.

A doubled step shows a small 2, like 4². Tap it again in Double and the diddle comes off, but the single hit stays. Steps still clears the step. While the clock is running, a tap in Double prints the diddle. With the clock stopped you still hear both hits, and the pattern is left alone. It works on all ten drums.
