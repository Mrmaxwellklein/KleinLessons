// js/music.js — Modular Soundtrack Engine with Intro -> Seamless Loop & Hover Title Bar

const SOUNDTRACK_PLAYLIST = [
  { id: 'auto',    name: '🎵 Auto (Realm Dynamic)',                     title: 'Auto Realm Soundtrack',                  intro: null, loop: null },
  {
    id: 'realm1',
    name: '🌲 Realm 1: And The Journey Begins',
    title: 'xDeviruchi - And The Journey Begins',
    intro: './audio/xDeviruchi - And The Journey Begins (Intro).wav',
    loop:  './audio/xDeviruchi - And The Journey Begins (Loop).wav',
    tempo: 132, scale: [261.63, 293.66, 329.63, 392.00, 440.00, 523.25]
  },
  {
    id: 'realm3',
    name: '🏔️ Realm 3: Prepare for Battle!',
    title: 'xDeviruchi - Prepare for Battle!',
    intro: './audio/xDeviruchi - Prepare for Battle! (Intro).wav',
    loop:  './audio/xDeviruchi - Prepare for Battle! (Loop).wav',
    tempo: 144, scale: [293.66, 329.63, 392.00, 440.00, 523.25, 587.33]
  },
  {
    id: 'realm4',
    name: '❄️ Realm 4 (Icy): Exploring The Unknown / The Icy Cave',
    title: 'xDeviruchi - Exploring The Unknown',
    intro: './audio/xDeviruchi - Exploring The Unknown (Intro).wav',
    loop:  './audio/xDeviruchi - Exploring The Unknown (Loop).wav',
    tempo: 122, scale: [329.63, 392.00, 440.00, 493.88, 587.33, 659.25]
  },
  {
    id: 'icy_cave',
    name: '🧊 Icy Cave: The Icy Cave',
    title: 'xDeviruchi - The Icy Cave',
    intro: null,
    loop:  './audio/xDeviruchi - The Icy Cave (Loop).wav',
    tempo: 118, scale: [329.63, 392.00, 440.00, 493.88, 587.33, 659.25]
  },
  {
    id: 'realm12',
    name: '🐱 Realm 12: Decisive Battle',
    title: 'xDeviruchi - Decisive Battle',
    intro: null,
    loop:  './audio/xDeviruchi - Decisive Battle (Loop).wav',
    tempo: 164, scale: [220.00, 261.63, 329.63, 415.30, 440.00, 523.25]
  },
  {
    id: 'petroom',
    name: '🐾 Pet Sanctuary: Take some rest and eat some food!',
    title: 'xDeviruchi - Take some rest and eat some food!',
    intro: './audio/xDeviruchi - Take some rest and eat some food! (Intro).wav',
    loop:  './audio/xDeviruchi - Take some rest and eat some food! (Loop).wav',
    tempo: 96, scale: [392.00, 440.00, 493.88, 587.33, 659.25, 783.99]
  },
  // Remaining realms keep existing procedural synth until assigned custom tracks
  { id: 'realm2',  name: '🐸 Realm 2: Toxic Swamp (Synth)',        title: 'Toxic Dusk Swamp (Synth)',    intro: null, loop: null, tempo: 112, scale: [220.00, 261.63, 293.66, 329.63, 392.00, 440.00] },
  { id: 'realm5',  name: '🏰 Realm 5: Eyrie Fanfare (Synth)',      title: 'Vale of the Arryns (Synth)',  intro: null, loop: null, tempo: 136, scale: [261.63, 329.63, 392.00, 493.88, 523.25, 659.25] },
  { id: 'realm6',  name: '🏴‍☠️ Realm 6: Corsair Deck (Synth)',      title: 'Portside Corsair (Synth)',    intro: null, loop: null, tempo: 148, scale: [220.00, 246.94, 261.63, 329.63, 349.23, 440.00] },
  { id: 'realm7',  name: '🌋 Realm 7: Magma Foundry (Synth)',      title: 'Magma Joule Foundry (Synth)', intro: null, loop: null, tempo: 150, scale: [196.00, 233.08, 261.63, 293.66, 349.23, 392.00] },
  { id: 'realm8',  name: '💎 Realm 8: Gemstone Cavern (Synth)',    title: 'Gemstone Cavern (Synth)',     intro: null, loop: null, tempo: 110, scale: [246.94, 293.66, 369.99, 440.00, 493.88, 587.33] },
  { id: 'realm9',  name: '🧚 Realm 9: Twilight Fae (Synth)',       title: 'Twilight Fae Forest (Synth)', intro: null, loop: null, tempo: 126, scale: [349.23, 440.00, 523.25, 659.25, 698.46, 880.00] },
  { id: 'realm10', name: '🪦 Realm 10: Haunted Barrow (Synth)',    title: 'Haunted Barrow (Synth)',      intro: null, loop: null, tempo: 108, scale: [220.00, 233.08, 277.18, 329.63, 349.23, 440.00] },
  { id: 'realm11', name: '🕷️ Realm 11: Optic Jungle (Synth)',      title: 'Overgrown Jungle (Synth)',    intro: null, loop: null, tempo: 144, scale: [261.63, 311.13, 349.23, 392.00, 466.16, 523.25] }
];

