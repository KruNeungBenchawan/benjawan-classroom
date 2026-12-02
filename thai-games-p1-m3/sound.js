// Web Audio API Game-Show Sound Effects (no external audio files required)
window.GameSFX = (() => {
  let ctx = null;
  let enabled = true;

  function ensureCtx() {
    if (!enabled) return null;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctx) ctx = new AudioCtx();
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    } catch (_) {
      return null;
    }
  }

  function tone(freq, duration, type = "sine", gainVal = 0.14, delay = 0, slideTo = null) {
    const audio = ensureCtx();
    if (!audio) return;
    try {
      const now = audio.currentTime + delay;
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainVal, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {
      // Ignore audio errors when browser blocks autoplay
    }
  }

  return {
    unlock() {
      ensureCtx();
    },
    isEnabled() {
      return enabled;
    },
    setEnabled(flag) {
      enabled = Boolean(flag);
      if (enabled) ensureCtx();
    },
    click() {
      tone(520, 0.06, "triangle", 0.1, 0, 290);
    },
    correct() {
      tone(523.25, 0.11, "triangle", 0.15, 0);
      tone(659.25, 0.12, "triangle", 0.15, 0.08);
      tone(783.99, 0.22, "sine", 0.17, 0.16);
    },
    wrong() {
      tone(220, 0.15, "sawtooth", 0.11, 0, 175);
      tone(175, 0.22, "triangle", 0.12, 0.12, 130);
    },
    streak() {
      tone(523.25, 0.09, "triangle", 0.15, 0);
      tone(659.25, 0.09, "triangle", 0.15, 0.07);
      tone(783.99, 0.09, "triangle", 0.16, 0.14);
      tone(1046.5, 0.28, "sine", 0.19, 0.21);
    },
    flip() {
      tone(380, 0.07, "sine", 0.09, 0, 620);
    },
    unlockDoor() {
      tone(440, 0.06, "square", 0.07, 0);
      tone(783.99, 0.11, "triangle", 0.15, 0.07);
      tone(987.77, 0.12, "triangle", 0.15, 0.15);
      tone(1174.66, 0.25, "sine", 0.18, 0.23);
    },
    lifeline() {
      tone(587.33, 0.08, "sine", 0.12, 0);
      tone(880, 0.12, "sine", 0.14, 0.07);
      tone(1174.66, 0.2, "triangle", 0.15, 0.14);
    },
    tick() {
      tone(880, 0.045, "square", 0.05, 0);
    },
    victory() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((f, idx) => tone(f, 0.14, "triangle", 0.16, idx * 0.1));
      tone(1046.5, 0.45, "sine", 0.17, 0.42);
      tone(783.99, 0.45, "sine", 0.12, 0.42);
    }
  };
})();
