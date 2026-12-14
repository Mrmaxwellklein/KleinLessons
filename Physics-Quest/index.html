<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Physics Quest: Summit Roguelite | KleinLessons Physics</title>
  <script src="https://cdn.tailwindcss.com"></script>

  <!-- KaTeX for Crisp LaTeX Math Rendering -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>

  <!-- Firebase Cloud Sync (kleinlessons-4881d) -->
  <script type="module">
    import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
    import { getAuth, GoogleAuthProvider, signInWithPopup, signInAnonymously, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
    import { getFirestore, doc, getDoc, setDoc, deleteDoc, collection, query, orderBy, limit, getDocs } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

    const app = initializeApp({
      apiKey: "AIzaSyD9crMTHqdO30LV1DBEk60YFCaIjCcC1RM",
      authDomain: "kleinlessons-4881d.firebaseapp.com",
      projectId: "kleinlessons-4881d",
      storageBucket: "kleinlessons-4881d.firebasestorage.app",
      messagingSenderId: "457353156488",
      appId: "1:457353156488:web:3a91c924f4015d26ab4c3d"
    });
    const auth = getAuth(app);
    const db = getFirestore(app);
    const provider = new GoogleAuthProvider();

    window.__questCloud = {
      user: null,
      isSignedIn() { return Boolean(this.user && !this.user.isAnonymous); },
      async signInWithGoogle() {
        try {
          const res = await signInWithPopup(auth, provider);
          this.user = res.user;
          this.updateAuthUI();
          await this.loadCloudQuest();
          if (typeof state !== 'undefined') await this.syncCloudQuest(state);
        } catch (e) { alert("Sign-In failed: " + e.message); }
      },
      async signOutUser() {
        await signOut(auth);
        try { await signInAnonymously(auth); } catch (_) {}
        this.updateAuthUI();
      },
      async syncCloudQuest(s) {
        if (!this.user || !s) return;
        const uid = this.user.uid;
        const rawDisp = this.isSignedIn()
          ? (this.user.displayName || 'Student').slice(0, 18)
          : `Scholar_${uid.slice(0, 5)}`;
        const displayName = (typeof sanitizeLeaderboardName === 'function')
          ? sanitizeLeaderboardName(rawDisp, uid)
          : rawDisp;
        const score = Math.min(50000000, Math.max(0, (s.level || 0) * 1000 + (s.coins || 0) + (s.runCorrect || 0) * 25));

        try {
          const lbRef = doc(db, 'artifacts', 'kleinlessons-live', 'public', 'data', 'physics_quest_leaderboard', uid);
          const summary = (typeof buildFullStatsSummary === 'function') ? buildFullStatsSummary() : null;
          const compactWardrobe = s.wardrobe ? {
            outfitId: s.wardrobe.outfitId || 'custom',
            topId: s.wardrobe.topId || 'top_sailor',
            botId: s.wardrobe.botId || 'bot_trousers',
            helmetId: s.wardrobe.helmetId || 'none',
            helmetMetal: s.wardrobe.helmetMetal || 'iron',
            weaponId: s.wardrobe.weaponId || 'cutlass',
            weaponMetal: s.wardrobe.weaponMetal || 'iron',
            hairId: s.wardrobe.hairId || 'hair_short',
            hairColor: s.wardrobe.hairColor || 2,
            shirtColor: s.wardrobe.shirtColor || 1,
            shirtTrim: s.wardrobe.shirtTrim || 2,
            pantsColor: s.wardrobe.pantsColor || 3,
            shoeColor: s.wardrobe.shoeColor || 4,
            hatColor: s.wardrobe.hatColor || 5,
            accColor: s.wardrobe.accColor || 6,
            skinTone: s.wardrobe.skinTone || 3,
            body: s.wardrobe.body || 1,
            face: s.wardrobe.face || 1,
            accessory: s.wardrobe.accessory || 1
          } : null;
          await setDoc(lbRef, {
            uid,
            displayName,
            level: s.level || 0,
            coins: s.coins || 0,
            score,
            selectedClass: s.selectedClass || 'mage',
            activeRealm: s.activeRealm || 1,
            pet: (s.cosmetics && s.cosmetics.pet) || 'none',
            petVariant: (s.cosmetics && s.cosmetics.petVariant) || 'classic',
            petPattern: (s.cosmetics && s.cosmetics.petPattern) || 'solid',
            wardrobe: compactWardrobe,
            statsSummary: summary,
            updatedAt: Date.now()
          }, { merge: true });

          if (this.isSignedIn()) {
            const ref = doc(db, 'artifacts', 'kleinlessons-live', 'users', uid, 'profile', 'saveData');
            await setDoc(ref, {
              displayName,
              physicsQuest: {
                coins: s.coins, chests: s.chests, level: s.level, xp: s.xp,
                activeRealm: s.activeRealm, selectedClass: s.selectedClass,
                equippedArmor: s.equippedArmor, unlockedClasses: s.unlockedClasses,
                unlockedArmors: s.unlockedArmors, upgrades: s.upgrades,
                cosmetics: s.cosmetics
              },
              updatedAt: Date.now()
            }, { merge: true });
          }
        } catch (err) {
          console.error('Leaderboard sync error:', err);
        }
      },
      async fetchLeaderboardRows() {
        let resetAfter = Number(localStorage.getItem('pq_lb_reset_after') || 0);
        try {
          const metaRef = doc(db, 'artifacts', 'kleinlessons-live', 'public', 'data', 'physics_quest_leaderboard_meta', 'config');
          const metaSnap = await getDoc(metaRef);
          if (metaSnap.exists() && metaSnap.data().resetAfter) {
            resetAfter = Math.max(resetAfter, Number(metaSnap.data().resetAfter));
          }
        } catch (_) {}
        const lbCol = collection(db, 'artifacts', 'kleinlessons-live', 'public', 'data', 'physics_quest_leaderboard');
        const q = query(lbCol, orderBy('score', 'desc'), limit(50));
        const snap = await getDocs(q);
        const cleanRows = [];
        for (const d of snap.docs) {
          const data = d.data() || {};
          const rowUid = data.uid || d.id;
          if (resetAfter && Number(data.updatedAt || 0) < resetAfter) continue;
          if (typeof isInappropriateLeaderboardName === 'function' && isInappropriateLeaderboardName(data.displayName)) {
            // Auto-remove inappropriate names from Firestore & hide immediately
            deleteDoc(d.ref).catch(() => {});
            continue;
          }
          cleanRows.push({ ...data, uid: rowUid });
        }
        return cleanRows.slice(0, 25);
      },
      async deleteLeaderboardEntry(targetUid) {
        if (!targetUid) return false;
        const entryRef = doc(db, 'artifacts', 'kleinlessons-live', 'public', 'data', 'physics_quest_leaderboard', targetUid);
        await deleteDoc(entryRef);
        return true;
      },
      async resetLeaderboardAll() {
        const now = Date.now();
        localStorage.setItem('pq_lb_reset_after', String(now));
        const lbCol = collection(db, 'artifacts', 'kleinlessons-live', 'public', 'data', 'physics_quest_leaderboard');
        const snap = await getDocs(lbCol);
        let deleted = 0;
        for (const d of snap.docs) {
          try {
            await deleteDoc(d.ref);
            deleted++;
          } catch (_) {}
        }
        try {
          const metaRef = doc(db, 'artifacts', 'kleinlessons-live', 'public', 'data', 'physics_quest_leaderboard_meta', 'config');
          await setDoc(metaRef, { resetAfter: now }, { merge: true });
        } catch (metaErr) {
          if (deleted === 0) throw metaErr;
        }
        return deleted;
      },
      async loadCloudQuest() {
        if (!this.isSignedIn()) return;
        try {
          const ref = doc(db, 'artifacts', 'kleinlessons-live', 'users', this.user.uid, 'profile', 'saveData');
          const snap = await getDoc(ref);
          if (snap.exists() && snap.data().physicsQuest && window.__onCloudQuestLoaded) {
            window.__onCloudQuestLoaded(snap.data().physicsQuest);
          }
        } catch (_) {}
      },
      updateAuthUI() {
        const btn = document.getElementById('quest-auth-btn');
        if (!btn) return;
        btn.textContent = this.isSignedIn()
          ? `🟢 ${this.user.displayName || 'Signed In'}`
          : '🔑 Sign In';
      }
    };

    onAuthStateChanged(auth, async (u) => {
      if (u) {
        window.__questCloud.user = u;
        window.__questCloud.updateAuthUI();
        if (!u.isAnonymous) await window.__questCloud.loadCloudQuest();
        if (typeof state !== 'undefined' && window.__questCloud.syncCloudQuest) {
          await window.__questCloud.syncCloudQuest(state);
        }
      } else { try { await signInAnonymously(auth); } catch (_) {} }
    });
  </script>

  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=JetBrains+Mono:wght@600;700;800&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; }
    body { font-family: 'Fredoka', sans-serif; background: radial-gradient(circle at top, #132a24 0%, #090d16 75%); color: #f8fafc; min-height: 100vh; margin: 0; user-select: none; }
    input { user-select: text; }
    .font-mono-tech { font-family: 'JetBrains Mono', monospace; }
    .rpg-card { background: linear-gradient(180deg, rgba(22,33,56,0.96), rgba(12,19,34,0.98)); border: 3px solid rgba(148,163,184,0.25); border-radius: 1.3rem; box-shadow: 0 12px 28px rgba(0,0,0,0.45); }
    .rpg-btn { border-bottom-width: 4px; transition: transform 0.1s ease, filter 0.1s ease; }
    .rpg-btn:hover:not(:disabled) { filter: brightness(1.08); transform: translateY(-1px); }
    .rpg-btn:active:not(:disabled) { transform: translateY(2px); border-bottom-width: 1px; }
    .katex { font-size: 1.06em !important; color: inherit; }
    @keyframes floatDmg { 0% { opacity: 1; transform: translate(-50%, 0); } 100% { opacity: 0; transform: translate(-50%, -44px) scale(1.15); } }
    .float-toast { position: fixed; pointer-events: none; font-weight: 800; z-index: 9999; text-shadow: 0 3px 10px #000; animation: floatDmg 1s ease-out forwards; }
  </style>
</head>
<body class="flex flex-col min-h-screen">
  <!-- Full-Page 3-Second Boss Arrival Environmental Overlay -->
  <canvas id="boss-arrival-canvas" class="pointer-events-none fixed inset-0 z-[60] hidden"></canvas>

  <!-- TOP HUD (COLLAPSIBLE COMPACT DRAWER) -->
  <header class="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b-2 border-slate-800 px-3 sm:px-5 py-1.5">
    <div class="max-w-[1600px] mx-auto space-y-1.5">
      <!-- Compact Always-Visible Top Bar -->
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <a id="hud-home-btn" href="../" class="rpg-btn px-2.5 py-1 rounded-xl bg-slate-800 border-slate-950 text-slate-200 text-xs font-bold">🏠 Home</a>
          <div class="bg-emerald-500/15 border border-emerald-400/40 px-2.5 py-1 rounded-xl flex items-center gap-2">
            <span class="text-xs sm:text-sm font-bold text-white leading-none">⚔️ Physics Quest</span>
            <span id="hud-subtitle" class="hidden md:inline text-[10px] text-emerald-300">12-Realm Physics Roguelite</span>
          </div>
          <button onclick="openModal('realms-modal')" class="rpg-btn px-2.5 py-1 rounded-xl bg-emerald-900/60 border-emerald-950 text-emerald-200 font-bold text-xs flex items-center gap-1.5">
            <span id="hud-realm-icon">🌲</span>
            <span id="hud-realm-label">Realm 1: Whispering Forest</span>
            <span id="hud-realms-pill" class="hidden sm:inline text-[10px] bg-emerald-500/30 px-1.5 py-0.5 rounded">12 Realms</span>
          </button>
        </div>

        <div class="flex items-center gap-1.5">
          <button onclick="openModal('armory-modal')" class="rpg-btn px-2.5 py-1 rounded-xl bg-indigo-600/40 border-indigo-950 text-white font-bold text-xs flex items-center gap-1.5">
            <span id="hud-class-name" class="hidden sm:inline">Vector Mage</span>
            <span id="hud-level-pill" class="text-[10px] bg-amber-400 text-slate-950 font-mono-tech font-extrabold px-1.5 py-0.5 rounded">Lv. 1</span>
            <span id="hud-skin-badge" class="hidden lg:inline text-[10px] bg-slate-900 px-1.5 py-0.5 rounded text-pink-300">Default Skin</span>
          </button>
          <div class="bg-slate-900 border border-amber-400/60 rounded-xl px-2.5 py-1 font-mono-tech font-extrabold text-xs text-amber-300">🪙 <span id="hud-coins">0</span></div>
          <button id="hud-collapse-btn" onclick="toggleTopHud()" aria-expanded="true"
            class="rpg-btn px-2.5 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 border-slate-950 text-cyan-300 font-extrabold text-xs flex items-center gap-1">
            <span id="hud-collapse-icon">▲</span>
            <span id="hud-collapse-label">Hide Menu</span>
          </button>
        </div>
      </div>

      <!-- Collapsible Action Bar Drawer -->
      <div id="hud-collapsible-drawer" class="flex flex-wrap items-center justify-between gap-1.5 pt-1 border-t border-slate-800/80">
        <div class="flex flex-wrap items-center gap-1.5">
          <button id="hud-inventory-btn" onclick="openModal('armory-modal')" class="rpg-btn px-2.5 py-1 rounded-xl bg-pink-600 border-pink-900 text-white font-extrabold text-xs">🎒 Inventory</button>
          <button id="hud-stats-btn" onclick="openModal('stats-modal')" class="rpg-btn px-2.5 py-1 rounded-xl bg-cyan-600 border-cyan-900 text-white font-extrabold text-xs">📊 Player Stats</button>
          <button id="hud-achievements-btn" onclick="openModal('achievements-modal')" class="rpg-btn px-2.5 py-1 rounded-xl bg-amber-600 border-amber-900 text-white font-extrabold text-xs">🏅 Achievements (<span id="hud-ach-count">0</span>)</button>
          <button id="hud-cheats-btn" onclick="openModal('cheat-modal')" class="rpg-btn px-2.5 py-1 rounded-xl bg-slate-800 border-slate-950 text-amber-300 font-extrabold text-xs">🎟️ Codes</button>
          <button id="hud-leaderboard-btn" onclick="openModal('leaderboard-modal')" class="rpg-btn px-2.5 py-1 rounded-xl bg-amber-500/20 border-amber-700 text-amber-200 font-extrabold text-xs">🏆 Leaderboard</button>
          <button id="hud-loot-btn" onclick="openModal('loot-modal')" class="rpg-btn px-2.5 py-1 rounded-xl bg-purple-600 border-purple-900 text-white font-bold text-xs">🧰 Loot (<span id="hud-chest-count">1</span>)</button>
          <button id="pet-room-btn" onclick="openPetRoom()" class="rpg-btn px-2.5 py-1 rounded-xl bg-pink-600 border-pink-900 text-white font-bold text-xs flex items-center gap-1.5">
            <span>🐾 Pet Room</span>
            <span id="hud-strawberries" class="bg-pink-950/80 px-1.5 py-0.5 rounded text-pink-200 font-mono-tech">🍓 0</span>
            <span id="hud-pet-bonus" class="hidden bg-amber-400 text-slate-950 px-1.5 py-0.5 rounded font-mono-tech font-extrabold">+0%</span>
          </button>
          <button id="hud-shop-btn" onclick="openModal('shop-modal')" class="rpg-btn px-2.5 py-1 rounded-xl bg-amber-400 border-amber-600 text-slate-950 font-bold text-xs">🏪 Shop</button>
        </div>

        <div class="flex flex-wrap items-center gap-1.5">
          <button id="quest-auth-btn" onclick="window.__questCloud.isSignedIn() ? window.__questCloud.signOutUser() : window.__questCloud.signInWithGoogle()" class="rpg-btn px-2.5 py-1 rounded-xl bg-slate-800 border-slate-950 text-slate-100 font-bold text-xs">🔑 Sign In</button>
          <button id="hud-settings-btn" onclick="openModal('settings-modal')" class="rpg-btn px-2.5 py-1 rounded-xl bg-slate-800 border-slate-950 text-slate-200 font-bold text-xs">⚙️ Settings</button>
          <div class="relative group flex items-center gap-1">
            <button id="music-toggle-btn" onclick="openModal('music-modal')" class="rpg-btn px-2.5 py-1 rounded-xl bg-violet-600 border-violet-900 text-white font-extrabold text-xs">🎵 Music: ON</button>
            <button onclick="audio.muted=!audio.muted; if (typeof soundtrackEngine !== 'undefined') soundtrackEngine.syncTrack(true); this.textContent=audio.muted?'🔇':'🔊'" class="rpg-btn w-7 h-7 rounded-xl bg-slate-800 border-slate-950 text-xs">🔊</button>
            <!-- Hover Track Title Bar -->
            <div id="music-hover-bar" class="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute right-0 top-full mt-2 z-50 whitespace-nowrap bg-slate-950/95 border-2 border-violet-400/70 rounded-xl px-3.5 py-1.5 shadow-xl text-xs font-bold text-violet-200 flex items-center gap-2">
              <span id="music-hover-title">🎶 Now Playing: xDeviruchi - And The Journey Begins (Intro → Loop)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>

  <!-- GLOBAL LEADERBOARD MODAL (WITH REGION, STAT & TIMEFRAME CONTROLS) -->
  <div id="leaderboard-modal" class="hidden fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
    <div class="rpg-card max-w-2xl w-full p-4 space-y-3 max-h-[88vh] overflow-y-auto border-amber-400/60">
      <div class="flex justify-between items-center border-b border-slate-700 pb-2">
        <div>
          <h2 id="lb-modal-title" class="text-base font-extrabold text-amber-300">🏆 Global Physics Quest Leaderboard</h2>
          <p id="lb-modal-sub" class="text-[11px] text-slate-400">Filter rankings by Region, Stat Metric &amp; Timeframe</p>
        </div>
        <div class="flex items-center gap-1.5">
          <button type="button" onclick="loadLeaderboard()" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-bold">↻</button>
          <button type="button" onclick="closeModal('leaderboard-modal')" class="px-2.5 py-1 rounded-lg bg-slate-800 text-xs font-bold">✕</button>
        </div>
      </div>

      <!-- Toggleable Timeframe Pills + Region & Metric Dropdowns -->
      <div class="bg-slate-950/90 border border-slate-800 rounded-xl p-2.5 space-y-2 text-xs">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex gap-1">
            <button type="button" id="lb-tf-day" onclick="setLeaderboardTimeframe('day')" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-[11px]">Past 24 Hours</button>
            <button type="button" id="lb-tf-week" onclick="setLeaderboardTimeframe('week')" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-[11px]">This Week</button>
            <button type="button" id="lb-tf-all" onclick="setLeaderboardTimeframe('all')" class="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-extrabold text-[11px]">All Time</button>
          </div>
          <div class="flex items-center gap-1.5">
            <span id="lb-post-status" class="text-[10px] text-slate-400"></span>
            <button type="button" onclick="postScoreNow()" class="rpg-btn px-3 py-1 rounded-lg bg-cyan-400 border-cyan-700 text-slate-950 font-extrabold text-[11px]">Post Stats</button>
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div>
            <label class="text-[10px] font-bold text-slate-400 block mb-0.5">Region / Realm:</label>
            <select id="lb-region-select" onchange="loadLeaderboard()" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs font-bold text-white">
              <option value="all">🌍 All Regions (Overall)</option>
              <option value="1">🌲 Realm 1: Whispering Forest</option>
              <option value="2">🐸 Realm 2: Toxic Dusk Swamp</option>
              <option value="3">🏔️ Realm 3: Parabolic Peaks</option>
              <option value="4">❄️ Realm 4: Frostbite Summit</option>
              <option value="5">🏰 Realm 5: Vale of the Arryns</option>
              <option value="6">🏴‍☠️ Realm 6: Portside Corsair Deck</option>
              <option value="7">🌋 Realm 7: Magma Joule Foundry</option>
              <option value="8">💎 Realm 8: Gemstone Impulse Cavern</option>
              <option value="9">🧚 Realm 9: Twilight Fae Forest</option>
              <option value="10">🪦 Realm 10: Moonlit Boneyard</option>
              <option value="11">🕷️ Realm 11: Overgrown Optic Jungle</option>
              <option value="12">🐱 Realm 12: Balerion’s Lair</option>
            </select>
          </div>
          <div>
            <label class="text-[10px] font-bold text-slate-400 block mb-0.5">Rank By Stat:</label>
            <select id="lb-metric-select" onchange="loadLeaderboard()" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs font-bold text-white">
              <option value="score">🏆 Quest Score</option>
              <option value="accuracy">🎯 Highest Accuracy (%)</option>
              <option value="answered">📚 Questions Answered</option>
              <option value="streak">🔥 Highest Correct Streak</option>
            </select>
          </div>
        </div>
      </div>

      <div id="leaderboard-rows" class="space-y-1.5 text-xs">
        <div class="text-center text-slate-400 py-6">Loading global rankings...</div>
      </div>
    </div>
  </div>

  <!-- PLAYER STATS MODAL -->
  <div id="stats-modal" class="hidden fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
    <div class="rpg-card max-w-xl w-full p-4 space-y-3 max-h-[90vh] overflow-y-auto border-cyan-400/60">
      <div class="flex justify-between items-center border-b border-slate-700 pb-2">
        <div>
          <h2 class="text-base font-extrabold text-cyan-300">📊 Player &amp; Realm Performance Stats</h2>
          <p class="text-[11px] text-slate-400">Streaks &amp; stats persist across logouts and breaks.</p>
        </div>
        <button type="button" onclick="closeModal('stats-modal')" class="px-2.5 py-1 rounded-lg bg-slate-800 text-xs font-bold">✕</button>
      </div>

      <!-- Region Dropdown + Rolling Timeframe Toggle Pills -->
      <div class="bg-slate-950/90 border border-slate-800 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <select id="stats-region-select" onchange="renderPlayerStatsModal()" class="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-bold text-white">
          <option value="all">🌍 All Realms (Overall)</option>
          <option value="1">🌲 Realm 1: Whispering Forest</option>
          <option value="2">🐸 Realm 2: Toxic Dusk Swamp</option>
          <option value="3">🏔️ Realm 3: Parabolic Peaks</option>
          <option value="4">❄️ Realm 4: Frostbite Summit</option>
          <option value="5">🏰 Realm 5: Vale of the Arryns</option>
          <option value="6">🏴‍☠️ Realm 6: Portside Corsair Deck</option>
          <option value="7">🌋 Realm 7: Magma Joule Foundry</option>
          <option value="8">💎 Realm 8: Gemstone Impulse Cavern</option>
          <option value="9">🧚 Realm 9: Twilight Fae Forest</option>
          <option value="10">🪦 Realm 10: Moonlit Boneyard</option>
          <option value="11">🕷️ Realm 11: Overgrown Optic Jungle</option>
          <option value="12">🐱 Realm 12: Balerion’s Lair</option>
        </select>
        <div class="flex gap-1">
          <button type="button" id="stats-tf-day" onclick="setPlayerStatsTimeframe('day')" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-[11px]">Past 24 Hours</button>
          <button type="button" id="stats-tf-week" onclick="setPlayerStatsTimeframe('week')" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-[11px]">This Week</button>
          <button type="button" id="stats-tf-all" onclick="setPlayerStatsTimeframe('all')" class="px-2.5 py-1 rounded-lg bg-cyan-400 text-slate-950 font-extrabold text-[11px]">All Time</button>
        </div>
      </div>

      <!-- 3 Headline Stat Cards -->
      <div id="player-stats-cards" class="grid grid-cols-3 gap-2 text-center"></div>

      <!-- Active Streak & Happy Pet Bonus Strip -->
      <div id="player-stats-banners" class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs"></div>

      <!-- Per-Realm Summary Table -->
      <div class="bg-slate-950/80 border border-slate-800 rounded-xl p-2.5">
        <div class="text-[11px] font-bold text-slate-300 mb-1.5">Per-Region Breakdown (<span id="stats-table-tf-label">All Time</span>)</div>
        <div id="player-stats-realm-table" class="max-h-44 overflow-y-auto divide-y divide-slate-800/80 text-[11px]"></div>
      </div>
    </div>
  </div>


  <!-- ACHIEVEMENTS & FLAWLESS CHALLENGES MODAL -->
  <div id="achievements-modal" class="hidden fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
    <div class="rpg-card max-w-3xl w-full p-4 space-y-3 max-h-[90vh] overflow-y-auto border-amber-400/60">
      <div class="flex justify-between items-center border-b border-slate-700 pb-2">
        <div>
          <h2 class="text-base font-extrabold text-amber-300">🏅 Achievements &amp; Flawless Challenges</h2>
          <p id="ach-summary-sub" class="text-[11px] text-slate-400">Unlock milestones and flawless realm challenges for bonus Coins &amp; Chests!</p>
        </div>
        <button type="button" onclick="closeModal('achievements-modal')" class="px-2.5 py-1 rounded-lg bg-slate-800 text-xs font-bold">✕</button>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-950/90 border border-slate-800 rounded-xl p-2 text-xs">
        <div class="flex gap-1">
          <button type="button" id="ach-tab-all" onclick="setAchievementsFilter('all')" class="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-extrabold text-[11px]">All</button>
          <button type="button" id="ach-tab-milestone" onclick="setAchievementsFilter('milestone')" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-[11px]">🎯 Milestones</button>
          <button type="button" id="ach-tab-challenge" onclick="setAchievementsFilter('challenge')" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-[11px]">👑 Flawless Challenges</button>
        </div>
        <div id="ach-gauntlet-pill" class="text-[11px] font-mono-tech font-bold text-emerald-300 bg-emerald-950/70 border border-emerald-500/40 px-2.5 py-1 rounded-lg">
          Flawless Gauntlet: Realm 1 / 12
        </div>
      </div>

      <div id="achievements-grid" class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs"></div>
    </div>
  </div>

  <!-- WORKSPACE: ARENA + DESMOS SCIENTIFIC SIDEBAR -->
  <div class="flex-1 max-w-[1600px] w-full mx-auto px-3 sm:px-5 py-4 flex flex-col xl:flex-row gap-4 items-start">
    <main class="flex-1 w-full grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">

      <!-- LEFT (7 cols): CANVAS STAGE -->
      <section class="lg:col-span-7 rpg-card p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span id="stage-badge" class="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-xs font-extrabold">UNIT 1 • ENCOUNTER 1/5</span>
            <span id="streak-badge" class="px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 font-mono-tech text-xs font-bold">🔥 0x</span>
          </div>
          <div class="flex items-center gap-1.5">
            <span id="skins-module-status" class="hidden">Default Renderer</span>
            <span id="source-file-badge" class="hidden">Unit1.txt</span>
            <button id="restart-run-btn" onclick="startNewRun()" class="rpg-btn px-3 py-1 rounded-xl bg-slate-800 border-slate-950 text-slate-200 font-bold text-xs">🔄 Restart</button>
          </div>
        </div>

        <!-- Stage Canvas Container -->
        <div id="stage-container" class="relative w-full h-[310px] sm:h-[345px] rounded-2xl overflow-hidden border-2 border-slate-700 bg-slate-950">
          <canvas id="dungeonCanvas" class="block w-full h-full"></canvas>

          <!-- Hero HUD -->
          <div class="absolute top-2.5 left-2.5 bg-slate-950/85 border border-emerald-400/50 rounded-xl p-2 w-44 sm:w-52 pointer-events-none">
            <div class="flex justify-between items-center text-[11px] font-bold">
              <span id="canvas-hero-name" class="text-emerald-300 truncate">Vector Mage</span>
              <span id="canvas-hero-lvl" class="font-mono-tech text-[10px] bg-amber-400/20 text-amber-300 px-1.5 rounded">LV 1/5</span>
            </div>
            <div class="flex justify-between text-[10px] font-mono-tech text-white mt-1"><span id="hero-hp-label">HP</span><span id="canvas-hero-hp-text">100/100</span></div>
            <div class="w-full h-2 bg-slate-800 rounded-full overflow-hidden mt-0.5"><div id="canvas-hero-hp-bar" class="h-full bg-emerald-400 transition-all" style="width:100%"></div></div>
            <div class="flex justify-between text-[9px] font-mono-tech text-amber-300 mt-1">
              <span>XP (<span id="xp-bonus-tag">+0%</span>)</span>
              <span id="canvas-hero-xp-text">0/125</span>
            </div>
            <div class="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mt-0.5"><div id="canvas-hero-xp-bar" class="h-full bg-amber-400 transition-all" style="width:0%"></div></div>
            <div class="flex justify-between text-[10px] text-slate-300 font-mono-tech mt-1">
              <span>⚔️ <strong id="stat-atk" class="text-amber-300">28</strong></span>
              <span>🛡️ <strong id="stat-def" class="text-cyan-300">0%</strong></span>
            </div>
          </div>

          <!-- Enemy HUD -->
          <div class="absolute top-2.5 right-2.5 bg-slate-950/85 border border-rose-400/50 rounded-xl p-2 w-40 sm:w-52 pointer-events-none">
            <div class="flex justify-between text-[11px] font-bold">
              <span id="canvas-enemy-name" class="text-rose-300 truncate">Forest Slime</span>
              <span id="canvas-enemy-hp-text" class="font-mono-tech text-white">55/55</span>
            </div>
            <div class="w-full h-2 bg-slate-800 rounded-full overflow-hidden mt-1"><div id="canvas-enemy-hp-bar" class="h-full bg-rose-500 transition-all" style="width:100%"></div></div>
            <div class="flex justify-between text-[10px] text-slate-300 font-mono-tech mt-1">
              <span>💥 <strong id="enemy-dmg-stat" class="text-rose-300">22</strong></span>
              <span id="enemy-tier-tag" class="text-amber-300">MINION</span>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
          <button id="class-skill-btn" onclick="useClassSkill()" class="sm:col-span-4 rpg-btn px-3 py-2.5 rounded-2xl bg-cyan-500 border-cyan-700 text-slate-950 font-extrabold text-xs flex justify-between">
            <span id="skill-btn-label">⚡ Eliminate 2 Choices</span>
            <span id="skill-charges" class="px-1.5 rounded bg-slate-950 text-cyan-300 font-mono-tech">1/1</span>
          </button>
          <div class="sm:col-span-4 grid grid-cols-2 gap-1.5">
            <button id="mode-strike-btn" onclick="setCombatStance('strike')" class="rpg-btn px-2.5 py-2.5 rounded-2xl bg-amber-400 border-amber-700 text-slate-950 font-extrabold text-xs">
              ⚔️ Strike
            </button>
            <button id="mode-defend-btn" onclick="setCombatStance('defend')" class="rpg-btn px-2.5 py-2.5 rounded-2xl bg-slate-800 border-slate-950 text-emerald-300 font-extrabold text-xs">
              🛡️ Defend (+5%)
            </button>
          </div>
          <div id="combat-log" class="sm:col-span-4 bg-slate-950/85 border border-slate-800 rounded-2xl px-3 py-2.5 text-xs text-slate-200 font-semibold truncate">
            Ready for battle! Questions load dynamically from Unit1.txt.
          </div>
        </div>

        <div class="bg-slate-950/75 border border-slate-800 rounded-2xl p-2.5">
          <div class="flex justify-between text-[11px] font-bold text-slate-400 mb-1.5">
            <span id="dungeon-path-label">REALM PATH</span>
            <span id="run-accuracy-label" class="font-mono-tech text-cyan-300">Accuracy: 100% (0/0)</span>
          </div>
          <div id="dungeon-nodes" class="grid grid-cols-5 gap-1.5 text-center text-xs font-bold"></div>
        </div>
      </section>

      <!-- RIGHT (5 cols): MODULAR QUESTION CARD + PROCEDURAL DIAGRAM CANVAS -->
      <section class="lg:col-span-5 rpg-card p-4 sm:p-5 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <span id="q-topic-badge" class="px-2.5 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/50 text-indigo-200 text-xs font-bold">Unit1.txt</span>
          <div class="flex items-center gap-1.5">
            <button id="q-calc-btn" onclick="toggleDesmos()" class="px-2.5 py-1 rounded-full bg-teal-500/20 border border-teal-400/50 text-teal-200 text-xs font-bold">🧮 Sci Calc</button>
            <span id="q-difficulty-badge" class="px-2.5 py-1 rounded-full bg-slate-800 text-amber-300 font-mono-tech text-xs font-bold">WAVE 1</span>
          </div>
        </div>

        <!-- Procedural Graph / Vector Diagram Box -->
        <div id="question-diagram-box" class="hidden bg-white rounded-2xl p-2 border-2 border-slate-600 shadow-inner">
          <canvas id="questionCanvas" width="420" height="215" class="w-full h-auto block rounded-xl"></canvas>
        </div>

        <div class="bg-slate-950/85 border-2 border-slate-800 rounded-2xl p-3.5">
          <div id="question-prompt" class="text-sm sm:text-base font-bold text-white leading-snug">Loading Unit1.txt...</div>
        </div>

        <div id="answer-options" class="space-y-2"></div>

        <div id="explanation-box" class="hidden rounded-2xl p-3 text-xs space-y-2 border-2">
          <div id="explanation-title" class="font-extrabold text-sm"></div>
          <div id="explanation-text" class="leading-relaxed"></div>
          <button id="next-turn-btn" onclick="advanceTurn()" class="rpg-btn w-full py-2 rounded-xl bg-emerald-400 border-emerald-600 text-slate-950 font-extrabold text-xs">Continue →</button>
        </div>

        <!-- PRINTABLE UNIT REVIEW & EQUATION SHEET (BILINGUAL EN / ES) -->
        <div id="unit-review-panel" class="mt-3 pt-3 border-t-2 border-slate-800 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-1.5">
            <div class="flex flex-wrap items-center gap-1">
              <button type="button" id="rev-tab-review" onclick="setUnitReviewTab('review')" class="px-2.5 py-1 rounded-lg bg-indigo-500 text-white font-extrabold text-[11px]">📖 Unit Review</button>
              <button type="button" id="rev-tab-equations" onclick="setUnitReviewTab('equations')" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-[11px]">📐 Equation Sheet</button>
              <button type="button" id="desmos-toggle-btn" onclick="toggleDesmos()" class="px-2.5 py-1 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-[11px]">🧮 Desmos</button>
            </div>
            <div class="flex items-center gap-1">
              <button type="button" id="rev-lang-en" onclick="setUnitReviewLang('en')" class="px-2 py-1 rounded-lg bg-emerald-400 text-slate-950 font-extrabold text-[10px]">EN</button>
              <button type="button" id="rev-lang-es" onclick="setUnitReviewLang('es')" class="px-2 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-[10px]">ES</button>
              <button type="button" onclick="printCurrentUnitSheet()" class="px-2.5 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-[10px]">🖨️ Print</button>
            </div>
          </div>
          <div id="unit-review-body" class="bg-slate-950/90 border border-slate-800 rounded-2xl p-3 max-h-[340px] overflow-y-auto space-y-2.5 text-xs"></div>
        </div>
      </section>
    </main>

    <!-- OPENABLE DESMOS SCIENTIFIC SIDEBAR -->
    <aside id="desmos-sidebar" class="hidden w-full xl:w-[430px] shrink-0 rpg-card p-3 flex flex-col border-teal-400/50">
      <div class="flex items-center justify-between border-b border-slate-700 pb-2 mb-2">
        <span id="desmos-title" class="text-sm font-extrabold text-teal-300">🧮 Desmos Scientific Calculator</span>
        <div class="flex gap-1.5">
          <a id="desmos-full-link" href="https://www.desmos.com/calculator" target="_blank" rel="noopener" class="px-2 py-1 rounded bg-slate-800 text-teal-200 text-[11px] font-bold hover:bg-slate-700">Full Graph ↗</a>
          <button onclick="toggleDesmos()" class="px-2 py-1 rounded bg-rose-500/20 text-rose-200 text-xs font-bold">✕</button>
        </div>
      </div>
      <div class="w-full h-[500px] rounded-xl overflow-hidden border-2 border-slate-700 bg-white">
        <iframe id="desmos-iframe" src="https://www.desmos.com/scientific" class="w-full h-full border-0" title="Desmos Scientific Calculator"></iframe>
      </div>
    </aside>
  </div>
<!-- Petting Room Modal (Compact with Visible Pets) -->
<div id="pet-room-modal" class="hidden fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3">
  <div class="bg-slate-900 border border-slate-700 rounded-2xl max-w-xl w-full p-3 max-h-[92vh] overflow-y-auto shadow-2xl flex flex-col gap-2 text-slate-100">
    
    <!-- Compact Header & Room Theme Dropdown -->
    <div class="flex items-center justify-between gap-2 border-b border-slate-800 pb-2 shrink-0">
      <div class="flex items-center gap-2">
        <h2 class="text-base font-extrabold text-pink-300">🐾 Pet Sanctuary</h2>
        <span id="room-strawberry-count" class="text-xs bg-rose-950 border border-rose-700 text-rose-200 px-2 py-0.5 rounded-full font-bold">🍓 0</span>
      </div>
      <div class="flex items-center gap-1.5">
        <select id="room-theme-select" onchange="changePetRoom(this.value)" class="bg-slate-800 border border-slate-700 text-xs rounded-lg px-2 py-1 text-slate-200 font-semibold"></select>
        <button onclick="closePetRoom()" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold">✕</button>
      </div>
    </div>

    <!-- Interactive Pet Canvas (Explicit Height so Little Pets are Always Visible!) -->
    <div class="relative rounded-xl overflow-hidden border border-slate-700 bg-slate-950 shrink-0" style="height: 210px;">
      <canvas id="pet-room-canvas" width="640" height="210" class="w-full h-full block cursor-pointer"></canvas>
      <div id="pet-room-toast" class="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 bg-slate-900/90 border border-pink-500/40 text-pink-200 text-[11px] font-bold px-2.5 py-0.5 rounded-full opacity-0 transition-opacity"></div>
    </div>

    <!-- Compact Controls & Strawberry Quiz -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 shrink-0">
      <div class="bg-slate-800/70 border border-slate-700/80 rounded-xl p-2.5 flex flex-col justify-between gap-1.5">
        <div class="flex items-center justify-between">
          <div>
            <div id="selected-pet-name" class="font-bold text-sm text-white">Select a pet</div>
            <div id="selected-pet-pets-left" class="text-[10px] text-slate-400">Total pets left: 5 / 5</div>
          </div>
          <span id="selected-pet-mood" class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-900 text-pink-300">Happiness: 20%</span>
        </div>
        <div class="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-700">
          <div id="selected-pet-bar" class="bg-gradient-to-r from-pink-500 to-rose-400 h-full transition-all duration-300" style="width: 20%"></div>
        </div>
        <div class="flex gap-1.5">
          <button onclick="petSelectedCompanion()" class="flex-1 py-1 px-2 rounded-lg bg-pink-600 hover:bg-pink-500 text-[11px] font-bold transition">✋ Pet (+10 ❤️)</button>
          <button onclick="feedSelectedCompanion()" class="flex-1 py-1 px-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-[11px] font-bold transition">🍓 Feed (+25 ❤️)</button>
        </div>
      </div>

      <div class="bg-slate-800/70 border border-slate-700/80 rounded-xl p-2.5 flex flex-col justify-between gap-1.5">
        <div class="flex items-center justify-between">
          <span class="text-[10px] font-bold uppercase tracking-wider text-amber-300">📚 Earn Strawberries (+2 🍓)</span>
          <button onclick="loadNextReviewQuestion()" class="text-[10px] text-slate-400 hover:text-white underline">Skip</button>
        </div>
        <div id="quiz-question-text" class="text-[11px] font-semibold text-slate-100 leading-tight line-clamp-3">Loading...</div>
        <div id="quiz-options" class="grid grid-cols-2 gap-1"></div>
      </div>
    </div>

  </div>
</div>
  <!-- SOUNDTRACK / MUSIC MODAL -->
  <div id="music-modal" class="hidden fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
    <div class="rpg-card max-w-lg w-full p-5 space-y-4 border-violet-400/60">
      <div class="flex justify-between items-center border-b border-slate-700 pb-2">
        <div>
          <h2 class="text-lg font-extrabold text-violet-300">🎵 Physics Quest Soundtrack Studio</h2>
          <p class="text-[11px] text-slate-400">Auto-switches by realm &amp; boss, or upload your own <code>.mp3</code> / <code>.ogg</code> tracks.</p>
        </div>
        <button onclick="closeModal('music-modal')" class="px-3 py-1 rounded-lg bg-slate-800 text-xs font-bold">✕</button>
      </div>

      <div class="space-y-3 text-xs">
        <div class="bg-violet-950/50 border border-violet-500/40 rounded-xl px-3 py-2 flex items-center justify-between gap-2">
          <span class="text-slate-300">Now Playing:</span>
          <strong id="music-modal-now-playing" class="text-violet-200 font-mono-tech text-[11px] truncate">xDeviruchi - And The Journey Begins</strong>
        </div>
        <div class="flex items-center justify-between gap-2 bg-slate-950 border border-slate-800 rounded-xl p-3">
          <span class="font-bold text-slate-200">Background Music</span>
          <button onclick="soundtrackEngine.toggleEnabled()" class="rpg-btn px-3.5 py-1.5 rounded-xl bg-violet-600 border-violet-900 text-white font-extrabold text-xs">Toggle On / Off</button>
        </div>

        <div class="bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-1.5">
          <label class="font-bold text-violet-300 block">Select Active Track</label>
          <select id="music-track-select" onchange="soundtrackEngine.selectTrack(this.value)" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-2 text-xs font-bold text-white"></select>
        </div>

        <div class="bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-1.5">
          <div class="flex justify-between font-bold text-slate-300">
            <span>Music Volume</span>
            <span id="music-vol-label" class="font-mono-tech text-violet-300">35%</span>
          </div>
          <input id="music-vol-slider" type="range" min="0" max="100" value="35"
            oninput="soundtrackEngine.setVolume(this.value / 100); document.getElementById('music-vol-label').textContent = this.value + '%';"
            class="w-full accent-violet-500" />
          <div class="flex justify-between font-bold text-slate-300 pt-2">
            <span>Game SFX Volume</span>
            <span id="sfx-vol-label" class="font-mono-tech text-cyan-300">100%</span>
          </div>
          <input id="sfx-vol-slider" type="range" min="0" max="100" value="100"
            oninput="audio.sfxVolume = this.value / 100; document.getElementById('sfx-vol-label').textContent = this.value + '%';"
            class="w-full accent-cyan-400" />
        </div>

        <div class="bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-2">
          <div class="font-bold text-emerald-300">📂 Load Custom Audio File (.mp3, .wav, .ogg)</div>
          <input type="file" accept="audio/*" onchange="soundtrackEngine.addUploadedFile(this.files[0])"
            class="w-full text-xs text-slate-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:font-bold file:bg-emerald-500 file:text-slate-950 hover:file:bg-emerald-400" />
          <p class="text-[10px] text-slate-400">Tip for GitHub: Place permanent tracks in <code>Physics-Quest/audio/realm1.mp3</code> … <code>realm12.mp3</code>, <code>boss.mp3</code>, and <code>petroom.mp3</code> and they will auto-play for all students!</p>
        </div>
      </div>
    </div>
  </div>

  <!-- SETTINGS MODAL -->
  <div id="settings-modal" class="hidden fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
    <div class="rpg-card max-w-md w-full p-5 space-y-4 border-slate-400/60">
      <div class="flex justify-between items-center border-b border-slate-700 pb-2">
        <h2 class="text-lg font-extrabold text-slate-100">⚙️ Game Settings</h2>
        <button onclick="closeModal('settings-modal')" class="px-3 py-1 rounded-lg bg-slate-800 text-xs font-bold">✕</button>
      </div>
      <div class="space-y-3 text-xs">
        <label class="flex items-center justify-between gap-3 bg-slate-950 border border-cyan-500/40 rounded-xl p-3.5 cursor-pointer">
          <div>
            <div class="font-extrabold text-white text-sm">🌪️ Lasting Boss Effects</div>
            <div class="text-[11px] text-slate-400 mt-0.5">Keep sparse boss weather &amp; particle effects active across the screen while a Boss is alive (no screen tints).</div>
          </div>
          <input id="setting-lasting-boss-effects" type="checkbox" onchange="toggleLastingBossEffects(this.checked)"
            class="w-5 h-5 accent-cyan-400 rounded cursor-pointer shrink-0" />
        </label>

        <label class="flex items-center justify-between gap-3 bg-slate-950 border border-slate-800 rounded-xl p-3.5 cursor-pointer">
          <div>
            <div class="font-extrabold text-white text-sm">🧰 Auto-Equip Chest Loot</div>
            <div class="text-[11px] text-slate-400 mt-0.5">When OFF, items opened from chests go straight to your Inventory without replacing your current outfit.</div>
          </div>
          <input id="setting-auto-equip-chests" type="checkbox" onchange="toggleAutoEquipChests(this.checked)"
            class="w-5 h-5 accent-emerald-400 rounded cursor-pointer shrink-0" />
        </label>

        <label class="flex items-center justify-between gap-3 bg-slate-950 border border-slate-800 rounded-xl p-3.5 cursor-pointer">
          <div>
            <div class="font-extrabold text-white text-sm">🐾 Auto-play Pet Room Music</div>
            <div class="text-[11px] text-slate-400 mt-0.5">Automatically switch to the Pet Sanctuary soundtrack when opening the Pet Room.</div>
          </div>
          <input id="setting-auto-pet-music" type="checkbox" onchange="toggleAutoPlayPetRoomMusic(this.checked)"
            class="w-5 h-5 accent-pink-400 rounded cursor-pointer shrink-0" />
        </label>

        <div class="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-2.5">
          <div class="font-extrabold text-white text-sm">🎚️ Volume Mixer</div>
          <div class="space-y-1">
            <div class="flex justify-between font-bold text-slate-300">
              <span>🎵 Music Volume</span>
              <span id="settings-music-vol-label" class="font-mono-tech text-violet-300">35%</span>
            </div>
            <input id="settings-music-vol-slider" type="range" min="0" max="100" value="35"
              oninput="setMusicVolumeFromUI(this.value)"
              class="w-full accent-violet-500" />
          </div>
          <div class="space-y-1 pt-1">
            <div class="flex justify-between font-bold text-slate-300">
              <span>🔊 Game SFX Volume</span>
              <span id="settings-sfx-vol-label" class="font-mono-tech text-cyan-300">100%</span>
            </div>
            <input id="settings-sfx-vol-slider" type="range" min="0" max="100" value="100"
              oninput="setSfxVolumeFromUI(this.value)"
              class="w-full accent-cyan-400" />
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- CHEAT CODE MODAL -->
  <div id="cheat-modal" class="hidden fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
    <div class="rpg-card max-w-md w-full p-5 space-y-4 border-amber-400/60">
      <div class="flex justify-between items-center border-b border-slate-700 pb-2">
        <h2 id="cheat-modal-title" class="text-lg font-extrabold text-amber-300">🎟️ Enter Secret Code</h2>
        <button onclick="closeModal('cheat-modal')" class="px-3 py-1 rounded-lg bg-slate-800 text-xs font-bold">✕</button>
      </div>
      <p id="cheat-modal-desc" class="text-xs text-slate-300">Type a secret code below and press <strong>Redeem</strong>:</p>
      <div class="flex gap-2">
        <input id="cheat-code-input" type="text" placeholder="Enter code..." autocomplete="off"
          onkeydown="if(event.key==='Enter') submitCheatCode()"
          class="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border-2 border-slate-700 focus:border-amber-400 focus:outline-none text-sm font-mono-tech font-bold text-white" />
        <button id="cheat-redeem-btn" onclick="submitCheatCode()" class="rpg-btn px-4 py-2.5 rounded-xl bg-amber-400 border-amber-600 text-slate-950 font-extrabold text-xs">Redeem</button>
      </div>
      <div id="cheat-feedback" class="hidden rounded-xl px-3 py-2 text-xs font-bold border"></div>
    </div>
  </div>

  <!-- QUICK VIEW CATALOG & RARITY INSPECTOR MODAL -->
  <div id="quickview-modal" class="hidden fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
    <div class="rpg-card max-w-5xl w-full p-5 space-y-4 max-h-[92vh] overflow-y-auto border-pink-400/60">
      <div class="flex flex-wrap justify-between items-center gap-2 border-b border-slate-700 pb-3">
        <div>
          <h2 id="qv-modal-title" class="text-lg sm:text-xl font-extrabold text-pink-300">👁️ Quick View: All Loot Items &amp; Rarities</h2>
          <p id="qv-modal-sub" class="text-xs text-slate-300">Click any item below to preview it live on your character.</p>
        </div>
        <button onclick="closeModal('quickview-modal')" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold">✕</button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div class="lg:col-span-4 bg-slate-950 border-2 border-pink-500/40 rounded-2xl p-4 flex flex-col items-center text-center sticky top-2">
          <div class="flex items-center justify-between w-full mb-2">
            <span id="qv-category-tag" class="text-[10px] font-mono-tech uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-300">FULL SKIN</span>
            <span id="qv-rarity-badge" class="text-[10px] font-mono-tech font-extrabold px-2 py-0.5 rounded border">COMMON</span>
          </div>
          <canvas id="quickViewCanvas" width="210" height="190" class="rounded-xl bg-slate-900 border border-slate-800"></canvas>
          <div id="qv-item-title" class="text-base font-extrabold text-white mt-2">Classic Adventurer</div>
          <div id="qv-item-desc" class="text-xs text-slate-400 mt-0.5">Standard starting look.</div>
          <div id="qv-item-status" class="text-[11px] font-bold text-emerald-300 mt-1.5">✓ Unlocked</div>

          <div class="flex gap-2 w-full mt-3">
            <button id="qv-action-btn" onclick="applyQuickViewItem()" class="rpg-btn flex-1 py-2 rounded-xl bg-pink-500 border-pink-800 text-white font-extrabold text-xs">Equip Look</button>
            <button onclick="resetQuickViewPreview()" class="rpg-btn px-3 py-2 rounded-xl bg-slate-800 border-slate-950 text-slate-200 font-bold text-xs">Reset</button>
          </div>
        </div>

        <div id="quickview-catalog-list" class="lg:col-span-8 space-y-4"></div>
      </div>
    </div>
  </div>

  <!-- SHOP MODAL (COLORED CHESTS, SEASONAL CHEST, PET CRATES & JUKEBOX WITH SLOT REEL) -->
  <div id="shop-modal" class="hidden fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3">
    <div class="rpg-card max-w-xl w-full p-4 space-y-3 max-h-[92vh] overflow-y-auto border-amber-400/50">
      <div class="flex justify-between items-center border-b border-slate-700 pb-2">
        <h2 id="shop-modal-title" class="text-base font-extrabold text-amber-300">🏪 Royal Armory, Seasonal &amp; Jukebox Shop</h2>
        <button onclick="closeModal('shop-modal')" class="px-2.5 py-1 rounded-lg bg-slate-800 text-xs font-bold">✕</button>
      </div>

      <!-- Shared Shop Slot-Machine Reel Window & Reward Banner -->
      <div id="shop-slot-section" class="hidden bg-slate-950/95 border-2 border-amber-400/60 rounded-2xl p-2.5 space-y-2">
        <div id="shop-slot-window" class="relative w-full h-24 rounded-xl bg-slate-900 border border-slate-700 overflow-hidden shadow-inner"></div>
        <div id="shop-reward-banner" class="hidden w-full px-3 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-200 font-bold text-xs text-center"></div>
      </div>

      <div id="shop-items-grid" class="space-y-2.5"></div>
    </div>
  </div>

  <!-- LOOT CHEST MODAL (ALL CHEST TYPES + FAST OPEN X AMOUNT) -->
  <div id="loot-modal" class="hidden fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3">
    <div class="rpg-card max-w-xl w-full p-4 space-y-3 text-center max-h-[92vh] overflow-y-auto border-purple-500/60">
      <div class="flex justify-between items-center border-b border-slate-700 pb-2">
        <h2 id="loot-modal-title" class="text-base font-extrabold text-purple-300">🧰 Relic, Seasonal &amp; Pet Loot Chests</h2>
        <button onclick="closeModal('loot-modal')" class="px-2.5 py-1 rounded-lg bg-slate-800 text-xs font-bold">✕</button>
      </div>

      <!-- Owned Chest Type Selector -->
      <div class="bg-slate-950/90 border border-slate-800 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <label class="font-bold text-purple-300 shrink-0">Chest Type:</label>
        <select id="loot-chest-type-select" onchange="selectLootChestType(this.value)"
          class="flex-1 min-w-[180px] bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-bold text-white"></select>
        <span class="font-mono-tech font-extrabold text-amber-300 shrink-0">Owned: <span id="modal-chest-num">1</span></span>
      </div>

      <div class="py-2.5 px-3 bg-slate-950/90 rounded-2xl border border-slate-800 flex flex-col items-center space-y-2">
        <canvas id="chestCanvas" width="220" height="96" class="rounded-xl"></canvas>

        <!-- Fast Slot-Machine Reel Window -->
        <div id="chest-slot-window" class="hidden relative w-full h-24 rounded-xl bg-slate-900/95 border-2 border-purple-400/60 overflow-hidden shadow-inner">
          <div class="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 bg-amber-400 z-20 shadow-[0_0_12px_#facc15]"></div>
          <div class="absolute top-0 left-1/2 -translate-x-1/2 text-[10px] text-amber-300 font-extrabold z-20 leading-none">▼</div>
          <div class="absolute bottom-0 left-1/2 -translate-x-1/2 text-[10px] text-amber-300 font-extrabold z-20 leading-none">▲</div>
          <div class="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-slate-950 to-transparent z-10"></div>
          <div class="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-slate-950 to-transparent z-10"></div>
          <div id="chest-slot-track" class="flex items-center h-full will-change-transform"></div>
        </div>

        <div id="chest-reward-banner" class="hidden w-full px-3 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-200 font-bold text-xs text-left max-h-44 overflow-y-auto"></div>
      </div>

      <!-- Custom Open X Amount Controls -->
      <div class="bg-slate-950/90 border border-slate-800 rounded-xl p-2.5 flex flex-wrap items-center justify-center gap-1.5 text-xs">
        <button type="button" onclick="setLootOpenQty(1)" class="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 font-mono-tech font-bold text-[11px]">1</button>
        <button type="button" onclick="setLootOpenQty(10)" class="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 font-mono-tech font-bold text-[11px]">10</button>
        <button type="button" onclick="setLootOpenQty(100)" class="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 font-mono-tech font-bold text-[11px]">100</button>
        <button type="button" onclick="setLootOpenQty('all')" class="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 font-mono-tech font-bold text-[11px] text-amber-300">All</button>
        <input id="loot-open-qty-input" type="number" min="1" max="99999" value="1"
          oninput="updateLootOpenBtnLabel()"
          class="w-20 px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 text-center font-mono-tech font-extrabold text-white text-xs" />
        <button id="open-custom-chest-btn" onclick="openCustomAmountChests()" class="rpg-btn px-4 py-1.5 rounded-xl bg-purple-500 border-purple-800 text-white font-extrabold text-xs">⚡ Open 1</button>
        <button onclick="closeModal('loot-modal'); openModal('armory-modal');" class="rpg-btn px-3 py-1.5 rounded-xl bg-pink-600 border-pink-900 text-white font-extrabold text-xs">🎒 Inventory</button>
      </div>

      <div class="flex items-center justify-between gap-2 pt-1 border-t border-slate-800/80 text-[11px] text-slate-300">
        <label class="flex items-center gap-1.5 cursor-pointer select-none">
          <input id="loot-auto-equip-toggle" type="checkbox" onchange="toggleAutoEquipChests(this.checked)" class="w-3.5 h-3.5 accent-emerald-400 rounded" />
          <span>Auto-equip loot</span>
        </label>
        <span>Buy any amount in the <strong>🏪 Shop</strong></span>
      </div>
    </div>
  </div>

        <div class="text-xs font-bold"><span id="loot-avail-label">Chests Available:</span> <span id="modal-chest-num" class="text-amber-300 text-sm">1</span></div>
        <div id="chest-reward-banner" class="hidden w-full px-3 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-200 font-bold text-xs text-left max-h-40 overflow-y-auto"></div>
      </div>
      <div class="flex flex-wrap gap-2 justify-center">
        <button id="open-chest-btn" onclick="openTreasureChest()" class="rpg-btn px-4 py-2 rounded-xl bg-purple-500 border-purple-800 text-white font-extrabold text-xs">🎰 Open 1</button>
        <button id="open-10-chest-btn" onclick="openTenStackedChests()" class="rpg-btn px-4 py-2 rounded-xl bg-indigo-500 border-indigo-800 text-white font-extrabold text-xs">🎰 Open 10 (Stacked)</button>
        <button id="open-100-chest-btn" onclick="openHundredChests()" class="rpg-btn px-4 py-2 rounded-xl bg-amber-400 border-amber-700 text-slate-950 font-extrabold text-xs">⚡ Open 100</button>
        <button onclick="closeModal('loot-modal'); openModal('armory-modal');" class="rpg-btn px-3.5 py-2 rounded-xl bg-pink-600 border-pink-900 text-white font-extrabold text-xs">🎒 Inventory</button>
      </div>
      <div class="flex items-center justify-between gap-2 pt-1 border-t border-slate-800/80 text-[11px] text-slate-300">
        <label class="flex items-center gap-1.5 cursor-pointer select-none">
          <input id="loot-auto-equip-toggle" type="checkbox" onchange="toggleAutoEquipChests(this.checked)" class="w-3.5 h-3.5 accent-emerald-400 rounded" />
          <span>Auto-equip loot</span>
        </label>
        <span>Buy more chests in the <strong>🏪 Shop</strong></span>
      </div>
    </div>
  </div>

  <!-- COMPACT SUBMENU DROPDOWN CHARACTER CUSTOMIZER -->
  <div id="armory-modal" class="hidden fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3">
    <div class="rpg-card max-w-2xl w-full p-4 space-y-3 max-h-[90vh] overflow-y-auto border-indigo-400/50">
      <div class="flex justify-between items-center border-b border-slate-700 pb-2">
        <h2 id="armory-modal-title" class="text-base font-extrabold text-indigo-300">⚔️ Character Customizer &amp; Armory</h2>
        <div class="flex items-center gap-1.5">
          <button onclick="closeModal('armory-modal'); openModal('quickview-modal');" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-pink-300 text-xs font-bold">📖 Full Catalog</button>
          <button onclick="closeModal('armory-modal')" class="px-2.5 py-1 rounded-lg bg-slate-800 text-xs font-bold">✕</button>
        </div>
      </div>

      <!-- Compact Category Submenu Pills -->
      <div class="flex flex-wrap gap-1">
        <button onclick="setArmoryTab('outfits')" id="tab-btn-outfits" class="px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-bold text-xs">🌟 Outfits</button>
        <button onclick="setArmoryTab('tops')" id="tab-btn-tops" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-xs">👕 Tops</button>
        <button onclick="setArmoryTab('bottoms')" id="tab-btn-bottoms" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-xs">👖 Bottoms</button>
        <button onclick="setArmoryTab('hats')" id="tab-btn-hats" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-xs">🪖 Hats &amp; Helms</button>
        <button onclick="setArmoryTab('hair')" id="tab-btn-hair" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-xs">💇 Hair &amp; Body</button>
        <button onclick="setArmoryTab('face')" id="tab-btn-face" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-xs">😎 Face &amp; Skin</button>
        <button onclick="setArmoryTab('weapons')" id="tab-btn-weapons" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-xs">🗡️ Weapons</button>
        <button onclick="setArmoryTab('accessories')" id="tab-btn-accessories" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-xs">🪔 Accessories</button>
        <button onclick="setArmoryTab('pets')" id="tab-btn-pets" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-xs">🐾 Pets</button>
      </div>

      <!-- Compact Preview + Dropdown Submenu Panel -->
      <div class="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center bg-slate-950/80 border border-slate-800 rounded-2xl p-3">
        <div class="sm:col-span-5 flex flex-col items-center">
          <canvas id="wardrobePreviewCanvas" width="165" height="155" class="rounded-xl bg-slate-900 border border-slate-800"></canvas>
          <button onclick="resetToDefaultSkin()" class="mt-2 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-[11px]">♻️ Reset Look</button>
        </div>
        <div id="armory-submenu-panel" class="sm:col-span-7 space-y-2.5 text-xs"></div>
      </div>
    </div>
  </div>

  <!-- 12 REALMS MODAL -->
  <div id="realms-modal" class="hidden fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
    <div class="rpg-card max-w-4xl w-full p-5 space-y-4 max-h-[90vh] overflow-y-auto border-emerald-400/50">
      <div class="flex justify-between items-center border-b border-slate-700 pb-2">
        <div>
          <h2 id="realms-modal-title" class="text-lg font-extrabold text-emerald-300">🗺️ All 12 Physics Realms</h2>
          <p id="realms-modal-sub" class="text-xs text-slate-400">Defeat the previous realm’s Boss (or reach every 5 levels) to unlock the next realm (Max Level: 60).</p>
        </div>
        <button onclick="closeModal('realms-modal')" class="px-3 py-1 rounded-lg bg-slate-800 text-xs font-bold">✕</button>
      </div>
      <div id="realms-grid" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3"></div>
    </div>
  </div>

  <!-- RUN END / BOSS VICTORY CHEST MODAL -->
  <div id="run-end-modal" class="hidden fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
    <div class="rpg-card max-w-md w-full p-6 space-y-4 text-center border-amber-400/60">
      <div id="run-end-icon" class="text-5xl">🏆</div>
      <h2 id="run-end-title" class="text-xl font-extrabold text-white">Run Complete!</h2>
      <p id="run-end-desc" class="text-xs text-slate-300"></p>

      <!-- Boss Chest Opening Animation Box -->
      <div id="boss-chest-box" class="hidden py-3 px-3 bg-slate-950/90 rounded-2xl border-2 border-amber-400/50 flex flex-col items-center space-y-2">
        <canvas id="bossChestCanvas" width="260" height="175" class="rounded-xl"></canvas>
        <div id="boss-chest-reward-text" class="hidden w-full px-3 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-200 font-bold text-xs"></div>
        <button id="boss-open-chest-btn" onclick="openBossVictoryChest()" class="rpg-btn px-5 py-2.5 rounded-xl bg-amber-400 border-amber-600 text-slate-950 font-extrabold text-xs animate-pulse">✨ Open Boss Reward Chest!</button>
      </div>

      <div class="flex gap-2 justify-center">
        <button id="run-end-shop-btn" onclick="closeModal('run-end-modal'); openModal('shop-modal');" class="rpg-btn px-4 py-2 rounded-xl bg-amber-400 border-amber-600 text-slate-950 font-extrabold text-xs">🏪 Shop</button>
        <button id="run-end-again-btn" onclick="closeModal('run-end-modal'); startNewRun();" class="rpg-btn px-4 py-2 rounded-xl bg-emerald-400 border-emerald-600 text-slate-950 font-extrabold text-xs">⚔️ Play Again</button>
      </div>
    </div>
  </div>

  <script src="./js/data.js"></script>
  <script src="./js/wardrobe.js"></script>
  <script src="./js/music.js"></script>
  <script src="./js/unit-reviews.js"></script>
  <script>
    
    /* ==================== LEADERBOARD NAME MODERATION & SELECTIVE DELETE ==================== */
    const BLOCKED_NAME_ROOTS = [
      'fuck', 'fuk', 'fck', 'fuq', 'shit', 'sh1t', 'bitch', 'btch', 'asshole', 'azzhole',
      'bastard', 'dick', 'd1ck', 'cock', 'c0ck', 'pussy', 'cunt', 'whore', 'slut',
      'nigger', 'nigga', 'n1gger', 'n1gga', 'faggot', 'fag', 'retard', 'retarded',
      'chink', 'spic', 'kike', 'wetback', 'tranny', 'dyke',
      'penis', 'vagina', 'boob', 'titties', 'titty', 'dildo', 'porn', 'xxx', 'hentai',
      'cum', 'jizz', 'blowjob', 'handjob', 'anal', 'rape', 'rapist', 'molest', 'pedo',
      'hitler', 'nazi', 'kkk', 'swastika', 'isis', 'schoolshooter', 'kys', 'suicide'
    ];
    const EXACT_BLOCKED_WORDS = new Set(['ass', 'cum', 'fag', 'sex', 'tit', 'kkk', 'std']);

    function normalizeForModeration(raw) {
      const leetMap = { '@': 'a', '4': 'a', '3': 'e', '1': 'i', '!': 'i', '0': 'o', '$': 's', '5': 's', '7': 't', '+': 't', '8': 'b' };
      const lower = String(raw || '').toLowerCase().replace(/[@431!0$57+8]/g, ch => leetMap[ch] || ch);
      const collapsed = lower.replace(/[^a-z]/g, '');
      const deduped = collapsed.replace(/(.)\1{2,}/g, '$1$1');
      const tokens = lower.split(/[^a-z]+/).filter(Boolean);
      return { collapsed, deduped, tokens };
    }

    function isInappropriateLeaderboardName(name) {
      if (!name) return false;
      const { collapsed, deduped, tokens } = normalizeForModeration(name);
      if (!collapsed) return false;
      for (const tok of tokens) {
        if (EXACT_BLOCKED_WORDS.has(tok)) return true;
      }
      for (const root of BLOCKED_NAME_ROOTS) {
        if (collapsed.includes(root) || deduped.includes(root)) return true;
      }
      return false;
    }

    function sanitizeLeaderboardName(rawName, uid = '') {
      const cleaned = String(rawName || '').trim().replace(/\s+/g, ' ').slice(0, 18);
      if (!cleaned || isInappropriateLeaderboardName(cleaned)) {
        return `Scholar_${String(uid || '00000').slice(0, 5)}`;
      }
      return cleaned;
    }

    /* ==================== 1. AUDIO SYNTHESIZER & DESMOS ==================== */
    const audio = {
      ctx: null, muted: false, sfxVolume: 1,
      tone(f, type = 'triangle', dur = 0.14, delay = 0, vol = 0.14) {
        if (this.muted) return;
        if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        if (this.ctx.state === 'suspended') this.ctx.resume();
        const t = this.ctx.currentTime + delay, o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = type; o.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(vol * (this.sfxVolume ?? 1), t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g); g.connect(this.ctx.destination); o.start(t); o.stop(t + dur + 0.01);
      },
      playLevelUp() {
        const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
        notes.forEach((n, idx) => this.tone(n, 'triangle', 0.22, idx * 0.075, 0.17));
        this.tone(1046.50, 'sine', 0.45, 0.38, 0.15);
      },
      playChestOpen() {
        this.tone(190, 'sawtooth', 0.14, 0, 0.1);
        const fanfare = [440, 554.37, 659.25, 880, 1108.73];
        fanfare.forEach((n, idx) => this.tone(n, 'triangle', 0.2, 0.14 + idx * 0.06, 0.16));
      },
      playHeal() {
        [587.33, 739.99, 880].forEach((n, idx) => this.tone(n, 'sine', 0.18, idx * 0.06, 0.12));
      }
    };


    function toggleTopHud(forceCollapsed = null) {
      const drawer = document.getElementById('hud-collapsible-drawer');
      const btn = document.getElementById('hud-collapse-btn');
      const icon = document.getElementById('hud-collapse-icon');
      const lbl = document.getElementById('hud-collapse-label');
      if (!drawer) return;
      const shouldCollapse = forceCollapsed !== null ? Boolean(forceCollapsed) : !drawer.classList.contains('hidden');
      drawer.classList.toggle('hidden', shouldCollapse);
      if (btn) btn.setAttribute('aria-expanded', shouldCollapse ? 'false' : 'true');
      if (icon) icon.textContent = shouldCollapse ? '▼' : '▲';
      if (lbl) lbl.textContent = shouldCollapse ? 'Menu' : 'Hide Menu';
      try { localStorage.setItem('pq_hud_collapsed', shouldCollapse ? '1' : '0'); } catch (_) {}
      setTimeout(() => { if (typeof resizeCanvas === 'function') resizeCanvas(); }, 30);
    }

    let desmosOpen = false;
    function toggleDesmos() {
      desmosOpen = !desmosOpen;
      document.getElementById('desmos-sidebar').classList.toggle('hidden', !desmosOpen);
      setTimeout(resizeCanvas, 50);
    }

    let externalSkinsEngine = null;
    let skinsLoadPromise = null;

    function isUsingCustomCosmetics() {
      const c = state.cosmetics;
      return c.skin !== 'default' || c.face !== 'default' || c.mouth !== 'default' || c.clothes !== 'default' || c.weapon !== 'default';
    }

    function drawFallbackCustomHero(ctx, x, y, t, opts) {
      const bob = Math.sin(t * 0.1) * 3;
      ctx.save();
      ctx.translate(x, y + bob);
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.beginPath(); ctx.ellipse(0, 31 - bob, 21, 5, 0, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-10, 14, 7, 16); ctx.fillRect(3, 14, 7, 16);

      ctx.fillStyle = opts.skin === 'solarknight' ? '#ea580c'
                    : opts.skin === 'celestial' ? '#312e81'
                    : opts.skin === 'mecha' ? '#475569'
                    : opts.skin === 'voidninja' ? '#090d16'
                    : '#4f46e5';
      ctx.beginPath(); ctx.roundRect(-15, -12, 30, 28, 7); ctx.fill();
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2; ctx.stroke();

      const emojis = { emoji_cool: '😎', emoji_fox: '🦊', emoji_alien: '👾', emoji_bolt: '⚡', emoji_robot: '🤖', emoji_skull: '💀' };
      if (emojis[opts.face]) {
        ctx.font = '25px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(emojis[opts.face], 1, -22);
      } else {
        ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(0, -22, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a'; ctx.fillRect(3, -24, 3, 4); ctx.fillRect(8, -24, 3, 4);
      }

      ctx.fillStyle = '#38bdf8'; ctx.fillRect(19, -24, 4, 36);
      ctx.restore();
    }

    async function ensureSkinsModuleLoaded() {
      if (externalSkinsEngine) return externalSkinsEngine;
      if (skinsLoadPromise) return skinsLoadPromise;

      const statusEl = document.getElementById('skins-module-status');
      if (statusEl) statusEl.textContent = 'Loading Skins.html...';

      skinsLoadPromise = (async () => {
        for (const fileName of ['Skins.html', 'skins.html']) {
          try {
            const res = await fetch(`./${fileName}`, { cache: 'no-store' });
            if (!res.ok) continue;
            const htmlText = await res.text();
            const doc = new DOMParser().parseFromString(htmlText, 'text/html');
            doc.querySelectorAll('script').forEach(sc => {
              if (sc.textContent.trim()) {
                const runFn = new Function(sc.textContent);
                runFn();
              }
            });
            if (window.QuestSkins) {
              externalSkinsEngine = window.QuestSkins;
              if (statusEl) statusEl.textContent = `${fileName} Active`;
              return externalSkinsEngine;
            }
          } catch (_) {}
        }

        externalSkinsEngine = { drawCustomHero: drawFallbackCustomHero };
        if (statusEl) statusEl.textContent = 'Local Custom Renderer';
        return externalSkinsEngine;
      })();

      return skinsLoadPromise;
    }

    /* ==================== 4. PARAMETERIZED QUESTION COMPILER, LATEX RENDERER & DIAGRAMS ==================== */
    const unitTemplateCache = {};
    const recentTemplateKeys = [];

    function randInt(min, max, step = 1) {
      const steps = Math.floor((max - min) / step);
      return min + Math.floor(Math.random() * (steps + 1)) * step;
    }
    function randDec(min, max) {
      const tenths = randInt(Math.round(min * 10), Math.round(max * 10), 5);
      return Number((tenths / 10).toFixed(1));
    }
    function round1(v) { return Math.round(v * 10) / 10; }
    function round2(v) { return Math.round(v * 100) / 100; }
    function pickRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

    function renderMathText(el, rawText) {
      if (!el) return;
      const text = String(rawText || '');

      const escapeHtml = (s) => s
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

      const formatPlainSegment = (seg) => {
        let out = escapeHtml(seg);
        out = out.replace(/\\Delta\b/g, 'Δ')
                 .replace(/\\theta\b/g, 'θ')
                 .replace(/\\pi\b/g, 'π')
                 .replace(/\\times\b/g, '×')
                 .replace(/\\approx\b/g, '≈')
                 .replace(/\\le\b/g, '≤')
                 .replace(/\\ge\b/g, '≥')
                 .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
                 .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1)/($2)');
        out = out.replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>');
        out = out.replace(/\^(-?\d+)/g, '<sup>$1</sup>');
        out = out.replace(/_\{([^}]+)\}/g, '<sub>$1</sub>');
        out = out.replace(/\b([vxatFd])_([if0-9]+)\b/g, '$1<sub>$2</sub>');
        return out;
      };

      const tokenRegex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\))/g;
      const parts = text.split(tokenRegex);

      el.innerHTML = parts.map(part => {
        if (!part) return '';
        let mathBody = null;
        let displayMode = false;

        if (part.startsWith('$$') && part.endsWith('$$')) {
          mathBody = part.slice(2, -2);
          displayMode = false;
        } else if (part.startsWith('$') && part.endsWith('$')) {
          mathBody = part.slice(1, -1);
        } else if (part.startsWith('\\[') && part.endsWith('\\]')) {
          mathBody = part.slice(2, -2);
          displayMode = true;
        } else if (part.startsWith('\\(') && part.endsWith('\\)')) {
          mathBody = part.slice(2, -2);
        }

        if (mathBody !== null) {
          if (window.katex && typeof window.katex.renderToString === 'function') {
            try {
              return window.katex.renderToString(mathBody.trim(), { throwOnError: false, displayMode });
            } catch (_) {}
          }
          return `<span class="font-mono-tech text-cyan-200">${formatPlainSegment(mathBody)}</span>`;
        }
        return formatPlainSegment(part);
      }).join('');
    }

    function buildHydratedDiagram(diagTag, vars) {
      if (!diagTag) return null;
      if (typeof diagTag === 'object') return diagTag;
      const type = String(diagTag).trim().toUpperCase();
      if (type === 'VECTOR_ADD') {
        const vDir = pickRandom(['N', 'S']);
        const hDir = pickRandom(['E', 'W']);
        // Screen Y grows downward: N = up (-y), S = down (+y), E = right (+x), W = left (-x)
        // W = SW (down-left), X = NW (up-left), Y = NE (up-right), Z = SE (down-right)
        const ans = (vDir === 'N' && hDir === 'W') ? 'X'
                  : (vDir === 'S' && hDir === 'W') ? 'W'
                  : (vDir === 'N' && hDir === 'E') ? 'Y' : 'Z';
        const d1 = vDir === 'N' ? 'north' : 'south';
        const d2 = hDir === 'W' ? 'west' : 'east';
        return {
          type: 'VECTOR_ADD',
          vDir,
          hDir,
          ans,
          overridePrompt: `Which arrow shows the resultant of adding a ${d1}ward vector and an ${d2}ward vector?`,
          overrideExplain: `Combining a ${d1}ward vector and an ${d2}ward vector produces resultant arrow ${ans}.`
        };
      }
      if (type === 'PT_PIECEWISE') {
        const p1 = (vars && vars.p1) || 45;
        const peak = (vars && vars.peak) || 60;
        const mid = (vars && vars.mid) || 30;
        return {
          type: 'PT_PIECEWISE',
          pts: [
            { t: 0, x: 0 }, { t: 30, x: p1 }, { t: 60, x: peak },
            { t: 70, x: peak }, { t: 100, x: mid }, { t: 110, x: mid }, { t: 140, x: 0 }
          ],
          maxY: peak + 10
        };
      }
      if (type === 'PT_CURVED') {
        return {
          type: 'PT_CURVED',
          plateau: (vars && vars.plateau) || 10,
          peak: (vars && vars.peak) || 25
        };
      }
      if (type === 'BUS_PATH') {
        return {
          type: 'BUS_PATH',
          leg1: (vars && vars.a) || 60,
          leg2: (vars && vars.b) || 100,
          leg3: (vars && vars.c) || (vars && vars.a) || 60
        };
      }
      if (type === 'PYTHAG') {
        return {
          type: 'PYTHAG',
          dEast: (vars && vars.a) || 7.0,
          dSouth: (vars && vars.b) || 3.0
        };
      }
      return null;
    }

    function instantiateTemplateLine(rawObj) {
      const vars = {};
      if (rawObj.varsSpec) {
        rawObj.varsSpec.split(';').forEach(pair => {
          const eqIdx = pair.indexOf('=');
          if (eqIdx === -1) return;
          const k = pair.slice(0, eqIdx).trim();
          const expr = pair.slice(eqIdx + 1).trim();
          if (!k || !expr) return;
          try {
            const fn = new Function('randInt', 'randDec', 'round1', 'round2', 'pickRandom', 'sqrt', 'abs', 'hypot', `return (${expr});`);
            vars[k] = fn(randInt, randDec, round1, round2, pickRandom, Math.sqrt, Math.abs, Math.hypot);
          } catch (_) { vars[k] = 5; }
        });
      }

      const interpolate = (str) => {
        if (!str) return '';
        let out = str.replace(/\{=([^}]+)\}/g, (_, expr) => {
          try {
            const keys = Object.keys(vars);
            const vals = Object.values(vars);
            const fn = new Function(...keys, 'round1', 'round2', 'hypot', 'abs', 'sqrt', `return (${expr.trim()});`);
            const res = fn(...vals, round1, round2, Math.hypot, Math.abs, Math.sqrt);
            return typeof res === 'number' ? String(round2(res)) : String(res);
          } catch (_) { return '0'; }
        });

        if (Object.keys(vars).length > 0) {
          out = out.replace(/(?<![\\^_])\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g, (match, name) => {
            return Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match;
          });
        }
        return out;
      };

      return {
        key: rawObj.key,
        topic: interpolate(rawObj.topic),
        prompt: interpolate(rawObj.prompt),
        correct: interpolate(rawObj.correct),
        wrongs: rawObj.wrongs.map(interpolate),
        explain: interpolate(rawObj.explain),
        diagram: buildHydratedDiagram(rawObj.diagram, vars)
      };
    }

    function parseRawTemplateBank(rawText, unitNum) {
      if (rawText.trim().startsWith('[')) {
        const arr = JSON.parse(rawText);
        return arr.map((item, idx) => ({
          key: item.key || `u${unitNum}_json_${idx}`,
          generate: () => instantiateTemplateLine({
            key: item.key || `u${unitNum}_json_${idx}`,
            topic: item.topic || `Unit ${unitNum}`,
            prompt: item.prompt,
            correct: item.correct,
            wrongs: item.wrongs || [],
            explain: item.explain || ('Review your Unit study guide notes.'),
            varsSpec: item.vars || '',
            diagram: item.diagram || ''
          })
        }));
      }

      return rawText.split(/\r?\n/)
        .map(l => l.trim())
        .filter(l => l && !l.startsWith('#'))
        .map((line, idx) => {
          const parts = line.split('|').map(s => (s || '').trim());
          const [topic, prompt, correct, w1, w2, w3, explain, varsSpec, diagram] = parts;
          const key = `u${unitNum}_line_${idx}_${(topic || '').slice(0, 14)}`;
          return {
            key,
            generate: () => instantiateTemplateLine({
              key,
              topic: topic || `Unit ${unitNum}`,
              prompt,
              correct,
              wrongs: [w1, w2, w3].filter(Boolean),
              explain: explain || ('Review your Unit study guide notes for this concept.'),
              varsSpec: varsSpec || '',
              diagram: diagram || ''
            })
          };
        })
        .filter(t => {
          try {
            const test = t.generate();
            return Boolean(test.prompt && test.correct && test.wrongs.length >= 2);
          } catch (_) { return false; }
        });
    }

    const BUILTIN_UNIT1_BANK_EN = `
Scientific Notation | Which of the following is equal to $\${a},000,000$? | $\${a} \\times 10^{6}$ | $\${a} \\times 10^{-6}$ | $\${a} \\times 10^{5}$ | $\${a} \\times 10^{-5}$ | Moving the decimal 6 places to the left gives $\${a} \\times 10^{6}$. | a=randDec(1.5,9.5) |
Scientific Notation | Which standard decimal number is equal to $\${a} \\times 10^{-3}$? | {=a/1000} | {=a*1000} | {=a/100} | {=a*100} | A negative exponent of $-3$ moves the decimal 3 places to the left. | a=randInt(2,9,1) |
Unit Conversions | Convert {a} kilometers to meters. | {=round1(a*1000)} m | {=round1(a*100)} m | {=round1(a/1000)} m | {=round1(a*10)} m | Multiply kilometers by $1,000\\text{ m/km}$: $\${a} \\times 1000 = {=round1(a*1000)}\\text{ m}$. | a=randDec(1.5,9.5) |
Unit Conversions | Convert {a} centimeters to meters. | {=a/100} m | {=a*100} m | {=a/10} m | {=a*1000} m | Divide centimeters by $100\\text{ cm/m}$: $\${a} \\div 100 = {=a/100}\\text{ m}$. | a=randInt(120,480,20) |
Unit Conversions | Convert {a} hours to seconds. | {=round1(a*3600)} s | {=round1(a*60)} s | {=round1(a*24)} s | {=round1(a/60)} s | Multiply hours by $3,600\\text{ s/hr}$: $\${a} \\times 3600 = {=round1(a*3600)}\\text{ s}$. | a=randDec(1.5,5.0) |
Unit Conversions | Convert {a} minutes to days (round to 1 decimal place). | {=round1(a/1440)} days | {=round1(a/60)} days | {=round1(a*24)} days | {=round1(a/24)} days | There are $1,440\\text{ min}$ in $1\\text{ day}$: $\${a} \\div 1440 \\approx {=round1(a/1440)}\\text{ days}$. | a=randInt(2160,7200,360) |
Kinematics Algebra | Solve for $t$: $\${d} = {a}t^{2}$ (round to 1 decimal place). | {=round1(sqrt(d/a))} s | {=round1(d/a)} s | {=round1(sqrt(d*a))} s | {=round1(d/(2*a))} s | Divide by {a} to get $t^{2} = {=round1(d/a)}$, then take the square root: $t \\approx {=round1(sqrt(d/a))}\\text{ s}$. | a=randInt(2,6,1); d=randInt(80,200,20) |
Kinematics Algebra | Solve for $v_i$: $\${vf}^{2} = v_{i}^{2} + 2({a})({d})$ (round to 1 decimal place). | {=round1(sqrt(vf*vf - 2*a*d))} m/s | {=round1(vf*vf - 2*a*d)} m/s | {=round1(sqrt(vf*vf + 2*a*d))} m/s | {=round1((vf*vf)/(2*a*d))} m/s | Subtract $2({a})({d}) = {=2*a*d}$ from $\${vf}^{2} = {=vf*vf}$, then take the square root. | vf=randInt(15,25,5); a=randInt(2,5,1); d=randInt(10,20,5) |
Kinematics Algebra | Solve for $a$: $\\frac{{num}}{{den}} = a$ (round to 1 decimal place). | {=round1(num/den)} | {=round1(num*den)} | {=round1(den/num)} | {=round1(num+den)} | Divide {num} by {den}: $\\frac{{num}}{{den}} \\approx {=round1(num/den)}$. | num=randInt(24,64,4); den=randInt(8,16,2) |
Scalars vs. Vectors | Which of the following is a physical quantity that has magnitude (amount) but NO direction? | Scalar | Vector | Resultant | Frame of reference | A scalar quantity specifies only magnitude (size) and has no orientation or direction. | |
Scalars vs. Vectors | Which of the following is an example of a VECTOR quantity? | Displacement | Distance | Volume | Temperature | Displacement includes both magnitude and direction, making it a vector quantity. | |
Scalars vs. Vectors | Which of the following is a SCALAR quantity? | Speed | Velocity | Acceleration | Force | Speed measures how fast an object moves without specifying a direction. | |
Vector Components | What is the magnitude of {a} meters south? | {a} m | {a} m south | meters south | south | Magnitude is the numerical value and unit ($\${a}\\text{ m}$) without the direction (south). | a=randInt(15,95,5) |
Vector Components | What is the bearing (direction) of a $\${a}\\text{ km/h}$ wind blowing toward the northwest? | Northwest | {a} km/h | {a} | km/h | Bearing/direction specifies orientation (Northwest), whereas $\${a}\\text{ km/h}$ is the magnitude. | a=randInt(20,75,5) |
Vector Addition | What is the resultant vector of the two perpendicular vectors shown in the diagram? | {vecAns} | W | X | Y | Combining the two perpendicular vectors head-to-tail gives resultant arrow {vecAns}. | vecAns='X' | VECTOR_ADD
1D Displacement | A student walks {a} m east to the auditorium, then walks {b} m west to engineering class. What is his total displacement? | {=a-b} m east | {=a+b} m east | {=a-b} m west | {=a+b} m west | Opposite directions subtract: $\${a}\\text{ m east} - {b}\\text{ m west} = {=a-b}\\text{ m east}$. | a=randInt(45,95,5); b=randInt(15,40,5) |
1D Path Distance | On a number line, a runner starts at $0\\text{ m}$, runs to $+{a}\\text{ m}$ east, and then runs to $-{b}\\text{ m}$ west. What is the runner's total DISTANCE traveled? | {=2*a+b} m | {=a+b} m | {b} m | 0 m | Distance adds total path length: $\${a}\\text{ m east} + ({a} + {b})\\text{ m west} = {=2*a+b}\\text{ m}$. | a=randInt(100,300,50); b=randInt(100,250,50) |
1D Net Displacement | A runner starts at $0\\text{ m}$, runs to $+{a}\\text{ m}$ east, and finishes at $-{b}\\text{ m}$ west. What is the runner's net DISPLACEMENT? | {b} m west | {=a+b} m east | {=2*a+b} m west | {a} m east | Displacement depends only on start ($0\\text{ m}$) and finish ($-{b}\\text{ m}$): $\${b}\\text{ m west}$. | a=randInt(100,300,50); b=randInt(100,250,50) |
Distance vs. Displacement | Tina rides a bus {a} m west, {b} m south, and {a} m west. How does the magnitude of her displacement compare to the distance traveled? | The displacement is less than the distance. | The distance and displacement have the same magnitude. | The displacement is greater than the distance. | There is not enough information to determine that. | Because the bus changes direction, the straight-line resultant is shorter than the sum of all path segments. | a=randInt(40,80,10); b=randInt(80,140,10) | BUS_PATH
Closed-Loop Motion | Miguel runs a {=laps*400}-meter race on a $400\\text{ m}$ oval track, completing {laps} full laps and finishing at the exact starting line. What is his displacement? | 0 m | {=laps*400} m | 400 m | {=laps*200} m | Since Miguel starts and ends at the exact same position, his net displacement is $0\\text{ m}$. | laps=randInt(2,6,1) |
2D Vector Displacement | Twins Gary and Glenn bike to the park. Gary rides {a} km east and {b} km south. Glenn bikes directly to the park as shown. What is Glenn's displacement? | {=round1(hypot(a,b))} km SE | {=round1(a+b)} km SE | {=round1(abs(a-b)+0.4)} km SE | {=round1(a*a+b*b)} km SE | Using the Pythagorean theorem: $\\sqrt{{a}^{2} + {b}^{2}} \\approx {=round1(hypot(a,b))}\\text{ km SE}$. | a=randDec(3.0,8.0); b=randDec(3.0,8.0) | PYTHAG
`;

    async function loadUnitTemplates(unitNum) {
      if (unitTemplateCache[unitNum]) return unitTemplateCache[unitNum];

      const fileName = `Unit${unitNum}.txt`;
      try {
        const res = await fetch(`./${fileName}`, { cache: 'no-store' });
        if (res.ok) {
          const raw = await res.text();
          const templates = parseRawTemplateBank(raw, unitNum);
          if (templates.length > 0) {
            unitTemplateCache[unitNum] = templates;
            return templates;
          }
        }
      } catch (_) {}

      if (unitNum === 1 || unitNum === 2) {
        const templates = parseRawTemplateBank(BUILTIN_UNIT1_BANK_EN, unitNum);
        unitTemplateCache[unitNum] = templates;
        return templates;
      }

      const realm = REALMS[unitNum - 1];
      return [{
        key: `placeholder_${unitNum}`,
        generate: () => ({
          key: `placeholder_${unitNum}`,
          topic: `${realm.icon} ${fileName}`,
          prompt: `[Modular Slot: ${fileName}] Upload ${fileName} in Physics-Quest/ (Topic | Question | Correct | W1 | W2 | W3 | Explanation | Vars) to populate Unit ${unitNum}: ${realm.title}!`,
          correct: `Continue Battle (${realm.zone})`,
          wrongs: ['Placeholder Distractor A', 'Placeholder Distractor B', 'Placeholder Distractor C'],
          explain: `Once ${fileName} is placed beside index.html, questions load automatically.`,
          diagram: null
        })
      }];
    }

    /* ==================== PROCEDURAL QUESTION DIAGRAM RENDERER ==================== */
    function renderQuestionDiagram(diagram) {
      const box = document.getElementById('question-diagram-box');
      const qCanvas = document.getElementById('questionCanvas');
      if (!diagram || !qCanvas) {
        box.classList.add('hidden');
        return;
      }
      box.classList.remove('hidden');
      const g = qCanvas.getContext('2d');
      const cw = qCanvas.width, ch = qCanvas.height;
      g.clearRect(0, 0, cw, ch);
      g.fillStyle = '#ffffff';
      g.fillRect(0, 0, cw, ch);

      const drawArrow = (x1, y1, x2, y2, color = '#0f172a', width = 3.5) => {
        const ang = Math.atan2(y2 - y1, x2 - x1);
        g.save();
        g.strokeStyle = color; g.fillStyle = color; g.lineWidth = width; g.lineCap = 'round';
        g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
        g.beginPath();
        g.moveTo(x2, y2);
        g.lineTo(x2 - 11 * Math.cos(ang - 0.42), y2 - 11 * Math.sin(ang - 0.42));
        g.lineTo(x2 - 11 * Math.cos(ang + 0.42), y2 - 11 * Math.sin(ang + 0.42));
        g.closePath(); g.fill();
        g.restore();
      };

      if (diagram.type === 'VECTOR_ADD') {
        const cx = 95, cy = 108;
        if (diagram.vDir === 'N') drawArrow(cx - 32, cy + 48, cx - 32, cy - 48, '#0f172a', 4.5);
        else drawArrow(cx - 32, cy - 48, cx - 32, cy + 48, '#0f172a', 4.5);

        if (diagram.hDir === 'W') drawArrow(cx + 68, cy, cx - 12, cy, '#0f172a', 4.5);
        else drawArrow(cx - 12, cy, cx + 68, cy, '#0f172a', 4.5);

        g.fillStyle = '#0f172a';
        g.font = 'bold 11px "JetBrains Mono", monospace';
        g.textAlign = 'center';
        g.fillText(diagram.vDir === 'N' ? 'N' : 'S', cx - 32, diagram.vDir === 'N' ? cy - 54 : cy + 62);
        g.fillText(diagram.hDir === 'W' ? 'W' : 'E', diagram.hDir === 'W' ? cx - 22 : cx + 78, cy + 4);

        g.strokeStyle = '#cbd5e1'; g.lineWidth = 1.5;
        g.beginPath(); g.moveTo(195, 18); g.lineTo(195, ch - 18); g.stroke();

        const choices = [
          { lbl: 'W', x: 245, y: 58,  dx: -22, dy: 22 },
          { lbl: 'X', x: 345, y: 58,  dx: -22, dy: -22 },
          { lbl: 'Y', x: 245, y: 152, dx: 22,  dy: -22 },
          { lbl: 'Z', x: 345, y: 152, dx: 22,  dy: 22 }
        ];
        g.font = 'bold 14px "JetBrains Mono", monospace';
        g.textAlign = 'center';
        choices.forEach(c => {
          drawArrow(c.x - c.dx, c.y - c.dy, c.x + c.dx, c.y + c.dy, '#0284c7', 3);
          g.fillStyle = '#0f172a';
          g.fillText(c.lbl, c.x, c.y + 38);
        });
      } else if (diagram.type === 'PT_PIECEWISE' || diagram.type === 'PT_CURVED') {
        const ox = 52, oy = ch - 34, pw = cw - 74, ph = ch - 62;
        const maxT = diagram.type === 'PT_CURVED' ? 12 : 140;
        const maxY = diagram.type === 'PT_CURVED' ? Math.max(30, diagram.peak + 5) : diagram.maxY;

        g.strokeStyle = '#e2e8f0'; g.lineWidth = 1;
        const cols = diagram.type === 'PT_CURVED' ? 6 : 7;
        const rows = 6;
        for (let i = 1; i <= cols; i++) {
          const gx = ox + (pw * i) / cols;
          g.beginPath(); g.moveTo(gx, oy - ph); g.lineTo(gx, oy); g.stroke();
        }
        for (let j = 1; j <= rows; j++) {
          const gy = oy - (ph * j) / rows;
          g.beginPath(); g.moveTo(ox, gy); g.lineTo(ox + pw, gy); g.stroke();
        }

        drawArrow(ox, oy, ox + pw + 10, oy, '#0f172a', 2.2);
        drawArrow(ox, oy, ox, oy - ph - 10, '#0f172a', 2.2);
        g.fillStyle = '#0f172a'; g.font = 'bold 12px sans-serif'; g.textAlign = 'center';
        g.fillText('P–T Graph', ox + pw / 2, 16);
        g.fillText('Time (s)', ox + pw / 2, ch - 6);
        g.save(); g.translate(15, oy - ph / 2); g.rotate(-Math.PI / 2);
        g.fillText('Position (m)', 0, 0); g.restore();

        g.font = 'bold 10px "JetBrains Mono", monospace';
        for (let i = 1; i <= cols; i++) {
          const val = Math.round((maxT * i) / cols);
          g.fillText(val, ox + (pw * i) / cols, oy + 13);
        }
        g.textAlign = 'right';
        for (let j = 1; j <= rows; j++) {
          const val = Math.round((maxY * j) / rows);
          g.fillText(val, ox - 6, oy - (ph * j) / rows + 3);
        }

        g.strokeStyle = '#0284c7'; g.lineWidth = 4; g.lineJoin = 'round'; g.beginPath();
        if (diagram.type === 'PT_PIECEWISE') {
          diagram.pts.forEach((pt, idx) => {
            const px = ox + (pt.t / maxT) * pw;
            const py = oy - (pt.x / maxY) * ph;
            if (idx === 0) g.moveTo(px, py); else g.lineTo(px, py);
          });
        } else {
          const toX = t => ox + (t / 12) * pw;
          const toY = y => oy - (y / maxY) * ph;
          g.moveTo(toX(0), toY(0));
          g.lineTo(toX(2), toY(diagram.plateau));
          g.lineTo(toX(4), toY(diagram.plateau));
          g.quadraticCurveTo(toX(7), toY(diagram.peak * 2 - diagram.plateau), toX(10), toY(diagram.plateau));
          g.lineTo(toX(12), toY(diagram.plateau));
        }
        g.stroke();
      } else if (diagram.type === 'BUS_PATH') {
        drawArrow(320, 42, 220, 42, '#0f172a', 3.5);
        drawArrow(220, 42, 220, 165, '#0f172a', 3.5);
        drawArrow(220, 165, 110, 165, '#0f172a', 3.5);
        g.fillStyle = '#0f172a'; g.font = 'bold 12px "JetBrains Mono", monospace'; g.textAlign = 'center';
        g.fillText(`🚌 Start (${diagram.leg1} m W)`, 280, 26);
        g.fillText(`${diagram.leg2} m S`, 262, 108);
        g.fillText(`🏁 End (${diagram.leg3} m W)`, 155, 188);
      } else if (diagram.type === 'PYTHAG') {
        const x0 = 110, y0 = 42, x1 = 305, y1 = 172;
        drawArrow(x0, y0, x1, y0, '#0284c7', 3);
        drawArrow(x1, y0, x1, y1, '#0284c7', 3);
        drawArrow(x0, y0, x1 - 3, y1 - 2, '#e11d48', 3.5);
        g.fillStyle = '#0f172a'; g.font = 'bold 12px "JetBrains Mono", monospace'; g.textAlign = 'center';
        g.fillText(`🏠 Home → Gary: ${diagram.dEast} km E`, (x0 + x1) / 2, y0 - 12);
        g.textAlign = 'left';
        g.fillText(`Alex → Park: ${diagram.dSouth} km S`, x1 + 8, (y0 + y1) / 2);
        g.fillStyle = '#e11d48'; g.textAlign = 'right';
        g.fillText('Glenn = ? km SE 🏞️', (x0 + x1) / 2 - 12, (y0 + y1) / 2 + 16);
      }
    }

    /* ==================== 5. GAME STATE, LEVEL GATES, XP CAPS & CHEATS ==================== */
    const MAX_PLAYER_LEVEL = 60;
    const SAVE_KEY = 'physics_quest_modular_v3';
    const state = {
        enemyBleedStacks: 0,
      coins: 0, chests: 1, level: 1, xp: 0, activeRealm: 1, lastingBossEffects: false, autoEquipChests: false, autoPlayPetRoomMusic: true,
      unlockedTracks: ['auto', 'realm1'],
      strawberries: 2,
      activePetRoom: 'meadow',
      unlockedRooms: ['meadow'],
      petStats: {}, // { [petId]: { happiness: 0, heartsRemainingRealms: 0 } }
      petRoomRoster: ['robson'],
      petsUsedThisRealm: 0,
      selectedClass: 'mage', equippedArmor: 'cloth',
      unlockedClasses: ['mage'], unlockedArmors: ['cloth'],
      upgrades: { atkLvl: 0, hpLvl: 0, coinLvl: 0, xpLvl: 0 },
      defeatedBossUnits: [],
      wardrobe: defaultWardrobeConfig(),
      cosmetics: {
        skin: 'default',
        face: 'default',
        mouth: 'default',
        clothes: 'default',
        weapon: 'default',
        pet: 'none',
        petVariant: 'classic',
        petPattern: 'solid',
        unlockedSkins: ['default'],
        unlockedFaces: ['default'],
        unlockedMouths: ['default'],
        unlockedClothes: ['default'],
        unlockedWeapons: ['default'],
        unlockedPets: ['none'],
        unlockedPetVariants: ['classic', 'golden', 'chocolate', 'snow_frost', 'dalmatian', 'calico']
      },
      encounterIdx: 0, heroHp: 100, heroMaxHp: 100, enemyHp: 55, enemyMaxHp: 55,
      streak: 0, persistentStreak: 0, realmCurrentStreak: {},
      answerHistory: [], // [{ t: ms, r: realmNum, ok: 1|0 }] kept for 7 days
      allTimeStats: {
        overall: { answered: 0, correct: 0, highestAccuracy: 0, highestStreak: 0 },
        realms: {}
      },
      runCorrect: 0, runTotal: 0, skillCharges: 1, critPrimed: false,
      currentQuestion: null, turnLocked: false, debugMode: false,
      heroDash: 0, enemyShake: 0, heroShake: 0, levelUpAnim: 0,
      effects: [], particles: []
    };

    function getRealmUnlockLevel(unitNum) {
      return (unitNum - 1) * 5;
    }

    function isRealmUnlocked(unitNum) {
      if (unitNum <= 1) return true;
      if (state.level >= getRealmUnlockLevel(unitNum)) return true;
      const prevUnit = unitNum - 1;
      if (Array.isArray(state.defeatedBossUnits) && state.defeatedBossUnits.includes(prevUnit)) return true;
      if (Array.isArray(state.flawlessRealms) && state.flawlessRealms.includes(prevUnit)) return true;
      if (typeof defeatedBossRealms !== 'undefined' && defeatedBossRealms.has(prevUnit)) return true;
      return false;
    }

    function getRealmXpCap(unitNum = state.activeRealm) {
      return Math.min(MAX_PLAYER_LEVEL, unitNum * 5);
    }

    function getRealmMaxLevel() {
      return getRealmXpCap(state.activeRealm);
    }

    function getXpNeeded(lvl) { return Math.max(1, lvl) * 125; }
    function getXpMultiplier() { return 1 + (state.upgrades.xpLvl || 0) * 0.10; }

    function getStats() {
      const cls = CLASSES[state.selectedClass], arm = ARMORS[state.equippedArmor];
      const lvl = Math.max(0, state.level);
      return {
        maxHp: Math.max(50, 95 + cls.hp + arm.hp + (lvl - 1) * 14),
        atk: Math.max(10, 22 + cls.atk + (lvl - 1) * 5),
        def: arm.def,
        coinMult: 1,
        xpMult: 1,
        cls, arm
      };
    }

    function applyDebugHighlight() {
      document.querySelectorAll('#answer-options button').forEach(b => {
        if (b.dataset.ok === '1') {
          if (state.debugMode) {
            b.classList.add('border-emerald-400', 'bg-emerald-950/75', 'ring-2', 'ring-emerald-400/70');
          } else if (!state.turnLocked) {
            b.classList.remove('border-emerald-400', 'bg-emerald-950/75', 'ring-2', 'ring-emerald-400/70');
          }
        }
      });
    }

    async function submitCheatCode() {
      const inputEl = document.getElementById('cheat-code-input');
      const fbEl = document.getElementById('cheat-feedback');
      const code = (inputEl.value || '').trim();

      const showFeedback = (msg, ok) => {
        fbEl.textContent = msg;
        fbEl.className = ok
          ? 'rounded-xl px-3 py-2 text-xs font-bold border bg-emerald-950/80 border-emerald-400 text-emerald-200'
          : 'rounded-xl px-3 py-2 text-xs font-bold border bg-rose-950/80 border-rose-400 text-rose-200';
        fbEl.classList.remove('hidden');
      };

      if (code.toLowerCase() === 'debug') {
        state.debugMode = !state.debugMode;
        applyDebugHighlight();
        audio.tone(state.debugMode ? 880 : 330, 'triangle', 0.14);
        showFeedback(
          state.debugMode
            ? '🛠️ Debug mode ON: The correct answer is highlighted!'
            : '🛠️ Debug mode OFF: Answer highlighting disabled.',
          true
        );
        toast(
          state.debugMode ? '🛠️ Debug Highlight ON' : '🛠️ Debug Highlight OFF',
          window.innerWidth * 0.5,
          95,
          state.debugMode ? '#34d399' : '#94a3b8'
        );
        inputEl.value = '';
      } else if (code === 'UnlockAllKlein67') {
        state.unlockedClasses = Object.keys(CLASSES);
        state.unlockedArmors = Object.keys(ARMORS);
        state.wardrobe.unlockedOutfits = COMPLETE_OUTFITS.map(x => x.id);
        state.wardrobe.unlockedTops = TOP_CATALOG.map(x => x.id);
        state.wardrobe.unlockedBottoms = BOTTOM_CATALOG.map(x => x.id);
        state.wardrobe.unlockedHelmets = HELMET_CATALOG.map(x => x.id);
        state.wardrobe.unlockedWeapons = WEAPON_CATALOG.map(x => x.id);
        state.wardrobe.unlockedMaterials = MATERIAL_LIST.map(x => x.id);
        state.wardrobe.unlockedHairs = HAIR_CATALOG.map(x => x.id);
        state.wardrobe.unlockedFaces = FACES_CATALOG.map(x => x.id);
        state.wardrobe.unlockedAccessories = ACCESSORIES_CATALOG.map(x => x.id);
        state.wardrobe.unlockedColors = WARDROBE_COLORS.map(x => x.id);
        state.wardrobe.unlockedHairColors = HAIR_COLORS.map(x => x.id);
        if (typeof SOUNDTRACK_PLAYLIST !== 'undefined') state.unlockedTracks = SOUNDTRACK_PLAYLIST.map(t => t.id);
        state.cosmetics.unlockedPets = COSMETIC_CATALOG.pets.map(x => x.id);
        state.cosmetics.unlockedPetVariants = PET_VARIANTS.map(x => x.id);
        state.defeatedBossUnits = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        if (typeof WARDROBE_PARTS !== 'undefined') {
          Object.keys(WARDROBE_PARTS).forEach(k => {
            state.wardrobe.unlocked[k] = WARDROBE_PARTS[k].map(x => x.id);
          });
        }
        state.level = Math.max(state.level, MAX_PLAYER_LEVEL);
        await ensureSkinsModuleLoaded();
        audio.playLevelUp();
        saveQuest();
        refreshUI();
        if (!document.getElementById('armory-modal').classList.contains('hidden')) renderArmory();
        if (!document.getElementById('quickview-modal').classList.contains('hidden')) renderQuickViewCatalog();
        showFeedback('🌟 UnlockAllKlein67 activated! All items & Lv. 60 unlocked!', true);
        toast('🌟 ALL ITEMS UNLOCKED!', window.innerWidth * 0.5, 95, '#fde047');
        inputEl.value = '';
      } else if (code === 'ResetCharacter67') {
        state.level = 0;
        state.xp = 0;
        state.coins = 0;
        state.activeRealm = 1;
        state.upgrades = { atkLvl: 0, hpLvl: 0, coinLvl: 0, xpLvl: 0 };
        const st = getStats();
        state.heroMaxHp = st.maxHp;
        state.heroHp = st.maxHp;
        audio.tone(180, 'sawtooth', 0.2);
        saveQuest();
        startNewRun();
        showFeedback('🔄 ResetCharacter67 activated! Character reset to Lv. 0 and 0 🪙.', true);
        toast('🔄 Character Reset (Lv. 0 • 0 🪙)', window.innerWidth * 0.5, 95, '#38bdf8');
        inputEl.value = '';
      } else if (code === 'ResetUnlocks67') {
        state.selectedClass = 'mage';
        state.equippedArmor = 'cloth';
        state.unlockedClasses = ['mage'];
        state.unlockedArmors = ['cloth'];
        state.defeatedBossUnits = [];
        state.cosmetics = {
          skin: 'default', face: 'default', mouth: 'default', clothes: 'default', weapon: 'default', pet: 'none', petVariant: 'classic', petPattern: 'solid',
          unlockedSkins: ['default'], unlockedFaces: ['default'], unlockedMouths: ['default'],
          unlockedClothes: ['default'], unlockedWeapons: ['default'], unlockedPets: ['none'],
          unlockedPetVariants: ['classic', 'golden', 'chocolate', 'snow_frost', 'dalmatian', 'calico']
        };
        document.getElementById('skins-module-status').textContent = 'Default Renderer';
        const st = getStats();
        state.heroMaxHp = st.maxHp;
        state.heroHp = Math.min(state.heroHp, st.maxHp);
        audio.tone(220, 'triangle', 0.18);
        saveQuest();
        refreshUI();
        if (!document.getElementById('armory-modal').classList.contains('hidden')) renderArmory();
        if (!document.getElementById('quickview-modal').classList.contains('hidden')) renderQuickViewCatalog();
        showFeedback('🔒 ResetUnlocks67 activated! All unlocks reset to default starter gear.', true);
        toast('🔒 All Unlocks Reset', window.innerWidth * 0.5, 95, '#fb7185');
        inputEl.value = '';
      } else if (code.toLowerCase() === 'moderateleaderboardklein67' || code.toLowerCase() === 'modleaderboardklein67') {
        state.leaderboardModMode = !state.leaderboardModMode;
        audio.tone(state.leaderboardModMode ? 760 : 320, 'triangle', 0.16);
        if (!document.getElementById('leaderboard-modal').classList.contains('hidden')) loadLeaderboard();
        showFeedback(
          state.leaderboardModMode
            ? '🛡️ Leaderboard Moderator Mode ON! Open 🏆 Leaderboard to selectively delete individual entries.'
            : '🛡️ Leaderboard Moderator Mode OFF.',
          true
        );
        toast(state.leaderboardModMode ? '🛡️ Moderator Mode ON' : '🛡️ Moderator Mode OFF', window.innerWidth * 0.5, 95, '#f43f5e');
        inputEl.value = '';
      } else if (code.toLowerCase() === 'resetleaderboardklein67') {
        try {
          const count = window.__questCloud?.resetLeaderboardAll ? await window.__questCloud.resetLeaderboardAll() : 0;
          audio.tone(240, 'triangle', 0.18);
          if (!document.getElementById('leaderboard-modal').classList.contains('hidden')) loadLeaderboard();
          showFeedback(`🧹 Leaderboard reset! Removed ${count} leaderboard entr${count === 1 ? 'y' : 'ies'}.`, true);
          toast('🧹 Leaderboard Reset!', window.innerWidth * 0.5, 95, '#38bdf8');
        } catch (err) {
          showFeedback(`❌ Could not reset leaderboard: ${err.message}`, false);
        }
        inputEl.value = '';
      } else if (code === 'InfiniteMoneyGlich67') {
        state.coins += 100000;
        audio.playChestOpen();
        saveQuest();
        refreshUI();
        showFeedback('🪙 InfiniteMoneyGlich67 activated! +100,000 Coins added!', true);
        toast('🪙 +100,000 COINS!', window.innerWidth * 0.5, 95, '#fde047');
        inputEl.value = '';
      } else {
        audio.tone(130, 'sawtooth', 0.18);
        showFeedback('❌ Invalid code. Check capitalization and try again.', false);
      }
    }

    function spawnLevelUpVisuals() {
      state.levelUpAnim = 1.0;
      audio.playLevelUp();
      const rect = canvas.getBoundingClientRect();
      toast(`⭐ LEVEL UP! Lv. ${state.level}`, rect.left + Math.max(95, W * 0.22), rect.top + H * 0.35, '#fde047');
      const hx = Math.max(95, W * 0.22);
      const hy = H - 78;
      for (let i = 0; i < 36; i++) {
        const angle = (Math.PI * 2 * i) / 36;
        const speed = 1.5 + Math.random() * 3.5;
        state.particles.push({
          x: hx + (Math.random() - 0.5) * 26,
          y: hy + (Math.random() - 0.5) * 30,
          vx: Math.cos(angle) * speed * 0.7,
          vy: -1.8 - Math.random() * 3.2,
          life: 1.0,
          size: 3 + Math.random() * 3.5,
          color: i % 2 === 0 ? '#fde047' : '#38bdf8'
        });
      }
    }

    function getHappyPetBonus() {
      const petId = state.cosmetics && state.cosmetics.pet;
      if (!petId || petId === 'none') return { active: false, pct: 0, mult: 1, name: '', rarity: '' };
      const petMeta = (typeof COSMETIC_CATALOG !== 'undefined' && Array.isArray(COSMETIC_CATALOG.pets))
        ? COSMETIC_CATALOG.pets.find(p => p.id === petId)
        : null;
      if (!petMeta) return { active: false, pct: 0, mult: 1, name: '', rarity: '' };
      const ps = (state.petStats && state.petStats[petId]) || { happiness: 0, heartsRemainingRealms: 0 };
      const isHappy = (ps.happiness || 0) >= 70 || (ps.heartsRemainingRealms || 0) > 0;
      if (!isHappy) return { active: false, pct: 0, mult: 1, name: petMeta.name, rarity: petMeta.rarity || 'Common' };

      const rarityBonusMap = {
        Common: 5,
        Rare: 10,
        Epic: 15,
        Legendary: 20,
        Mythic: 25
      };
      const rarity = petMeta.rarity || 'Common';
      const pct = rarityBonusMap[rarity] || 5;
      return { active: true, pct, mult: 1 + pct / 100, name: petMeta.name, rarity };
    }

    function grantXP(baseAmt) {
      const cap = getRealmMaxLevel();
      if (state.level >= cap || state.level >= MAX_PLAYER_LEVEL) {
        state.xp = 0;
        return 0;
      }
      const petBonus = getHappyPetBonus();
      const scaledAmt = Math.round(baseAmt * getXpMultiplier() * petBonus.mult);
      state.xp += scaledAmt;
      let leveled = false;
      while (state.level < cap && state.level < MAX_PLAYER_LEVEL && state.xp >= getXpNeeded(state.level)) {
        state.xp -= getXpNeeded(state.level);
        state.level++;
        state.heroMaxHp = getStats().maxHp;
        state.heroHp = Math.min(state.heroMaxHp, state.heroHp + 35);
        leveled = true;
      }
      if (state.level >= cap || state.level >= MAX_PLAYER_LEVEL) {
        state.xp = 0;
      }
      if (leveled) spawnLevelUpVisuals();
      return scaledAmt;
    }

    function saveScores() { saveQuest(); }
    function saveQuest() {
  localStorage.setItem(SAVE_KEY, JSON.stringify({
    coins: state.coins,
    chests: state.chests,
    chestInventory: ensureChestInventory(),
    level: state.level,
    xp: state.xp,
    activeRealm: state.activeRealm,
    lastingBossEffects: Boolean(state.lastingBossEffects),
    autoEquipChests: Boolean(state.autoEquipChests),
    autoPlayPetRoomMusic: state.autoPlayPetRoomMusic !== false,
    strawberries: state.strawberries,
    activePetRoom: state.activePetRoom,
    unlockedRooms: state.unlockedRooms,
    petStats: state.petStats,
    petRoomRoster: state.petRoomRoster,
    petsUsedThisRealm: state.petsUsedThisRealm,
    unlockedTracks: state.unlockedTracks,
    persistentStreak: state.persistentStreak,
    realmCurrentStreak: state.realmCurrentStreak,
    answerHistory: state.answerHistory,
    allTimeStats: state.allTimeStats,
    selectedClass: state.selectedClass,
    equippedArmor: state.equippedArmor,
    unlockedClasses: state.unlockedClasses,
    unlockedArmors: state.unlockedArmors,
    upgrades: state.upgrades,
    defeatedBossUnits: state.defeatedBossUnits,
    unlockedAchievements: state.unlockedAchievements || [],
    flawlessRealms: state.flawlessRealms || [],
    flawlessGauntletCurrent: state.flawlessGauntletCurrent || 0,
    flawlessGauntletBest: state.flawlessGauntletBest || 0,
    wardrobe: state.wardrobe,
    cosmetics: state.cosmetics
  }));
  if (window.__questCloud?.isSignedIn()) window.__questCloud.syncCloudQuest(state);
}