const soundtrackEngine = {
  enabled: true,
  volume: 0.35,
  selectedTrack: 'auto',
  activeTrackId: null,
  currentTitle: 'xDeviruchi - And The Journey Begins',
  currentPhase: 'Idle',
  htmlAudio: null,
  usingFile: false,
  synthTimer: null,
  stepIdx: 0,
  customTracks: [],

  init() {
    try {
      const saved = JSON.parse(localStorage.getItem('physics_quest_music_prefs') || 'null');
      if (saved) {
        if (typeof saved.enabled === 'boolean') this.enabled = saved.enabled;
        if (typeof saved.volume === 'number') this.volume = saved.volume;
        if (saved.selectedTrack) this.selectedTrack = saved.selectedTrack;
      }
    } catch (_) {}

    const unlock = () => {
      if (this.enabled && !this.synthTimer && (!this.htmlAudio || this.htmlAudio.paused)) {
        this.syncTrack();
      }
    };
    window.addEventListener('pointerdown', unlock, { once: false });
    window.addEventListener('keydown', unlock, { once: false });
    this.updateUI();
  },

  savePrefs() {
    localStorage.setItem('physics_quest_music_prefs', JSON.stringify({
      enabled: this.enabled,
      volume: this.volume,
      selectedTrack: this.selectedTrack
    }));
  },

  setVolume(v) {
    this.volume = Math.max(0, Math.min(1, Number(v)));
    if (this.htmlAudio) this.htmlAudio.volume = this.volume;
    this.savePrefs();
  },

  toggleEnabled() {
    this.enabled = !this.enabled;
    this.savePrefs();
    if (!this.enabled) {
      this.stopAll();
    } else {
      this.syncTrack(true);
    }
    this.updateUI();
  },

  selectTrack(trackId) {
    this.selectedTrack = trackId;
    this.savePrefs();
    this.syncTrack(true);
    this.updateUI();
  },

  addUploadedFile(file) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const cleanName = file.name.replace(/\.[^/.]+$/, '');
    const id = 'custom_' + Date.now();
    this.customTracks.push({
      id,
      name: `🎧 ${cleanName}`,
      title: cleanName,
      intro: null,
      loop: url,
      tempo: 130,
      scale: [261.63, 329.63, 392.00, 523.25]
    });
    this.selectedTrack = id;
    this.syncTrack(true);
    this.updateUI();
  },

  resolveTargetTrackId() {
    if (this.selectedTrack !== 'auto') return this.selectedTrack;
    const petModal = document.getElementById('pet-room-modal');
    if (petModal && !petModal.classList.contains('hidden')) return 'petroom';
    if (typeof state !== 'undefined') {
      const unit = state.activeRealm || 1;
      if (unit === 4) {
        // Realm 4 is the icy region: plays Exploring The Unknown on waves 1-4 and The Icy Cave on Boss wave
        const en = typeof getEnemyForWave === 'function' ? getEnemyForWave(unit, state.encounterIdx) : null;
        if (en && en.isBoss) return 'icy_cave';
        return 'realm4';
      }
      return `realm${unit}`;
    }
    return 'realm1';
  },

