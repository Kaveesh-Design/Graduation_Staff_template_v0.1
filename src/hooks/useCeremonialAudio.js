import { useEffect, useRef, useState, useCallback } from 'react';

/**
 * Synthesises a serene, dignified academic convocation ambience
 * (warm string-pad chords + delicate celesta/piano arpeggio in D major)
 * using the Web Audio API — no external audio files required.
 */
const CHORD_PROGRESSION = [
  // Dmaj7
  { bass: 146.83, notes: [293.66, 369.99, 440.0, 554.37] },
  // Bm7
  { bass: 123.47, notes: [246.94, 293.66, 369.99, 440.0] },
  // Gmaj7
  { bass: 196.0, notes: [293.66, 369.99, 493.88, 587.33] },
  // A6 / Asus4
  { bass: 110.0, notes: [220.0, 329.63, 369.99, 440.0] },
];

export default function useCeremonialAudio() {
  const ctxRef = useRef(null);
  const masterRef = useRef(null);
  const timerRef = useRef(null);
  const stepRef = useRef(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const ensureContext = useCallback(() => {
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.0001;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1450;
      filter.Q.value = 0.6;

      master.connect(filter);
      filter.connect(ctx.destination);

      ctxRef.current = ctx;
      masterRef.current = master;
    }
    return ctxRef.current;
  }, []);

  const playPadChord = useCallback((ctx, master, chord, startTime, duration) => {
    const chordGain = ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, startTime);
    chordGain.gain.exponentialRampToValueAtTime(0.11, startTime + 1.4);
    chordGain.gain.exponentialRampToValueAtTime(0.075, startTime + duration - 1.2);
    chordGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    chordGain.connect(master);

    const bassOsc = ctx.createOscillator();
    bassOsc.type = 'triangle';
    bassOsc.frequency.setValueAtTime(chord.bass, startTime);
    const bassGain = ctx.createGain();
    bassGain.gain.value = 0.42;
    bassOsc.connect(bassGain);
    bassGain.connect(chordGain);
    bassOsc.start(startTime);
    bassOsc.stop(startTime + duration + 0.1);

    chord.notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);
      osc.detune.setValueAtTime((idx - 1.5) * 4, startTime);
      const voiceGain = ctx.createGain();
      voiceGain.gain.value = idx === 0 ? 0.25 : 0.18;
      osc.connect(voiceGain);
      voiceGain.connect(chordGain);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.1);
    });

    const arpOrder = [0, 2, 1, 3, 2];
    arpOrder.forEach((noteIdx, i) => {
      const t = startTime + 0.45 + i * 0.92;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(chord.notes[noteIdx] * (i === 3 ? 2 : 1), t);

      const noteGain = ctx.createGain();
      noteGain.gain.setValueAtTime(0.0001, t);
      noteGain.gain.exponentialRampToValueAtTime(0.09, t + 0.04);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);

      osc.connect(noteGain);
      noteGain.connect(master);
      osc.start(t);
      osc.stop(t + 2.5);
    });
  }, []);

  const scheduleNextChord = useCallback(() => {
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (!ctx || !master) return;

    const chordDuration = 5.2;
    const chord = CHORD_PROGRESSION[stepRef.current % CHORD_PROGRESSION.length];
    playPadChord(ctx, master, chord, ctx.currentTime + 0.05, chordDuration);
    stepRef.current += 1;
  }, [playPadChord]);

  const start = useCallback(async () => {
    const ctx = ensureContext();
    if (!ctx || !masterRef.current) return;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    const now = ctx.currentTime;
    masterRef.current.gain.cancelScheduledValues(now);
    masterRef.current.gain.setValueAtTime(Math.max(masterRef.current.gain.value, 0.0001), now);
    masterRef.current.gain.exponentialRampToValueAtTime(0.32, now + 0.9);

    if (!timerRef.current) {
      scheduleNextChord();
      timerRef.current = window.setInterval(scheduleNextChord, 4950);
    }
    setIsPlaying(true);
  }, [ensureContext, scheduleNextChord]);

  const stop = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current && masterRef.current) {
      const now = ctxRef.current.currentTime;
      masterRef.current.gain.cancelScheduledValues(now);
      masterRef.current.gain.setValueAtTime(Math.max(masterRef.current.gain.value, 0.0001), now);
      masterRef.current.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    }
    setIsPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) {
      stop();
    } else {
      start();
    }
  }, [isPlaying, start, stop]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (ctxRef.current && ctxRef.current.state !== 'closed') {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return { isPlaying, start, stop, toggle };
}