function markBossDefeated(unitNum) {
  defeatedBossRealms.add(unitNum);
  localStorage.setItem('physics_quest_defeated_bosses', JSON.stringify([...defeatedBossRealms]));
 if (typeof renderLevelSelector === 'function') renderLevelSelector();

  if (!Array.isArray(state.defeatedBossUnits)) state.defeatedBossUnits = [];
  if (!state.defeatedBossUnits.includes(unitNum)) {
    state.defeatedBossUnits.push(unitNum);
    const unlockedTier = PET_CHEST_TIERS.find(t => t.bossReq === unitNum);
    if (unlockedTier) {
      toast(`🐾 Unlocked ${unlockedTier.name} in Armory → Pets!`, window.innerWidth * 0.5, 115, '#34d399');
    }
  }
}

    function loadQuest() {
      try {
        const p = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
        if (p) {
          Object.assign(state, p);
          state.chestInventory = Object.assign({ unified: Math.max(0, Math.floor(Number(p.chests) || 0)) }, p.chestInventory || {});
          setChestCount(state.chestInventory.unified);
          state.level = Math.min(MAX_PLAYER_LEVEL, Math.max(0, state.level || 1));
          state.lastingBossEffects = Boolean(p.lastingBossEffects);
          state.autoEquipChests = Boolean(p.autoEquipChests);
          state.autoPlayPetRoomMusic = (p.autoPlayPetRoomMusic !== undefined) ? Boolean(p.autoPlayPetRoomMusic) : true;
          if (!isRealmUnlocked(state.activeRealm)) state.activeRealm = 1;
          state.upgrades = Object.assign({ atkLvl: 0, hpLvl: 0, coinLvl: 0, xpLvl: 0 }, p.upgrades || {});
          state.defeatedBossUnits = Array.isArray(p.defeatedBossUnits) ? p.defeatedBossUnits : [];
          const defW = defaultWardrobeConfig();
          state.wardrobe = Object.assign(defW, p.wardrobe || {});
          state.wardrobe.unlocked = Object.assign(defW.unlocked, (p.wardrobe && p.wardrobe.unlocked) || {});
          state.strawberries = Number.isFinite(p.strawberries) ? p.strawberries : 2;
          state.activePetRoom = p.activePetRoom || 'meadow';
          state.unlockedRooms = Array.isArray(p.unlockedRooms) && p.unlockedRooms.length ? p.unlockedRooms : ['meadow'];
          state.petStats = p.petStats || {};
          state.cosmetics = Object.assign({
            skin: 'default', face: 'default', mouth: 'default', clothes: 'default', weapon: 'default', pet: 'robson', petVariant: 'classic', petPattern: 'solid',
            unlockedSkins: ['default'], unlockedFaces: ['default'], unlockedMouths: ['default'],
            unlockedClothes: ['default'], unlockedWeapons: ['default'], unlockedPets: ['none', 'robson'],
            unlockedPetVariants: ['classic', 'golden', 'chocolate', 'snow_frost', 'dalmatian', 'calico']
          }, p.cosmetics || {});
          if (!state.cosmetics.unlockedPets.includes('robson')) state.cosmetics.unlockedPets.push('robson');
        }
      } catch (_) {}
      if (isUsingCustomCosmetics()) ensureSkinsModuleLoaded();
    }

    window.__onCloudQuestLoaded = (c) => {
      state.coins = Math.max(state.coins, c.coins || 0);
      state.chests = Math.max(state.chests, c.chests || 0);
      state.level = Math.min(MAX_PLAYER_LEVEL, Math.max(state.level, c.level || 1));
      if (c.cosmetics) {
        state.cosmetics.unlockedSkins = Array.from(new Set([...state.cosmetics.unlockedSkins, ...(c.cosmetics.unlockedSkins || [])]));
        state.cosmetics.unlockedFaces = Array.from(new Set([...state.cosmetics.unlockedFaces, ...(c.cosmetics.unlockedFaces || [])]));
        state.cosmetics.unlockedMouths = Array.from(new Set([...state.cosmetics.unlockedMouths, ...(c.cosmetics.unlockedMouths || [])]));
        state.cosmetics.unlockedClothes = Array.from(new Set([...state.cosmetics.unlockedClothes, ...(c.cosmetics.unlockedClothes || [])]));
        state.cosmetics.unlockedWeapons = Array.from(new Set([...state.cosmetics.unlockedWeapons, ...(c.cosmetics.unlockedWeapons || [])]));
        state.cosmetics.unlockedPets = Array.from(new Set([...state.cosmetics.unlockedPets, ...(c.cosmetics.unlockedPets || [])]));
      }
      saveQuest(); refreshUI();
    };

    /* ==================== 6. COMBAT, ICY WIND HAZARD & MONSTER-BASED HEALING ==================== */
    const defeatedBossRealms = new Set(JSON.parse(localStorage.getItem('physics_quest_defeated_bosses') || '[]'));


    function canAdvanceToRealm(targetUnit) {
      if (targetUnit <= 1) return true;
      return defeatedBossRealms.has(targetUnit - 1);
    }

    function getEnemyForWave(realmUnit, idx) {
      const r = REALMS[realmUnit - 1];
      const scale = 1 + (realmUnit - 1) * 0.35;
      // XP scales by +20% per region (Region 10 = +200% more XP, i.e., 3.0x base XP)
      const xpScale = 1 + realmUnit * 0.20;
      const isBoss = realmUnit === 12 || idx === 4;

      const regionMaxLvl = getRealmXpCap(realmUnit);
      const cls = CLASSES[state.selectedClass], arm = ARMORS[state.equippedArmor];
      const refMaxHp = Math.max(50, 95 + cls.hp + arm.hp + (regionMaxLvl - 1) * 14);
      const refAtk = Math.max(10, 22 + cls.atk + (regionMaxLvl - 1) * 5);
      const mitigation = Math.max(0.25, 1 - arm.def / 100);
      const lethalBossDmg = Math.ceil((refMaxHp / mitigation) / 4.85);

      if (realmUnit === 12) {
        return {
          name: r.boss,
          visualType: 'balerion_kitty',
          maxHp: Math.max(Math.round(refAtk * 8.2), Math.round(560 * scale)),
          dmg: Math.max(Math.round(52 * scale), lethalBossDmg),
          reward: Math.round(140 * scale),
          xp: Math.round(120 * xpScale),
          isBoss: true,
          singleEncounterOnly: true
        };
      }

      const baseHp = isBoss
        ? Math.max(Math.round(refAtk * 7.8), Math.round(420 * scale))
        : Math.round((55 + idx * 20) * scale);
      const enemyDmg = isBoss
        ? Math.max(Math.round(46 * scale), lethalBossDmg)
        : Math.round((22 + idx * 4) * scale);

      return {
        name: isBoss ? r.boss : r.minions[idx],
        visualType: isBoss ? (r.bossType || 'golem') : (r.enemyTypes ? r.enemyTypes[idx] : 'knight'),
        maxHp: baseHp,
        dmg: enemyDmg,
        reward: Math.round((isBoss ? 120 : 25 + idx * 8) * scale),
        xp: Math.round((isBoss ? 100 : 24 + idx * 6) * xpScale),
        isBoss,
        singleEncounterOnly: false
      };
    }

    function switchRealm(unitNum) {
      if (!isRealmUnlocked(unitNum)) {
        const req = getRealmUnlockLevel(unitNum);
        audio.tone(150, 'sawtooth', 0.16);
        toast(`🔒 Defeat Realm ${unitNum - 1} Boss or reach Lv. ${req}`, window.innerWidth * 0.5, 110, '#fb7185');
        return;
      }
      if (state.activeRealm !== unitNum) advancePetHeartsRegion();
      state.activeRealm = unitNum;
      recentTemplateKeys.length = 0;
      saveQuest();
      startNewRun();
    }

    function resetRealmPettingCounts() {
      state.petsUsedThisRealm = 0;
    }

    function advancePetHeartsRegion() {
      Object.values(state.petStats || {}).forEach(ps => {
        if (!ps) return;
        if ((ps.heartsRemainingRealms || 0) > 0) {
          ps.heartsRemainingRealms = Math.max(0, ps.heartsRemainingRealms - 1);
          if (ps.heartsRemainingRealms === 0 && ps.happiness >= 70) {
            ps.happiness = 65;
          }
        }
      });
    }

    function startNewRun() {
      state.bossStageChest = null;
      const st = getStats();
      state.encounterIdx = 0; state.heroMaxHp = st.maxHp; state.heroHp = st.maxHp;
      state.streak = state.persistentStreak || 0; state.runCorrect = 0; state.runTotal = 0; state.runFlawless = true;
      loadEncounter(0);
    }

    async function loadEncounter(idx) {
      state.bossStageChest = null;
      state.encounterIdx = idx;
      const enemy = getEnemyForWave(state.activeRealm, idx);
      state.enemyMaxHp = enemy.maxHp; state.enemyHp = enemy.maxHp; state.enemyDeathStart = null;
      state.skillCharges = 1; state.critPrimed = false;
      await loadNextQuestion();
      refreshUI();
      if (enemy.isBoss && typeof triggerBossArrivalEffect === 'function') triggerBossArrivalEffect(state.activeRealm, enemy);
      if (typeof soundtrackEngine !== 'undefined') soundtrackEngine.syncTrack();
    }

    function buildUniqueChoices(q) {
      const normalize = (s) => String(s || '').trim().replace(/\s+/g, ' ').toLowerCase();
      const correctText = String(q.correct || '').trim();
      const seen = new Set([normalize(correctText)]);
      const uniqueWrongs = [];

      for (const w of (q.wrongs || [])) {
        const clean = String(w || '').trim();
        const key = normalize(clean);
        if (clean && !seen.has(key)) {
          seen.add(key);
          uniqueWrongs.push(clean);
        }
      }

      const deltas = [5, 10, -5, 15, -10, 20, 2, -2, 25, 30];
      let attempt = 0;
      while (uniqueWrongs.length < 3 && attempt < 40) {
        const delta = deltas[attempt % deltas.length] * (Math.floor(attempt / deltas.length) + 1);
        let candidate = '';

        const numMatches = [...correctText.matchAll(/-?\d+(?:\.\d+)?/g)];
        if (numMatches.length > 0) {
          let idx = 0;
          candidate = correctText.replace(/-?\d+(?:\.\d+)?/g, (numStr) => {
            idx++;
            const targetIdx = (attempt % 2 === 0) ? numMatches.length : 1;
            if (idx !== targetIdx) return numStr;
            const val = parseFloat(numStr);
            const hasDecimal = numStr.includes('.');
            const step = hasDecimal ? round1(delta * 0.2) : delta;
            const nextVal = Math.max(0, hasDecimal ? round1(val + step) : Math.round(val + step));
            return String(nextVal);
          });
        } else {
          candidate = `${correctText} (Alt ${attempt + 1})`;
        }

        const key = normalize(candidate);
        if (candidate && !seen.has(key)) {
          seen.add(key);
          uniqueWrongs.push(candidate);
        }
        attempt++;
      }

      return [
        { text: correctText, ok: true },
        ...uniqueWrongs.slice(0, 3).map(text => ({ text, ok: false }))
      ].sort(() => Math.random() - 0.5);
    }

    async function loadNextQuestion() {
      state.turnLocked = false;
      const templates = await loadUnitTemplates(state.activeRealm);

      let eligible = templates.filter(t => !recentTemplateKeys.includes(t.key));
      if (eligible.length === 0) eligible = templates;

      let q = pickRandom(eligible).generate();
      for (let tries = 0; tries < 6 && recentTemplateKeys.includes(q.key) && eligible.length > 1; tries++) {
        q = pickRandom(eligible).generate();
      }

      recentTemplateKeys.push(q.key);
      if (recentTemplateKeys.length > 3) recentTemplateKeys.shift();

      if (q.diagram && q.diagram.type === 'VECTOR_ADD') {
        q.prompt = q.diagram.overridePrompt || q.prompt;
        q.correct = q.diagram.ans;
        q.wrongs = ['W', 'X', 'Y', 'Z'].filter(lbl => lbl !== q.diagram.ans);
        q.explain = q.diagram.overrideExplain || q.explain;
      }
      state.currentQuestion = q;
      renderQuestionDiagram(q.diagram);
      renderMathText(document.getElementById('q-topic-badge'), q.topic);
      document.getElementById('q-difficulty-badge').textContent = `${'WAVE'} ${state.encounterIdx + 1}`;
      renderMathText(document.getElementById('question-prompt'), q.prompt);
      document.getElementById('explanation-box').classList.add('hidden');

      const box = document.getElementById('answer-options');
      box.innerHTML = '';
      buildUniqueChoices(q).forEach(c => {
        const b = document.createElement('button');
        b.className = 'rpg-btn w-full text-left px-4 py-3 rounded-2xl bg-slate-950/90 border-2 border-slate-700 hover:border-cyan-400 text-xs sm:text-sm font-bold text-slate-100';
        b.dataset.ok = c.ok ? '1' : '0';
        renderMathText(b, c.text);
        b.onclick = () => handleAnswer(b, c.ok);
        box.appendChild(b);
      });
      applyDebugHighlight();
    }

    state.combatStance = state.combatStance || 'strike';
    function setCombatStance(stance) {
      state.combatStance = stance;
      const strikeBtn = document.getElementById('mode-strike-btn');
      const defendBtn = document.getElementById('mode-defend-btn');
      if (strikeBtn) {
        strikeBtn.className = stance === 'strike'
          ? 'rpg-btn px-2.5 py-2.5 rounded-2xl bg-amber-400 border-amber-700 text-slate-950 font-extrabold text-xs'
          : 'rpg-btn px-2.5 py-2.5 rounded-2xl bg-slate-800 border-slate-950 text-amber-300 font-extrabold text-xs';
      }
      if (defendBtn) {
        defendBtn.className = stance === 'defend'
          ? 'rpg-btn px-2.5 py-2.5 rounded-2xl bg-emerald-400 border-emerald-700 text-slate-950 font-extrabold text-xs'
          : 'rpg-btn px-2.5 py-2.5 rounded-2xl bg-slate-800 border-slate-950 text-emerald-300 font-extrabold text-xs';
      }
      audio.tone(stance === 'strike' ? 560 : 420, 'triangle', 0.08);
    }


    function useClassSkill() {
      if (state.skillCharges <= 0 || state.turnLocked) return;
      state.skillCharges = 0;
      if (state.selectedClass === 'mage') {
        Array.from(document.querySelectorAll('#answer-options button'))
          .filter(b => b.dataset.ok === '0').slice(0, 2)
          .forEach(b => { b.disabled = true; b.classList.add('opacity-25', 'line-through'); });
      } else if (state.selectedClass === 'knight') {
        state.heroHp = Math.min(state.heroMaxHp, state.heroHp + 45);
        audio.playHeal();
        const rect = canvas.getBoundingClientRect();
        toast('+45 HP', rect.left + Math.max(95, W * 0.22), rect.top + H * 0.5, '#4ade80');
      } else {
        state.critPrimed = true;
      }
      audio.tone(740, 'triangle', 0.18);
      refreshUI();
    }

    function handleAnswer(btn, isCorrect) {
      if (state.turnLocked) return;
      state.turnLocked = true;
      state.runTotal++;
      document.querySelectorAll('#answer-options button').forEach(b => {
        b.disabled = true;
        if (b.dataset.ok === '1') b.classList.add('bg-emerald-950', 'border-emerald-400');
        else if (b === btn) b.classList.add('bg-rose-950', 'border-rose-500');
      });
      const st = getStats();
      const enemy = getEnemyForWave(state.activeRealm, state.encounterIdx);
      const expBox = document.getElementById('explanation-box');
      const rect = canvas.getBoundingClientRect();
      const heroScreenX = rect.left + Math.max(95, W * 0.22);
      const enemyScreenX = rect.left + Math.min(W - 95, W * 0.78);
      const atRealmXpCap = state.level >= getRealmMaxLevel();

      expBox.className = 'rounded-2xl p-3 text-xs space-y-2 border-2 ' +
        (isCorrect ? 'bg-emerald-950/70 border-emerald-500/60' : 'bg-rose-950/70 border-rose-500/60');

      let extraHazardNote = '';

      recordAnswerStat(state.activeRealm, isCorrect);
      if (isCorrect) {
        state.runCorrect++;
        state.streak = state.persistentStreak || (state.streak + 1);
        state.correctXpStacks = Math.min(3, (state.correctXpStacks || 0) + 1);
        const xpBonusMult = 1 + state.correctXpStacks * 0.05; // up to 1.15x after 3 correct

        if (state.combatStance === 'defend') {
          const defHeal = Math.max(1, Math.round(state.heroMaxHp * 0.05));
          state.heroHp = Math.min(state.heroMaxHp, state.heroHp + defHeal);
          audio.playHeal();
          toast(`🛡️ +${defHeal} ${'HP'}`, heroScreenX, rect.top + H * 0.42, '#4ade80');
          document.getElementById('explanation-title').textContent = `🛡️ Defended! Took 0 DMG, dealt 0 DMG & healed +${defHeal} HP (+${state.correctXpStacks * 5}% defeat XP bonus).`;
        } else {
          const crit = state.critPrimed || state.streak >= 3;
          let dmg = Math.round(st.atk * (1 + Math.min(state.streak - 1, 4) * 0.12) * (state.critPrimed ? 2.5 : 1));
          if (enemy.isBoss) {
            const bossMaxHitCap = Math.max(1, Math.floor(state.enemyMaxHp * 0.40));
            dmg = Math.min(dmg, bossMaxHitCap);
          }
          state.critPrimed = false;
          state.enemyHp = Math.max(0, state.enemyHp - dmg);
          if (state.activeRealm === 10 && state.enemyHp > 0) {
            state.enemyBleedStacks = (state.enemyBleedStacks || 0) + 1;
            const bleedDmg = Math.max(2, state.enemyBleedStacks * 3);
            state.enemyHp = Math.max(0, state.enemyHp - bleedDmg);
          }
          state.heroDash = state.selectedClass === 'mage' ? 26 : Math.min(160, W * 0.26);
          state.effects.push({ fromHero: true, p: 0, crit, cls: state.selectedClass });
          audio.tone(crit ? 880 : 440, 'square', 0.15);
          toast(`-${dmg} ${'HP'}`, enemyScreenX, rect.top + H * 0.45, crit ? '#fde047' : '#34d399');

          if (state.enemyHp > 0) {
            const chipDmg = Math.max(2, Math.round(enemy.dmg * 0.18 * (1 - st.def / 100)));
            state.heroHp = Math.max(0, state.heroHp - chipDmg);
            state.enemyAttackStart = performance.now(); state.effects.push({ fromHero: false, p: -0.35, small: true });
            audio.tone(185, 'triangle', 0.11, 0.22, 0.09);
            setTimeout(() => toast(`-${chipDmg} ${'HP (Counter)'}`, heroScreenX, rect.top + H * 0.52, '#fda4af'), 220);
            document.getElementById('explanation-title').textContent = `✅ Hit for ${dmg} DMG! (Took ${chipDmg} counter DMG • Defeat XP Bonus +${state.correctXpStacks * 5}%)`;
          } else {
            state.enemyDeathStart = performance.now();
            state.enemyBleedStacks = 0;
            let bossLootMsg = '';
            if (enemy.isBoss) {
              markBossDefeated(state.activeRealm);
              resetRealmPettingCounts();
              if (state.runFlawless) {
                if (!Array.isArray(state.flawlessRealms)) state.flawlessRealms = [];
                if (!state.flawlessRealms.includes(state.activeRealm)) {
                  state.flawlessRealms.push(state.activeRealm);
                }
                const expectedNext = (state.flawlessGauntletCurrent || 0) + 1;
                if (state.activeRealm === expectedNext) {
                  state.flawlessGauntletCurrent = expectedNext;
                  state.flawlessGauntletBest = Math.max(state.flawlessGauntletBest || 0, state.flawlessGauntletCurrent);
                } else if (state.activeRealm === 1) {
                  state.flawlessGauntletCurrent = 1;
                  state.flawlessGauntletBest = Math.max(state.flawlessGauntletBest || 0, 1);
                }
              }
              const bossDrop = rollUnifiedChestItem();
              bossLootMsg = grantUnifiedChestItem(bossDrop);
              audio.playChestOpen();
              state.bossStageChest = {
                x: Math.min(W - 95, W * 0.78),
                realm: state.activeRealm,
                openProg: 0,
                floatY: 0,
                item: bossDrop
              };
            } else if (state.encounterIdx === 2) {
              state.chests++;
            }
            const petBonus = getHappyPetBonus();
            const streakGoldMult = Math.min(2.0, 1 + Math.max(0, (state.streak || 0) - 1) * 0.10);
            const baseUnitGold = enemy.isBoss ? 300 : Math.max(15, Math.round(enemy.reward * 0.45));
            const gold = Math.max(5, Math.round(baseUnitGold * petBonus.mult * streakGoldMult));
            state.coins += gold;
            const boostedXp = Math.round(enemy.xp * xpBonusMult);
            const clearXp = grantXP(boostedXp);
            state.correctXpStacks = 0;

            let healNote = '';
            if (state.heroHp > 0) {
              const singleAttackMitigated = Math.max(1, enemy.dmg * (1 - st.def / 100));
              const threeAttacksDmg = singleAttackMitigated * 3;
              const healRatio = 0.80 + Math.random() * 0.30;
              const healAmt = Math.max(1, Math.round(threeAttacksDmg * healRatio));
              const actualHealed = Math.min(state.heroMaxHp - state.heroHp, healAmt);
              state.heroHp += actualHealed;
              audio.playHeal();
              setTimeout(() => toast(`+${healAmt} ${'HP Healed'}`, heroScreenX, rect.top + H * 0.40, '#4ade80'), 180);
              healNote = ` • Healed +${healAmt} HP`;
            }
            const clearXpTag = atRealmXpCap ? '0 XP (Realm Cap)' : `+${clearXp} XP`;
            document.getElementById('explanation-title').textContent = `🏆 Defeated ${enemy.name}! (+${gold} 🪙, ${clearXpTag}${healNote})`;
            document.getElementById('combat-log').textContent = `🏆 Defeated ${enemy.name}! +${gold} 🪙${healNote}`;
          }
        }
      } else {
        // Answering wrong ALWAYS deals full damage with sound & animation regardless of stance
        state.streak = 0;
        state.runFlawless = false;
        state.flawlessGauntletCurrent = 0;
        state.critPrimed = false;
        const taken = Math.max(4, Math.round(enemy.dmg * (1 - st.def / 100)));
        state.heroHp = Math.max(0, state.heroHp - taken);
        state.heroShake = 14;
        state.enemyAttackStart = performance.now(); state.effects.push({ fromHero: false, p: 0, small: false });
        audio.tone(140, 'sawtooth', 0.22, 0, 0.18);
        toast(`-${taken} ${'HP'}`, heroScreenX, rect.top + H * 0.48, '#fb7185');
        document.getElementById('explanation-title').textContent = `❌ Took ${taken} DMG!`;
      }

      const defendedSuccessfully = isCorrect && state.combatStance === 'defend';

      if (!defendedSuccessfully && state.activeRealm === 3 && enemy.visualType === 'wyvern' && state.heroHp > 0 && state.enemyHp > 0) {
        const burnDmg = Math.max(2, Math.round(enemy.dmg * 0.08));
        state.heroHp = Math.max(1, state.heroHp - burnDmg);
        setTimeout(() => toast(`🔥 -${burnDmg} ${'Burn'}`, heroScreenX, rect.top + H * 0.36, '#fb923c'), 260);
        extraHazardNote = ` • 🔥 Wyvern fire breath: -${burnDmg} burn DMG`;
        document.getElementById('explanation-title').textContent += extraHazardNote;
      }

      if (!defendedSuccessfully && state.activeRealm === 4 && state.heroHp > 0 && state.enemyHp > 0) {
        const heroChill = Math.max(2, Math.round(state.heroMaxHp * 0.03));
        const enemyChill = Math.max(2, Math.round(state.enemyMaxHp * 0.03));
        state.heroHp = Math.max(1, state.heroHp - heroChill);
        state.enemyHp = Math.max(0, state.enemyHp - enemyChill);
        setTimeout(() => {
          toast(`❄️ -${heroChill}`, heroScreenX, rect.top + H * 0.32, '#7dd3fc');
          toast(`❄️ -${enemyChill}`, enemyScreenX, rect.top + H * 0.32, '#7dd3fc');
        }, 300);
        extraHazardNote = ` • ❄️ Icy wind chill: -${heroChill} HP to you & -${enemyChill} HP to foe`;
        document.getElementById('explanation-title').textContent += extraHazardNote;
      }

      renderMathText(document.getElementById('explanation-text'), state.currentQuestion.explain);
      if (expBox && expBox.scrollIntoView) expBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      evaluateAchievements(false);
      saveQuest(); refreshUI();
    }

    function advanceTurn() {
      if (state.heroHp <= 0) return showEndModal(false);
      if (state.enemyHp <= 0) {
        const en = getEnemyForWave(state.activeRealm, state.encounterIdx);
        if (en.singleEncounterOnly || state.encounterIdx >= 4) return showEndModal(true);
        return loadEncounter(state.encounterIdx + 1);
      }
      loadNextQuestion();
    }

    /* ==================== 7. SHAPE-BUILT TREASURE CHEST ART & BOSS VICTORY CHEST ==================== */
    const chestCanvas = document.getElementById('chestCanvas');
    const cctx = chestCanvas.getContext('2d');
    const bossChestCanvas = document.getElementById('bossChestCanvas');
    const bctx = bossChestCanvas.getContext('2d');
    const chestAnim = { openProgress: 0, targetOpen: 0, shake: 0, sparks: [] };
    let bossChestClaimed = false;

    function resetChestVisual(isOpen = false) {
      chestAnim.targetOpen = isOpen ? 1 : 0;
      if (!isOpen) { chestAnim.openProgress = 0; chestAnim.sparks = []; }
    }

    function triggerChestOpenAnimation() {
      chestAnim.openProgress = 0; chestAnim.targetOpen = 1; chestAnim.shake = 12; chestAnim.sparks = [];
      for (let i = 0; i < 28; i++) {
        chestAnim.sparks.push({
          x: 130 + (Math.random() - 0.5) * 60, y: 96,
          vx: (Math.random() - 0.5) * 4.2, vy: -2.2 - Math.random() * 3.8,
          r: 2.5 + Math.random() * 3.5, life: 1,
          col: i % 3 === 0 ? '#fde047' : i % 3 === 1 ? '#38bdf8' : '#f472b6'
        });
      }
      audio.playChestOpen();
    }

    function renderChestScene(targetCtx) {
      targetCtx.clearRect(0, 0, targetCtx.canvas.width, targetCtx.canvas.height);
      const cw = targetCtx.canvas.width, ch = targetCtx.canvas.height;
      const cx = cw * 0.5, cy = ch * 0.64;
      const bgGlow = targetCtx.createRadialGradient(cx, cy, 8, cx, cy, 80);
      bgGlow.addColorStop(0, chestAnim.openProgress > 0.2 ? 'rgba(250, 204, 21, 0.28)' : 'rgba(168, 85, 247, 0.22)');
      bgGlow.addColorStop(1, 'rgba(15, 23, 42, 0)');
      targetCtx.fillStyle = bgGlow; targetCtx.fillRect(0, 0, cw, ch);

      chestAnim.openProgress += (chestAnim.targetOpen - chestAnim.openProgress) * 0.12;
      chestAnim.shake *= 0.85;
      const sx = Math.sin(tick * 0.85) * chestAnim.shake;

      targetCtx.save();
      targetCtx.translate(cx + sx, cy);
      targetCtx.scale(0.82, 0.82);

      targetCtx.fillStyle = 'rgba(0, 0, 0, 0.55)';
      targetCtx.beginPath(); targetCtx.ellipse(0, 44, 68, 12, 0, 0, Math.PI * 2); targetCtx.fill();

      targetCtx.fillStyle = '#78350f'; targetCtx.strokeStyle = '#451a03'; targetCtx.lineWidth = 3;
      targetCtx.beginPath(); targetCtx.roundRect(-56, -12, 112, 54, [4, 4, 10, 10]); targetCtx.fill(); targetCtx.stroke();

      targetCtx.fillStyle = '#f59e0b';
      targetCtx.fillRect(-52, -12, 12, 53); targetCtx.fillRect(40, -12, 12, 53);

      const lidLift = chestAnim.openProgress * 26;
      const lidScaleY = 1 - chestAnim.openProgress * 0.42;
      targetCtx.save();
      targetCtx.translate(0, -12 - lidLift);
      targetCtx.scale(1, lidScaleY);
      targetCtx.fillStyle = '#92400e'; targetCtx.strokeStyle = '#451a03'; targetCtx.lineWidth = 3;
      targetCtx.beginPath(); targetCtx.moveTo(-58, 0); targetCtx.lineTo(-58, -22); targetCtx.quadraticCurveTo(0, -46, 58, -22); targetCtx.lineTo(58, 0); targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();
      targetCtx.fillStyle = '#f59e0b';
      targetCtx.fillRect(-52, -26, 12, 26); targetCtx.fillRect(40, -26, 12, 26); targetCtx.fillRect(-58, -5, 116, 6);
      targetCtx.restore();

      const lockY = -12 - lidLift * 0.55;
      targetCtx.fillStyle = '#fbbf24'; targetCtx.strokeStyle = '#78350f'; targetCtx.lineWidth = 2;
      targetCtx.beginPath(); targetCtx.roundRect(-13, lockY - 10, 26, 24, 5); targetCtx.fill(); targetCtx.stroke();
      targetCtx.restore();
    }

    function getUnifiedChestPool() {
      const outfits   = COMPLETE_OUTFITS.filter(o => o.id !== 'custom' && !o.seasonal).map(o => ({ ...o, slot: 'outfit' }));
      const tops      = TOP_CATALOG.filter(t => !t.defaultUnlocked && !t.seasonal).map(t => ({ ...t, slot: 'top' }));
      const bots      = BOTTOM_CATALOG.filter(b => !b.defaultUnlocked && !b.seasonal).map(b => ({ ...b, slot: 'bottom' }));
      const helmets   = HELMET_CATALOG.filter(h => !h.defaultUnlocked && h.id !== 'none' && !h.seasonal).map(h => ({ ...h, slot: 'helmet' }));
      const weapons   = WEAPON_CATALOG.filter(w => !w.defaultUnlocked && !w.seasonal).map(w => ({ ...w, slot: 'weapon' }));
      const materials = MATERIAL_LIST.filter(m => !m.defaultUnlocked && !m.seasonal).map(m => ({ ...m, name: `${m.name} Forging Ingot`, slot: 'material' }));
      const hairs     = HAIR_CATALOG.filter(h => !h.defaultUnlocked && !h.seasonal).map(h => ({ ...h, slot: 'hair' }));
      const faces     = FACES_CATALOG.filter(f => !f.defaultUnlocked && !f.seasonal).map(f => ({ ...f, slot: 'face' }));
      const accs      = ACCESSORIES_CATALOG.filter(a => !a.defaultUnlocked && !a.seasonal).map(a => ({ ...a, slot: 'accessory' }));
      const pets      = (COSMETIC_CATALOG.pets || []).filter(p => p.id !== 'none' && !p.seasonal).map(p => ({ ...p, slot: 'pet' }));
      return [...outfits, ...tops, ...bots, ...helmets, ...weapons, ...materials, ...hairs, ...faces, ...accs, ...pets];
    }

    function getSeasonalChestPool() {
      const outfits = COMPLETE_OUTFITS.filter(o => o.seasonal === 'christmas').map(o => ({ ...o, slot: 'outfit' }));
      const helmets = HELMET_CATALOG.filter(h => h.seasonal === 'christmas').map(h => ({ ...h, slot: 'helmet' }));
      const weapons = WEAPON_CATALOG.filter(w => w.seasonal === 'christmas').map(w => ({ ...w, slot: 'weapon' }));
      const accs    = ACCESSORIES_CATALOG.filter(a => a.seasonal === 'christmas').map(a => ({ ...a, slot: 'accessory' }));
      const pets    = (COSMETIC_CATALOG.pets || []).filter(p => p.seasonal === 'christmas').map(p => ({ ...p, slot: 'pet' }));
      return [...outfits, ...helmets, ...weapons, ...accs, ...pets];
    }

    function rollUnifiedChestItem() {
      // Wave / Standard Drop Chest Odds:
      // Mythic = 0.1%, Legendary = 1.0%, Epic = 10.0%, Rare = 39.5%, Common = 49.4%
      const r = Math.random() * 100;
      let targetRarity = 'Common';
      if (r < 0.1) targetRarity = 'Mythic';
      else if (r < 1.1) targetRarity = 'Legendary';
      else if (r < 11.1) targetRarity = 'Epic';
      else if (r < 50.6) targetRarity = 'Rare';

      const all = getUnifiedChestPool();
      const matching = all.filter(it => it.rarity === targetRarity);
      const pool = matching.length ? matching : all;
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function toggleAutoEquipChests(val) {
      state.autoEquipChests = Boolean(val);
      const cb1 = document.getElementById('setting-auto-equip-chests');
      const cb2 = document.getElementById('loot-auto-equip-toggle');
      if (cb1) cb1.checked = state.autoEquipChests;
      if (cb2) cb2.checked = state.autoEquipChests;
      saveQuest();
    }

    function grantUnifiedChestItem(item) {
      const w = state.wardrobe;
      const autoEquip = Boolean(state.autoEquipChests);
      if (!Array.isArray(w.unlockedOutfits)) w.unlockedOutfits = ['custom'];
      if (!Array.isArray(w.unlockedTops)) w.unlockedTops = TOP_CATALOG.filter(x => x.defaultUnlocked).map(x => x.id);
      if (!Array.isArray(w.unlockedBottoms)) w.unlockedBottoms = BOTTOM_CATALOG.filter(x => x.defaultUnlocked).map(x => x.id);
      if (!Array.isArray(w.unlockedHelmets)) w.unlockedHelmets = HELMET_CATALOG.filter(x => x.defaultUnlocked).map(x => x.id);
      if (!Array.isArray(w.unlockedWeapons)) w.unlockedWeapons = ['cutlass'];
      if (!Array.isArray(w.unlockedMaterials)) w.unlockedMaterials = ['bronze', 'iron'];
      if (!Array.isArray(w.unlockedHairs)) w.unlockedHairs = HAIR_CATALOG.filter(x => x.defaultUnlocked).map(x => x.id);
      if (!Array.isArray(w.unlockedFaces)) w.unlockedFaces = FACES_CATALOG.filter(x => x.defaultUnlocked).map(x => x.id);
      if (!Array.isArray(w.unlockedAccessories)) w.unlockedAccessories = ACCESSORIES_CATALOG.filter(x => x.defaultUnlocked).map(x => x.id);

      let isNew = false;
      if (item.slot === 'outfit') {
        isNew = !w.unlockedOutfits.includes(item.id);
        if (isNew) w.unlockedOutfits.push(item.id);
        if (autoEquip) w.outfitId = item.id;
      } else if (item.slot === 'top') {
        isNew = !w.unlockedTops.includes(item.id);
        if (isNew) w.unlockedTops.push(item.id);
        if (autoEquip) { w.outfitId = 'custom'; w.topId = item.id; }
      } else if (item.slot === 'bottom') {
        isNew = !w.unlockedBottoms.includes(item.id);
        if (isNew) w.unlockedBottoms.push(item.id);
        if (autoEquip) { w.outfitId = 'custom'; w.botId = item.id; }
      } else if (item.slot === 'helmet') {
        isNew = !w.unlockedHelmets.includes(item.id);
        if (isNew) w.unlockedHelmets.push(item.id);
        if (autoEquip) w.helmetId = item.id;
      } else if (item.slot === 'weapon') {
        isNew = !w.unlockedWeapons.includes(item.id);
        if (isNew) w.unlockedWeapons.push(item.id);
        if (autoEquip) w.weaponId = item.id;
      } else if (item.slot === 'material') {
        isNew = !w.unlockedMaterials.includes(item.id);
        if (isNew) w.unlockedMaterials.push(item.id);
        if (autoEquip) { w.weaponMetal = item.id; w.helmetMetal = item.id; }
      } else if (item.slot === 'hair') {
        isNew = !w.unlockedHairs.includes(item.id);
        if (isNew) w.unlockedHairs.push(item.id);
        if (autoEquip) w.hairId = item.id;
      } else if (item.slot === 'face') {
        isNew = !w.unlockedFaces.includes(item.id);
        if (isNew) w.unlockedFaces.push(item.id);
        if (autoEquip) w.face = item.id;
      } else if (item.slot === 'accessory') {
        isNew = !w.unlockedAccessories.includes(item.id);
        if (isNew) w.unlockedAccessories.push(item.id);
        if (autoEquip) w.accessory = item.id;
      } else if (item.slot === 'pet') {
        isNew = !state.cosmetics.unlockedPets.includes(item.id);
        if (isNew) state.cosmetics.unlockedPets.push(item.id);
        if (autoEquip) state.cosmetics.pet = item.id;
      }

      if (autoEquip) {
        return isNew
          ? `[${item.rarity.toUpperCase()}] Unlocked & Equipped: ${item.name}!`
          : `[${item.rarity.toUpperCase()}] Equipped: ${item.name}!`;
      }
      return isNew
        ? `[${item.rarity.toUpperCase()}] Unlocked: ${item.name}! (Added to Inventory)`
        : `[${item.rarity.toUpperCase()}] Duplicate: ${item.name}`;
    }

    function goToNextUnlockedRegion() {
      const nextUnit = Math.min(REALMS.length, state.activeRealm + 1);
      if (nextUnit > state.activeRealm && canAdvanceToRealm(nextUnit)) {
        advancePetHeartsRegion();
        state.activeRealm = nextUnit;
        recentTemplateKeys.length = 0;
        saveQuest();
        startNewRun();
      } else {
        openModal('realms-modal');
      }
    }

    function showEndModal(win) {
      const r = REALMS[state.activeRealm - 1];
      const nextUnit = Math.min(REALMS.length, state.activeRealm + 1);
      const canAdvance = nextUnit > state.activeRealm && canAdvanceToRealm(nextUnit);

      document.getElementById('question-prompt').textContent = win ? `Victory in ${r.zone}! Choose your next step:` : `Defeated in ${r.zone}. Choose your next step:`;

      document.getElementById('answer-options').innerHTML = `
        <button onclick="openModal('armory-modal')" class="rpg-btn w-full text-left px-4 py-3 rounded-2xl bg-indigo-950 border-2 border-indigo-400 text-xs sm:text-sm font-bold text-white">
          🎒 Character Customizer &amp; Armory
        </button>
        <button onclick="startNewRun()" class="rpg-btn w-full text-left px-4 py-3 rounded-2xl bg-emerald-950 border-2 border-emerald-400 text-xs sm:text-sm font-bold text-white">
          ⚔️ Battle Again
        </button>
        <button onclick="goToNextUnlockedRegion()" ${!canAdvance ? 'disabled' : ''}
          class="rpg-btn w-full text-left px-4 py-3 rounded-2xl border-2 text-xs sm:text-sm font-bold ${canAdvance
            ? 'bg-amber-950 border-amber-400 text-amber-200'
            : 'bg-slate-900 border-slate-800 text-slate-500 opacity-50 cursor-not-allowed'}">
          🗺️ Next Region (Realm ${nextUnit})
        </button>
      `;

      // Boss reward chest opens directly on stage where the boss stood (no popup menu!)
    }

    /* ==================== 8. QUICK VIEW CATALOG INSPECTOR (UNIFIED MODEL) ==================== */
    const qvCanvas = document.getElementById('quickViewCanvas');
    const qvCtx = qvCanvas.getContext('2d');
    const quickViewState = {
      slot: 'outfit',
      itemId: 'custom',
      previewWardrobe: defaultWardrobeConfig(),
      previewPet: 'none'
    };

    function resetQuickViewPreview() {
      selectQuickViewItem('outfit', 'custom');
    }

    function selectQuickViewItem(slot, id) {
      quickViewState.slot = slot;
      quickViewState.itemId = id;

      const wCopy = JSON.parse(JSON.stringify(state.wardrobe));
      let petCopy = state.cosmetics.pet;

      if (slot === 'outfit') wCopy.outfitId = id;
      else if (slot === 'top') { wCopy.outfitId = 'custom'; wCopy.topId = id; }
      else if (slot === 'bottom') { wCopy.outfitId = 'custom'; wCopy.botId = id; }
      else if (slot === 'helmet') wCopy.helmetId = id;
      else if (slot === 'weapon') wCopy.weaponId = id;
      else if (slot === 'material') { wCopy.weaponMetal = id; wCopy.helmetMetal = id; }
      else if (slot === 'hair') wCopy.hairId = id;
      else if (slot === 'face') wCopy.face = Number(id);
      else if (slot === 'accessory') wCopy.accessory = Number(id);
      else if (slot === 'pet') petCopy = id;

      quickViewState.previewWardrobe = wCopy;
      quickViewState.previewPet = petCopy;

      let item, unlocked = false, catLabel = '';
      if (slot === 'outfit') {
        item = COMPLETE_OUTFITS.find(x => x.id === id);
        unlocked = (state.wardrobe.unlockedOutfits || ['custom']).includes(id);
        catLabel = 'OUTFIT';
      } else if (slot === 'top') {
        item = TOP_CATALOG.find(x => x.id === id);
        unlocked = (state.wardrobe.unlockedTops || []).includes(id);
        catLabel = 'TOP';
      } else if (slot === 'bottom') {
        item = BOTTOM_CATALOG.find(x => x.id === id);
        unlocked = (state.wardrobe.unlockedBottoms || []).includes(id);
        catLabel = 'BOTTOM';
      } else if (slot === 'helmet') {
        item = HELMET_CATALOG.find(x => x.id === id);
        unlocked = (state.wardrobe.unlockedHelmets || ['none']).includes(id);
        catLabel = item && item.isMetal ? 'METAL HELMET' : 'HAT';
      } else if (slot === 'weapon') {
        item = WEAPON_CATALOG.find(x => x.id === id);
        unlocked = (state.wardrobe.unlockedWeapons || ['cutlass']).includes(id);
        catLabel = 'WEAPON';
      } else if (slot === 'material') {
        item = METAL_TIERS[id];
        unlocked = (state.wardrobe.unlockedMaterials || ['bronze', 'iron']).includes(id);
        catLabel = 'FORGED MATERIAL';
      } else if (slot === 'hair') {
        item = HAIR_CATALOG.find(x => x.id === id);
        unlocked = (state.wardrobe.unlockedHairs || []).includes(id);
        catLabel = 'HAIRSTYLE';
      } else if (slot === 'face') {
        item = FACES_CATALOG.find(x => x.id === Number(id));
        unlocked = (state.wardrobe.unlockedFaces || [1]).includes(Number(id));
        catLabel = 'EXPRESSION';
      } else if (slot === 'accessory') {
        item = ACCESSORIES_CATALOG.find(x => x.id === Number(id));
        unlocked = (state.wardrobe.unlockedAccessories || [1]).includes(Number(id));
        catLabel = 'ACCESSORY';
      } else if (slot === 'pet') {
        item = COSMETIC_CATALOG.pets.find(x => x.id === id);
        unlocked = state.cosmetics.unlockedPets.includes(id);
        catLabel = 'COMPANION PET';
      }

      const rStyle = RARITY_STYLES[item.rarity || 'Common'];
      document.getElementById('qv-category-tag').textContent = catLabel;
      const rBadge = document.getElementById('qv-rarity-badge');
      rBadge.textContent = (item.rarity || 'Common').toUpperCase();
      rBadge.className = `text-[10px] font-mono-tech font-extrabold px-2 py-0.5 rounded border ${rStyle.badge}`;

      document.getElementById('qv-item-title').textContent = item.name;
      document.getElementById('qv-item-desc').textContent = '';

      const statusEl = document.getElementById('qv-item-status');
      const actionBtn = document.getElementById('qv-action-btn');

      if (unlocked) {
        statusEl.textContent = '✓ Unlocked in your Inventory';
        statusEl.className = 'text-[11px] font-bold text-emerald-300 mt-1.5';
        actionBtn.textContent = 'Equip Now';
        actionBtn.className = 'rpg-btn flex-1 py-2 rounded-xl bg-emerald-500 border-emerald-800 text-slate-950 font-extrabold text-xs';
      } else {
        statusEl.textContent = '🔒 Found in Relic Loot Chests';
        statusEl.className = 'text-[11px] font-bold text-amber-300 mt-1.5';
        actionBtn.textContent = 'Preview on Hero';
        actionBtn.className = 'rpg-btn flex-1 py-2 rounded-xl bg-pink-600 border-pink-900 text-white font-extrabold text-xs';
      }

      audio.tone(680, 'sine', 0.08);
      renderQuickViewCatalog();
    }

    function applyQuickViewItem() {
      const { slot, itemId } = quickViewState;
      equipUnifiedCosmetic(slot, itemId, true);
      toast('Applied to Hero!', window.innerWidth * 0.5, 110, '#f472b6');
    }

    function renderQuickViewCatalog() {
      const w = state.wardrobe;
      const sections = [
        { title: 'Outfits', slot: 'outfit', items: COMPLETE_OUTFITS, unlockedList: w.unlockedOutfits || ['custom'] },
        { title: 'Tops', slot: 'top', items: TOP_CATALOG, unlockedList: w.unlockedTops || [] },
        { title: 'Bottoms', slot: 'bottom', items: BOTTOM_CATALOG, unlockedList: w.unlockedBottoms || [] },
        { title: 'Hats & Helmets', slot: 'helmet', items: HELMET_CATALOG, unlockedList: w.unlockedHelmets || ['none'] },
        { title: 'Forged Materials', slot: 'material', items: MATERIAL_LIST, unlockedList: w.unlockedMaterials || ['bronze', 'iron'] },
        { title: 'Hairstyles', slot: 'hair', items: HAIR_CATALOG, unlockedList: w.unlockedHairs || [] },
        { title: 'Weapons', slot: 'weapon', items: WEAPON_CATALOG, unlockedList: w.unlockedWeapons || ['cutlass'] },
        { title: 'Faces', slot: 'face', items: FACES_CATALOG, unlockedList: w.unlockedFaces || [1] },
        { title: 'Accessories', slot: 'accessory', items: ACCESSORIES_CATALOG, unlockedList: w.unlockedAccessories || [1] },
        { title: 'Pets', slot: 'pet', items: COSMETIC_CATALOG.pets, unlockedList: state.cosmetics.unlockedPets }
      ];

      document.getElementById('quickview-catalog-list').innerHTML = sections.map(sec => `
        <div class="bg-slate-950/75 border border-slate-800 rounded-2xl p-3 space-y-2">
          <div class="text-xs font-extrabold text-slate-200">${sec.title}</div>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            ${sec.items.map(it => {
              const r = it.rarity || 'Common';
              const st = RARITY_STYLES[r];
              const isSelected = quickViewState.slot === sec.slot && String(quickViewState.itemId) === String(it.id);
              const isUnlocked = sec.unlockedList.includes(it.id);
              return `
                <button onclick="selectQuickViewItem('${sec.slot}', '${it.id}')"
                  class="p-2 rounded-xl border-2 text-left transition flex flex-col items-center ${isSelected ? 'ring-2 ring-pink-400 bg-slate-900 ' + st.border : 'bg-slate-950/90 hover:bg-slate-900 ' + st.border}">
                  <div class="flex items-center justify-between w-full mb-1">
                    <span class="text-[8px] font-mono-tech font-extrabold px-1 py-0.5 rounded border ${st.badge}">${r}</span>
                    <span class="text-[9px] font-bold ${isUnlocked ? 'text-emerald-400' : 'text-slate-500'}">${isUnlocked ? '✓' : '🔒'}</span>
                  </div>
                  ${sec.slot === 'material'
                    ? `<div class="w-9 h-9 rounded-lg border border-white/30 my-0.5" style="background:${it.primary === 'RAINBOW' ? 'linear-gradient(135deg,#f43f5e,#facc15,#38bdf8,#a855f7)' : it.primary}"></div>`
                    : `<canvas width="46" height="44" data-mini-slot="${sec.slot}" data-mini-id="${it.id}" class="rounded bg-slate-900/90"></canvas>`
                  }
                  <div class="font-bold text-[10px] text-white mt-1 truncate w-full text-center">${it.name}</div>
                </button>`;
            }).join('')}
          </div>
        </div>
      `).join('');

      document.querySelectorAll('#quickview-catalog-list canvas[data-mini-slot]').forEach(cv => {
        const sl = cv.dataset.miniSlot;
        const id = cv.dataset.miniId;
        const list = sl === 'outfit' ? COMPLETE_OUTFITS
                   : sl === 'top' ? TOP_CATALOG
                   : sl === 'bottom' ? BOTTOM_CATALOG
                   : sl === 'helmet' ? HELMET_CATALOG
                   : sl === 'hair' ? HAIR_CATALOG
                   : sl === 'weapon' ? WEAPON_CATALOG
                   : sl === 'face' ? FACES_CATALOG
                   : sl === 'accessory' ? ACCESSORIES_CATALOG
                   : COSMETIC_CATALOG.pets;
        const obj = list.find(x => String(x.id) === String(id));
        if (obj && typeof renderMiniItemThumbnail === 'function') {
          renderMiniItemThumbnail(cv, sl, obj, state);
        }
      });
    }

    /* ==================== PLAYER & REALM STATS ENGINE (DAY / WEEK / ALL-TIME) ==================== */
    const DAY_MS = 24 * 60 * 60 * 1000;
    const WEEK_MS = 7 * DAY_MS;

    function ensureAllTimeBucket(realmKey) {
      if (!state.allTimeStats || typeof state.allTimeStats !== 'object') {
        state.allTimeStats = { overall: { answered: 0, correct: 0, highestAccuracy: 0, highestStreak: 0 }, realms: {} };
      }
      if (!state.allTimeStats.overall) {
        state.allTimeStats.overall = { answered: 0, correct: 0, highestAccuracy: 0, highestStreak: 0 };
      }
      if (!state.allTimeStats.realms) state.allTimeStats.realms = {};
      if (realmKey === 'all') return state.allTimeStats.overall;
      const rk = String(realmKey);
      if (!state.allTimeStats.realms[rk]) {
        state.allTimeStats.realms[rk] = { answered: 0, correct: 0, highestAccuracy: 0, highestStreak: 0 };
      }
      return state.allTimeStats.realms[rk];
    }

    function recordAnswerStat(realmNum, isCorrect) {
      const now = Date.now();
      const rk = String(realmNum || state.activeRealm || 1);
      if (!Array.isArray(state.answerHistory)) state.answerHistory = [];
      if (!state.realmCurrentStreak || typeof state.realmCurrentStreak !== 'object') state.realmCurrentStreak = {};

      // Prune events older than 7 days (all-time totals stay permanently in allTimeStats!)
      state.answerHistory = state.answerHistory.filter(ev => ev && (now - ev.t) <= WEEK_MS);
      state.answerHistory.push({ t: now, r: Number(rk), ok: isCorrect ? 1 : 0 });

      const overallAll = ensureAllTimeBucket('all');
      const realmAll = ensureAllTimeBucket(rk);

      overallAll.answered++;
      realmAll.answered++;

      if (isCorrect) {
        overallAll.correct++;
        realmAll.correct++;
        state.persistentStreak = (state.persistentStreak || 0) + 1;
        state.realmCurrentStreak[rk] = (state.realmCurrentStreak[rk] || 0) + 1;
        if (state.persistentStreak > overallAll.highestStreak) overallAll.highestStreak = state.persistentStreak;
        if (state.realmCurrentStreak[rk] > realmAll.highestStreak) realmAll.highestStreak = state.realmCurrentStreak[rk];
      } else {
        state.persistentStreak = 0;
        state.realmCurrentStreak[rk] = 0;
      }

      const ovAcc = overallAll.answered > 0 ? Math.round((overallAll.correct / overallAll.answered) * 100) : 0;
      const rmAcc = realmAll.answered > 0 ? Math.round((realmAll.correct / realmAll.answered) * 100) : 0;
      if (ovAcc > overallAll.highestAccuracy) overallAll.highestAccuracy = ovAcc;
      if (rmAcc > realmAll.highestAccuracy) realmAll.highestAccuracy = rmAcc;
    }

    function computeWindowStats(regionKey = 'all', timeframe = 'all') {
      const now = Date.now();
      if (timeframe === 'all') {
        const b = ensureAllTimeBucket(regionKey);
        const curAcc = b.answered > 0 ? Math.round((b.correct / b.answered) * 100) : 0;
        return {
          answered: b.answered || 0,
          correct: b.correct || 0,
          accuracy: Math.max(b.highestAccuracy || 0, curAcc),
          highestStreak: b.highestStreak || 0
        };
      }

      const cutoff = now - (timeframe === 'day' ? DAY_MS : WEEK_MS);
      const events = (state.answerHistory || []).filter(ev =>
        ev && ev.t >= cutoff && (regionKey === 'all' || String(ev.r) === String(regionKey))
      );

      let answered = 0;
      let correct = 0;
      let runStreak = 0;
      let highestStreak = 0;
      let highestAccuracy = 0;

      for (const ev of events) {
        answered++;
        if (ev.ok) {
          correct++;
          runStreak++;
          if (runStreak > highestStreak) highestStreak = runStreak;
        } else {
          runStreak = 0;
        }
        const pct = Math.round((correct / answered) * 100);
        if (pct > highestAccuracy) highestAccuracy = pct;
      }

      return { answered, correct, accuracy: highestAccuracy, highestStreak };
    }

    function buildFullStatsSummary() {
      const realms = {};
      for (let u = 1; u <= 12; u++) {
        realms[u] = {
          day: computeWindowStats(u, 'day'),
          week: computeWindowStats(u, 'week'),
          all: computeWindowStats(u, 'all')
        };
      }
      return {
        overall: {
          day: computeWindowStats('all', 'day'),
          week: computeWindowStats('all', 'week'),
          all: computeWindowStats('all', 'all')
        },
        realms
      };
    }

    let currentStatsTimeframe = 'all';
    function setPlayerStatsTimeframe(tf) {
      currentStatsTimeframe = tf;
      ['day', 'week', 'all'].forEach(k => {
        const btn = document.getElementById(`stats-tf-${k}`);
        if (btn) {
          btn.className = k === tf
            ? 'px-2.5 py-1 rounded-lg bg-cyan-400 text-slate-950 font-extrabold text-[11px]'
            : 'px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-[11px]';
        }
      });
      renderPlayerStatsModal();
    }

    function renderPlayerStatsModal() {
      const regionSel = document.getElementById('stats-region-select');
      const regionKey = regionSel ? regionSel.value : 'all';
      const tf = currentStatsTimeframe;
      const st = computeWindowStats(regionKey, tf);

      const cardsEl = document.getElementById('player-stats-cards');
      if (cardsEl) {
        cardsEl.innerHTML = `
          <div class="bg-slate-950 border border-emerald-500/40 rounded-xl p-2.5">
            <div class="text-[10px] font-bold text-slate-400 uppercase">Highest Accuracy</div>
            <div class="text-xl font-mono-tech font-extrabold text-emerald-300 mt-0.5">${st.accuracy}%</div>
            <div class="text-[10px] text-slate-500">${st.correct}/${st.answered} correct</div>
          </div>
          <div class="bg-slate-950 border border-cyan-500/40 rounded-xl p-2.5">
            <div class="text-[10px] font-bold text-slate-400 uppercase">Questions Answered</div>
            <div class="text-xl font-mono-tech font-extrabold text-cyan-300 mt-0.5">${st.answered.toLocaleString()}</div>
            <div class="text-[10px] text-slate-500">${tf === 'day' ? 'Last 24h' : tf === 'week' ? 'Last 7d' : 'Lifetime'}</div>
          </div>
          <div class="bg-slate-950 border border-amber-500/40 rounded-xl p-2.5">
            <div class="text-[10px] font-bold text-slate-400 uppercase">Highest Streak</div>
            <div class="text-xl font-mono-tech font-extrabold text-amber-300 mt-0.5">🔥 ${st.highestStreak}</div>
            <div class="text-[10px] text-slate-500">In-a-row</div>
          </div>
        `;
      }

      const bannersEl = document.getElementById('player-stats-banners');
      if (bannersEl) {
        const activeStr = regionKey === 'all'
          ? (state.persistentStreak || 0)
          : ((state.realmCurrentStreak && state.realmCurrentStreak[regionKey]) || 0);
        const petB = getHappyPetBonus();
        bannersEl.innerHTML = `
          <div class="bg-slate-950/90 border border-slate-800 rounded-xl px-3 py-2 flex items-center justify-between">
            <span class="text-slate-400">Active Unbroken Streak:</span>
            <strong class="font-mono-tech text-amber-300">🔥 ${activeStr} in a row</strong>
          </div>
          <div class="bg-slate-950/90 border border-slate-800 rounded-xl px-3 py-2 flex items-center justify-between">
            <span class="text-slate-400">Happy Pet Bonus:</span>
            <strong class="font-mono-tech ${petB.active ? 'text-pink-300' : 'text-slate-500'}">
              ${petB.active ? `🐾 +${petB.pct}% XP & Gold (${petB.rarity})` : 'None (Pet in Pet Room)'}
            </strong>
          </div>
        `;
      }

      const tfLabel = document.getElementById('stats-table-tf-label');
      if (tfLabel) tfLabel.textContent = tf === 'day' ? 'Past 24 Hours' : tf === 'week' ? 'This Week' : 'All Time';

      const tableEl = document.getElementById('player-stats-realm-table');
      if (tableEl) {
        tableEl.innerHTML = REALMS.map(rm => {
          const rs = computeWindowStats(rm.unit, tf);
          return `
            <div class="py-1.5 px-2 flex items-center justify-between gap-2">
              <span class="font-bold text-slate-200 truncate">${rm.icon} Realm ${rm.unit}: ${rm.zone}</span>
              <span class="font-mono-tech text-[10px] text-slate-300 shrink-0">
                🎯 ${rs.accuracy}% • 📚 ${rs.answered} • 🔥 ${rs.highestStreak}
              </span>
            </div>
          `;
        }).join('');
      }
    }

    function getQuestScore() {
      return Math.min(50000000, Math.max(0, (state.level || 0) * 1000 + (state.coins || 0) + (state.runCorrect || 0) * 25));
    }

    let currentLeaderboardTimeframe = 'all';
    function setLeaderboardTimeframe(tf) {
      currentLeaderboardTimeframe = tf;
      ['day', 'week', 'all'].forEach(k => {
        const btn = document.getElementById(`lb-tf-${k}`);
        if (btn) {
          btn.className = k === tf
            ? 'px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-extrabold text-[11px]'
            : 'px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-[11px]';
        }
      });
      loadLeaderboard();
    }

    async function postScoreNow() {
      const statusEl = document.getElementById('lb-post-status');
      const score = getQuestScore();
      if (statusEl) statusEl.textContent = 'Posting...';

      try {
        if (!window.__questCloud || !window.__questCloud.user) {
          throw new Error('Auth not ready yet—wait 1 second or sign in.');
        }
        await window.__questCloud.syncCloudQuest({ ...state, score });
        if (statusEl) {
          statusEl.textContent = '✓ Posted!';
          statusEl.className = 'text-[10px] text-emerald-300 font-bold';
        }
        await loadLeaderboard();
      } catch (err) {
        if (statusEl) {
          statusEl.textContent = `✕ ${err.message}`;
          statusEl.className = 'text-[10px] text-rose-300 font-bold';
        }
      }
    }

    async function loadLeaderboard() {
      const cloud = window.__questCloud;
      const container = document.getElementById('leaderboard-rows');
      if (!container) return;
      container.innerHTML = `<div class="text-center text-slate-400 py-6">Loading global rankings...</div>`;

      const regionKey = document.getElementById('lb-region-select')?.value || 'all';
      const metric = document.getElementById('lb-metric-select')?.value || 'score';
      const tf = currentLeaderboardTimeframe;

      try {
        if (!cloud || typeof cloud.fetchLeaderboardRows !== 'function') {
          throw new Error('Cloud leaderboard helper not ready yet');
        }
        const rawRows = await cloud.fetchLeaderboardRows();
        const myUid = cloud.user ? cloud.user.uid : null;

        // Ensure local player's latest stats summary is reflected immediately on their row
        const mySummary = buildFullStatsSummary();
        const rows = rawRows.map(row => {
          const sum = (myUid && row.uid === myUid) ? mySummary : (row.statsSummary || null);
          const bucket = sum
            ? (regionKey === 'all' ? sum.overall?.[tf] : sum.realms?.[regionKey]?.[tf])
            : null;
          const val = metric === 'score'
            ? (row.score || 0)
            : metric === 'accuracy'
              ? (bucket?.accuracy || 0)
              : metric === 'answered'
                ? (bucket?.answered || 0)
                : (bucket?.highestStreak || 0);
          return { ...row, _metricVal: val, _bucket: bucket };
        }).sort((a, b) => b._metricVal - a._metricVal);

        if (!rows.length) {
          container.innerHTML = `<div class="text-center text-slate-400 py-6">No leaderboard scores recorded yet.</div>`;
          return;
        }

        const isMod = Boolean(state.leaderboardModMode);
        const modBanner = isMod
          ? `<div class="flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-rose-950/75 border border-rose-500/60 text-[11px] text-rose-200 font-bold">
              <span>🛡️ Teacher Moderator Mode Active — Click Delete on any row to remove that player</span>
              <button type="button" onclick="state.leaderboardModMode=false; loadLeaderboard();" class="px-2 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300">Exit Mod</button>
            </div>`
          : '';

        container.innerHTML = modBanner + rows.map((row, idx) => {
          const rank = idx + 1;
          const isMe = myUid && row.uid === myUid;
          const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `#${rank}`;
          const safeName = String(row.displayName || 'Player').replace(/[<>&"']/g, '');
          const formattedVal = metric === 'score'
            ? `${row._metricVal.toLocaleString()} PTS`
            : metric === 'accuracy'
              ? `${row._metricVal}% ACC`
              : metric === 'answered'
                ? `${row._metricVal.toLocaleString()} Qs`
                : `🔥 ${row._metricVal} Streak`;
          const subDetail = row._bucket
            ? `🎯 ${row._bucket.accuracy}% • 📚 ${row._bucket.answered} • 🔥 ${row._bucket.highestStreak}`
            : `Realm ${row.activeRealm || 1} • Lv. ${row.level || 0}`;

          return `
            <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border ${isMe ? 'bg-emerald-950/60 border-emerald-400' : 'bg-slate-950/85 border-slate-800'}">
              <div class="flex items-center gap-2 min-w-0">
                <span class="font-mono-tech font-extrabold text-sm w-7 text-amber-300 shrink-0">${medal}</span>
                <canvas width="56" height="44" data-lb-idx="${idx}" class="rounded-lg bg-slate-900 border border-slate-700/80 shrink-0"></canvas>
                <div class="truncate">
                  <div class="font-extrabold text-white truncate">${safeName} ${isMe ? `<span class="text-[10px] text-emerald-300">(You)</span>` : ''}</div>
                  <div class="text-[10px] text-slate-400">${subDetail}</div>
                </div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <div class="text-right font-mono-tech">
                  <div class="font-extrabold text-amber-300">${formattedVal}</div>
                  <div class="text-[10px] text-cyan-300">Lv. ${row.level || 0} • 🪙 ${(row.coins || 0).toLocaleString()}</div>
                </div>
                ${isMod ? `<button type="button" onclick="deleteLeaderboardPlayer('${row.uid}', '${safeName}')" class="px-2 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-[10px]">🗑️ Delete</button>` : ''}
              </div>
            </div>`;
        }).join('');

        // Render each player's equipped Pet + Character avatar on their leaderboard row
        container.querySelectorAll('canvas[data-lb-idx]').forEach(cv => {
          const rIdx = Number(cv.dataset.lbIdx);
          const row = rows[rIdx];
          if (!row) return;
          const g = cv.getContext('2d');
          const cw = cv.width, ch = cv.height;
          g.clearRect(0, 0, cw, ch);
          g.fillStyle = '#0f172a';
          g.fillRect(0, 0, cw, ch);
          g.fillStyle = '#1e293b';
          g.fillRect(0, ch - 8, cw, 8);

          const isLocalMe = myUid && row.uid === myUid;
          const wCfg = isLocalMe ? state.wardrobe : (row.wardrobe || defaultWardrobeConfig());
          const pId = isLocalMe ? state.cosmetics.pet : (row.pet || 'none');
          const pVar = isLocalMe ? state.cosmetics.petVariant : (row.petVariant || 'classic');
          const pPat = isLocalMe ? (state.cosmetics.petPattern || 'solid') : (row.petPattern || 'solid');
          const tNow = (typeof tick !== 'undefined') ? tick : 0;

          if (pId && pId !== 'none' && typeof drawPetCompanion === 'function') {
            g.save();
            g.translate(15, ch - 13);
            g.scale(0.68, 0.68);
            drawPetCompanion(g, 0, 0, pId, pVar, pPat, tNow);
            g.restore();
          }
          if (typeof drawWardrobeHero === 'function') {
            g.save();
            g.translate(pId && pId !== 'none' ? 39 : 28, ch - 21);
            g.scale(0.56, 0.56);
            drawWardrobeHero(g, 0, 0, tNow, wCfg, false);
            g.restore();
          }
        });
      } catch (err) {
        container.innerHTML = `<div class="text-center text-rose-300 py-6">Failed to load leaderboard: ${err.message}</div>`;
      }
    }

    
    async function deleteLeaderboardPlayer(uid, displayName) {
      if (!uid) return;
      try {
        if (!window.__questCloud?.deleteLeaderboardEntry) {
          throw new Error('Cloud helper not ready');
        }
        await window.__questCloud.deleteLeaderboardEntry(uid);
        audio.tone(240, 'triangle', 0.16);
        toast(`🗑️ Removed ${displayName}`, window.innerWidth * 0.5, 95, '#fb7185');
        await loadLeaderboard();
      } catch (err) {
        alert(`Could not delete ${displayName}: ${err.message}`);
      }
    }


    /* ==================== ACHIEVEMENTS & FLAWLESS CHALLENGES SYSTEM ==================== */
    function getAchievementCatalog() {
      const list = [
        // Question Milestones (25, 100, 1000, 10000)
        { id: 'q_25',    cat: 'milestone', icon: '📝', title: 'Warm-Up Scholar',      desc: 'Answer 25 physics questions.',         target: 25,    rewardCoins: 75,   rewardChests: 1, metric: () => ensureAllTimeBucket('all').answered },
        { id: 'q_100',   cat: 'milestone', icon: '📘', title: 'Century Problem Solver',desc: 'Answer 100 physics questions.',        target: 100,   rewardCoins: 200,  rewardChests: 2, metric: () => ensureAllTimeBucket('all').answered },
        { id: 'q_1000',  cat: 'milestone', icon: '🎓', title: 'Physics Veteran',       desc: 'Answer 1,000 physics questions.',      target: 1000,  rewardCoins: 1000, rewardChests: 5, metric: () => ensureAllTimeBucket('all').answered },
        { id: 'q_10000', cat: 'milestone', icon: '🌌', title: 'Grand Physicist',       desc: 'Answer 10,000 physics questions.',     target: 10000, rewardCoins: 5000, rewardChests: 15,metric: () => ensureAllTimeBucket('all').answered },

        // Streak & Progression Milestones
        { id: 'str_5',   cat: 'milestone', icon: '🔥', title: 'Hot Streak',            desc: 'Reach a 5-question correct streak.',   target: 5,     rewardCoins: 60,   rewardChests: 1, metric: () => ensureAllTimeBucket('all').highestStreak },
        { id: 'str_15',  cat: 'milestone', icon: '⚡', title: 'Unstoppable Momentum',  desc: 'Reach a 15-question correct streak.',  target: 15,    rewardCoins: 250,  rewardChests: 2, metric: () => ensureAllTimeBucket('all').highestStreak },
        { id: 'str_30',  cat: 'milestone', icon: '☄️', title: 'Relativistic Streak',   desc: 'Reach a 30-question correct streak.',  target: 30,    rewardCoins: 750,  rewardChests: 4, metric: () => ensureAllTimeBucket('all').highestStreak },
        { id: 'boss_1',  cat: 'milestone', icon: '👑', title: 'First Realm Conqueror', desc: 'Defeat your first Realm Boss.',        target: 1,     rewardCoins: 100,  rewardChests: 1, metric: () => (state.defeatedBossUnits || []).length },
        { id: 'boss_6',  cat: 'milestone', icon: '🗺️', title: 'Halfway to the Summit', desc: 'Defeat 6 different Realm Bosses.',     target: 6,     rewardCoins: 400,  rewardChests: 3, metric: () => (state.defeatedBossUnits || []).length },
        { id: 'boss_12', cat: 'milestone', icon: '🐱', title: 'Master of All 12 Realms',desc: 'Defeat all 12 Realm Bosses.',         target: 12,    rewardCoins: 1500, rewardChests: 6, metric: () => (state.defeatedBossUnits || []).length },
        { id: 'pets_5',  cat: 'milestone', icon: '🐾', title: 'Sanctuary Keeper',      desc: 'Collect 5 companion pets.',            target: 5,     rewardCoins: 200,  rewardChests: 2, metric: () => Math.max(0, (state.cosmetics?.unlockedPets || []).filter(p => p !== 'none').length) },
        { id: 'lvl_30',  cat: 'milestone', icon: '⭐', title: 'Seasoned Adventurer',   desc: 'Reach Hero Level 30.',                 target: 30,    rewardCoins: 500,  rewardChests: 3, metric: () => state.level || 0 },
        { id: 'lvl_60',  cat: 'milestone', icon: '🌟', title: 'Max Level Legend',      desc: 'Reach Hero Level 60.',                 target: 60,    rewardCoins: 2000, rewardChests: 8, metric: () => state.level || 0 }
      ];

      // Per-Realm Flawless Challenges (Beat Realm 1..12 without missing a question)
      for (let u = 1; u <= 12; u++) {
        const rm = REALMS[u - 1] || { unit: u, zone: `Realm ${u}`, icon: '⚔️' };
        list.push({
          id: `flawless_r${u}`,
          cat: 'challenge',
          icon: rm.icon,
          title: `Flawless: Realm ${u} (${rm.zone})`,
          desc: `Beat Realm ${u} from start to boss without missing a single question.`,
          target: 1,
          rewardCoins: 150 + u * 25,
          rewardChests: u >= 9 ? 2 : 1,
          metric: () => (state.flawlessRealms || []).includes(u) ? 1 : 0
        });
      }

      // Grandmaster Gauntlet Challenge: Beat ALL 12 regions in a row without missing a question!
      list.push({
        id: 'flawless_all_12_streak',
        cat: 'challenge',
        icon: '🏆',
        title: 'Grandmaster Flawless Gauntlet (1 → 12)',
        desc: 'Beat ALL 12 realms in a row (Realm 1 through Realm 12) without missing a single question!',
        target: 12,
        rewardCoins: 10000,
        rewardChests: 25,
        metric: () => Math.max(state.flawlessGauntletBest || 0, state.flawlessGauntletCurrent || 0)
      });

      return list;
    }

    function evaluateAchievements(silent = false) {
      if (!Array.isArray(state.unlockedAchievements)) state.unlockedAchievements = [];
      if (!Array.isArray(state.flawlessRealms)) state.flawlessRealms = [];
      const catalog = getAchievementCatalog();
      let newlyUnlocked = 0;

      for (const ach of catalog) {
        if (state.unlockedAchievements.includes(ach.id)) continue;
        const val = Number(ach.metric() || 0);
        if (val >= ach.target) {
          state.unlockedAchievements.push(ach.id);
          state.coins = (state.coins || 0) + (ach.rewardCoins || 0);
          state.chests = (state.chests || 0) + (ach.rewardChests || 0);
          newlyUnlocked++;
          if (!silent) {
            audio.playLevelUp();
            toast(`🏅 Achievement: ${ach.title}! (+${ach.rewardCoins} 🪙)`, window.innerWidth * 0.5, 105 + newlyUnlocked * 28, '#fde047');
          }
        }
      }

      const hudAch = document.getElementById('hud-ach-count');
      if (hudAch) hudAch.textContent = `${state.unlockedAchievements.length}/${catalog.length}`;
      return newlyUnlocked;
    }

    let currentAchFilter = 'all';
    function setAchievementsFilter(f) {
      currentAchFilter = f;
      ['all', 'milestone', 'challenge'].forEach(k => {
        const btn = document.getElementById(`ach-tab-${k}`);
        if (btn) {
          btn.className = k === f
            ? 'px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-extrabold text-[11px]'
            : 'px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-[11px]';
        }
      });
      renderAchievementsModal();
    }

    function renderAchievementsModal() {
      evaluateAchievements(true);
      const catalog = getAchievementCatalog();
      const unlockedSet = new Set(state.unlockedAchievements || []);
      const subEl = document.getElementById('ach-summary-sub');
      if (subEl) {
        subEl.textContent = `Unlocked ${unlockedSet.size} of ${catalog.length} achievements • Earn bonus Coins & Loot Chests!`;
      }
      const gPill = document.getElementById('ach-gauntlet-pill');
      if (gPill) {
        const curG = state.flawlessGauntletCurrent || 0;
        const bestG = state.flawlessGauntletBest || 0;
        gPill.textContent = `Flawless Gauntlet: ${curG}/12 (Best: ${bestG}/12)`;
      }

      const filtered = catalog.filter(a => currentAchFilter === 'all' || a.cat === currentAchFilter);
      const grid = document.getElementById('achievements-grid');
      if (!grid) return;

      grid.innerHTML = filtered.map(ach => {
        const done = unlockedSet.has(ach.id);
        const curVal = Math.min(ach.target, Number(ach.metric() || 0));
        const pct = Math.min(100, Math.round((curVal / ach.target) * 100));
        return `
          <div class="p-3 rounded-xl border-2 ${done ? 'bg-emerald-950/50 border-emerald-400' : 'bg-slate-950/85 border-slate-800'} flex flex-col justify-between gap-1.5">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <span class="text-xl shrink-0">${ach.icon}</span>
                <div class="min-w-0">
                  <div class="font-extrabold text-white truncate">${ach.title}</div>
                  <div class="text-[11px] text-slate-300 leading-snug">${ach.desc}</div>
                </div>
              </div>
              <span class="text-[10px] font-mono-tech font-extrabold px-2 py-0.5 rounded shrink-0 ${done ? 'bg-emerald-400 text-slate-950' : 'bg-slate-800 text-amber-300'}">
                ${done ? '✓ DONE' : `+${ach.rewardCoins}🪙 +${ach.rewardChests}🧰`}
              </span>
            </div>
            <div class="space-y-0.5">
              <div class="flex justify-between text-[10px] font-mono-tech text-slate-400">
                <span>${ach.cat === 'challenge' ? 'Challenge' : 'Milestone'}</span>
                <span>${curVal.toLocaleString()} / ${ach.target.toLocaleString()} (${pct}%)</span>
              </div>
              <div class="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div class="h-full ${done ? 'bg-emerald-400' : 'bg-amber-400'}" style="width:${pct}%"></div>
              </div>
            </div>
          </div>`;
      }).join('');
    }

    /* ==================== UNIT STUDY REVIEW & PRINTABLE EQUATION SHEET ==================== */
    let currentUnitReviewTab = 'review';
    let currentUnitReviewLang = 'en';

    function setUnitReviewTab(tab) {
      currentUnitReviewTab = tab;
      const rBtn = document.getElementById('rev-tab-review');
      const eBtn = document.getElementById('rev-tab-equations');
      if (rBtn) rBtn.className = tab === 'review' ? 'px-2.5 py-1 rounded-lg bg-indigo-500 text-white font-extrabold text-[11px]' : 'px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-[11px]';
      if (eBtn) eBtn.className = tab === 'equations' ? 'px-2.5 py-1 rounded-lg bg-indigo-500 text-white font-extrabold text-[11px]' : 'px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-[11px]';
      renderUnitReviewPanel();
    }

    function setUnitReviewLang(lang) {
      currentUnitReviewLang = lang;
      const enBtn = document.getElementById('rev-lang-en');
      const esBtn = document.getElementById('rev-lang-es');
      if (enBtn) enBtn.className = lang === 'en' ? 'px-2 py-1 rounded-lg bg-emerald-400 text-slate-950 font-extrabold text-[10px]' : 'px-2 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-[10px]';
      if (esBtn) esBtn.className = lang === 'es' ? 'px-2 py-1 rounded-lg bg-emerald-400 text-slate-950 font-extrabold text-[10px]' : 'px-2 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-[10px]';
      renderUnitReviewPanel();
    }

    function formatPhysicsMathHtml(rawStr) {
      let s = String(rawStr || '');
      if (!s) return '';

      // 1. Render any explicit $...$ LaTeX blocks with KaTeX if loaded, else clean HTML fallback
      if (s.includes('$')) {
        s = s.replace(/\$([^$]+)\$/g, (_, tex) => {
          if (window.katex && typeof window.katex.renderToString === 'function') {
            try {
              return window.katex.renderToString(tex.trim(), { throwOnError: false });
            } catch (_) {}
          }
          return tex
            .replace(/\\text\{([^}]+)\}/g, '$1')
            .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '<span class="inline-block align-middle text-center mx-0.5"><span class="block border-b border-current px-1 leading-tight">$1</span><span class="block px-1 leading-tight">$2</span></span>')
            .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
            .replace(/\\Delta/g, 'Δ')
            .replace(/\\theta/g, 'θ')
            .replace(/\\pi/g, 'π')
            .replace(/\\times/g, '×')
            .replace(/\\approx/g, '≈')
            .replace(/\\le/g, '≤')
            .replace(/\\ge/g, '≥')
            .replace(/\\ne/g, '≠')
            .replace(/\\to/g, '→')
            .replace(/\\rightarrow/g, '→')
            .replace(/\\Rightarrow/g, '⇒')
            .replace(/\\implies/g, '⇒')
            .replace(/\\vec\{([^}]+)\}/g, '$1')
            .replace(/\\phi/g, 'φ')
            .replace(/\\mu/g, 'μ')
            .replace(/\\Omega/g, 'Ω')
            .replace(/\\lambda/g, 'λ')
            .replace(/\\hbar/g, 'ℏ')
            .replace(/\\infty/g, '∞')
            .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>')
            .replace(/_\{([^}]+)\}/g, '<sub>$1</sub>');
        });
      }

      // 2. Convert plain formula subscripts (e.g., v_avg, d_total, t_total, v_f, v_i, x_f, x_i, F_net, PE_g, KE_max, R_eq, T_pend, a_c, F_c, F_g, F_N, μ_k, μ_s, d_o, d_i, h_o, h_i, n₁, θ₁)
      //    while avoiding HTML tags (<...>) and KaTeX markup
      const parts = s.split(/(<[^>]+>)/g);
      s = parts.map(part => {
        if (!part || part.startsWith('<')) return part;
        return part
          .replace(/([A-Za-zΔθμφλΩ])_\{([^}]+)\}/g, '$1<sub>$2</sub>')
          .replace(/([A-Za-zΔθμφλΩ])_([A-Za-z0-9,∥]+)/g, '$1<sub>$2</sub>')
          .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>');
      }).join('');

      return s;
    }

    function renderUnitReviewPanel() {
      const body = document.getElementById('unit-review-body');
      if (!body) return;
      const unitNum = state.activeRealm || 1;
      const guide = (typeof UNIT_STUDY_GUIDES !== 'undefined') ? UNIT_STUDY_GUIDES[unitNum] : null;
      const lang = currentUnitReviewLang;

      if (!guide || !guide[lang]) {
        const rm = REALMS[unitNum - 1] || { unit: unitNum, title: `Unit ${unitNum}` };
        body.innerHTML = `
          <div class="text-slate-300 font-bold">
            ${lang === 'es'
              ? `📘 Guía de Estudio y Hoja de Ecuaciones de la Unidad ${unitNum} (${rm.titleEs || rm.title}).`
              : `📘 Unit ${unitNum} (${rm.title}) Study Review & Equation Sheet.`}
          </div>`;
        return;
      }

      const data = guide[lang];

      if (currentUnitReviewTab === 'equations') {
        body.innerHTML = `
          <div class="flex items-center justify-between border-b border-slate-800 pb-1.5">
            <div>
              <div class="font-extrabold text-amber-300">${data.title} — ${lang === 'es' ? 'Hoja de Ecuaciones' : 'Equation Sheet'}</div>
              <div class="text-[10px] text-slate-400">${guide.teks}</div>
            </div>
          </div>
          <div class="space-y-1.5">
            ${data.equations.map(eq => `
              <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-2.5">
                <div class="text-[11px] font-bold text-cyan-300">${formatPhysicsMathHtml(eq.name)}</div>
                <div class="text-sm font-bold text-white mt-0.5 tracking-wide" style="font-family: 'Times New Roman', Georgia, serif;">${formatPhysicsMathHtml(eq.formula)}</div>
                <div class="text-[10px] text-slate-400 mt-0.5">${formatPhysicsMathHtml(eq.vars)}</div>
              </div>
            `).join('')}
          </div>`;
      } else {
        const solvedList = Array.isArray(data.solvedExamples) ? data.solvedExamples : [];
        const practiceList = Array.isArray(data.practiceProblems) ? data.practiceProblems : [];

        const sectionsHtml = data.sections.map(sec => `
          <div class="bg-slate-900/85 border border-slate-800 rounded-xl p-2.5 space-y-1">
            <div class="font-extrabold text-indigo-300 text-xs">${formatPhysicsMathHtml(sec.heading)}</div>
            <ul class="list-disc pl-4 space-y-1 text-[11px] text-slate-200 leading-relaxed">
              ${sec.bullets.map(b => `<li>${formatPhysicsMathHtml(b)}</li>`).join('')}
            </ul>
            ${sec.example ? `<div class="mt-1.5 p-2 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-[11px] text-emerald-100">${formatPhysicsMathHtml(sec.example)}</div>` : ''}
          </div>
        `).join('');

        const solvedHtml = solvedList.length ? `
          <div class="bg-emerald-950/35 border border-emerald-500/40 rounded-xl p-2.5 space-y-2">
            <div class="font-extrabold text-emerald-300 text-xs">
              ${lang === 'es' ? '✅ Problemas de Práctica Resueltos' : '✅ Solved Practice Problems (Step-by-Step)'}
            </div>
            ${solvedList.map(ex => `
              <div class="bg-slate-950/80 border border-emerald-500/25 rounded-lg p-2 space-y-1 text-[11px]">
                <div class="text-slate-100">${formatPhysicsMathHtml(ex.problem)}</div>
                <div class="text-emerald-200 border-t border-slate-800 pt-1">
                  <strong>${lang === 'es' ? 'Solución:' : 'Solution:'}</strong> ${formatPhysicsMathHtml(ex.solution)}
                </div>
              </div>
            `).join('')}
          </div>` : '';

        const practiceHtml = practiceList.length ? `
          <div class="bg-amber-950/25 border border-amber-500/40 rounded-xl p-2.5 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="font-extrabold text-amber-300 text-xs">
                ${lang === 'es' ? '✍️ Problemas de Práctica (Inténtalo Tú)' : '✍️ Practice Problems (Try It Yourself)'}
              </span>
              <button type="button" onclick="const el=document.getElementById('rev-practice-key'); if(el) el.classList.toggle('hidden');"
                class="px-2 py-0.5 rounded bg-amber-400/20 hover:bg-amber-400/30 border border-amber-400/50 text-amber-200 font-bold text-[10px]">
                ${lang === 'es' ? 'Mostrar / Ocultar Respuestas' : 'Show / Hide Answers'}
              </button>
            </div>
            <ol class="list-decimal pl-4 space-y-1.5 text-[11px] text-slate-200">
              ${practiceList.map(pr => `<li>${formatPhysicsMathHtml(pr.q)}</li>`).join('')}
            </ol>
            <div id="rev-practice-key" class="hidden border-t border-amber-500/30 pt-1.5 space-y-1 text-[11px] text-amber-200">
              <div class="font-extrabold text-[10px] uppercase tracking-wider text-amber-300">
                ${lang === 'es' ? 'Clave de Respuestas:' : 'Answer Key:'}
              </div>
              ${practiceList.map((pr, idx) => `<div><strong>${idx + 1}.</strong> ${formatPhysicsMathHtml(pr.ans)}</div>`).join('')}
            </div>
          </div>` : '';

        body.innerHTML = `
          <div class="border-b border-slate-800 pb-1.5">
            <div class="font-extrabold text-emerald-300">${formatPhysicsMathHtml(data.title)}</div>
            <div class="text-[10px] text-slate-400">${formatPhysicsMathHtml(data.subtitle)} • ${guide.teks}</div>
          </div>
          ${sectionsHtml}
          ${solvedHtml}
          ${practiceHtml}
        `;
      }
    }

    function printCurrentUnitSheet() {
      const unitNum = state.activeRealm || 1;
      const guide = (typeof UNIT_STUDY_GUIDES !== 'undefined') ? UNIT_STUDY_GUIDES[unitNum] : null;
      const lang = currentUnitReviewLang;
      if (!guide || !guide[lang]) {
        alert(lang === 'es'
          ? 'La hoja imprimible para esta unidad estará disponible pronto.'
          : 'Printable sheet for this unit is coming soon.');
        return;
      }
      const data = guide[lang];
      const isEqOnly = currentUnitReviewTab === 'equations';
      const formatPrintMath = (str) => String(str || '')
        .replace(/\$([^$]+)\$/g, (_, m) => `<strong><em>${m
          .replace(/\\text\{([^}]+)\}/g, '$1')
          .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1)/($2)')
          .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
          .replace(/\\Delta/g, 'Δ')
          .replace(/\\theta/g, 'θ')
          .replace(/\\pi/g, 'π')
          .replace(/\\times/g, '×')
          .replace(/\\approx/g, '≈')
          .replace(/\\le/g, '≤')
          .replace(/\\ge/g, '≥')
          .replace(/\\ne/g, '≠')
          .replace(/\\to/g, '→')
          .replace(/\\rightarrow/g, '→')
          .replace(/\\Rightarrow/g, '⇒')
          .replace(/\\implies/g, '⇒')
          .replace(/\\vec\{([^}]+)\}/g, '$1')
          .replace(/\\phi/g, 'φ')
          .replace(/\\mu/g, 'μ')
          .replace(/\\Omega/g, 'Ω')
          .replace(/\\lambda/g, 'λ')
          .replace(/\\hbar/g, 'ℏ')
          .replace(/\\infty/g, '∞')
          .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>')
          .replace(/_\{([^}]+)\}/g, '<sub>$1</sub>')}</em></strong>`);

      const win = window.open('', '_blank', 'width=920,height=980');
      if (!win) return;

      const eqTableHtml = `
        <h2>${lang === 'es' ? '📐 Hoja de Ecuaciones y Constantes' : '📐 Official Unit Equation & Reference Sheet'}</h2>
        <table>
          <thead>
            <tr>
              <th style="width:28%">${lang === 'es' ? 'Concepto' : 'Concept'}</th>
              <th style="width:36%">${lang === 'es' ? 'Ecuación' : 'Formula'}</th>
              <th style="width:36%">${lang === 'es' ? 'Variables y Unidades' : 'Variables & Units'}</th>
            </tr>
          </thead>
          <tbody>
            ${data.equations.map(eq => `
              <tr>
                <td><strong>${eq.name}</strong></td>
                <td class="formula">${eq.formula.replace(/([A-Za-zΔθμφλΩ])_([A-Za-z0-9,∥]+)/g, "$1<sub>$2</sub>")}</td>
                <td>${eq.vars.replace(/([A-Za-zΔθμφλΩ])_([A-Za-z0-9,∥]+)/g, "$1<sub>$2</sub>")}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>`;

      const solvedList = Array.isArray(data.solvedExamples) ? data.solvedExamples : [];
      const practiceList = Array.isArray(data.practiceProblems) ? data.practiceProblems : [];

      const reviewSectionsHtml = isEqOnly ? '' : `
        <h2>${lang === 'es' ? '📖 Guía de Estudio Completa' : '📖 Comprehensive Unit Study Guide'}</h2>
        ${data.sections.map(sec => `
          <div class="sec-box">
            <h3>${sec.heading}</h3>
            <ul>
              ${sec.bullets.map(b => `<li>${formatPrintMath(b)}</li>`).join('')}
            </ul>
            ${sec.example ? `<div class="ex-box">${formatPrintMath(sec.example)}</div>` : ''}
          </div>
        `).join('')}

        ${solvedList.length ? `
          <h2>${lang === 'es' ? '✅ Problemas de Práctica Resueltos (Paso a Paso)' : '✅ Solved Practice Problems (Step-by-Step)'}</h2>
          ${solvedList.map(ex => `
            <div class="ex-box" style="margin-bottom:8px;">
              <div>${formatPrintMath(ex.problem)}</div>
              <div style="margin-top:4px;"><strong>${lang === 'es' ? 'Solución:' : 'Solution:'}</strong> ${formatPrintMath(ex.solution)}</div>
            </div>
          `).join('')}
        ` : ''}

        ${practiceList.length ? `
          <h2>${lang === 'es' ? '✍️ Problemas de Práctica' : '✍️ Practice Problems'}</h2>
          <div class="sec-box">
            <ol style="margin:0;padding-left:20px;font-size:10pt;">
              ${practiceList.map(pr => `<li style="margin-bottom:8px;">${formatPrintMath(pr.q)}<div style="margin-top:6px;border-bottom:1px dashed #94a3b8;height:14px;"></div></li>`).join('')}
            </ol>
            <div style="margin-top:10px;padding-top:6px;border-top:1px solid #cbd5e1;font-size:9pt;color:#334155;">
              <strong>${lang === 'es' ? 'Clave de Respuestas:' : 'Answer Key:'}</strong>
              ${practiceList.map((pr, i) => `(${i + 1}) ${formatPrintMath(pr.ans)}`).join(' &nbsp;|&nbsp; ')}
            </div>
          </div>
        ` : ''}
      `;

      win.document.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>${data.title} — KleinLessons Physics</title>
  <style>
    @page { size: letter; margin: 0.55in; }
    body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; line-height: 1.45; margin: 0; padding: 18px; }
    .header { border-bottom: 3px solid #0f172a; padding-bottom: 10px; margin-bottom: 14px; display: flex; justify-content: space-between; align-items: flex-end; }
    .header h1 { font-size: 18pt; margin: 0 0 4px 0; color: #0f172a; }
    .header .sub { font-size: 10pt; color: #334155; }
    .badge { font-size: 9pt; font-weight: bold; border: 1.5px solid #0f172a; padding: 4px 8px; border-radius: 6px; }
    h2 { font-size: 13pt; margin: 16px 0 8px 0; color: #1e3a8a; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 3px; }
    h3 { font-size: 11pt; margin: 0 0 6px 0; color: #0f172a; }
    .sec-box { border: 1px solid #cbd5e1; border-radius: 8px; padding: 10px 12px; margin-bottom: 10px; page-break-inside: avoid; }
    ul { margin: 0; padding-left: 18px; font-size: 10pt; }
    li { margin-bottom: 4px; }
    .ex-box { margin-top: 8px; background: #f0fdf4; border-left: 4px solid #16a34a; padding: 6px 10px; font-size: 9.5pt; page-break-inside: avoid; }
    table { width: 100%; border-collapse: collapse; font-size: 9.5pt; margin-bottom: 14px; }
    th, td { border: 1px solid #94a3b8; padding: 6px 8px; text-align: left; }
    th { background: #e2e8f0; font-weight: bold; }
    .formula { font-family: 'Times New Roman', Georgia, serif; font-size: 11pt; font-weight: bold; color: #0f172a; }
    @media print { .no-print { display: none; } body { padding: 0; } }
  </style>
</head>
<body>
  <div class="no-print" style="background:#fef3c7;border:1px solid #f59e0b;padding:8px 12px;border-radius:8px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;">
    <span><strong>KleinLessons Physics Quest</strong> — ${lang === 'es' ? 'Vista de Impresión' : 'Print-Ready Study Sheet'}</span>
    <button onclick="window.print()" style="padding:6px 14px;font-weight:bold;cursor:pointer;">🖨️ Print / Save PDF</button>
  </div>
  <div class="header">
    <div>
      <h1>${data.title}</h1>
      <div class="sub">${data.subtitle}</div>
    </div>
    <div class="badge">${guide.teks}</div>
  </div>
  ${reviewSectionsHtml}
  ${eqTableHtml}
</body>
</html>`);
      win.document.close();
    }

    /* ==================== 9. COMPACT DROPDOWN SOUNDTRACK SHOP, SLOT CHESTS & SUBMENU WARDROBE ==================== */
    function openModal(id) {
      if (id === 'leaderboard-modal') {
        loadLeaderboard();
      }
      if (id === 'stats-modal') {
        renderPlayerStatsModal();
      }
      if (id === 'achievements-modal') {
        renderAchievementsModal();
      }
      if (id === 'shop-modal') renderShop();
      if (id === 'armory-modal') {
        setArmoryTab(currentArmoryTab);
      }
      if (id === 'music-modal' && typeof soundtrackEngine !== 'undefined') {
        soundtrackEngine.updateUI();
      }
      if (id === 'quickview-modal') {
        selectQuickViewItem(quickViewState.slot, quickViewState.itemId);
      }
      if (id === 'settings-modal') {
        const lbeCb = document.getElementById('setting-lasting-boss-effects');
        if (lbeCb) lbeCb.checked = Boolean(state.lastingBossEffects);
        const cb = document.getElementById('setting-auto-equip-chests');
        if (cb) cb.checked = Boolean(state.autoEquipChests);
        const petMusCb = document.getElementById('setting-auto-pet-music');
        if (petMusCb) petMusCb.checked = state.autoPlayPetRoomMusic !== false;
        const mPct = Math.round((typeof soundtrackEngine !== 'undefined' ? soundtrackEngine.volume : 0.35) * 100);
        const sPct = Math.round((audio.sfxVolume ?? 1) * 100);
        const mSl = document.getElementById('settings-music-vol-slider');
        const mLb = document.getElementById('settings-music-vol-label');
        const sSl = document.getElementById('settings-sfx-vol-slider');
        const sLb = document.getElementById('settings-sfx-vol-label');
        if (mSl) mSl.value = String(mPct);
        if (mLb) mLb.textContent = mPct + '%';
        if (sSl) sSl.value = String(sPct);
        if (sLb) sLb.textContent = sPct + '%';
      }
      if (id === 'cheat-modal') {
        document.getElementById('cheat-feedback').classList.add('hidden');
        setTimeout(() => document.getElementById('cheat-code-input').focus(), 40);
      }
      if (id === 'realms-modal') renderRealms();
      if (id === 'loot-modal') {
        const lootCb = document.getElementById('loot-auto-equip-toggle');
        if (lootCb) lootCb.checked = Boolean(state.autoEquipChests);
        renderLootModalChestOptions();
        document.getElementById('chest-reward-banner').classList.add('hidden');
        document.getElementById('chest-slot-window').classList.add('hidden');
        resetChestVisual(false);
      }
      document.getElementById(id).classList.remove('hidden');
    }
    function closeModal(id) { document.getElementById(id).classList.add('hidden'); }

    function playRarityFanfare(rarity = 'Common') {
      const freqs = rarity === 'Mythic' ? [523, 659, 784, 1046, 1318, 1568]
                  : rarity === 'Legendary' ? [523, 659, 784, 1046, 1318]
                  : rarity === 'Epic' ? [440, 554, 659, 880]
                  : rarity === 'Rare' ? [392, 494, 587]
                  : [330, 392];
      freqs.forEach((f, idx) => audio.tone(f, 'triangle', 0.18, idx * 0.065, 0.16));
    }

    function playSlotTick(speedRatio = 1) {
      const freq = 620 + (1 - speedRatio) * 420;
      audio.tone(freq, 'triangle', 0.028, 0, 0.15);
    }

    function toggleLastingBossEffects(val) {
      state.lastingBossEffects = Boolean(val);
      saveQuest();
      if (!state.lastingBossEffects && typeof bossArrivalState !== 'undefined') {
        const elapsed = performance.now() - (bossArrivalState.startTime || 0);
        if (elapsed >= bossArrivalState.durationMs) {
          bossArrivalState.active = false;
          const cv = document.getElementById('boss-arrival-canvas');
          if (cv) cv.classList.add('hidden');
        }
      }
    }

    function toggleAutoPlayPetRoomMusic(val) {
      state.autoPlayPetRoomMusic = Boolean(val);
      saveQuest();
      if (typeof soundtrackEngine !== 'undefined') soundtrackEngine.syncTrack(true);
    }

    function setMusicVolumeFromUI(pctVal) {
      const pct = Math.max(0, Math.min(100, Number(pctVal) || 0));
      if (typeof soundtrackEngine !== 'undefined') soundtrackEngine.setVolume(pct / 100);
      ['music-vol-slider', 'settings-music-vol-slider'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = String(pct);
      });
      ['music-vol-label', 'settings-music-vol-label'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = pct + '%';
      });
    }

    function setSfxVolumeFromUI(pctVal) {
      const pct = Math.max(0, Math.min(100, Number(pctVal) || 0));
      audio.sfxVolume = pct / 100;
      ['sfx-vol-slider', 'settings-sfx-vol-slider'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = String(pct);
      });
      ['sfx-vol-label', 'settings-sfx-vol-label'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = pct + '%';
      });
    }

    function rollTierTargetRarity(tierId) {
      const r = Math.random() * 100;
      if (tierId === 'legendary') return r < 10 ? 'Legendary' : r < 70 ? 'Epic' : 'Rare';
      if (tierId === 'ultra')     return r < 1  ? 'Legendary' : r < 46 ? 'Epic' : 'Rare';
      if (tierId === 'epic')      return r < 0.1? 'Legendary' : r < 35.1 ? 'Epic' : 'Rare';
      if (tierId === 'rare')      return r < 45 ? 'Rare' : 'Common';
      return 'Common';
    }

    // Seasonal Christmas Chest Rarity Odds: Mythic = 0.5%, Legendary = 5%, Epic = 24.5%, Rare = 45%, Common = 25%
    function rollSeasonalTargetRarity() {
      const r = Math.random() * 100;
      if (r < 0.5) return 'Mythic';
      if (r < 5.5) return 'Legendary';
      if (r < 30.0) return 'Epic';
      if (r < 75.0) return 'Rare';
      return 'Common';
    }

    function getChestTypeCatalog() {
      const list = [
        { key: 'unified', name: '🧰 Relic & Metal Armory Chest (Drop)', cost: 0, palette: null }
      ];
      if (typeof SEASONAL_CHEST_DEF !== 'undefined') {
        list.push({
          key: 'seasonal_christmas',
          name: `🎄 ${SEASONAL_CHEST_DEF.name}`,
          cost: SEASONAL_CHEST_DEF.cost,
          palette: SEASONAL_CHEST_DEF.palette
        });
      }
      (typeof RELIC_CHEST_TIERS !== 'undefined' ? RELIC_CHEST_TIERS : []).forEach(rt => {
        list.push({ key: `relic_${rt.id}`, tierId: rt.id, kind: 'relic', name: `${rt.icon} ${rt.name}`, cost: rt.cost, palette: rt.palette });
      });
      (typeof PET_CHEST_TIERS !== 'undefined' ? PET_CHEST_TIERS : []).forEach(ct => {
        list.push({ key: `pet_${ct.id}`, tierId: ct.id, kind: 'pet', name: `${ct.icon} ${ct.name}`, cost: ct.cost, palette: ct.palette });
      });
      return list;
    }

    function ensureChestInventory() {
      if (!state.chestInventory || typeof state.chestInventory !== 'object') {
        state.chestInventory = {};
      }
      state.chestInventory.unified = Math.max(0, Math.floor(Number(state.chests) || 0));
      return state.chestInventory;
    }

    function getTotalStoredChests() {
      const inv = ensureChestInventory();
      let sum = 0;
      for (const k of Object.keys(inv)) {
        sum += Math.max(0, Math.floor(Number(inv[k]) || 0));
      }
      return sum;
    }

    function getStoredChestCountByKey(key) {
      const inv = ensureChestInventory();
      return Math.max(0, Math.floor(Number(inv[key]) || 0));
    }

    function setStoredChestCountByKey(key, val) {
      const clean = Math.max(0, Math.floor(Number(val) || 0));
      const inv = ensureChestInventory();
      inv[key] = clean;
      if (key === 'unified') {
        state.chests = clean;
      }
      const total = getTotalStoredChests();
      const hudCount = document.getElementById('hud-chest-count');
      if (hudCount) hudCount.textContent = total.toLocaleString();
      if (key === (window._selectedLootChestKey || 'unified')) {
        const modalNum = document.getElementById('modal-chest-num');
        if (modalNum) modalNum.textContent = clean.toLocaleString();
      }
    }

    function setChestCount(val) {
      setStoredChestCountByKey('unified', val);
      updateLootOpenBtnLabel();
    }

    function rollSingleItemForChestKey(key) {
      if (key === 'seasonal_christmas') {
        const pool = getSeasonalChestPool();
        const targetRarity = rollSeasonalTargetRarity();
        const matching = pool.filter(it => it.rarity === targetRarity);
        const subPool = matching.length ? matching : pool;
        return { item: subPool[Math.floor(Math.random() * subPool.length)], displayPool: pool };
      }
      if (key.startsWith('relic_')) {
        const tierId = key.slice('relic_'.length);
        const targetRarity = rollTierTargetRarity(tierId);
        const allRelics = getUnifiedChestPool().filter(it => it.slot !== 'pet');
        const matching = allRelics.filter(it => it.rarity === targetRarity);
        const subPool = matching.length ? matching : allRelics;
        return { item: subPool[Math.floor(Math.random() * subPool.length)], displayPool: allRelics };
      }
      if (key.startsWith('pet_')) {
        const tierId = key.slice('pet_'.length);
        const targetRarity = rollTierTargetRarity(tierId);
        const allPets = (COSMETIC_CATALOG.pets || []).filter(p => p.id !== 'none' && !p.seasonal).map(p => ({ ...p, slot: 'pet' }));
        const matching = allPets.filter(p => p.rarity === targetRarity);
        const subPool = matching.length ? matching : allPets;
        return { item: subPool[Math.floor(Math.random() * subPool.length)], displayPool: allPets };
      }
      const allUnified = getUnifiedChestPool();
      return { item: rollUnifiedChestItem(), displayPool: allUnified };
    }

    function formatBatchRaritySummary(headerText, winners, newSet) {
      const rarityBuckets = { Mythic: [], Legendary: [], Epic: [], Rare: [], Common: [] };
      winners.forEach(w => {
        const r = w.rarity || 'Common';
        if (!rarityBuckets[r]) rarityBuckets[r] = [];
        rarityBuckets[r].push(w);
      });
      const badgeCols = {
        Mythic: 'text-rose-300',
        Legendary: 'text-amber-300',
        Epic: 'text-purple-300',
        Rare: 'text-sky-300',
        Common: 'text-slate-300'
      };
      const rowsHtml = ['Mythic', 'Legendary', 'Epic', 'Rare', 'Common'].map(rar => {
        const list = rarityBuckets[rar];
        if (!list || !list.length) return '';
        const newCount = list.filter(x => newSet.has(`${x.slot}:${x.id}`)).length;
        const uniqueNames = Array.from(new Set(list.map(x => x.name))).slice(0, 6).join(', ');
        return `<div class="text-[11px] mb-1">
          <strong class="${badgeCols[rar]}">${rar} (${list.length}x${newCount ? ` • ${newCount} NEW` : ''}):</strong>
          <span class="text-slate-200">${uniqueNames}${list.length > 6 ? '...' : ''}</span>
        </div>`;
      }).join('');
      return `<div class="font-extrabold text-amber-300 mb-1">${headerText}</div>${rowsHtml}`;
    }

    function snapshotUnlockedKeys() {
      const w = state.wardrobe || {};
      const keys = new Set();
      (w.unlockedOutfits || []).forEach(id => keys.add(`outfit:${id}`));
      (w.unlockedTops || []).forEach(id => keys.add(`top:${id}`));
      (w.unlockedBottoms || []).forEach(id => keys.add(`bottom:${id}`));
      (w.unlockedHelmets || []).forEach(id => keys.add(`helmet:${id}`));
      (w.unlockedWeapons || []).forEach(id => keys.add(`weapon:${id}`));
      (w.unlockedMaterials || []).forEach(id => keys.add(`material:${id}`));
      (w.unlockedHairs || []).forEach(id => keys.add(`hair:${id}`));
      (w.unlockedFaces || []).forEach(id => keys.add(`face:${id}`));
      (w.unlockedAccessories || []).forEach(id => keys.add(`accessory:${id}`));
      (state.cosmetics?.unlockedPets || []).forEach(id => keys.add(`pet:${id}`));
      return keys;
    }

    let isOpeningShopChest = false;
    function spinShopSlotReel(winner, pool, chestPalette, onComplete) {
      const sec = document.getElementById('shop-slot-section');
      const slotWin = document.getElementById('shop-slot-window');
      const banner = document.getElementById('shop-reward-banner');
      if (!sec || !slotWin || !banner) {
        if (onComplete) onComplete();
        return;
      }
      isOpeningShopChest = true;
      sec.classList.remove('hidden');
      banner.classList.add('hidden');
      slotWin.style.height = '96px';
      slotWin.innerHTML = `
        <div class="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 bg-amber-400 z-20 shadow-[0_0_12px_#facc15]"></div>
        <div class="absolute top-0 left-1/2 -translate-x-1/2 text-[10px] text-amber-300 font-extrabold z-20 leading-none">▼</div>
        <div class="absolute bottom-0 left-1/2 -translate-x-1/2 text-[10px] text-amber-300 font-extrabold z-20 leading-none">▲</div>
        <div class="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-slate-950 to-transparent z-10"></div>
        <div class="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-slate-950 to-transparent z-10"></div>
      `;

      const { rowWrap, track, WIN_INDEX, TILE_WIDTH } = buildReelRowElement(winner, pool, 92, 96);
      slotWin.appendChild(rowWrap);

      const windowWidth = slotWin.getBoundingClientRect().width || 440;
      const targetOffset = (WIN_INDEX * TILE_WIDTH) + (TILE_WIDTH / 2) - (windowWidth / 2);
      const durationMs = 520;
      const startTime = performance.now();
      let lastTickIdx = Math.floor((windowWidth / 2) / TILE_WIDTH);
      let finalized = false;

      let animShake = 11;
      let animOpen = 0;
      const animateShopChestPreview = () => {
        if (finalized && animOpen >= 0.98) return;
        animShake *= 0.82;
        if (finalized) animOpen += (1 - animOpen) * 0.25;
        renderShopChestCanvases(animOpen, animShake);
        requestAnimationFrame(animateShopChestPreview);
      };
      requestAnimationFrame(animateShopChestPreview);

      const finalize = () => {
        if (finalized) return;
        finalized = true;
        track.style.transform = `translateX(${-targetOffset}px)`;
        const msg = grantUnifiedChestItem(winner);
        playRarityFanfare(winner.rarity);
        banner.className = 'w-full px-3 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-200 font-bold text-xs text-center';
        banner.textContent = msg;
        banner.classList.remove('hidden');
        isOpeningShopChest = false;
        saveScores();
        refreshUI();
        renderShop();
        if (onComplete) onComplete();
      };

      setTimeout(finalize, durationMs + 50);
      const step = (now) => {
        if (finalized) return;
        const progress = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3.2);
        const currentX = eased * targetOffset;
        track.style.transform = `translateX(${-currentX}px)`;
        const idx = Math.floor((currentX + windowWidth / 2) / TILE_WIDTH);
        if (idx > lastTickIdx) {
          lastTickIdx = idx;
          playSlotTick(1 - progress);
        }
        if (progress < 1) requestAnimationFrame(step);
        else finalize();
      };
      requestAnimationFrame(step);
    }

    function fastBatchOpenInShop(chestKey, qty, chestLabel, chestPalette) {
      if (isOpeningShopChest) return;
      isOpeningShopChest = true;

      const beforeSet = snapshotUnlockedKeys();
      const winners = [];
      let samplePool = [];
      for (let i = 0; i < qty; i++) {
        const rolled = rollSingleItemForChestKey(chestKey);
        winners.push(rolled.item);
        if (i === 0) samplePool = rolled.displayPool;
      }

      if (qty === 1) {
        spinShopSlotReel(winners[0], samplePool, chestPalette);
        return;
      }

      // Ultra-fast visual preview strip + instant grant for X > 1
      const sec = document.getElementById('shop-slot-section');
      const slotWin = document.getElementById('shop-slot-window');
      const banner = document.getElementById('shop-reward-banner');
      sec.classList.remove('hidden');
      banner.classList.add('hidden');
      slotWin.style.height = '136px';
      slotWin.innerHTML = `<div class="absolute top-1 right-2 z-30 bg-slate-950/90 border border-amber-400 text-amber-300 font-mono-tech text-[10px] font-extrabold px-2 py-0.5 rounded">Opened ${qty.toLocaleString()}x!</div>`;

      const previewCount = Math.min(4, winners.length);
      const windowWidth = slotWin.getBoundingClientRect().width || 440;
      for (let p = 0; p < previewCount; p++) {
        const w = winners[winners.length - 1 - p];
        const rObj = buildReelRowElement(w, samplePool, 33, 114);
        const targetOffset = (rObj.WIN_INDEX * rObj.TILE_WIDTH) + (rObj.TILE_WIDTH / 2) - (windowWidth / 2);
        rObj.track.style.transform = `translateX(${-targetOffset}px)`;
        slotWin.appendChild(rObj.rowWrap);
      }

      const newlyUnlockedKeys = new Set();
      const rankOrder = { Common: 1, Rare: 2, Epic: 3, Legendary: 4, Mythic: 5 };
      let topRarity = 'Common';
      winners.forEach(w => {
        if ((rankOrder[w.rarity] || 1) > (rankOrder[topRarity] || 1)) topRarity = w.rarity;
        const k = `${w.slot}:${w.id}`;
        if (!beforeSet.has(k)) newlyUnlockedKeys.add(k);
        grantUnifiedChestItem(w);
      });

      renderShopChestCanvases(1, 8);
      playRarityFanfare(topRarity);
      banner.className = 'w-full px-3 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-200 font-bold text-xs text-left max-h-40 overflow-y-auto';
      banner.innerHTML = formatBatchRaritySummary(`⚡ Opened ${qty.toLocaleString()} × ${chestLabel}:`, winners, newlyUnlockedKeys);
      banner.classList.remove('hidden');
      isOpeningShopChest = false;
      saveScores();
      refreshUI();
      renderShop();
    }

    function renderShopChestCanvases(openProg = 0, shakeAmt = 0) {
      if (typeof drawStyledTreasureChest !== 'function') return;
      const relicTiers = typeof RELIC_CHEST_TIERS !== 'undefined' ? RELIC_CHEST_TIERS : [];
      const curRelic = relicTiers.find(c => c.id === window._shopSelectedRelicId) || relicTiers[0];
      const relicCv = document.getElementById('shop-relic-chest-canvas');
      if (relicCv && curRelic) drawStyledTreasureChest(relicCv.getContext('2d'), curRelic.palette, openProg, shakeAmt, 0.56);

      const petTiers = typeof PET_CHEST_TIERS !== 'undefined' ? PET_CHEST_TIERS : [];
      const curPet = petTiers.find(c => c.id === window._shopSelectedCrateId) || petTiers[0];
      const petCv = document.getElementById('shop-pet-chest-canvas');
      if (petCv && curPet) drawStyledTreasureChest(petCv.getContext('2d'), curPet.palette, openProg, shakeAmt, 0.56);

      const seasCv = document.getElementById('shop-seasonal-chest-canvas');
      if (seasCv && typeof SEASONAL_CHEST_DEF !== 'undefined') {
        drawStyledTreasureChest(seasCv.getContext('2d'), SEASONAL_CHEST_DEF.palette, openProg, shakeAmt, 0.58);
      }
    }

    function getShopQty(prefix) {
      const inp = document.getElementById(`shop-qty-${prefix}`);
      const val = inp ? Math.floor(Number(inp.value) || 1) : (window[`_shopQty_${prefix}`] || 1);
      const clean = Math.max(1, Math.min(10000, val));
      window[`_shopQty_${prefix}`] = clean;
      return clean;
    }

    function setShopQty(prefix, amount) {
      const clean = Math.max(1, Math.min(10000, Math.floor(Number(amount) || 1)));
      window[`_shopQty_${prefix}`] = clean;
      const inp = document.getElementById(`shop-qty-${prefix}`);
      if (inp) inp.value = String(clean);
      renderShop();
    }

    function buildShopQtyBarHtml(prefix, qty) {
      return `
        <div class="flex flex-wrap items-center gap-1 pt-0.5">
          <span class="text-[10px] font-bold text-slate-400 mr-0.5">Qty:</span>
          ${[1, 5, 10, 25, 100].map(n => `
            <button type="button" onclick="setShopQty('${prefix}', ${n})"
              class="px-1.5 py-0.5 rounded font-mono-tech text-[10px] font-extrabold ${qty === n ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'}">${n}</button>
          `).join('')}
          <input id="shop-qty-${prefix}" type="number" min="1" max="10000" value="${qty}"
            onchange="setShopQty('${prefix}', this.value)"
            class="w-16 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-center font-mono-tech font-bold text-[10px] text-white" />
        </div>`;
    }

    // Shop with Colored Chest Visuals, Purchase X & Fast Open X on ALL Chests
    function renderShop() {
      const tracks = (typeof SOUNDTRACK_PLAYLIST !== 'undefined' ? SOUNDTRACK_PLAYLIST : []).filter(t => t.id !== 'auto');
      const selId = tracks.some(t => t.id === window._shopSelectedTrackId) ? window._shopSelectedTrackId : (tracks[0]?.id || 'realm1');
      window._shopSelectedTrackId = selId;
      const unlocked = typeof soundtrackEngine !== 'undefined' && soundtrackEngine.isTrackUnlocked(selId);
      const isPlaying = typeof soundtrackEngine !== 'undefined' && soundtrackEngine.activeTrackId === selId;
      const trackCost = 150;
      const canAffordTrack = state.coins >= trackCost;

      const relicTiers = (typeof RELIC_CHEST_TIERS !== 'undefined' ? RELIC_CHEST_TIERS : []);
      const selRelicId = relicTiers.some(c => c.id === window._shopSelectedRelicId) ? window._shopSelectedRelicId : (relicTiers[0]?.id || 'basic');
      window._shopSelectedRelicId = selRelicId;
      const curRelic = relicTiers.find(c => c.id === selRelicId) || relicTiers[0];
      const relicUnlocked = !curRelic || (state.defeatedBossUnits || []).includes(curRelic.bossReq) || state.debugMode;
      const relicQty = window._shopQty_relic || 1;
      const relicTotalCost = curRelic ? curRelic.cost * relicQty : 0;
      const canAffordRelic = curRelic && state.coins >= relicTotalCost && !isOpeningShopChest;

      const crateTiers = (typeof PET_CHEST_TIERS !== 'undefined' ? PET_CHEST_TIERS : []);
      const selCrateId = crateTiers.some(c => c.id === window._shopSelectedCrateId) ? window._shopSelectedCrateId : (crateTiers[0]?.id || 'basic');
      window._shopSelectedCrateId = selCrateId;
      const curCrate = crateTiers.find(c => c.id === selCrateId) || crateTiers[0];
      const crateUnlocked = !curCrate || (state.defeatedBossUnits || []).includes(curCrate.bossReq) || state.debugMode;
      const petQty = window._shopQty_pet || 1;
      const petTotalCost = curCrate ? curCrate.cost * petQty : 0;
      const canAffordCrate = curCrate && state.coins >= petTotalCost && !isOpeningShopChest;

      const seas = typeof SEASONAL_CHEST_DEF !== 'undefined' ? SEASONAL_CHEST_DEF : null;
      const seasQty = window._shopQty_seasonal || 1;
      const seasTotalCost = seas ? seas.cost * seasQty : 0;
      const canAffordSeas = seas && state.coins >= seasTotalCost && !isOpeningShopChest;

      document.getElementById('shop-items-grid').innerHTML = `
        <!-- 1. Seasonal Christmas Chest (200 Coins • Mythic 0.5%, Legendary 5%) -->
        ${seas ? `
        <div class="bg-gradient-to-r from-red-950/70 via-slate-950 to-emerald-950/70 border-2 border-emerald-400/60 rounded-xl p-3 flex items-center gap-3">
          <canvas id="shop-seasonal-chest-canvas" width="96" height="72" class="rounded-xl bg-slate-900/90 border border-emerald-500/40 shrink-0"></canvas>
          <div class="flex-1 min-w-0 space-y-1.5">
            <div class="flex items-center justify-between gap-1">
              <span class="text-xs font-extrabold text-emerald-300">🎄 ${seas.name} (${seas.cost} 🪙 ea)</span>
              <span class="text-[10px] font-mono-tech text-rose-300">Mythic 0.5% • Leg 5%</span>
            </div>
            <div class="text-[10px] text-slate-300 leading-tight">Snowball Pet &amp; Weapon, Snowman Pet &amp; Suit, Santa Hat &amp; Suit, Christmas Balerion, Holly, Max &amp; Grinch Suit, Present Box Pet!</div>
            ${buildShopQtyBarHtml('seasonal', seasQty)}
            <div class="grid grid-cols-2 gap-1.5">
              <button onclick="purchaseChestsToInventory('seasonal_christmas', ${seas.cost}, 'seasonal', '${seas.name}')" ${!canAffordSeas ? 'disabled' : ''}
                class="rpg-btn py-1.5 px-2 rounded-xl font-extrabold text-[11px] ${canAffordSeas ? 'bg-slate-800 border-slate-950 text-emerald-300' : 'bg-slate-900 border-slate-950 text-slate-500 opacity-50 cursor-not-allowed'}">
                🛒 Buy ${seasQty} (${seasTotalCost.toLocaleString()} 🪙)
              </button>
              <button onclick="buyAndOpenSeasonalChest()" ${!canAffordSeas ? 'disabled' : ''}
                class="rpg-btn py-1.5 px-2 rounded-xl font-extrabold text-[11px] ${canAffordSeas ? 'bg-emerald-500 border-emerald-800 text-slate-950' : 'bg-slate-800 border-slate-950 text-slate-500 opacity-50 cursor-not-allowed'}">
                ⚡ Buy &amp; Open ${seasQty}
              </button>
            </div>
          </div>
        </div>` : ''}

        <!-- 2. Relic Armory Chests (5 Variations) -->
        ${curRelic ? `
        <div class="bg-slate-950 border ${curRelic.border} rounded-xl p-3 flex items-center gap-3">
          <canvas id="shop-relic-chest-canvas" width="96" height="72" class="rounded-xl bg-slate-900/90 border border-slate-800 shrink-0"></canvas>
          <div class="flex-1 min-w-0 space-y-1.5">
            <div class="flex items-center justify-between gap-1">
              <span class="text-xs font-extrabold text-purple-300">🧰 Relic Armory Chests</span>
              <span class="text-[10px] text-slate-400">${curRelic.desc}</span>
            </div>
            <select onchange="window._shopSelectedRelicId=this.value; renderShop();"
              class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-xs font-bold text-white">
              ${relicTiers.map(rt => {
                const ok = (state.defeatedBossUnits || []).includes(rt.bossReq) || state.debugMode;
                return `<option value="${rt.id}" ${rt.id === selRelicId ? 'selected' : ''}>${ok ? rt.icon : '🔒'} ${rt.name} (${rt.cost} 🪙)${ok ? '' : ` - Defeat Realm ${rt.bossReq} Boss`}</option>`;
              }).join('')}
            </select>
            ${buildShopQtyBarHtml('relic', relicQty)}
            <div class="grid grid-cols-2 gap-1.5">
              <button onclick="purchaseChestsToInventory('relic_${curRelic.id}', ${curRelic.cost}, 'relic', '${curRelic.name}')" ${(!relicUnlocked || !canAffordRelic) ? 'disabled' : ''}
                class="rpg-btn py-1.5 px-2 rounded-xl font-extrabold text-[11px] ${relicUnlocked && canAffordRelic ? 'bg-slate-800 border-slate-950 text-purple-300' : 'bg-slate-900 border-slate-950 text-slate-500 opacity-50 cursor-not-allowed'}">
                ${!relicUnlocked ? `🔒 Realm ${curRelic.bossReq}` : `🛒 Buy ${relicQty} (${relicTotalCost.toLocaleString()} 🪙)`}
              </button>
              <button onclick="buyAndOpenRelicChest('${curRelic.id}')" ${(!relicUnlocked || !canAffordRelic) ? 'disabled' : ''}
                class="rpg-btn py-1.5 px-2 rounded-xl font-extrabold text-[11px] ${relicUnlocked && canAffordRelic ? 'bg-purple-600 border-purple-900 text-white' : 'bg-slate-800 border-slate-950 text-slate-500 opacity-50 cursor-not-allowed'}">
                ${!relicUnlocked ? '🔒 Locked' : `⚡ Buy &amp; Open ${relicQty}`}
              </button>
            </div>
          </div>
        </div>` : ''}

        <!-- 3. Pet Companion Chests (5 Variations) -->
        ${curCrate ? `
        <div class="bg-slate-950 border ${curCrate.border} rounded-xl p-3 flex items-center gap-3">
          <canvas id="shop-pet-chest-canvas" width="96" height="72" class="rounded-xl bg-slate-900/90 border border-slate-800 shrink-0"></canvas>
          <div class="flex-1 min-w-0 space-y-1.5">
            <div class="flex items-center justify-between gap-1">
              <span class="text-xs font-extrabold text-pink-300">🐾 Pet Companion Chests</span>
              <span class="text-[10px] text-slate-400">${curCrate.desc}</span>
            </div>
            <select onchange="window._shopSelectedCrateId=this.value; renderShop();"
              class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-xs font-bold text-white">
              ${crateTiers.map(ct => {
                const ok = (state.defeatedBossUnits || []).includes(ct.bossReq) || state.debugMode;
                return `<option value="${ct.id}" ${ct.id === selCrateId ? 'selected' : ''}>${ok ? ct.icon : '🔒'} ${ct.name} (${ct.cost} 🪙)${ok ? '' : ` - Defeat Realm ${ct.bossReq} Boss`}</option>`;
              }).join('')}
            </select>
            ${buildShopQtyBarHtml('pet', petQty)}
            <div class="grid grid-cols-2 gap-1.5">
              <button onclick="purchaseChestsToInventory('pet_${curCrate.id}', ${curCrate.cost}, 'pet', '${curCrate.name}')" ${(!crateUnlocked || !canAffordCrate) ? 'disabled' : ''}
                class="rpg-btn py-1.5 px-2 rounded-xl font-extrabold text-[11px] ${crateUnlocked && canAffordCrate ? 'bg-slate-800 border-slate-950 text-pink-300' : 'bg-slate-900 border-slate-950 text-slate-500 opacity-50 cursor-not-allowed'}">
                ${!crateUnlocked ? `🔒 Realm ${curCrate.bossReq}` : `🛒 Buy ${petQty} (${petTotalCost.toLocaleString()} 🪙)`}
              </button>
              <button onclick="buyAndOpenPetCrate('${curCrate.id}')" ${(!crateUnlocked || !canAffordCrate) ? 'disabled' : ''}
                class="rpg-btn py-1.5 px-2 rounded-xl font-extrabold text-[11px] ${crateUnlocked && canAffordCrate ? 'bg-pink-600 border-pink-900 text-white' : 'bg-slate-800 border-slate-950 text-slate-500 opacity-50 cursor-not-allowed'}">
                ${!crateUnlocked ? '🔒 Locked' : `⚡ Buy &amp; Open ${petQty}`}
              </button>
            </div>
          </div>
        </div>` : ''}

        <!-- 4. Soundtrack Jukebox -->
        <div class="bg-slate-950 border border-amber-500/40 rounded-xl p-3 space-y-2">
          <label class="text-xs font-extrabold text-amber-300 block">🎵 Soundtrack Jukebox (150 🪙):</label>
          <select onchange="window._shopSelectedTrackId=this.value; renderShop();"
            class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-bold text-white">
            ${tracks.map(tr => {
              const ok = typeof soundtrackEngine !== 'undefined' && soundtrackEngine.isTrackUnlocked(tr.id);
              return `<option value="${tr.id}" ${tr.id === selId ? 'selected' : ''}>${ok ? '✓ ' : '🔒 '}${tr.name}</option>`;
            }).join('')}
          </select>
          <button onclick="unlockAndPlayShopTrack('${selId}', ${trackCost})" ${(!unlocked && !canAffordTrack) ? 'disabled' : ''}
            class="rpg-btn w-full py-2 rounded-xl font-extrabold text-xs ${
              isPlaying
                ? 'bg-emerald-500 border-emerald-700 text-slate-950'
                : unlocked
                  ? 'bg-violet-600 border-violet-900 text-white'
                  : canAffordTrack
                    ? 'bg-amber-400 border-amber-600 text-slate-950'
                    : 'bg-slate-800 border-slate-950 text-slate-500 opacity-50 cursor-not-allowed'
            }">
            ${isPlaying ? '▶ Currently Playing' : unlocked ? '▶ Play Soundtrack' : `🔓 Unlock & Play (${trackCost} 🪙)`}
          </button>
        </div>
      `;

      renderShopChestCanvases(0, 0);
    }

    function purchaseChestsToInventory(chestKey, unitCost, qtyPrefix, chestName) {
      if (isOpeningShopChest) return;
      const qty = getShopQty(qtyPrefix);
      const totalCost = unitCost * qty;
      if (state.coins < totalCost) return;
      state.coins -= totalCost;
      const prev = getStoredChestCountByKey(chestKey);
      setStoredChestCountByKey(chestKey, prev + qty);
      window._selectedLootChestKey = chestKey;
      audio.playChestOpen();
      saveScores();
      refreshUI();
      renderShop();

      const sec = document.getElementById('shop-slot-section');
      const slotWin = document.getElementById('shop-slot-window');
      const banner = document.getElementById('shop-reward-banner');
      if (sec && slotWin && banner) {
        sec.classList.remove('hidden');
        slotWin.classList.add('hidden');
        banner.className = 'w-full px-3 py-2 rounded-xl bg-amber-500/20 border border-amber-400 text-amber-200 font-bold text-xs text-center';
        banner.innerHTML = `🛒 Purchased <strong>${qty.toLocaleString()} × ${chestName}</strong>! Open them anytime in <strong>🧰 Loot</strong>.`;
        banner.classList.remove('hidden');
      }
    }

    function buyAndOpenRelicChest(tierId) {
      if (isOpeningShopChest) return;
      const rt = (typeof RELIC_CHEST_TIERS !== 'undefined' ? RELIC_CHEST_TIERS : []).find(c => c.id === tierId);
      const qty = getShopQty('relic');
      if (!rt || state.coins < rt.cost * qty) return;
      state.coins -= rt.cost * qty;
      audio.tone(240, 'sawtooth', 0.12);
      refreshUI();
      fastBatchOpenInShop(`relic_${rt.id}`, qty, rt.name, rt.palette);
    }

    function buyAndOpenPetCrate(crateId) {
      if (isOpeningShopChest) return;
      const ct = (typeof PET_CHEST_TIERS !== 'undefined' ? PET_CHEST_TIERS : []).find(c => c.id === crateId);
      const qty = getShopQty('pet');
      if (!ct || state.coins < ct.cost * qty) return;
      state.coins -= ct.cost * qty;
      audio.tone(240, 'sawtooth', 0.12);
      refreshUI();
      fastBatchOpenInShop(`pet_${ct.id}`, qty, ct.name, ct.palette);
    }

    function buyAndOpenSeasonalChest() {
      if (isOpeningShopChest) return;
      const seas = typeof SEASONAL_CHEST_DEF !== 'undefined' ? SEASONAL_CHEST_DEF : null;
      const qty = getShopQty('seasonal');
      if (!seas || state.coins < seas.cost * qty) return;
      state.coins -= seas.cost * qty;
      audio.tone(280, 'sawtooth', 0.12);
      refreshUI();
      fastBatchOpenInShop('seasonal_christmas', qty, seas.name, seas.palette);
    }

    function unlockAndPlayShopTrack(trackId, cost) {
      if (typeof soundtrackEngine !== 'undefined' && soundtrackEngine.unlockOrPlayTrack(trackId, cost)) {
        renderShop();
      }
    }

    const CHEST_BORDER_COLORS = {
      Common: 'border-slate-600 bg-slate-800/85',
      Rare: 'border-sky-400 bg-sky-950/75',
      Epic: 'border-purple-400 bg-purple-950/75',
      Legendary: 'border-amber-400 bg-amber-950/85',
      Mythic: 'border-rose-400 bg-rose-950/85'
    };

    function buildReelRowElement(winner, pool, rowHeightPx = 80, tileW = 92) {
      const TOTAL_SLOTS = 22;
      const WIN_INDEX = 18;
      const rowWrap = document.createElement('div');
      rowWrap.style.height = `${rowHeightPx}px`;
      rowWrap.className = 'relative w-full overflow-hidden border-b border-slate-800/80';

      const track = document.createElement('div');
      track.className = 'flex items-center h-full will-change-transform';
      track.style.transform = 'translateX(0px)';

      for (let i = 0; i < TOTAL_SLOTS; i++) {
        const item = i === WIN_INDEX ? winner : pool[Math.floor(Math.random() * pool.length)];
        const tile = document.createElement('div');
        tile.style.width = `${tileW - 6}px`;
        tile.style.margin = '0 3px';
        tile.style.height = `${rowHeightPx - 8}px`;
        tile.className = `shrink-0 rounded-lg border ${CHEST_BORDER_COLORS[item.rarity] || CHEST_BORDER_COLORS.Common} flex items-center gap-1.5 px-1.5 text-left overflow-hidden`;

        if (rowHeightPx >= 64) {
          tile.className = `shrink-0 rounded-xl border-2 ${CHEST_BORDER_COLORS[item.rarity] || CHEST_BORDER_COLORS.Common} flex flex-col items-center justify-center p-1 text-center`;
          tile.innerHTML = `
            ${item.slot === 'material'
              ? `<div class="w-7 h-7 rounded-lg border border-white/30" style="background:${item.primary === 'RAINBOW' ? 'linear-gradient(135deg,#f43f5e,#facc15,#38bdf8,#a855f7)' : item.primary}"></div>`
              : `<canvas width="40" height="36" class="rounded bg-slate-900/90"></canvas>`
            }
            <span class="text-[9px] font-bold text-slate-200 truncate w-full mt-0.5">${item.name}</span>
            <span class="text-[8px] font-mono-tech text-amber-300">${item.rarity}</span>
          `;
        } else {
          tile.innerHTML = `
            ${item.slot === 'material'
              ? `<div class="w-5 h-5 rounded border border-white/30 shrink-0" style="background:${item.primary === 'RAINBOW' ? 'linear-gradient(135deg,#f43f5e,#facc15,#38bdf8,#a855f7)' : item.primary}"></div>`
              : `<canvas width="26" height="24" class="rounded bg-slate-900/90 shrink-0"></canvas>`
            }
            <div class="min-w-0 flex-1">
              <div class="text-[9px] font-bold text-white truncate leading-tight">${item.name}</div>
              <div class="text-[7px] font-mono-tech text-amber-300 leading-tight">${item.rarity}</div>
            </div>
          `;
        }
        const miniCv = tile.querySelector('canvas');
        if (miniCv && typeof renderMiniItemThumbnail === 'function') {
          renderMiniItemThumbnail(miniCv, item.slot, item, state);
        }
        track.appendChild(tile);
      }
      rowWrap.appendChild(track);
      return { rowWrap, track, WIN_INDEX, TILE_WIDTH: tileW };
    }

    function renderLootModalChestOptions() {
      const sel = document.getElementById('loot-chest-type-select');
      if (!sel) return;
      const catalog = getChestTypeCatalog();
      const inv = ensureChestInventory();
      // Default to first chest type that has > 0 owned, or current selected
      let curKey = window._selectedLootChestKey || 'unified';
      if (getStoredChestCountByKey(curKey) === 0) {
        const firstOwned = catalog.find(c => getStoredChestCountByKey(c.key) > 0);
        if (firstOwned) curKey = firstOwned.key;
      }
      window._selectedLootChestKey = curKey;

      sel.innerHTML = catalog.map(c => {
        const cnt = Math.max(0, Math.floor(Number(inv[c.key]) || 0));
        return `<option value="${c.key}" ${c.key === curKey ? 'selected' : ''}>${c.name} (${cnt.toLocaleString()})</option>`;
      }).join('');

      const avail = getStoredChestCountByKey(curKey);
      const modalNum = document.getElementById('modal-chest-num');
      if (modalNum) modalNum.textContent = avail.toLocaleString();
      updateLootOpenBtnLabel();
    }

    function selectLootChestType(key) {
      window._selectedLootChestKey = key;
      const avail = getStoredChestCountByKey(key);
      const modalNum = document.getElementById('modal-chest-num');
      if (modalNum) modalNum.textContent = avail.toLocaleString();
      updateLootOpenBtnLabel();
    }

    function setLootOpenQty(val) {
      const key = window._selectedLootChestKey || 'unified';
      const avail = getStoredChestCountByKey(key);
      const inp = document.getElementById('loot-open-qty-input');
      if (!inp) return;
      if (val === 'all') {
        inp.value = String(Math.max(1, avail));
      } else {
        inp.value = String(Math.max(1, Math.floor(Number(val) || 1)));
      }
      updateLootOpenBtnLabel();
    }

    function updateLootOpenBtnLabel() {
      const key = window._selectedLootChestKey || 'unified';
      const avail = getStoredChestCountByKey(key);
      const inp = document.getElementById('loot-open-qty-input');
      const btn = document.getElementById('open-custom-chest-btn');
      if (!inp || !btn) return;
      const req = Math.max(1, Math.floor(Number(inp.value) || 1));
      btn.textContent = `⚡ Open ${req.toLocaleString()}`;
      btn.disabled = avail < req || isOpeningChest;
    }

    let isOpeningChest = false;
    function openCustomAmountChests() {
      if (isOpeningChest) return;
      const key = window._selectedLootChestKey || 'unified';
      const avail = getStoredChestCountByKey(key);
      const inp = document.getElementById('loot-open-qty-input');
      const qty = Math.max(1, Math.floor(Number(inp ? inp.value : 1) || 1));
      if (avail < qty) return;

      isOpeningChest = true;
      setStoredChestCountByKey(key, avail - qty);
      updateLootOpenBtnLabel();
      saveScores();
      triggerChestOpenAnimation();

      const beforeSet = snapshotUnlockedKeys();
      const winners = [];
      let samplePool = [];
      for (let i = 0; i < qty; i++) {
        const rolled = rollSingleItemForChestKey(key);
        winners.push(rolled.item);
        if (i === 0) samplePool = rolled.displayPool;
      }

      const slotWin = document.getElementById('chest-slot-window');
      const banner = document.getElementById('chest-reward-banner');
      banner.classList.add('hidden');
      slotWin.classList.remove('hidden');

      if (qty === 1) {
        slotWin.style.height = '96px';
        slotWin.innerHTML = `
          <div class="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 bg-amber-400 z-20 shadow-[0_0_12px_#facc15]"></div>
          <div class="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-slate-950 to-transparent z-10"></div>
          <div class="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-slate-950 to-transparent z-10"></div>
        `;
        const { rowWrap, track, WIN_INDEX, TILE_WIDTH } = buildReelRowElement(winners[0], samplePool, 92, 96);
        slotWin.appendChild(rowWrap);

        const windowWidth = slotWin.getBoundingClientRect().width || 420;
        const targetOffset = (WIN_INDEX * TILE_WIDTH) + (TILE_WIDTH / 2) - (windowWidth / 2);
        const durationMs = 520;
        const startTime = performance.now();
        let lastTickIdx = Math.floor((windowWidth / 2) / TILE_WIDTH);
        let finalized = false;

        const finalizeOne = () => {
          if (finalized) return;
          finalized = true;
          track.style.transform = `translateX(${-targetOffset}px)`;
          const msg = grantUnifiedChestItem(winners[0]);
          playRarityFanfare(winners[0].rarity);
          banner.textContent = msg;
          banner.classList.remove('hidden');
          isOpeningChest = false;
          renderLootModalChestOptions();
          saveScores();
          refreshUI();
        };

        setTimeout(finalizeOne, durationMs + 50);
        const stepOne = (now) => {
          if (finalized) return;
          const progress = Math.min(1, (now - startTime) / durationMs);
          const eased = 1 - Math.pow(1 - progress, 3.2);
          const currentX = eased * targetOffset;
          track.style.transform = `translateX(${-currentX}px)`;
          const idx = Math.floor((currentX + windowWidth / 2) / TILE_WIDTH);
          if (idx > lastTickIdx) { lastTickIdx = idx; playSlotTick(1 - progress); }
          if (progress < 1) requestAnimationFrame(stepOne);
          else finalizeOne();
        };
        requestAnimationFrame(stepOne);
        return;
      }

      // Fast batch opening for X > 1 (opens any number of chests nearly instantaneously!)
      const previewRows = Math.min(6, qty);
      slotWin.style.height = `${previewRows * 32}px`;
      slotWin.innerHTML = `<div class="absolute top-1 right-2 z-30 bg-slate-950/90 border border-amber-400 text-amber-300 font-mono-tech text-[10px] font-extrabold px-2 py-0.5 rounded">Opened ${qty.toLocaleString()}x!</div>`;
      const windowWidth = slotWin.getBoundingClientRect().width || 440;

      for (let p = 0; p < previewRows; p++) {
        const w = winners[winners.length - 1 - p];
        const rObj = buildReelRowElement(w, samplePool, 32, 112);
        const targetOffset = (rObj.WIN_INDEX * rObj.TILE_WIDTH) + (rObj.TILE_WIDTH / 2) - (windowWidth / 2);
        rObj.track.style.transform = `translateX(${-targetOffset}px)`;
        slotWin.appendChild(rObj.rowWrap);
      }

      const newlyUnlockedKeys = new Set();
      const rankOrder = { Common: 1, Rare: 2, Epic: 3, Legendary: 4, Mythic: 5 };
      let topRarity = 'Common';
      winners.forEach(w => {
        if ((rankOrder[w.rarity] || 1) > (rankOrder[topRarity] || 1)) topRarity = w.rarity;
        const k = `${w.slot}:${w.id}`;
        if (!beforeSet.has(k)) newlyUnlockedKeys.add(k);
        grantUnifiedChestItem(w);
      });

      playRarityFanfare(topRarity);
      const chestMeta = getChestTypeCatalog().find(c => c.key === key) || { name: 'Chests' };
      banner.innerHTML = formatBatchRaritySummary(`⚡ Opened ${qty.toLocaleString()} × ${chestMeta.name}:`, winners, newlyUnlockedKeys);
      banner.classList.remove('hidden');
      isOpeningChest = false;
      renderLootModalChestOptions();
      saveScores();
      refreshUI();
    }

    function openTreasureChest() { setLootOpenQty(1); openCustomAmountChests(); }
    function openTenStackedChests() { setLootOpenQty(10); openCustomAmountChests(); }
    function openHundredChests() { setLootOpenQty(100); openCustomAmountChests(); }

    let currentArmoryTab = 'outfits';

    function setArmoryTab(tab) {
      currentArmoryTab = tab;
      ['outfits', 'tops', 'bottoms', 'hats', 'hair', 'face', 'weapons', 'accessories', 'pets'].forEach(t => {
        const btn = document.getElementById(`tab-btn-${t}`);
        if (btn) {
          btn.className = t === tab
            ? 'px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-bold text-xs'
            : 'px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-xs';
        }
      });
      renderArmory();
    }

    function equipUnifiedCosmetic(slot, id, allowPreview = false) {
      const w = state.wardrobe;
      if (slot === 'outfit') {
        if (!allowPreview && !(w.unlockedOutfits || ['custom']).includes(id)) return;
        w.outfitId = id;
      } else if (slot === 'top') {
        if (!allowPreview && !(w.unlockedTops || []).includes(id)) return;
        w.outfitId = 'custom'; w.topId = id;
      } else if (slot === 'bottom') {
        if (!allowPreview && !(w.unlockedBottoms || []).includes(id)) return;
        w.outfitId = 'custom'; w.botId = id;
      } else if (slot === 'helmet') {
        if (!allowPreview && !(w.unlockedHelmets || ['none']).includes(id)) return;
        w.helmetId = id;
      } else if (slot === 'helmetMetal') {
        if (!allowPreview && !(w.unlockedMaterials || ['bronze', 'iron']).includes(id)) return;
        w.helmetMetal = id;
      } else if (slot === 'weapon') {
        if (!allowPreview && !(w.unlockedWeapons || ['cutlass']).includes(id)) return;
        w.weaponId = id;
      } else if (slot === 'weaponMetal') {
        if (!allowPreview && !(w.unlockedMaterials || ['bronze', 'iron']).includes(id)) return;
        w.weaponMetal = id;
      } else if (slot === 'material') {
        if (!allowPreview && !(w.unlockedMaterials || ['bronze', 'iron']).includes(id)) return;
        w.weaponMetal = id;
        w.helmetMetal = id;
      } else if (slot === 'hair') {
        if (!allowPreview && !(w.unlockedHairs || []).includes(id)) return;
        w.hairId = id;
      } else if (slot === 'face') {
        const numId = Number(id);
        if (!allowPreview && !(w.unlockedFaces || [1]).includes(numId)) return;
        w.face = numId;
      } else if (slot === 'accessory') {
        const numId = Number(id);
        if (!allowPreview && !(w.unlockedAccessories || [1]).includes(numId)) return;
        w.accessory = numId;
      } else if (slot === 'pet') {
        if (!allowPreview && !state.cosmetics.unlockedPets.includes(id)) return;
        state.cosmetics.pet = id;
      } else if (slot === 'petVariant') {
        state.cosmetics.petVariant = id;
      } else if (slot === 'petPattern') {
        state.cosmetics.petPattern = id;
      }
      audio.tone(720, 'triangle', 0.12);
      saveScores();
      refreshUI();
      if (!document.getElementById('armory-modal').classList.contains('hidden')) renderArmory();
    }

    function selectOrBuyNonMetalSwatch(propKey, colorId, isHair = false) {
      const w = state.wardrobe;
      const list = isHair ? HAIR_COLORS : WARDROBE_COLORS;
      const unlockedArr = isHair
        ? (w.unlockedHairColors || [1, 2, 3, 4, 5])
        : (w.unlockedColors || [1, 2, 3, 4, 5, 6]);
      const swatch = list.find(c => c.id === colorId);
      if (!swatch) return;

      if (!unlockedArr.includes(colorId) && !state.debugMode) {
        const cost = swatch.cost || 50;
        if (state.coins < cost) {
          toast(`Need ${cost} 🪙 to unlock ${swatch.name} dye!`, window.innerWidth * 0.5, 110, '#fb7185');
          return;
        }
        state.coins -= cost;
        unlockedArr.push(colorId);
        if (isHair) w.unlockedHairColors = unlockedArr;
        else w.unlockedColors = unlockedArr;
        audio.playLevelUp();
        toast(`Unlocked ${swatch.name} Swatch!`, window.innerWidth * 0.5, 110, '#34d399');
      }
      w[propKey] = colorId;
      saveScores();
      refreshUI();
      renderArmory();
    }

    function renderPurchasableSwatchesHtml(label, propKey, currentVal, isHair = false) {
      const w = state.wardrobe;
      const list = isHair ? HAIR_COLORS : WARDROBE_COLORS;
      const unlockedArr = isHair
        ? (w.unlockedHairColors || [1, 2, 3, 4, 5])
        : (w.unlockedColors || [1, 2, 3, 4, 5, 6]);

      return `
        <div class="space-y-1">
          <div class="flex justify-between text-[10px] text-slate-400 font-bold">
            <span>${label}</span>
            <span class="text-amber-300">Locked swatches: 50 🪙</span>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${list.map(c => {
              const owned = unlockedArr.includes(c.id) || state.debugMode;
              const active = currentVal === c.id;
              return `<button type="button" title="${c.name}${owned ? '' : ' (Unlock 50 🪙)'}"
                onclick="selectOrBuyNonMetalSwatch('${propKey}', ${c.id}, ${isHair})"
                class="w-5 h-5 rounded-full border flex items-center justify-center text-[8px] font-extrabold transition ${
                  active ? 'border-amber-300 ring-2 ring-amber-300 scale-110' : owned ? 'border-white/40' : 'border-slate-600 opacity-70'
                }" style="background:${c.hex}">${owned ? '' : '🔒'}</button>`;
            }).join('')}
          </div>
        </div>
      `;
    }

    function buildDropdownWithMiniPreviewHtml(label, slotName, items, unlockedList, activeId) {
      return `
        <div class="space-y-1">
          <label class="text-[11px] font-bold text-indigo-300 block">${label}</label>
          <div class="flex items-center gap-2">
            <canvas id="armory-item-mini-canvas" width="46" height="44" class="rounded-lg bg-slate-900 border border-slate-700 shrink-0"></canvas>
            <select onchange="equipUnifiedCosmetic('${slotName}', this.value)"
              class="flex-1 min-w-0 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-2 text-xs font-bold text-white">
              ${items.map(it => {
                const owned = unlockedList.includes(it.id) || state.debugMode;
                const sel = String(activeId) === String(it.id) ? 'selected' : '';
                return `<option value="${it.id}" ${!owned ? 'disabled' : ''} ${sel}>
                  ${owned ? '✓ ' : '🔒 '}${it.name} [${it.rarity || 'Common'}]
                </option>`;
              }).join('')}
            </select>
          </div>
        </div>
      `;
    }

    function buildMaterialDropdownHtml(label, slotName, activeMatId) {
      const unlockedMats = state.wardrobe.unlockedMaterials || ['bronze', 'iron'];
      return `
        <div class="space-y-1">
          <label class="text-[11px] font-bold text-amber-300 block">${label}</label>
          <select onchange="equipUnifiedCosmetic('${slotName}', this.value)"
            class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-bold text-white">
            ${MATERIAL_LIST.map(m => {
              const owned = unlockedMats.includes(m.id) || state.debugMode;
              return `<option value="${m.id}" ${!owned ? 'disabled' : ''} ${activeMatId === m.id ? 'selected' : ''}>
                ${owned ? '✓ ' : '🔒 '}${m.name} [${m.rarity}]
              </option>`;
            }).join('')}
          </select>
        </div>
      `;
    }

    function renderArmory() {
      const panel = document.getElementById('armory-submenu-panel');
      if (!panel) return;
      const w = state.wardrobe;
      const tab = currentArmoryTab;
      let miniSlot = null;
      let miniObj = null;

      if (tab === 'outfits') {
        miniSlot = 'outfit';
        miniObj = COMPLETE_OUTFITS.find(x => x.id === w.outfitId) || COMPLETE_OUTFITS[0];
        panel.innerHTML = buildDropdownWithMiniPreviewHtml('Outfit:', 'outfit', COMPLETE_OUTFITS, w.unlockedOutfits || ['custom'], w.outfitId) +
          `<p class="text-[11px] text-slate-400">Select <strong>Custom Mix &amp; Match</strong> to combine individual Tops &amp; Bottoms.</p>`;
      } else if (tab === 'tops') {
        miniSlot = 'top';
        miniObj = TOP_CATALOG.find(x => x.id === w.topId) || TOP_CATALOG[0];
        panel.innerHTML =
          buildDropdownWithMiniPreviewHtml('Top:', 'top', TOP_CATALOG, w.unlockedTops || [], w.topId) +
          renderPurchasableSwatchesHtml('Top Primary Color:', 'shirtColor', w.shirtColor, false) +
          renderPurchasableSwatchesHtml('Top Trim / Belt Color:', 'shirtTrim', w.shirtTrim, false);
      } else if (tab === 'bottoms') {
        miniSlot = 'bottom';
        miniObj = BOTTOM_CATALOG.find(x => x.id === w.botId) || BOTTOM_CATALOG[0];
        panel.innerHTML =
          buildDropdownWithMiniPreviewHtml('Bottom:', 'bottom', BOTTOM_CATALOG, w.unlockedBottoms || [], w.botId) +
          renderPurchasableSwatchesHtml('Bottom Color:', 'pantsColor', w.pantsColor, false) +
          renderPurchasableSwatchesHtml('Boots / Shoes Color:', 'shoeColor', w.shoeColor, false);
      } else if (tab === 'hats') {
        const curHelm = HELMET_CATALOG.find(h => h.id === w.helmetId) || HELMET_CATALOG[0];
        miniSlot = 'helmet';
        miniObj = curHelm;
        const secondControl = curHelm.isMetal
          ? buildMaterialDropdownHtml('Choose Forged Metal Material:', 'helmetMetal', w.helmetMetal || 'iron')
          : curHelm.shape !== 'none'
            ? renderPurchasableSwatchesHtml('Non-Metal Hat / Cat Ears Color:', 'hatColor', w.hatColor, false)
            : `<p class="text-[10px] text-slate-400">Select a hat or metal helmet above to customize its material or dye color.</p>`;
        panel.innerHTML =
          buildDropdownWithMiniPreviewHtml('Hat or Helmet Type:', 'helmet', HELMET_CATALOG, w.unlockedHelmets || ['none'], w.helmetId) +
          secondControl;
      } else if (tab === 'hair') {
        miniSlot = 'hair';
        miniObj = HAIR_CATALOG.find(x => x.id === w.hairId) || HAIR_CATALOG[1];
        panel.innerHTML =
          buildDropdownWithMiniPreviewHtml('Hairstyle (12 Unlocked by Default):', 'hair', HAIR_CATALOG, w.unlockedHairs || [], w.hairId) +
          renderPurchasableSwatchesHtml('Hair Color:', 'hairColor', w.hairColor, true) +
          `<div class="space-y-1">
            <label class="text-[11px] font-bold text-pink-300 block">Body Type (All Unlocked by Default):</label>
            <select onchange="state.wardrobe.body=Number(this.value); saveScores(); refreshUI();"
              class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-bold text-white">
              ${WARDROBE_PARTS.body.map(b => `<option value="${b.id}" ${w.body === b.id ? 'selected' : ''}>${b.name}</option>`).join('')}
            </select>
          </div>`;
      } else if (tab === 'face') {
        miniSlot = 'face';
        miniObj = FACES_CATALOG.find(x => x.id === w.face) || FACES_CATALOG[0];
        panel.innerHTML =
          buildDropdownWithMiniPreviewHtml('Expression / Face:', 'face', FACES_CATALOG, w.unlockedFaces || [1], w.face) +
          `<div class="space-y-1">
            <label class="text-[11px] font-bold text-amber-300 block">Skin Tone (20):</label>
            <div class="flex flex-wrap gap-1.5">
              ${WARDROBE_SKIN_TONES.map(c =>
                `<button type="button" title="${c.name}" onclick="state.wardrobe.skinTone=${c.id}; saveScores(); refreshUI(); renderArmory();"
                  class="w-5 h-5 rounded-full border ${w.skinTone === c.id ? 'border-amber-300 ring-2 ring-amber-300 scale-110' : 'border-white/30'}" style="background:${c.hex}"></button>`
              ).join('')}
            </div>
          </div>`;
      } else if (tab === 'weapons') {
        miniSlot = 'weapon';
        miniObj = WEAPON_CATALOG.find(x => x.id === w.weaponId) || WEAPON_CATALOG[0];
        panel.innerHTML =
          buildDropdownWithMiniPreviewHtml('Weapon Type:', 'weapon', WEAPON_CATALOG, w.unlockedWeapons || ['cutlass'], w.weaponId) +
          buildMaterialDropdownHtml('Choose Forged Metal Material:', 'weaponMetal', w.weaponMetal || 'iron') +
          `<div class="space-y-1">
            <label class="text-[11px] font-bold text-cyan-300 block">Combat Class:</label>
            <select onchange="selectClass(this.value)"
              class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-bold text-white">
              ${Object.values(CLASSES).map(c => `<option value="${c.id}" ${state.selectedClass === c.id ? 'selected' : ''}>${c.name} (${c.skill})</option>`).join('')}
            </select>
          </div>`;
      } else if (tab === 'accessories') {
        miniSlot = 'accessory';
        miniObj = ACCESSORIES_CATALOG.find(x => x.id === w.accessory) || ACCESSORIES_CATALOG[0];
        panel.innerHTML =
          buildDropdownWithMiniPreviewHtml('Accessory:', 'accessory', ACCESSORIES_CATALOG, w.unlockedAccessories || [1], w.accessory) +
          renderPurchasableSwatchesHtml('Accessory Color:', 'accColor', w.accColor, false);
      } else if (tab === 'pets') {
        miniSlot = 'pet';
        miniObj = COSMETIC_CATALOG.pets.find(x => x.id === state.cosmetics.pet) || COSMETIC_CATALOG.pets[0];
        panel.innerHTML =
          buildDropdownWithMiniPreviewHtml('Companion Pet:', 'pet', COSMETIC_CATALOG.pets, state.cosmetics.unlockedPets, state.cosmetics.pet) +
          `<div class="grid grid-cols-2 gap-2">
            <div>
              <label class="text-[10px] font-bold text-amber-300 block mb-1">Coat Color:</label>
              <select onchange="equipUnifiedCosmetic('petVariant', this.value)"
                class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs font-bold text-white">
                ${PET_VARIANTS.map(v => `<option value="${v.id}" ${state.cosmetics.petVariant === v.id ? 'selected' : ''}>${v.name}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="text-[10px] font-bold text-sky-300 block mb-1">Fur Pattern:</label>
              <select onchange="equipUnifiedCosmetic('petPattern', this.value)"
                class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs font-bold text-white">
                ${PET_PATTERNS.map(pt => `<option value="${pt.id}" ${(state.cosmetics.petPattern || 'solid') === pt.id ? 'selected' : ''}>${pt.name}</option>`).join('')}
              </select>
            </div>
          </div>`;
      }

      const miniCanvas = document.getElementById('armory-item-mini-canvas');
      if (miniCanvas && miniSlot && miniObj && typeof renderMiniItemThumbnail === 'function') {
        renderMiniItemThumbnail(miniCanvas, miniSlot, miniObj, state);
      }
    }

    function resetToDefaultSkin() {
      state.wardrobe.outfitId = 'custom';
      state.wardrobe.topId = 'top_sailor';
      state.wardrobe.botId = 'bot_trousers';
      state.wardrobe.helmetId = 'none';
      state.wardrobe.weaponId = 'cutlass';
      state.wardrobe.weaponMetal = 'iron';
      state.wardrobe.hairId = 'hair_short';
      state.wardrobe.face = 1;
      state.wardrobe.accessory = 1;
      saveScores();
      refreshUI();
      renderArmory();
    }

    function selectClass(id) {
      state.selectedClass = id;
      saveScores();
      refreshUI();
      renderArmory();
    }

    function renderRealms() {
      document.getElementById('realms-grid').innerHTML = REALMS.map(r => {
        const reqLvl = getRealmUnlockLevel(r.unit);
        const unlocked = isRealmUnlocked(r.unit);
        const xpCap = getRealmXpCap(r.unit);
        return `
        <button onclick="${unlocked ? `closeModal('realms-modal'); switchRealm(${r.unit})` : `switchRealm(${r.unit})`}"
          class="p-3 rounded-xl border-2 text-left transition ${!unlocked
            ? 'border-slate-900 bg-slate-950/40 opacity-55 cursor-not-allowed'
            : state.activeRealm === r.unit
              ? 'border-emerald-400 bg-emerald-950/60'
              : 'border-slate-800 bg-slate-950 hover:border-amber-400'}">
          <div class="flex justify-between items-center gap-1">
            <span class="text-xl">${r.icon}</span>
            <span class="font-mono-tech text-[10px] px-1.5 py-0.5 rounded ${unlocked ? 'bg-slate-800 text-cyan-300' : 'bg-rose-950/80 text-rose-300 border border-rose-500/40'}">
              ${unlocked
                ? `Unit${r.unit}.txt • XP Cap Lv.${xpCap}`
                : `🔒 Beat Realm ${r.unit - 1} Boss or Lv.${reqLvl}`}
            </span>
          </div>
          <div class="font-extrabold text-sm text-white mt-1">Unit ${r.unit}: ${r.title}</div>
          <div class="text-xs text-slate-400">${r.zone}</div>
        </button>`;
      }).join('');
    }

    function toast(txt, x, y, col) {
      const d = document.createElement('div');
      d.className = 'float-toast text-base'; d.style.left = x + 'px'; d.style.top = y + 'px'; d.style.color = col; d.textContent = txt;
      document.body.appendChild(d); setTimeout(() => d.remove(), 1000);
    }

    function refreshUI() {
      const st = getStats(), r = REALMS[state.activeRealm - 1], en = getEnemyForWave(state.activeRealm, state.encounterIdx), cap = getRealmMaxLevel();
      const xpReq = getXpNeeded(state.level);
      const xpBonusPct = (state.upgrades.xpLvl || 0) * 10;
      const atRealmCap = state.level >= cap || state.level >= MAX_PLAYER_LEVEL;

      setChestCount(state.chests);
      if (window.__questCloud) window.__questCloud.updateAuthUI();

      document.getElementById('hud-coins').textContent = state.coins;
      if (typeof evaluateAchievements === 'function') evaluateAchievements(true);
      if (typeof renderUnitReviewPanel === 'function') renderUnitReviewPanel();
      const hudStraw = document.getElementById('hud-strawberries');
      if (hudStraw) hudStraw.textContent = `🍓 ${state.strawberries || 0}`;
      const hudPetB = document.getElementById('hud-pet-bonus');
      if (hudPetB) {
        const pb = getHappyPetBonus();
        hudPetB.classList.toggle('hidden', !pb.active);
        if (pb.active) hudPetB.textContent = `+${pb.pct}% XP/🪙`;
      }
      document.getElementById('hud-realm-icon').textContent = r.icon;
      document.getElementById('hud-realm-label').textContent = `Realm ${r.unit}: ${r.zone}`;
      document.getElementById('hud-class-name').textContent = st.cls.name;
      document.getElementById('hud-level-pill').textContent = `Lv. ${state.level}/${MAX_PLAYER_LEVEL}`;

      const activeOutfitObj = COMPLETE_OUTFITS.find(o => o.id === state.wardrobe.outfitId) || COMPLETE_OUTFITS[0];
      document.getElementById('hud-skin-badge').textContent = activeOutfitObj.id === 'custom' ? 'Custom Outfit' : activeOutfitObj.name;

      document.getElementById('source-file-badge').textContent = `Unit${r.unit}.txt`;
      document.getElementById('stage-badge').textContent = `${r.icon} UNIT ${r.unit} • WAVE ${state.encounterIdx + 1}/5`;
      document.getElementById('streak-badge').textContent = `🔥 ${state.streak}x`;
      document.getElementById('canvas-hero-name').textContent = st.cls.name;
      document.getElementById('canvas-hero-lvl').textContent = `LV ${state.level} (Cap ${cap})`;
      document.getElementById('canvas-hero-hp-text').textContent = `${state.heroHp}/${state.heroMaxHp}`;
      document.getElementById('canvas-hero-hp-bar').style.width = `${(state.heroHp / state.heroMaxHp) * 100}%`;
      document.getElementById('xp-bonus-tag').textContent = `+${xpBonusPct}%`;
      document.getElementById('canvas-hero-xp-text').textContent = atRealmCap ? 'REALM CAP' : `${state.xp}/${xpReq}`;
      document.getElementById('canvas-hero-xp-bar').style.width = atRealmCap ? '100%' : `${(state.xp / xpReq) * 100}%`;
      document.getElementById('stat-atk').textContent = st.atk;
      document.getElementById('stat-def').textContent = `${st.def}%`;
      document.getElementById('canvas-enemy-name').textContent = en.name;
      document.getElementById('canvas-enemy-hp-text').textContent = `${state.enemyHp}/${state.enemyMaxHp}`;
      document.getElementById('canvas-enemy-hp-bar').style.width = `${(state.enemyHp / state.enemyMaxHp) * 100}%`;
      document.getElementById('enemy-dmg-stat').textContent = en.dmg;
      document.getElementById('enemy-tier-tag').textContent = en.isBoss ? '👑 BOSS' : 'MINION';
      document.getElementById('skill-btn-label').textContent = st.cls.skill;
      document.getElementById('skill-charges').textContent = `${state.skillCharges}/1`;
      document.getElementById('dungeon-path-label').textContent = `UNIT ${r.unit}: ${r.zone.toUpperCase()}`;
      const acc = state.runTotal ? Math.round((state.runCorrect / state.runTotal) * 100) : 100;
      document.getElementById('run-accuracy-label').textContent = `Accuracy: ${acc}% (${state.runCorrect}/${state.runTotal})`;
      document.getElementById('dungeon-nodes').innerHTML = [0,1,2,3,4].map(i => `
        <div class="py-1.5 rounded-lg border ${i<state.encounterIdx?'bg-emerald-950 border-emerald-500 text-emerald-300':i===state.encounterIdx?'bg-amber-500/20 border-amber-400 text-amber-200':'bg-slate-900 border-slate-800 text-slate-500'}">
          ${i===4 ? '👑 BOSS' : 'Wave ' + (i+1)}
        </div>`).join('');
    }

  </script>
  <script>
    const titleCardState = { alpha: 1.0, dismissed: false };
    document.getElementById('stage-container').addEventListener('pointerdown', () => {
      titleCardState.dismissed = true;
      if (typeof soundtrackEngine !== 'undefined' && soundtrackEngine.enabled) {
        soundtrackEngine.syncTrack(true);
      }
    });
  </script>
  <script>
    // Press Enter to click the Continue / Next Question button
    window.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const activeTag = document.activeElement && document.activeElement.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') return;
      const expBox = document.getElementById('explanation-box');
      const nextBtn = document.getElementById('next-turn-btn');
      if (expBox && !expBox.classList.contains('hidden') && nextBtn && !nextBtn.disabled) {
        e.preventDefault();
        nextBtn.click();
      }
    });
  </script>
  <script src="./js/arena.js"></script>
  <script>
    // Boot Game
    loadQuest();
    if (localStorage.getItem('pq_hud_collapsed') === '1') toggleTopHud(true);
    if (typeof soundtrackEngine !== 'undefined') soundtrackEngine.init();
    resizeCanvas();
    startNewRun();
    requestAnimationFrame(animate);
    window.addEventListener('DOMContentLoaded', () => {
      if (typeof renderUnitReviewPanel === 'function') renderUnitReviewPanel();
      if (state.currentQuestion && typeof renderMathText === 'function') {
        renderMathText(document.getElementById('question-prompt'), state.currentQuestion.prompt);
      }
    });
  </script>
</body>
</html>
 