_preloadedLoop: null,

  setMutedState(isMuted) {
    if (this.htmlAudio) {
      this.htmlAudio.muted = Boolean(isMuted);
      this.htmlAudio.volume = this.volume;
    }
    if (this._preloadedLoop) {
      this._preloadedLoop.muted = Boolean(isMuted);
      this._preloadedLoop.volume = this.volume;
    }
  },

  stopAll() {
    if (this.htmlAudio) {
      this.htmlAudio.ontimeupdate = null;
      this.htmlAudio.onended = null;
      this.htmlAudio.pause();
      this.htmlAudio = null;
    }
    if (this._preloadedLoop) {
      this._preloadedLoop.pause();
      this._preloadedLoop = null;
    }
    if (this.synthTimer) {
      clearInterval(this.synthTimer);
      this.synthTimer = null;
    }
    this.activeTrackId = null;
  },

  playLoopAudio(track, existingEl = null) {
    if (!track.loop || !this.enabled) return;
    const muted = typeof audio !== 'undefined' && audio.muted;
    const loopEl = existingEl || new Audio(encodeURI(track.loop));
    loopEl.loop = true;
    loopEl.muted = muted;
    loopEl.volume = this.volume;
    this.htmlAudio = loopEl;
    this._preloadedLoop = null;
    this.currentPhase = 'Loop';
    this.updateUI();
    loopEl.play().catch(() => {});
  },

  syncTrack(forceRestart = false) {
    if (!this.enabled) {
      this.stopAll();
      this.updateUI();
      return;
    }
    const muted = typeof audio !== 'undefined' && audio.muted;
    const targetId = this.resolveTargetTrackId();

    if (!forceRestart && this.activeTrackId === targetId) {
      this.setMutedState(muted);
      return;
    }

    this.stopAll();
    this.activeTrackId = targetId;

    const allTracks = [...SOUNDTRACK_PLAYLIST, ...this.customTracks];
    const track = allTracks.find(t => t.id === targetId) || SOUNDTRACK_PLAYLIST[1];
    this.currentTitle = track.title || track.name;

    if (track.intro && track.loop) {
      const introEl = new Audio(encodeURI(track.intro));
      const loopEl = new Audio(encodeURI(track.loop));
      loopEl.preload = 'auto';
      loopEl.loop = true;
      loopEl.volume = this.volume;
      loopEl.muted = muted;
      this._preloadedLoop = loopEl;

      introEl.loop = false;
      introEl.volume = this.volume;
      introEl.muted = muted;
      this.htmlAudio = introEl;
      this.currentPhase = 'Intro → Loop';

      let handedOff = false;
      const handoff = () => {
        if (handedOff || this.activeTrackId !== targetId || !this.enabled) return;
        handedOff = true;
        introEl.ontimeupdate = null;
        introEl.onended = null;
        this.playLoopAudio(track, loopEl);
        setTimeout(() => { try { introEl.pause(); } catch (_) {} }, 60);
      };

      introEl.ontimeupdate = () => {
        if (introEl.duration > 0 && introEl.duration - introEl.currentTime <= 0.035) {
          handoff();
        }
      };
      introEl.onended = handoff;

      introEl.play().catch(() => {
        this.htmlAudio = null;
        this._preloadedLoop = null;
        this.startSynthLoop(track);
      });
    } else if (track.loop) {
      this.playLoopAudio(track);
    } else {
      this.currentPhase = 'Synth';
      this.startSynthLoop(track);
    }
    this.updateUI();
  },
  startSynthLoop(track) {
    if (this.synthTimer) clearInterval(this.synthTimer);
    this.stepIdx = 0;
    const stepMs = Math.round((60 / (track.tempo || 128)) * 500);
    const pattern = [0, 2, 4, 2, 3, 5, 4, 1, 0, 4, 5, 4, 2, 3, 1, 2];
    const bassPattern = [0, 0, 3, 3, 4, 4, 2, 2];

    this.synthTimer = setInterval(() => {
      if (!this.enabled || (typeof audio !== 'undefined' && audio.muted)) return;
      if (!window.AudioContext && !window.webkitAudioContext) return;
      if (typeof audio === 'undefined') return;

      const scale = track.scale || [261.63, 293.66, 329.63, 392.00, 440.00, 523.25];
      const noteFreq = scale[pattern[this.stepIdx % pattern.length] % scale.length];
      const vol = this.volume * 0.14;
      if (vol > 0.002) {
        audio.tone(noteFreq, 'triangle', 0.22, 0, vol);
        if (this.stepIdx % 2 === 0) {
          const bassFreq = scale[bassPattern[(this.stepIdx / 2) % bassPattern.length] % scale.length] * 0.5;
          audio.tone(bassFreq, 'sine', 0.34, 0, vol * 1.15);
        }
      }
      this.stepIdx++;
    }, stepMs);
  },

  updateUI() {
    const btn = document.getElementById('music-toggle-btn');
    if (btn) {
      btn.textContent = this.enabled ? '🎵 Music: ON' : '🎵 Music: OFF';
      btn.className = this.enabled
        ? 'rpg-btn px-3 py-1.5 rounded-2xl bg-violet-600 border-violet-900 text-white font-extrabold text-xs'
        : 'rpg-btn px-3 py-1.5 rounded-2xl bg-slate-800 border-slate-950 text-slate-400 font-bold text-xs';
    }
    const hoverBar = document.getElementById('music-hover-title');
    if (hoverBar) {
      hoverBar.textContent = this.enabled
        ? `🎶 Now Playing: ${this.currentTitle} (${this.currentPhase})`
        : '🔇 Soundtrack Muted';
    }
    const modalNow = document.getElementById('music-modal-now-playing');
    if (modalNow) {
      modalNow.textContent = `${this.currentTitle} [${this.currentPhase}]`;
    }
    const sel = document.getElementById('music-track-select');
    if (sel) {
      const allTracks = [...SOUNDTRACK_PLAYLIST, ...this.customTracks];
      sel.innerHTML = allTracks.map(t =>
        `<option value="${t.id}" ${this.selectedTrack === t.id ? 'selected' : ''}>${t.name}</option>`
      ).join('');
    }
    const volSlider = document.getElementById('music-vol-slider');
    if (volSlider) volSlider.value = String(Math.round(this.volume * 100));
  }
};
