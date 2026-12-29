/* ==========================================================================
 * 心塔七重 (The Seven-Story Tower) — Web Audio API Pure Offline Synthesizer
 * Warm pentatonic chimes, floor climb bells, floating room wind-chimes, chords
 * ========================================================================== */
(function (global) {
  'use strict';

  global.TowerGame = global.TowerGame || {};

  var MUTE_KEY = 'seven_story_tower_audio_muted_v1';

  // Warm C-major / healing pentatonic scale frequencies (Hz)
  var PENTA = {
    C4: 261.63,
    D4: 293.66,
    E4: 329.63,
    G4: 392.00,
    A4: 440.00,
    C5: 523.25,
    D5: 587.33,
    E5: 659.25,
    G5: 783.99,
    A5: 880.00,
    C6: 1046.50,
    D6: 1174.66,
    E6: 1318.51
  };

  var FLOOR_ROOTS = [
    PENTA.C4, // 1F
    PENTA.D4, // 2F
    PENTA.E4, // 3F
    PENTA.G4, // 4F
    PENTA.A4, // 5F
    PENTA.C5, // 6F
    PENTA.D5  // 7F
  ];

  function safeGetMuted() {
    try {
      return global.localStorage && global.localStorage.getItem(MUTE_KEY) === '1';
    } catch (_) {
      return false;
    }
  }

  function safeSetMuted(val) {
    try {
      if (global.localStorage) {
        global.localStorage.setItem(MUTE_KEY, val ? '1' : '0');
      }
    } catch (_) {
      // Ignore storage quota / privacy mode errors
    }
  }

  function createAudioController() {
    var ctx = null;
    var masterGain = null;
    var muted = safeGetMuted();
    var listeners = [];

    function ensureContext() {
      if (muted) return null;
      var AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return null;

      if (!ctx) {
        try {
          ctx = new AudioCtx();
          masterGain = ctx.createGain();
          masterGain.gain.value = 0.28;
          masterGain.connect(ctx.destination);
        } catch (_) {
          ctx = null;
          return null;
        }
      }
      if (ctx.state === 'suspended') {
        try {
          ctx.resume();
        } catch (_) {
          // Will resume on next gesture
        }
      }
      return ctx;
    }

    /**
     * Synthesize a single warm bell / music-box / kalimba note.
     */
    function playTone(freq, options) {
      var audioCtx = ensureContext();
      if (!audioCtx || !masterGain) return;

      var opts = options || {};
      var start = audioCtx.currentTime + (opts.delay || 0);
      var duration = opts.duration || 0.7;
      var gainPeak = opts.gain != null ? opts.gain : 0.22;
      var type = opts.type || 'sine';
      var harmonic = opts.harmonic != null ? opts.harmonic : 2;
      var harmonicGain = opts.harmonicGain != null ? opts.harmonicGain : 0.16;

      var osc = audioCtx.createOscillator();
      var env = audioCtx.createGain();
      var filter = audioCtx.createBiquadFilter();

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(opts.cutoff || 2600, start);
      filter.Q.setValueAtTime(0.7, start);

      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      if (opts.detune) {
        osc.detune.setValueAtTime(opts.detune, start);
      }

      env.gain.setValueAtTime(0.0001, start);
      env.gain.linearRampToValueAtTime(gainPeak, start + (opts.attack || 0.015));
      env.gain.exponentialRampToValueAtTime(0.0008, start + duration);

      osc.connect(filter);
      filter.connect(env);
      env.connect(masterGain);

      osc.start(start);
      osc.stop(start + duration + 0.04);

      // Soft upper overtone for storybook celesta shimmer
      if (harmonic > 0 && harmonicGain > 0) {
        var osc2 = audioCtx.createOscillator();
        var env2 = audioCtx.createGain();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(freq * harmonic, start);
        env2.gain.setValueAtTime(0.0001, start);
        env2.gain.linearRampToValueAtTime(gainPeak * harmonicGain, start + 0.012);
        env2.gain.exponentialRampToValueAtTime(0.0005, start + duration * 0.65);

        osc2.connect(filter);
        osc2.connect(env2);
        env2.connect(masterGain);

        osc2.start(start);
        osc2.stop(start + duration * 0.7 + 0.03);
      }
    }

    function notifyListeners() {
      for (var i = 0; i < listeners.length; i++) {
        try {
          listeners[i](muted);
        } catch (_) {
          // ignore
        }
      }
    }

    var api = {
      unlock: function () {
        ensureContext();
      },

      isMuted: function () {
        return muted;
      },

      setMuted: function (value) {
        muted = Boolean(value);
        safeSetMuted(muted);
        if (masterGain && ctx) {
          try {
            masterGain.gain.setTargetAtTime(muted ? 0 : 0.28, ctx.currentTime, 0.03);
          } catch (_) {
            // ignore
          }
        }
        notifyListeners();
        return muted;
      },

      toggleMute: function () {
        var next = !muted;
        api.setMuted(next);
        if (!next) {
          api.playClick();
        }
        return next;
      },

      onChange: function (fn) {
        if (typeof fn === 'function') {
          listeners.push(fn);
        }
      },

      // Soft wooden pentatonic tap
      playClick: function () {
        var notes = [PENTA.E5, PENTA.G5, PENTA.A5];
        var note = notes[Math.floor(Math.random() * notes.length)];
        playTone(note, {
          duration: 0.22,
          gain: 0.16,
          type: 'sine',
          harmonic: 2,
          harmonicGain: 0.12,
          attack: 0.008,
          cutoff: 2200
        });
      },

      // Choice confirmation: warm uplifting or gentle reflective interval
      playChoice: function (spiritUp) {
        if (spiritUp === false) {
          playTone(PENTA.E5, { delay: 0, duration: 0.45, gain: 0.16 });
          playTone(PENTA.D5, { delay: 0.11, duration: 0.65, gain: 0.15 });
        } else {
          playTone(PENTA.C5, { delay: 0, duration: 0.45, gain: 0.17 });
          playTone(PENTA.G5, { delay: 0.09, duration: 0.65, gain: 0.18 });
        }
      },

      // Ascending tower chime tailored to floor 1..7
      playFloorUp: function (floor) {
        var idx = Math.max(0, Math.min(6, (Number(floor) || 1) - 1));
        var root = FLOOR_ROOTS[idx];
        var ratios = [1, 1.25, 1.5, 2]; // Warm major triad + octave
        for (var i = 0; i < ratios.length; i++) {
          playTone(root * ratios[i], {
            delay: i * 0.1,
            duration: 0.85 + i * 0.12,
            gain: 0.16,
            type: 'sine',
            harmonic: 2,
            harmonicGain: 0.22,
            cutoff: 3200
          });
        }
      },

      // Ethereal wind-chime shimmer when entering the Floating Heart Room
      playFloatingRoomEnter: function () {
        var chime = [PENTA.E5, PENTA.G5, PENTA.A5, PENTA.C6, PENTA.E6];
        for (var i = 0; i < chime.length; i++) {
          playTone(chime[i], {
            delay: i * 0.085,
            duration: 1.45,
            gain: 0.12,
            type: 'sine',
            harmonic: 3,
            harmonicGain: 0.14,
            detune: (i % 2 === 0 ? 4 : -4),
            cutoff: 3800
          });
        }
      },

      // Grounding warm descent when leaving Floating Room
      playFloatingRoomLeave: function () {
        playTone(PENTA.A5, { delay: 0, duration: 0.55, gain: 0.13 });
        playTone(PENTA.E5, { delay: 0.1, duration: 0.75, gain: 0.14 });
      },

      // Healing / Spirit rising harmonic bloom
      playHeal: function () {
        var chord = [PENTA.C5, PENTA.E5, PENTA.G5, PENTA.C6];
        for (var i = 0; i < chord.length; i++) {
          playTone(chord[i], {
            delay: i * 0.075,
            duration: 1.35,
            gain: 0.15,
            type: 'sine',
            harmonic: 2,
            harmonicGain: 0.2,
            cutoff: 3400
          });
        }
      },

      // Sparkling keepsake discovery celesta motif
      playKeepsake: function () {
        var motif = [PENTA.G5, PENTA.A5, PENTA.C6, PENTA.E6];
        for (var i = 0; i < motif.length; i++) {
          playTone(motif[i], {
            delay: i * 0.07,
            duration: 0.95,
            gain: 0.15,
            type: 'triangle',
            harmonic: 2,
            harmonicGain: 0.18,
            cutoff: 4000
          });
        }
      },

      // Rich resolving pentatonic/major-9 chord for Ending Postcard
      playEnding: function (isHighSync) {
        var notes = isHighSync === false
          ? [PENTA.A4, PENTA.C5, PENTA.E5, PENTA.G5, PENTA.D6]
          : [PENTA.C4, PENTA.G4, PENTA.C5, PENTA.E5, PENTA.G5, PENTA.D6, PENTA.C6];
        for (var i = 0; i < notes.length; i++) {
          playTone(notes[i], {
            delay: i * 0.13,
            duration: 2.3,
            gain: 0.13,
            type: 'sine',
            harmonic: 2,
            harmonicGain: 0.18,
            attack: 0.03,
            cutoff: 3200
          });
        }
      }
    };

    return api;
  }

  global.TowerGame.Audio = createAudioController();
})(window);
