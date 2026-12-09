// =============================================================================
// WEB AUDIO API 8-BIT SOUND SYNTHESIZER (Muted by Default, Zero External Audio)
// =============================================================================

import { getPixelIcon } from '../assets/pixelIcons.js';

export function createAudioEngine() {
  let ctx = null;
  let isMuted = true; // Muted by default per spec

  function ensureContext() {
    if (isMuted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freqStart, freqEnd, duration, type = 'square', gainPeak = 0.06, delay = 0) {
    const audioCtx = ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playNoiseBurst(duration = 0.09, filterFreq = 900, gainPeak = 0.07) {
    const audioCtx = ensureContext();
    if (!audioCtx) return;

    const sampleCount = Math.max(1, Math.floor(audioCtx.sampleRate * duration));
    const buffer = audioCtx.createBuffer(1, sampleCount, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(filterFreq, audioCtx.currentTime);
    filter.Q.setValueAtTime(1.2, audioCtx.currentTime);

    const gain = audioCtx.createGain();
    const now = audioCtx.currentTime;
    gain.gain.setValueAtTime(gainPeak, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    noise.start(now);
    noise.stop(now + duration + 0.01);
  }

  const sounds = {
    uiClick() {
      playTone(720, 960, 0.045, 'square', 0.045);
    },
    blockCrack() {
      playNoiseBurst(0.06, 650, 0.05);
      playTone(150, 85, 0.06, 'triangle', 0.045);
    },
    blockPlace() {
      playTone(130, 74, 0.07, 'triangle', 0.055);
      playNoiseBurst(0.035, 360, 0.03);
    },
    blockBreak() {
      playNoiseBurst(0.14, 1100, 0.085);
      playTone(230, 62, 0.13, 'square', 0.055);
    },
    chestCreak() {
      playTone(170, 255, 0.11, 'triangle', 0.055, 0);
      playTone(255, 195, 0.12, 'triangle', 0.045, 0.08);
    },
    xpChime() {
      const notes = [659.25, 783.99, 987.77, 1174.66];
      const base = notes[Math.floor(Math.random() * notes.length)];
      playTone(base, base * 1.25, 0.09, 'sine', 0.05, 0);
      playTone(base * 1.5, base * 1.5, 0.12, 'triangle', 0.035, 0.055);
    },
    advancement() {
      playTone(523.25, 523.25, 0.09, 'square', 0.04, 0);
      playTone(659.25, 659.25, 0.09, 'square', 0.04, 0.08);
      playTone(783.99, 783.99, 0.09, 'square', 0.04, 0.16);
      playTone(1046.5, 1046.5, 0.2, 'triangle', 0.055, 0.24);
    },
    waterSplash() {
      playNoiseBurst(0.22, 1300, 0.09);
      playTone(540, 220, 0.11, 'sine', 0.045, 0.01);
      playTone(420, 760, 0.09, 'sine', 0.04, 0.07);
    },
    endermanTeleport() {
      playNoiseBurst(0.12, 750, 0.06);
      playTone(620, 180, 0.09, 'sawtooth', 0.045, 0);
      playTone(480, 110, 0.12, 'triangle', 0.05, 0.06);
    },
    minecartRoll() {
      playNoiseBurst(0.08, 920, 0.045);
      playTone(195, 140, 0.055, 'triangle', 0.04, 0);
      playTone(235, 155, 0.055, 'triangle', 0.035, 0.065);
    },
    chickenCluck() {
      playTone(620, 940, 0.05, 'square', 0.04, 0);
      playTone(780, 520, 0.055, 'triangle', 0.045, 0.055);
    },
    creeperHiss() {
      playNoiseBurst(0.32, 2600, 0.075);
      playTone(340, 120, 0.28, 'sawtooth', 0.02, 0.03);
    },
  };

  function play(name) {
    if (isMuted) return;
    const fn = sounds[name];
    if (fn) fn();
  }

  function bindToggleButton() {
    const soundBtn = document.getElementById('btn-sound');
    const soundIcon = document.getElementById('icon-sound');
    const soundLabel = document.getElementById('label-sound');
    if (!soundBtn) return;

    function syncButton() {
      soundBtn.setAttribute('aria-pressed', String(!isMuted));
      if (soundIcon) {
        soundIcon.innerHTML = getPixelIcon(isMuted ? 'soundOff' : 'soundOn');
      }
      if (soundLabel) {
        soundLabel.textContent = isMuted ? 'Muted' : 'Sound';
      }
    }

    soundBtn.addEventListener('click', () => {
      isMuted = !isMuted;
      syncButton();
      if (!isMuted) {
        ensureContext();
        play('uiClick');
      }
    });

    syncButton();
  }

  return {
    play,
    bindToggleButton,
    isMuted: () => isMuted,
  };
}
