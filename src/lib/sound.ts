export type Kingdom = 'chera' | 'chola' | 'pandya';

// Mohanam: C D E G A. Frequencies in Hz.
const N = {
	C3: 130.81,
	G3: 196.0,
	C4: 261.63,
	D4: 293.66,
	E4: 329.63,
	G4: 392.0,
	A4: 440.0,
	C5: 523.25,
	D5: 587.33,
	E5: 659.25
};

const MASTER_VOLUME = 0.12;
const FADE_OUT = 0.3;

type AudioCtor = typeof AudioContext;

export function createSound() {
	let ctx: AudioContext | null = null;
	let master: GainNode | null = null;
	let voice: GainNode | null = null;
	let voiceNodes: AudioScheduledSourceNode[] = [];
	let lastStart = 0;

	function note(
		freq: number,
		start: number,
		dur: number,
		type: OscillatorType,
		peak: number,
		attack: number,
		out: GainNode,
		extra?: (osc: OscillatorNode, gain: GainNode) => void
	) {
		if (!ctx) return;
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = type;
		osc.frequency.value = freq;
		gain.gain.setValueAtTime(0.0001, start);
		gain.gain.linearRampToValueAtTime(peak, start + attack);
		gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
		osc.connect(gain).connect(out);
		extra?.(osc, gain);
		osc.start(start);
		osc.stop(start + dur + 0.05);
		voiceNodes.push(osc);
	}

	// Chera: a plucked string (veena-like) climbing and falling through the scale.
	function chera(t: number, out: GainNode) {
		const phrase = [N.C4, N.D4, N.E4, N.G4, N.A4, N.G4, N.E4, N.D4, N.C4];
		phrase.forEach((f, i) => {
			const s = t + i * 0.26;
			note(f, s, 1.1, 'triangle', 0.5, 0.008, out);
			note(f * 2, s, 0.5, 'sine', 0.12, 0.008, out);
		});
	}

	// Chola: a temple bell with a low drone beneath it.
	function chola(t: number, out: GainNode) {
		const partials: [number, number, number][] = [
			[1, 0.5, 3.2],
			[2.0, 0.25, 2.4],
			[2.76, 0.2, 1.8],
			[5.4, 0.12, 1.2],
			[8.93, 0.06, 0.8]
		];
		for (const strike of [0, 1.5]) {
			for (const [ratio, peak, dur] of partials) {
				note(N.G4 * ratio, t + strike, dur, 'sine', peak, 0.004, out);
			}
		}
		note(N.C3, t, 3.4, 'sine', 0.35, 0.6, out);
		note(N.G3, t + 0.2, 3.2, 'sine', 0.2, 0.7, out);
	}

	// Pandya: a flute with a gentle vibrato.
	function pandya(t: number, out: GainNode) {
		const phrase: [number, number][] = [
			[N.G4, 0.5],
			[N.A4, 0.45],
			[N.C5, 0.7],
			[N.A4, 0.4],
			[N.G4, 0.4],
			[N.E4, 0.55],
			[N.D4, 0.9]
		];
		let s = t;
		for (const [f, d] of phrase) {
			note(f, s, d + 0.15, 'sine', 0.55, 0.09, out, (osc) => {
				if (!ctx) return;
				const lfo = ctx.createOscillator();
				const depth = ctx.createGain();
				lfo.frequency.value = 5.5;
				depth.gain.value = f * 0.006;
				lfo.connect(depth).connect(osc.frequency);
				lfo.start(s);
				lfo.stop(s + d + 0.2);
				voiceNodes.push(lfo);
			});
			note(f * 2, s, d, 'sine', 0.06, 0.09, out);
			s += d;
		}
	}

	function endVoice() {
		if (!ctx || !voice) return;
		const now = ctx.currentTime;
		voice.gain.cancelScheduledValues(now);
		voice.gain.setValueAtTime(voice.gain.value, now);
		voice.gain.linearRampToValueAtTime(0, now + FADE_OUT);
		const nodes = voiceNodes;
		for (const n of nodes) {
			try {
				n.stop(now + FADE_OUT + 0.05);
			} catch {
				// Already stopped.
			}
		}
		voice = null;
		voiceNodes = [];
	}

	return {
		// Must run inside a user gesture: browsers refuse to start audio from hover alone.
		async enable() {
			if (!ctx) {
				const Ctor: AudioCtor | undefined =
					window.AudioContext ??
					(window as unknown as { webkitAudioContext?: AudioCtor }).webkitAudioContext;
				if (!Ctor) return false;
				ctx = new Ctor();
				master = ctx.createGain();
				master.gain.value = MASTER_VOLUME;
				master.connect(ctx.destination);
			}
			await ctx.resume();
			return ctx.state === 'running';
		},

		disable() {
			endVoice();
		},

		play(kingdom: Kingdom) {
			if (!ctx || !master || ctx.state !== 'running') return;
			// Ignore pointer jitter across a boundary.
			const now = ctx.currentTime;
			if (now - lastStart < 0.35) return;
			lastStart = now;

			endVoice();
			voice = ctx.createGain();
			voice.gain.value = 1;
			voice.connect(master);
			const start = now + 0.03;
			if (kingdom === 'chera') chera(start, voice);
			else if (kingdom === 'chola') chola(start, voice);
			else pandya(start, voice);
		},

		stop: endVoice,

		close() {
			endVoice();
			void ctx?.close();
			ctx = null;
			master = null;
		}
	};
}
