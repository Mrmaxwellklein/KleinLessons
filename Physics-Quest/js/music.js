// js/music.js — Modular Soundtrack & Realm Music Engine
// Drop your own .mp3/.ogg files into Physics-Quest/audio/ (e.g. realm1.mp3, boss.mp3, lobby.mp3)
// OR enjoy the built-in procedural fantasy/chiptune synthesizer tracks automatically!

const SOUNDTRACK_PLAYLIST = [
  { id: 'auto',    name: '🎵 Auto (Realm & Boss Dynamic)', file: null },
  { id: 'realm1',  name: '🌲 Whispering Forest Theme',      file: './audio/realm1.mp3',  tempo: 132, scale: [261.63, 293.66, 329.63, 392.00, 440.00, 523.25] },
  { id: 'realm2',  name: '🐸 Toxic Swamp Groove',           file: './audio/realm2.mp3',  tempo: 112, scale: [220.00, 261.63, 293.66, 329.63, 392.00, 440.00] },
  { id: 'realm3',  name: '🏔️ Parabolic Peaks March',        file: './audio/realm3.mp3',  tempo: 140, scale: [293.66, 329.63, 392.00, 440.00, 523.25, 587.33] },
  { id: 'realm4',  name: '❄️ Frostbite Summit Crystal',     file: './audio/realm4.mp3',  tempo: 118, scale: [329.63, 392.00, 440.00, 493.88, 587.33, 659.25] },
  { id: 'realm5',  name: '🏰 Eyrie Royal Fanfare',          file: './audio/realm5.mp3',  tempo: 136, scale: [261.63, 329.63, 392.00, 493.88, 523.25, 659.25] },
  { id: 'realm6',  name: '🏴‍☠️ Corsair Sea Shanty',           file: './audio/realm6.mp3',  tempo: 148, scale: [220.00, 246.94, 261.63, 329.63, 349.23, 440.00] },
  { id: 'realm7',  name: '🌋 Magma Foundry Heavy',          file: './audio/realm7.mp3',  tempo: 150, scale: [196.00, 233.08, 261.63, 293.66, 349.23, 392.00] },
  { id: 'realm8',  name: '💎 Gemstone Cavern Echoes',       file: './audio/realm8.mp3',  tempo: 110, scale: [246.94, 293.66, 369.99, 440.00, 493.88, 587.33] },
  { id: 'realm9',  name: '🧚 Twilight Fae Waltz',           file: './audio/realm9.mp3',  tempo: 126, scale: [349.23, 440.00, 523.25, 659.25, 698.46, 880.00] },
  { id: 'realm10', name: '🪦 Haunted Barrow Nocturne',      file: './audio/realm10.mp3', tempo: 108, scale: [220.00, 233.08, 277.18, 329.63, 349.23, 440.00] },
  { id: 'realm11', name: '🕷️ Optic Jungle Drums',           file: './audio/realm11.mp3', tempo: 144, scale: [261.63, 311.13, 349.23, 392.00, 466.16, 523.25] },
  { id: 'realm12', name: '🐱 Balerion Final Showdown',      file: './audio/realm12.mp3', tempo: 164, scale: [220.00, 261.63, 329.63, 415.30, 440.00, 523.25] },
  { id: 'boss',    name: '👑 Boss Battle Theme',            file: './audio/boss.mp3',    tempo: 160, scale: [196.00, 233.08, 261.63, 311.13, 392.00, 466.16] },
  { id: 'petroom', name: '🐾 Pet Sanctuary Lullaby',        file: './audio/petroom.mp3', tempo: 96,  scale: [392.00, 440.00, 493.88, 587.33, 659.25, 783.99] }
];

const soundtrackEngine = {
  enabled: true,
  volume: 0.35,
  selectedTrack: 'auto',
  activeTrackId: null,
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

    // Resume/start audio on first user gesture
    const unlock = () => {
      if (this.enabled && !this.synthTimer && (!this.htmlAudio || this.htmlAudio.paused)) {
        this.syncTrack();
      }
    };
    window.addEventListener('pointerdown', unlock, { once: false });
    window.addEventListener('keydown', unlock, { once: false });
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
    const id = 'custom_' + Date.now();
    this.customTracks.push({
      id,
      name: `🎧 ${file.name.replace(/\.[^/.]+$/, '')}`,
      file: url,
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
      const en = typeof getEnemyForWave === 'function' ? getEnemyForWave(state.activeRealm, state.encounterIdx) : null;
      if (en && en.isBoss && state.activeRealm !== 12) return 'boss';
      return `realm${state.activeRealm || 1}`;
    }
    return 'realm1';
  },

  stopAll() {
    if (this.htmlAudio) {
      this.htmlAudio.pause();
      this.htmlAudio = null;
    }
    if (this.synthTimer) {
      clearInterval(this.synthTimer);
      this.synthTimer = null;
    }
    this.activeTrackId = null;
  },

  syncTrack(forceRestart = false) {
    if (!this.enabled || (typeof audio !== 'undefined' && audio.muted)) {
      this.stopAll();
      return;
    }
    const targetId = this.resolveTargetTrackId();
    if (!forceRestart && this.activeTrackId === targetId) return;

    this.stopAll();
    this.activeTrackId = targetId;

    const allTracks = [...SOUNDTRACK_PLAYLIST, ...this.customTracks];
    const track = allTracks.find(t => t.id === targetId) || SOUNDTRACK_PLAYLIST[1];

    if (track.file) {
      const el = new Audio(track.file);
      el.loop = true;
      el.volume = this.volume;
      this.htmlAudio = el;
      el.play().then(() => {
        this.usingFile = true;
        this.updateUI();
      }).catch(() => {
        // File not present yet or autoplay blocked — gracefully fall back to built-in WebAudio synth soundtrack!
        this.htmlAudio = null;
        this.usingFile = false;
        this.startSynthLoop(track);
      });
    } else {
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
