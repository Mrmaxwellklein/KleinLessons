// js/wardrobe.js — Unified Modular Player Model, Metal-Tiered Weapons & Helmets, and Complete Outfits

const WARDROBE_COLORS = [
  { id: 1,  name: 'Crimson Red',     hex: '#dc2626' },
  { id: 2,  name: 'Royal Navy',      hex: '#1e3a8a' },
  { id: 3,  name: 'Emerald Green',   hex: '#15803d' },
  { id: 4,  name: 'Imperial Gold',   hex: '#f59e0b' },
  { id: 5,  name: 'Obsidian Black',  hex: '#18181b' },
  { id: 6,  name: 'Ivory White',     hex: '#f8fafc' },
  { id: 7,  name: 'Amethyst Purple', hex: '#7e22ce' },
  { id: 8,  name: 'Cyan Plasma',     hex: '#06b6d4' },
  { id: 9,  name: 'Saddle Leather',  hex: '#78350f' },
  { id: 10, name: 'Burnt Sienna',    hex: '#9a3412' },
  { id: 11, name: 'Steel Slate',     hex: '#475569' },
  { id: 12, name: 'Bubblegum Pink',  hex: '#ec4899' },
  { id: 13, name: 'Lavender Lilac',  hex: '#c084fc' },
  { id: 14, name: 'Mint Teal',       hex: '#14b8a6' },
  { id: 15, name: 'Coral Peach',     hex: '#fb7185' },
  { id: 16, name: 'Sunburst Yellow', hex: '#eab308' }
];

const WARDROBE_SKIN_TONES = [
  { id: 1,  name: 'Warm Peach',       hex: '#fed7aa' },
  { id: 2,  name: 'Porcelain Fair',   hex: '#fff1f2' },
  { id: 3,  name: 'Soft Alabaster',   hex: '#fef3c7' },
  { id: 4,  name: 'Rose Ivory',       hex: '#fbcfe8' },
  { id: 5,  name: 'Golden Apricot',   hex: '#fdba74' },
  { id: 6,  name: 'Warm Honey',       hex: '#f6ad55' },
  { id: 7,  name: 'Sunlit Amber',     hex: '#ed8936' },
  { id: 8,  name: 'Olive Bronze',     hex: '#c69c6d' },
  { id: 9,  name: 'Caramel Tan',      hex: '#c08552' },
  { id: 10, name: 'Toasted Almond',   hex: '#a47148' },
  { id: 11, name: 'Rich Chestnut',    hex: '#8d5524' },
  { id: 12, name: 'Mahogany Bronze',  hex: '#6f4518' },
  { id: 13, name: 'Deep Umber',       hex: '#583101' },
  { id: 14, name: 'Espresso Cocoa',   hex: '#3c1e08' },
  { id: 15, name: 'Obsidian Ebony',   hex: '#261408' },
  { id: 16, name: 'Rosy Sand',        hex: '#e8b4a2' },
  { id: 17, name: 'Cool Bisque',      hex: '#ebd5c5' },
  { id: 18, name: 'Frost Elf',        hex: '#bae6fd' },
  { id: 19, name: 'Fae Lavender',     hex: '#ddd6fe' },
  { id: 20, name: 'Goblin Sage',      hex: '#84cc16' }
];

/* ==================== METAL & RARITY SYSTEM ==================== */
const METAL_TIERS = {
  bronze:     { id: 'bronze',     name: 'Bronze',     rarity: 'Common',    primary: '#b45309', highlight: '#fbbf24', shadow: '#78350f', accent: '#fde68a', glow: null },
  iron:       { id: 'iron',       name: 'Forged Iron',rarity: 'Common',    primary: '#64748b', highlight: '#cbd5e1', shadow: '#334155', accent: '#e2e8f0', glow: null },
  steel:      { id: 'steel',      name: 'Tempered Steel',rarity: 'Rare',   primary: '#94a3b8', highlight: '#f8fafc', shadow: '#475569', accent: '#38bdf8', glow: 'rgba(56,189,248,0.35)' },
  mithril:    { id: 'mithril',    name: 'Mithril',    rarity: 'Rare',      primary: '#38bdf8', highlight: '#e0f2fe', shadow: '#0369a1', accent: '#bae6fd', glow: 'rgba(56,189,248,0.55)' },
  gold:       { id: 'gold',       name: 'Imperial Gold',rarity: 'Epic',    primary: '#f59e0b', highlight: '#fef08a', shadow: '#92400e', accent: '#ffffff', glow: 'rgba(250,204,21,0.55)' },
  obsidian:   { id: 'obsidian',   name: 'Void Obsidian',rarity: 'Epic',    primary: '#312e81', highlight: '#c084fc', shadow: '#090d16', accent: '#e879f9', glow: 'rgba(168,85,247,0.6)' },
  dragonfire: { id: 'dragonfire', name: 'Dragonfire', rarity: 'Legendary', primary: '#dc2626', highlight: '#fde047', shadow: '#7f1d1d', accent: '#fb923c', glow: 'rgba(244,63,94,0.7)' },
  celestial:  { id: 'celestial',  name: 'Celestial',  rarity: 'Mythic',    primary: 'RAINBOW', highlight: '#ffffff', shadow: '#1e1b4b', accent: '#fde047', glow: 'rgba(253,224,71,0.85)' }
};

function resolveMetalColors(metalId, t = 0) {
  const m = METAL_TIERS[metalId] || METAL_TIERS.iron;
  if (m.primary === 'RAINBOW') {
    const hue = (t * 4) % 360;
    return {
      ...m,
      primary: `hsl(${hue}, 88%, 58%)`,
      accent: `hsl(${(hue + 60) % 360}, 95%, 72%)`
    };
  }
  return m;
}

/* ==================== HELMET ARCHETYPES (20 SILHOUETTES) ==================== */
const HELMET_ARCHETYPES = [
  { shape: 'bandana',       name: 'Corsair Bandana',       icon: '🏴‍☠️', metals: ['iron', 'steel', 'gold'] },
  { shape: 'viking_horned', name: 'Viking Horned Helm',    icon: '🪓', metals: ['bronze', 'iron', 'steel', 'mithril', 'gold', 'dragonfire'] },
  { shape: 'templar_cross', name: 'Templar Cross Helm',    icon: '✝️', metals: ['iron', 'steel', 'mithril', 'gold', 'celestial'] },
  { shape: 'spartan_crest', name: 'Spartan Plumed Helm',   icon: '🏛️', metals: ['bronze', 'iron', 'steel', 'gold', 'dragonfire'] },
  { shape: 'lion_visor',    name: 'Lion-Face Royal Helm',  icon: '🦁', metals: ['bronze', 'steel', 'gold', 'dragonfire', 'celestial'] },
  { shape: 'armet_visor',   name: 'Slotted Knight Armet',  icon: '🛡️', metals: ['iron', 'steel', 'mithril', 'gold', 'obsidian'] },
  { shape: 'plumed_paladin',name: 'Plumed Paladin Helm',   icon: '🪶', metals: ['steel', 'mithril', 'gold', 'dragonfire', 'celestial'] },
  { shape: 'crusader_bucket',name:'Crusader Great-Helm',   icon: '⚔️', metals: ['bronze', 'iron', 'steel', 'gold', 'obsidian'] },
  { shape: 'barbute_t',     name: 'T-Visor Barbute Helm',  icon: '🪖', metals: ['bronze', 'iron', 'steel', 'mithril', 'obsidian'] },
  { shape: 'spangenhelm',   name: 'Nasal Spangenhelm',     icon: '🗡️', metals: ['bronze', 'iron', 'steel', 'mithril'] },
  { shape: 'dread_horns',   name: 'Dread Horned Visor',    icon: '😈', metals: ['iron', 'obsidian', 'dragonfire', 'celestial'] },
  { shape: 'valkyrie_wing', name: 'Valkyrie Winged Helm',  icon: '🪽', metals: ['steel', 'mithril', 'gold', 'celestial'] },
  { shape: 'samurai_kabuto',name: 'Samurai Kabuto Helm',   icon: '👹', metals: ['iron', 'steel', 'gold', 'dragonfire', 'celestial'] },
  { shape: 'kitsune_anbu',  name: 'Kitsune ANBU Mask',     icon: '🦊', metals: ['steel', 'mithril', 'obsidian', 'dragonfire', 'celestial'] },
  { shape: 'shinobi_cowl',  name: 'Shinobi Plate Cowl',    icon: '🥷', metals: ['iron', 'steel', 'mithril', 'obsidian', 'dragonfire'] },
  { shape: 'oni_mask',      name: 'Oni Demon Half-Mask',   icon: '👺', metals: ['bronze', 'obsidian', 'dragonfire', 'celestial'] },
  { shape: 'necro_hood',    name: 'Spiked Iron Necro-Hood',icon: '💀', metals: ['iron', 'obsidian', 'dragonfire', 'celestial'] },
  { shape: 'royal_crown',   name: 'Sovereign Crown',       icon: '👑', metals: ['bronze', 'gold', 'mithril', 'dragonfire', 'celestial'] },
  { shape: 'wizard_hat',    name: 'Archmage Pointed Hat',  icon: '🧙', metals: ['mithril', 'obsidian', 'gold', 'celestial'] },
  { shape: 'cat_ears',      name: 'Balerion Cat-Ear Hood', icon: '🐱', metals: ['obsidian', 'mithril', 'gold', 'celestial'] }
];

const HELMET_CATALOG = [
  { id: 'default', shape: 'bandana', metal: 'iron', name: 'Starter Bandana', rarity: 'Common', icon: '🏴‍☠️', desc: 'Classic adventurer headwear.' }
];
HELMET_ARCHETYPES.forEach(arch => {
  arch.metals.forEach(mKey => {
    const m = METAL_TIERS[mKey];
    HELMET_CATALOG.push({
      id: `helm_${arch.shape}_${mKey}`,
      shape: arch.shape,
      metal: mKey,
      name: `${m.name} ${arch.name}`,
      rarity: m.rarity,
      icon: arch.icon,
      desc: `${m.rarity}-tier ${m.name.toLowerCase()} forged ${arch.name.toLowerCase()}.`
    });
  });
});

/* ==================== WEAPON ARCHETYPES (22 SILHOUETTES) ==================== */
const WEAPON_ARCHETYPES = [
  { shape: 'greatsword',   name: 'Greatsword',         icon: '🗡️', metals: ['bronze', 'iron', 'steel', 'mithril', 'gold', 'obsidian', 'dragonfire', 'celestial'] },
  { shape: 'cutlass',      name: 'Corsair Cutlass',    icon: '🏴‍☠️', metals: ['bronze', 'iron', 'steel', 'mithril', 'gold', 'dragonfire'] },
  { shape: 'claymore',     name: 'Templar Claymore',   icon: '⚔️', metals: ['iron', 'steel', 'mithril', 'gold', 'dragonfire', 'celestial'] },
  { shape: 'katana',       name: 'Forged Katana',      icon: '🗾', metals: ['iron', 'steel', 'mithril', 'obsidian', 'dragonfire', 'celestial'] },
  { shape: 'rapier',       name: 'Duelist Rapier',     icon: '🤺', metals: ['bronze', 'steel', 'mithril', 'gold', 'celestial'] },
  { shape: 'battle_axe',   name: 'Viking Battle Axe',  icon: '🪓', metals: ['bronze', 'iron', 'steel', 'mithril', 'gold', 'dragonfire'] },
  { shape: 'exec_axe',     name: 'Double-Bit Greataxe',icon: '🪓', metals: ['iron', 'steel', 'obsidian', 'dragonfire', 'celestial'] },
  { shape: 'halberd',      name: 'Royal Halberd',      icon: '🔱', metals: ['bronze', 'iron', 'steel', 'mithril', 'gold', 'celestial'] },
  { shape: 'warhammer',    name: 'Siege Warhammer',    icon: '🔨', metals: ['bronze', 'iron', 'steel', 'gold', 'dragonfire', 'celestial'] },
  { shape: 'morning_star', name: 'Morning Star Flail', icon: '⛓️', metals: ['iron', 'steel', 'obsidian', 'dragonfire', 'celestial'] },
  { shape: 'mace',         name: 'Flanged Mace',       icon: '🏏', metals: ['bronze', 'iron', 'steel', 'mithril', 'gold', 'celestial'] },
  { shape: 'trident',      name: 'Tidal Trident',      icon: '🔱', metals: ['bronze', 'steel', 'mithril', 'gold', 'celestial'] },
  { shape: 'glaive',       name: 'Crescent Glaive',    icon: '🌙', metals: ['iron', 'steel', 'mithril', 'obsidian', 'dragonfire', 'celestial'] },
  { shape: 'scythe',       name: 'Reaper Scythe',      icon: '🌾', metals: ['iron', 'steel', 'obsidian', 'dragonfire', 'celestial'] },
  { shape: 'sai',          name: 'Shinobi Sai',        icon: '🥷', metals: ['iron', 'steel', 'mithril', 'obsidian', 'dragonfire'] },
  { shape: 'kusarigama',   name: 'Kusarigama Sickle',  icon: '⛓️', metals: ['iron', 'steel', 'mithril', 'obsidian', 'dragonfire', 'celestial'] },
  { shape: 'kunai',        name: 'Shadow Kunai',       icon: '🔪', metals: ['bronze', 'iron', 'mithril', 'obsidian', 'dragonfire', 'celestial'] },
  { shape: 'shuriken',     name: 'Giant Shuriken',     icon: '✴️', metals: ['iron', 'steel', 'mithril', 'obsidian', 'dragonfire', 'celestial'] },
  { shape: 'star_wand',    name: 'Starlight Wand',     icon: '🪄', metals: ['bronze', 'mithril', 'gold', 'obsidian', 'celestial'] },
  { shape: 'orb_staff',    name: 'Vector Orb Staff',   icon: '🔮', metals: ['bronze', 'steel', 'mithril', 'gold', 'obsidian', 'celestial'] },
  { shape: 'tesla_coil',   name: 'Tesla Plasma Spire', icon: '⚡', metals: ['steel', 'mithril', 'gold', 'obsidian', 'celestial'] },
  { shape: 'necro_scroll', name: 'Eldritch Scroll',    icon: '📜', metals: ['bronze', 'obsidian', 'dragonfire', 'celestial'] }
];

const WEAPON_CATALOG = [
  { id: 'default', shape: 'cutlass', metal: 'iron', name: 'Iron Cutlass', rarity: 'Common', icon: '🗡️', desc: 'Reliable forged iron blade.' }
];
WEAPON_ARCHETYPES.forEach(arch => {
  arch.metals.forEach(mKey => {
    const m = METAL_TIERS[mKey];
    WEAPON_CATALOG.push({
      id: `wep_${arch.shape}_${mKey}`,
      shape: arch.shape,
      metal: mKey,
      name: `${m.name} ${arch.name}`,
      rarity: m.rarity,
      icon: arch.icon,
      desc: `${m.rarity}-tier ${m.name.toLowerCase()} forged ${arch.name.toLowerCase()}.`
    });
  });
});

/* ==================== COMPLETE OUTFITS (FITTED ONTO NEW PLAYER MODEL) ==================== */
const COMPLETE_OUTFITS = [
  {
    id: 'default', name: 'Corsair Adventurer', rarity: 'Common', icon: '🏴‍☠️',
    desc: 'Classic striped sailor shirt, sash & leather boots.',
    preset: { body: 1, dress: 1, shirt: 1, shirtColor: 1, shirtTrim: 6, pants: 1, pantsColor: 15, shoes: 1, shoeColor: 9, accessory: 1, accColor: 4 }
  },
  {
    id: 'outfit_paladin', name: 'Lionheart Royal Paladin', rarity: 'Legendary', icon: '🦁',
    desc: 'Gilded royal plate armor, chivalric tassets, sabatons & flowing cape.',
    preset: { body: 6, dress: 1, shirt: 22, shirtColor: 2, shirtTrim: 4, pants: 11, pantsColor: 11, shoes: 11, shoeColor: 4, accessory: 2, accColor: 4 }
  },
  {
    id: 'outfit_crusader', name: 'Templar Crusader', rarity: 'Epic', icon: '✝️',
    desc: 'Ivory Templar cross surcoat, steel greaves & crimson war-cape.',
    preset: { body: 4, dress: 1, shirt: 15, shirtColor: 6, shirtTrim: 1, pants: 5, pantsColor: 11, shoes: 6, shoeColor: 11, accessory: 2, accColor: 1 }
  },
  {
    id: 'outfit_griffin', name: 'Silver Griffin Knight', rarity: 'Rare', icon: '🛡️',
    desc: 'Slate & silver griffin tabard with armored pauldrons.',
    preset: { body: 6, dress: 1, shirt: 23, shirtColor: 11, shirtTrim: 8, pants: 5, pantsColor: 11, shoes: 6, shoeColor: 11, accessory: 5, accColor: 8 }
  },
  {
    id: 'outfit_shinobi_viper', name: 'Phantom Viper Shinobi', rarity: 'Legendary', icon: '🥷',
    desc: 'Shadow-black shinobi gi, flowing hakama, split-toe tabi & violet scarf.',
    preset: { body: 5, dress: 1, shirt: 24, shirtColor: 5, shirtTrim: 7, pants: 12, pantsColor: 5, shoes: 12, shoeColor: 5, accessory: 7, accColor: 7 }
  },
  {
    id: 'outfit_shinobi_dragon', name: 'Dragon-Clan Jonin', rarity: 'Epic', icon: '🐉',
    desc: 'Royal navy & gold Jonin vest with shinobi leg-wraps.',
    preset: { body: 11, dress: 1, shirt: 25, shirtColor: 2, shirtTrim: 4, pants: 8, pantsColor: 5, shoes: 12, shoeColor: 5, accessory: 3, accColor: 9 }
  },
  {
    id: 'outfit_kunoichi', name: 'Crimson Kunoichi', rarity: 'Epic', icon: '🌸',
    desc: 'Agile crimson & obsidian kunoichi wrap with flowing scarf.',
    preset: { body: 3, dress: 1, shirt: 20, shirtColor: 1, shirtTrim: 5, pants: 8, pantsColor: 5, shoes: 12, shoeColor: 1, accessory: 7, accColor: 1 }
  },
  {
    id: 'outfit_ballgown', name: 'Royal Hoop Ballgown', rarity: 'Legendary', icon: '👗',
    desc: 'Tiered bubblegum-pink & gold hoop ballgown with sanctuary bell.',
    preset: { body: 2, dress: 9, dressColor: 12, dressTrim: 4, accessory: 11, accColor: 4 }
  },
  {
    id: 'outfit_rose_gown', name: 'Enchanted Rose-Vine Gown', rarity: 'Epic', icon: '🌹',
    desc: 'Flowing rose gown embroidered with living emerald vines.',
    preset: { body: 10, dress: 17, dressColor: 12, dressTrim: 3, accessory: 16, accColor: 4 }
  },
  {
    id: 'outfit_swan_tutu', name: 'Swan Feather Tutu Gown', rarity: 'Epic', icon: '🦢',
    desc: 'Ivory feathered tutu gown with butterfly wings.',
    preset: { body: 2, dress: 16, dressColor: 6, dressTrim: 12, accessory: 8, accColor: 13 }
  },
  {
    id: 'outfit_celestial_dress', name: 'Celestial Star Dress', rarity: 'Mythic', icon: '🌌',
    desc: 'Starlight indigo gown with floating quantum halo.',
    preset: { body: 12, dress: 8, dressColor: 2, dressTrim: 16, accessory: 6, accColor: 16 }
  },
  {
    id: 'outfit_necromancer', name: 'Crimson Bone Necromancer', rarity: 'Mythic', icon: '💀',
    desc: 'Tattered crimson necro-robes, triple-skull chain censer & flowing grimoire.',
    preset: { body: 8, dress: 15, dressColor: 1, dressTrim: 5, accessory: 15, accColor: 4 }
  },
  {
    id: 'outfit_priestess', name: 'Sanctuary High Priestess', rarity: 'Legendary', icon: '🕯️',
    desc: 'Ivory & gold flowing priestess robe with crimson cloak.',
    preset: { body: 3, dress: 20, dressColor: 6, dressTrim: 4, accessory: 17, accColor: 1 }
  },
  {
    id: 'outfit_solar_phoenix', name: 'Solar Phoenix Armor', rarity: 'Legendary', icon: '🔥',
    desc: 'Blazing sunburst & crimson dragonscale plate with phoenix wings.',
    preset: { body: 6, dress: 1, shirt: 18, shirtColor: 1, shirtTrim: 16, pants: 11, pantsColor: 10, shoes: 11, shoeColor: 16, accessory: 8, accColor: 16 }
  },
  {
    id: 'outfit_cyberpunk', name: 'Neon Netrunner Suit', rarity: 'Epic', icon: '🌆',
    desc: 'Obsidian & cyan plasma cyber-jacket with quantum halo.',
    preset: { body: 5, dress: 1, shirt: 14, shirtColor: 5, shirtTrim: 8, pants: 6, pantsColor: 5, shoes: 9, shoeColor: 8, accessory: 6, accColor: 8 }
  },
  {
    id: 'outfit_labcoat', name: 'Quantum Lab Scientist', rarity: 'Rare', icon: '🥼',
    desc: 'Crisp white physics lab coat, slacks & potion satchel.',
    preset: { body: 9, dress: 1, shirt: 8, shirtColor: 6, shirtTrim: 8, pants: 6, pantsColor: 11, shoes: 1, shoeColor: 5, accessory: 3, accColor: 8 }
  }
];

const FACES_CATALOG = [
  { id: 1,  name: 'Classic Determined',   rarity: 'Common', icon: '🙂', desc: 'Focused adventurer expression.' },
  { id: 2,  name: 'Sweet Lashes & Blush', rarity: 'Common', icon: '😊', desc: 'Rosy cheeks and bright eyes.' },
  { id: 3,  name: 'Sparkle Eyes & Smile', rarity: 'Rare',   icon: '✨', desc: 'Starry-eyed heroic grin.' },
  { id: 4,  name: 'Corsair Eyepatch',     rarity: 'Rare',   icon: '🏴‍☠️', desc: 'Battle-tested eyepatch & scar.' },
  { id: 5,  name: 'Bearded Captain',      rarity: 'Rare',   icon: '🧔', desc: 'Full captain beard.' },
  { id: 6,  name: 'Confident Smirk',      rarity: 'Common', icon: '😏', desc: 'Cool tactical smirk.' },
  { id: 7,  name: 'Balerion :3 Whiskers', rarity: 'Epic',   icon: '🐱', desc: 'Cute feline whiskers & :3 smile.' },
  { id: 8,  name: 'Playful Wink',         rarity: 'Rare',   icon: '😉', desc: 'Cheerful wink & rosy blush.' },
  { id: 9,  name: 'Einstein Mustache',    rarity: 'Epic',   icon: '👨‍🔬', desc: 'Iconic physicist mustache.' },
  { id: 10, name: 'Neon Laser Visor',     rarity: 'Epic',   icon: '🥽', desc: 'Glowing cyan tactical HUD visor.' },
  { id: 11, name: 'Battle Roar Fangs',    rarity: 'Epic',   icon: '🧛', desc: 'Fierce fanged battle cry.' },
  { id: 12, name: 'Heart Sunglasses',     rarity: 'Rare',   icon: '😍', desc: 'Rose-tinted heart frames.' }
];

const ACCESSORIES_CATALOG = [
  { id: 1,  name: 'Gold Buckle Sash',         rarity: 'Common',    icon: '🎗️', desc: 'Classic buckled waist sash.' },
  { id: 2,  name: 'Flowing Hero Cape',        rarity: 'Rare',      icon: '🦸', desc: 'Billowing royal fabric cape.' },
  { id: 3,  name: 'Crossbody Bandolier',      rarity: 'Common',    icon: '🎒', desc: 'Leather adventure strap.' },
  { id: 4,  name: 'Shoulder Parrot',          rarity: 'Epic',      icon: '🦜', desc: 'Loyal feathered companion.' },
  { id: 5,  name: 'Armored Pauldrons',        rarity: 'Rare',      icon: '🛡️', desc: 'Heavy forged shoulder guards.' },
  { id: 6,  name: 'Floating Quantum Halo',    rarity: 'Mythic',    icon: '😇', desc: 'Radiant levitating energy ring.' },
  { id: 7,  name: 'Shinobi Neck Scarf',       rarity: 'Rare',      icon: '🧣', desc: 'Flowing wind-swept scarf.' },
  { id: 8,  name: 'Butterfly Wings',          rarity: 'Legendary', icon: '🦋', desc: 'Animated fluttering fae wings.' },
  { id: 9,  name: 'Brass Ritual Censer',      rarity: 'Rare',      icon: '🪔', desc: 'Swinging incense censer with smoke.' },
  { id: 10, name: 'Skull Reliquary Censer',   rarity: 'Epic',      icon: '💀', desc: 'Bone-carved swinging censer.' },
  { id: 11, name: 'Golden Sanctuary Bell',    rarity: 'Rare',      icon: '🔔', desc: 'Chiming golden bell charm.' },
  { id: 12, name: 'Twin Hanging Censers',     rarity: 'Epic',      icon: '⛓️', desc: 'Dual chained ritual censers.' },
  { id: 13, name: 'Spiked Collar & Bells',    rarity: 'Epic',      icon: '📿', desc: 'Gothic spiked bell chime.' },
  { id: 14, name: 'Flowing Grimoire & Censer',rarity: 'Legendary', icon: '📜', desc: 'Unfurling rune scroll & censer.' },
  { id: 15, name: 'Triple-Skull Chain Censer',rarity: 'Legendary', icon: '☠️', desc: 'Necromantic skull reliquary & scroll.' },
  { id: 16, name: 'Cathedral Bell-Censer',    rarity: 'Epic',      icon: '⛪', desc: 'Ornate sanctuary bell & incense.' },
  { id: 17, name: 'Crimson Necro Cloak',      rarity: 'Mythic',    icon: '🧛', desc: 'Tattered crimson cloak & rune scroll.' }
];

const WARDROBE_PARTS = {
  body: [
    { id: 1,  name: 'Pirate V-Taper',      topW: 16,   waistW: 10,  hipW: 11,   sx: 1.00, sy: 1.00 },
    { id: 2,  name: 'Hourglass Corset',    topW: 15,   waistW: 7.5, hipW: 14.5, sx: 0.98, sy: 1.02 },
    { id: 3,  name: 'Soft Feminine Curve', topW: 14.5, waistW: 9,   hipW: 13.5, sx: 0.96, sy: 1.00 },
    { id: 4,  name: 'Heavy Bruiser',       topW: 20,   waistW: 14,  hipW: 13,   sx: 1.14, sy: 1.05 },
    { id: 5,  name: 'Agile Swashbuckler',  topW: 14,   waistW: 8.5, hipW: 10,   sx: 0.94, sy: 1.04 },
    { id: 6,  name: 'Heroic Paladin',      topW: 18,   waistW: 11,  hipW: 12,   sx: 1.06, sy: 1.02 },
    { id: 7,  name: 'Petite Cutie',        topW: 13.5, waistW: 8.5, hipW: 11.5, sx: 0.90, sy: 0.90 },
    { id: 8,  name: 'Tall & Slender',      topW: 14,   waistW: 8,   hipW: 10.5, sx: 0.92, sy: 1.10 },
    { id: 9,  name: 'Arcane Scholar',      topW: 15,   waistW: 11,  hipW: 11,   sx: 0.98, sy: 1.00 },
    { id: 10, name: 'Curvy Valkyrie',      topW: 17.5, waistW: 9,   hipW: 15,   sx: 1.04, sy: 1.04 },
    { id: 11, name: 'Compact Rogue',       topW: 15,   waistW: 10,  hipW: 10,   sx: 0.96, sy: 0.88 },
    { id: 12, name: 'Royal Sovereign',     topW: 17,   waistW: 9.5, hipW: 13,   sx: 1.02, sy: 1.05 }
  ]
};

function defaultWardrobeConfig() {
  return {
    enabled: true,
    outfitId: 'default',
    helmetId: 'default',
    weaponId: 'default',
    body: 1,
    shirt: 1, shirtColor: 1, shirtTrim: 6,
    dress: 1, dressColor: 12, dressTrim: 6,
    pants: 1, pantsColor: 15,
    shoes: 1, shoeColor: 9,
    face: 1, skinTone: 1,
    handbag: 1, bagColor: 12,
    necklace: 1, chainColor: 4,
    earrings: 1, earringColor: 4,
    accessory: 1, accColor: 4,
    unlockedOutfits: ['default'],
    unlockedHelmets: ['default'],
    unlockedWeapons: ['default'],
    unlockedFaces: [1],
    unlockedAccessories: [1]
  };
}

function getWardrobeColorHex(list, id) {
  return (list.find(x => x.id === id) || list[0]).hex;
}

/* ==================== RENDER HELMET BY SHAPE & METAL ==================== */
function drawMetalHelmet(ctx, shape, mCol, skinCol, p) {
  ctx.save();
  ctx.lineWidth = 1.9;
  ctx.strokeStyle = '#090d16';
  if (mCol.glow) {
    ctx.shadowColor = mCol.glow;
    ctx.shadowBlur = 8;
  }

  if (shape === 'bandana') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.arc(0, -24, 10, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    const fl = Math.sin(p * 1.5) * 2.5;
    ctx.beginPath(); ctx.moveTo(9, -25); ctx.lineTo(16, -27 + fl); ctx.lineTo(14, -22 + fl); ctx.closePath(); ctx.fill();
  } else if (shape === 'viking_horned') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.arc(0, -24, 10.5, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mCol.highlight;
    ctx.fillRect(-10.5, -26, 21, 3);
    ctx.fillRect(-1.5, -24, 3, 5);
    ctx.fillStyle = mCol.accent;
    ctx.beginPath();
    ctx.moveTo(-9, -26); ctx.quadraticCurveTo(-19, -32, -16, -42); ctx.lineTo(-8, -31);
    ctx.moveTo(9, -26); ctx.quadraticCurveTo(19, -32, 16, -42); ctx.lineTo(8, -31);
    ctx.fill(); ctx.stroke();
  } else if (shape === 'templar_cross' || shape === 'crusader_bucket') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.roundRect(-10.5, -34, 21, 20, shape === 'templar_cross' ? [8, 8, 3, 3] : 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mCol.highlight;
    ctx.fillRect(-1.8, -33, 3.6, 18);
    ctx.fillRect(-9, -25, 18, 3);
    ctx.fillStyle = '#090d16';
    ctx.fillRect(-7, -24.5, 5, 2); ctx.fillRect(2, -24.5, 5, 2);
  } else if (shape === 'spartan_crest' || shape === 'plumed_paladin') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.arc(0, -23, 10.8, Math.PI * 0.85, Math.PI * 2.15); ctx.fill(); ctx.stroke();
    // Sweeping plume crest
    ctx.fillStyle = mCol.accent;
    ctx.beginPath();
    ctx.moveTo(-4, -33); ctx.quadraticCurveTo(4, -45, 16, -34); ctx.quadraticCurveTo(8, -31, 3, -33);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    if (shape === 'plumed_paladin') {
      ctx.fillStyle = mCol.highlight;
      ctx.beginPath(); ctx.moveTo(-10, -24); ctx.lineTo(6, -22); ctx.lineTo(2, -16); ctx.lineTo(-10, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  } else if (shape === 'lion_visor') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.arc(0, -23, 11, Math.PI * 0.8, Math.PI * 2.2); ctx.fill(); ctx.stroke();
    // Lion mane spikes & golden brow
    ctx.fillStyle = mCol.highlight;
    ctx.beginPath();
    ctx.moveTo(-11, -26); ctx.lineTo(-14, -32); ctx.lineTo(-6, -31); ctx.lineTo(0, -36); ctx.lineTo(6, -31); ctx.lineTo(14, -32); ctx.lineTo(11, -26);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (shape === 'armet_visor' || shape === 'barbute_t' || shape === 'spangenhelm') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.arc(0, -23, 10.6, Math.PI * 0.85, Math.PI * 2.15); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mCol.highlight;
    if (shape === 'spangenhelm') {
      ctx.fillRect(-10.5, -25, 21, 3);
      ctx.fillRect(-1.6, -25, 3.2, 7);
    } else if (shape === 'barbute_t') {
      ctx.fillRect(-9, -24, 18, 8);
      ctx.fillStyle = '#090d16';
      ctx.fillRect(-7, -23, 14, 2.5);
      ctx.fillRect(-1.5, -23, 3, 7);
    } else {
      ctx.beginPath(); ctx.moveTo(-10, -24); ctx.lineTo(2, -21); ctx.lineTo(-10, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  } else if (shape === 'dread_horns') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.roundRect(-10.5, -33, 21, 19, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mCol.highlight;
    ctx.beginPath();
    ctx.moveTo(-9, -31); ctx.quadraticCurveTo(-18, -38, -14, -46); ctx.lineTo(-6, -33);
    ctx.moveTo(9, -31); ctx.quadraticCurveTo(18, -38, 14, -46); ctx.lineTo(6, -33);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(-6, -24, 4, 2.2); ctx.fillRect(2, -24, 4, 2.2);
  } else if (shape === 'valkyrie_wing') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.arc(0, -24, 10.5, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mCol.highlight;
    ctx.beginPath();
    ctx.moveTo(-10, -25); ctx.lineTo(-21, -37); ctx.lineTo(-12, -32);
    ctx.moveTo(10, -25); ctx.lineTo(21, -37); ctx.lineTo(12, -32);
    ctx.fill(); ctx.stroke();
  } else if (shape === 'samurai_kabuto') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.arc(0, -24, 11, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.fillRect(-13, -25, 26, 3.5);
    // Golden crescent kuwagata horns
    ctx.fillStyle = mCol.highlight;
    ctx.beginPath();
    ctx.moveTo(0, -28); ctx.quadraticCurveTo(-12, -34, -10, -43); ctx.lineTo(-3, -31);
    ctx.moveTo(0, -28); ctx.quadraticCurveTo(12, -34, 10, -43); ctx.lineTo(3, -31);
    ctx.fill(); ctx.stroke();
  } else if (shape === 'kitsune_anbu') {
    ctx.fillStyle = mCol.highlight;
    ctx.beginPath();
    ctx.moveTo(-9, -29); ctx.lineTo(-10, -38); ctx.lineTo(-3, -31);
    ctx.moveTo(9, -29); ctx.lineTo(10, -38); ctx.lineTo(3, -31);
    ctx.arc(0, -22, 9.8, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = mCol.primary; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-6, -24); ctx.lineTo(-2, -22); ctx.moveTo(6, -24); ctx.lineTo(2, -22); ctx.stroke();
  } else if (shape === 'shinobi_cowl') {
    ctx.fillStyle = mCol.shadow;
    ctx.beginPath(); ctx.arc(0, -22, 10.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = skinCol;
    ctx.fillRect(-6.5, -25, 13, 4.5);
    ctx.fillStyle = '#090d16';
    ctx.fillRect(-4.5, -23.8, 2.5, 2.2); ctx.fillRect(2, -23.8, 2.5, 2.2);
    ctx.fillStyle = mCol.primary;
    ctx.fillRect(-7, -29, 14, 3.8);
  } else if (shape === 'oni_mask') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.arc(0, -20, 9.8, 0, Math.PI); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mCol.highlight;
    ctx.beginPath(); ctx.moveTo(-5, -20); ctx.lineTo(-7, -26); ctx.lineTo(-3, -21); ctx.moveTo(5, -20); ctx.lineTo(7, -26); ctx.lineTo(3, -21); ctx.fill();
  } else if (shape === 'necro_hood') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.arc(0, -22, 11, Math.PI * 0.85, Math.PI * 2.15); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#090d16';
    ctx.beginPath(); ctx.arc(0, -21, 7.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = mCol.highlight; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, -21, 12.5, Math.PI * 0.85, Math.PI * 2.15); ctx.stroke();
  } else if (shape === 'royal_crown') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.moveTo(-9, -29); ctx.lineTo(-10, -39); ctx.lineTo(-4, -33); ctx.lineTo(0, -41); ctx.lineTo(4, -33); ctx.lineTo(10, -39); ctx.lineTo(9, -29); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mCol.accent;
    ctx.beginPath(); ctx.arc(0, -33, 2, 0, Math.PI * 2); ctx.fill();
  } else if (shape === 'wizard_hat') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.ellipse(0, -28, 16, 3.5, 0, 0, Math.PI * 2); ctx.moveTo(-10, -28); ctx.lineTo(0, -48); ctx.lineTo(10, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mCol.highlight;
    ctx.fillRect(-8, -31, 16, 2.5);
  } else if (shape === 'cat_ears') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.moveTo(-9, -28); ctx.lineTo(-11, -39); ctx.lineTo(-2, -31); ctx.moveTo(9, -28); ctx.lineTo(11, -39); ctx.lineTo(2, -31); ctx.fill(); ctx.stroke();
  }

  ctx.restore();
}

/* ==================== RENDER WEAPON BY SHAPE & METAL ==================== */
function drawMetalWeapon(ctx, shape, mCol, t) {
  ctx.save();
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = '#090d16';
  if (mCol.glow) {
    ctx.shadowColor = mCol.glow;
    ctx.shadowBlur = 9;
  }

  // Crossguard / hilt
  ctx.fillStyle = mCol.highlight;
  ctx.fillRect(-6.5, 10, 11, 3);

  if (shape === 'cutlass') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.moveTo(-3, 10); ctx.quadraticCurveTo(-11, -4, -5, -20); ctx.quadraticCurveTo(-1, -5, 1.5, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (shape === 'greatsword' || shape === 'claymore') {
    const w = shape === 'claymore' ? 5.5 : 4.5;
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.moveTo(-w/2 - 1, 10); ctx.lineTo(-w/2 - 1, -24); ctx.lineTo(-1, -30); ctx.lineTo(w/2 - 1, -24); ctx.lineTo(w/2 - 1, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mCol.highlight;
    ctx.fillRect(-1.5, -22, 1.4, 30);
  } else if (shape === 'katana' || shape === 'rapier') {
    const w = shape === 'rapier' ? 2 : 3;
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.moveTo(-w/2 - 1, 10); ctx.quadraticCurveTo(-4, -8, -2, -26); ctx.lineTo(0.5, -26); ctx.quadraticCurveTo(-1.5, -8, w/2 - 1, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (shape === 'battle_axe' || shape === 'exec_axe') {
    ctx.fillStyle = '#78350f'; ctx.fillRect(-2.5, -18, 3.2, 32);
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.arc(-2, -14, 9, Math.PI * 0.5, Math.PI * 1.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (shape === 'exec_axe') {
      ctx.beginPath(); ctx.arc(0, -14, 9, -Math.PI * 0.5, Math.PI * 0.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  } else if (shape === 'halberd' || shape === 'glaive') {
    ctx.fillStyle = '#78350f'; ctx.fillRect(-2.5, -24, 3, 40);
    ctx.fillStyle = mCol.primary;
    if (shape === 'halberd') {
      ctx.beginPath(); ctx.moveTo(-1, -29); ctx.lineTo(2, -18); ctx.lineTo(-1, -10); ctx.lineTo(-12, -14); ctx.lineTo(-12, -23); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(-2, -10); ctx.quadraticCurveTo(-12, -20, -3, -30); ctx.quadraticCurveTo(-4, -20, 1, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  } else if (shape === 'warhammer' || shape === 'mace') {
    ctx.fillStyle = '#78350f'; ctx.fillRect(-2.5, -18, 3.2, 32);
    ctx.fillStyle = mCol.primary;
    if (shape === 'warhammer') {
      ctx.fillRect(-9, -23, 16, 9); ctx.strokeRect(-9, -23, 16, 9);
      ctx.fillStyle = mCol.highlight; ctx.fillRect(-9, -23, 3, 9); ctx.fillRect(4, -23, 3, 9);
    } else {
      ctx.beginPath(); ctx.arc(-1, -19, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  } else if (shape === 'morning_star') {
    ctx.fillStyle = '#78350f'; ctx.fillRect(-2.5, -10, 3, 24);
    ctx.strokeStyle = mCol.highlight; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-1, -10); ctx.quadraticCurveTo(5, -17, 2, -22); ctx.stroke();
    ctx.fillStyle = mCol.primary; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(2, -22, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (shape === 'trident') {
    ctx.fillStyle = '#78350f'; ctx.fillRect(-2.5, -16, 3, 32);
    ctx.strokeStyle = mCol.primary; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-6, -15); ctx.lineTo(4, -15);
    ctx.moveTo(-6, -15); ctx.lineTo(-6, -25);
    ctx.moveTo(-1, -15); ctx.lineTo(-1, -28);
    ctx.moveTo(4, -15); ctx.lineTo(4, -25);
    ctx.stroke();
  } else if (shape === 'scythe') {
    ctx.fillStyle = '#78350f'; ctx.fillRect(-2.5, -18, 3, 34);
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.moveTo(-1, -18); ctx.quadraticCurveTo(-18, -24, -17, -10); ctx.quadraticCurveTo(-11, -16, -1, -13); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (shape === 'sai' || shape === 'kunai') {
    ctx.fillStyle = mCol.primary;
    if (shape === 'sai') {
      ctx.fillRect(-2, -19, 2.6, 30);
      ctx.strokeStyle = mCol.highlight; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(-0.7, 7, 5.5, Math.PI, 0); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(-1, -17); ctx.lineTo(-5.5, -4); ctx.lineTo(-1, 10); ctx.lineTo(3.5, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  } else if (shape === 'kusarigama') {
    ctx.fillStyle = '#78350f'; ctx.fillRect(-2.5, -12, 3, 26);
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.moveTo(-2, -12); ctx.quadraticCurveTo(-16, -16, -16, -6); ctx.quadraticCurveTo(-10, -11, -2, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = mCol.highlight; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-1, 14); ctx.quadraticCurveTo(7, 20, 10, 12); ctx.stroke();
  } else if (shape === 'shuriken') {
    ctx.save(); ctx.translate(-2, -11); ctx.rotate(t * 0.14);
    ctx.fillStyle = mCol.primary;
    for (let b = 0; b < 4; b++) {
      ctx.rotate(Math.PI / 2);
      ctx.beginPath(); ctx.moveTo(0, -3); ctx.lineTo(13, 0); ctx.lineTo(0, 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = mCol.highlight; ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  } else if (shape === 'star_wand' || shape === 'orb_staff' || shape === 'tesla_coil') {
    ctx.fillStyle = '#78350f'; ctx.fillRect(-2.5, -18, 3.2, 34);
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.arc(-1, -21, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mCol.highlight;
    ctx.beginPath(); ctx.arc(-1, -21, 2.5, 0, Math.PI * 2); ctx.fill();
  } else if (shape === 'necro_scroll') {
    const sw = Math.sin(t * 0.14) * 4;
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath(); ctx.roundRect(-8, -14, 14, 24, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.moveTo(-6, 10); ctx.quadraticCurveTo(-2, 18 + sw, 6, 22 + sw); ctx.lineTo(11, 18 + sw); ctx.lineTo(4, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  ctx.restore();
}

/* ==================== UNIFIED NEW PLAYER MODEL RENDERER ==================== */
function drawWardrobeHero(ctx, x, y, t, cfg, isAttacking = false) {
  const outfitObj = COMPLETE_OUTFITS.find(o => o.id === cfg.outfitId) || COMPLETE_OUTFITS[0];
  const merged = Object.assign({}, cfg, outfitObj.preset || {});

  const body = WARDROBE_PARTS.body.find(b => b.id === merged.body) || WARDROBE_PARTS.body[0];
  const shirtCol   = getWardrobeColorHex(WARDROBE_COLORS, merged.shirtColor);
  const trimCol    = getWardrobeColorHex(WARDROBE_COLORS, merged.shirtTrim);
  const dressCol   = getWardrobeColorHex(WARDROBE_COLORS, merged.dressColor);
  const dressTrim  = getWardrobeColorHex(WARDROBE_COLORS, merged.dressTrim);
  const pantsCol   = getWardrobeColorHex(WARDROBE_COLORS, merged.pantsColor);
  const shoeCol    = getWardrobeColorHex(WARDROBE_COLORS, merged.shoeColor);
  const accCol     = getWardrobeColorHex(WARDROBE_COLORS, merged.accColor);
  const skinCol    = getWardrobeColorHex(WARDROBE_SKIN_TONES, cfg.skinTone || 1);

  const helmObj    = HELMET_CATALOG.find(h => h.id === cfg.helmetId) || HELMET_CATALOG[0];
  const helmCol    = resolveMetalColors(helmObj.metal, t);

  const wepObj     = WEAPON_CATALOG.find(w => w.id === cfg.weaponId) || WEAPON_CATALOG[0];
  const wepCol     = resolveMetalColors(wepObj.metal, t);

  const p = t * 0.09;
  const sway = Math.sin(p) * 0.045;
  const bob = Math.abs(Math.sin(p)) * -3.5;
  const stride = Math.sin(p) * 3;
  const slash = isAttacking ? -0.95 + Math.sin(t * 0.25) * 0.55 : Math.sin(p) * 0.30;

  ctx.save();
  ctx.translate(x, y + 10 + bob);
  ctx.rotate(sway);
  ctx.scale(body.sx * 1.12, body.sy * 1.12);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#090d16';

  const topW = body.topW;
  const waistW = body.waistW;
  const hipW = body.hipW;

  // Back Wings (Accessory #8) or Cape (Accessory #2 or #17)
  if (merged.accessory === 8) {
    const flap = Math.sin(p * 1.6) * 4;
    ctx.fillStyle = accCol;
    ctx.beginPath();
    ctx.moveTo(-4, -8); ctx.quadraticCurveTo(-24, -24 + flap, -18, 4); ctx.quadraticCurveTo(-10, 6, -4, 0);
    ctx.moveTo(4, -8);  ctx.quadraticCurveTo(24, -24 + flap, 18, 4);  ctx.quadraticCurveTo(10, 6, 4, 0);
    ctx.fill(); ctx.stroke();
  } else if (merged.accessory === 2 || merged.accessory === 17) {
    const wave = Math.sin(p * 1.3) * 4;
    ctx.fillStyle = merged.accessory === 17 ? '#7f1d1d' : accCol;
    ctx.beginPath();
    ctx.moveTo(-topW + 1, -14); ctx.lineTo(topW - 1, -14);
    ctx.lineTo(topW + 9 + wave, 22);
    if (merged.accessory === 17) {
      ctx.lineTo(4 + wave * 0.5, 17);
      ctx.lineTo(-4 + wave * 0.5, 23);
    }
    ctx.lineTo(-topW - 9 + wave, 22);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  // Legs & Shoes (when no full-length gown)
  if (merged.dress !== 4 && merged.dress !== 8 && merged.dress !== 9) {
    ctx.fillStyle = pantsCol;
    ctx.beginPath();
    ctx.roundRect(-hipW * 0.78 + stride * 0.35, 4, 7.5, 11, 3);
    ctx.roundRect(hipW * 0.78 - 7.5 - stride * 0.35, 4, 7.5, 11, 3);
    ctx.fill(); ctx.stroke();

    const lx = -hipW * 0.78 + stride * 0.35 - 0.5;
    const rx = hipW * 0.78 - 7.5 - stride * 0.35 + 0.5;
    ctx.fillStyle = shoeCol;
    ctx.beginPath();
    ctx.roundRect(lx, 11, 8.5, 8, 2);
    ctx.roundRect(rx, 11, 8.5, 8, 2);
    ctx.fill(); ctx.stroke();
  }

  // Torso (Dress or Shirt)
  if (merged.dress > 1) {
    const skSpread = merged.dress === 9 || merged.dress === 4 ? 22 : 18;
    ctx.fillStyle = dressCol;
    ctx.beginPath();
    ctx.moveTo(-topW + 1, -14); ctx.lineTo(topW - 1, -14);
    ctx.lineTo(waistW, 2); ctx.lineTo(skSpread, 19); ctx.lineTo(-skSpread, 19); ctx.lineTo(-waistW, 2);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    ctx.strokeStyle = dressTrim; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-skSpread + 2, 16.5); ctx.lineTo(skSpread - 2, 16.5); ctx.stroke();
    ctx.fillStyle = dressTrim;
    ctx.fillRect(-waistW, 0.5, waistW * 2, 3);
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;

    if (merged.dress === 15) {
      ctx.fillStyle = '#090d16';
      ctx.beginPath();
      ctx.moveTo(-16, 19); ctx.lineTo(-12, 14); ctx.lineTo(-7, 19); ctx.lineTo(-1, 13); ctx.lineTo(5, 19); ctx.lineTo(11, 14); ctx.lineTo(16, 19);
      ctx.closePath(); ctx.fill();
    } else if (merged.dress === 16) {
      ctx.fillStyle = '#ffffff';
      for (let f = -16; f <= 16; f += 6) {
        ctx.beginPath(); ctx.arc(f, 17, 4, 0, Math.PI); ctx.fill();
      }
    } else if (merged.dress === 17) {
      ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-8, -10); ctx.quadraticCurveTo(4, 2, -12, 16); ctx.stroke();
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath(); ctx.arc(-4, -2, 2.3, 0, Math.PI * 2); ctx.arc(-9, 11, 2.5, 0, Math.PI * 2); ctx.fill();
    }
  } else {
    ctx.fillStyle = shirtCol;
    ctx.beginPath();
    ctx.moveTo(-topW, -14); ctx.lineTo(topW, -14);
    ctx.lineTo(hipW, 5); ctx.lineTo(-hipW, 5);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    if (merged.shirt === 1) {
      ctx.fillStyle = trimCol;
      ctx.fillRect(-topW + 3, -9, (topW - 3) * 2, 2.5);
      ctx.fillRect(-topW + 5, -3, (topW - 5) * 2, 2.5);
    } else if (merged.shirt === 15) {
      ctx.fillStyle = trimCol;
      ctx.fillRect(-2, -13, 4, 17);
      ctx.fillRect(-8, -7, 16, 3.5);
    } else if (merged.shirt >= 19) {
      ctx.strokeStyle = trimCol; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-topW + 2, -13); ctx.lineTo(waistW, 3);
      ctx.moveTo(topW - 2, -13); ctx.lineTo(-waistW, 3);
      ctx.stroke();
      ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
    }

    ctx.fillStyle = merged.accessory === 1 ? accCol : trimCol;
    ctx.fillRect(-hipW + 1, 1, (hipW - 1) * 2, 4);
    ctx.strokeRect(-hipW + 1, 1, (hipW - 1) * 2, 4);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(-3, 0.5, 6, 5);
  }

  // Back Arm
  const activeTopCol = merged.dress > 1 ? dressCol : shirtCol;
  ctx.save();
  ctx.translate(topW - 1, -11);
  ctx.rotate(-slash * 0.35);
  ctx.fillStyle = activeTopCol;
  ctx.beginPath(); ctx.roundRect(-2, 0, 6, 8, 2.5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = skinCol;
  ctx.beginPath(); ctx.roundRect(-2, 6, 6, 7, 2.5); ctx.fill(); ctx.stroke();
  ctx.restore();

  // Shoulder Pauldrons (#5) or Parrot (#4)
  if (merged.accessory === 5) {
    ctx.fillStyle = accCol;
    ctx.beginPath(); ctx.arc(-topW, -12, 6, 0, Math.PI * 2); ctx.arc(topW, -12, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (merged.accessory === 4) {
    ctx.fillStyle = accCol;
    ctx.beginPath(); ctx.ellipse(topW + 1, -19, 4.5, 6, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // Head & Face
  const faceId = cfg.face || 1;
  ctx.fillStyle = skinCol;
  ctx.beginPath(); ctx.arc(0, -22, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  if (faceId === 5) {
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath(); ctx.arc(0, -20, 9.5, 0.12 * Math.PI, 0.88 * Math.PI); ctx.fill();
  }
  if ([2, 3, 7, 8].includes(faceId)) {
    ctx.fillStyle = 'rgba(244, 114, 182, 0.55)';
    ctx.beginPath(); ctx.ellipse(-6.5, -20, 2.3, 1.3, 0, 0, Math.PI * 2); ctx.ellipse(6.5, -20, 2.3, 1.3, 0, 0, Math.PI * 2); ctx.fill();
  }
  if (faceId === 10) {
    ctx.fillStyle = '#22d3ee'; ctx.fillRect(-8, -25, 16, 4.5);
  } else if (faceId === 12) {
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath(); ctx.arc(-4.5, -23, 3.3, 0, Math.PI * 2); ctx.arc(4.5, -23, 3.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else {
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(-4, -23, 1.8, 0, Math.PI * 2); ctx.fill();
    if (faceId === 4) {
      ctx.beginPath(); ctx.arc(3.5, -22.5, 2.7, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-8, -26); ctx.lineTo(8, -20); ctx.stroke(); ctx.lineWidth = 2;
    } else if (faceId === 8) {
      ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(4, -23, 2, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke(); ctx.lineWidth = 2;
    } else {
      ctx.beginPath(); ctx.arc(4, -23, 1.8, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (faceId === 7) {
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(-1.8, -18, 1.8, 0, Math.PI); ctx.arc(1.8, -18, 1.8, 0, Math.PI); ctx.stroke(); ctx.lineWidth = 2;
  } else if (faceId === 9) {
    ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.ellipse(0, -18, 6.5, 2.3, 0, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(0, -18.5, 2.5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); ctx.lineWidth = 2;
  }

  // Metal-Tiered Helmet
  drawMetalHelmet(ctx, helmObj.shape, helmCol, skinCol, p);

  // Halo (#6) & Scarf (#7) & Censers (#9-#17)
  if (merged.accessory === 6) {
    ctx.strokeStyle = accCol; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(0, -43, 11, 3, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
  } else if (merged.accessory === 7) {
    ctx.fillStyle = accCol;
    ctx.fillRect(-8, -14, 16, 4);
    ctx.beginPath(); ctx.moveTo(6, -12); ctx.lineTo(14, -6); ctx.lineTo(10, -4); ctx.closePath(); ctx.fill();
  } else if (merged.accessory >= 9 && merged.accessory <= 17) {
    const swingC = Math.sin(t * 0.08) * 2.2;
    const cx = topW + 5 + swingC;
    const cy = 6;
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(topW - 1, -2); ctx.lineTo(cx, cy - 5); ctx.stroke();
    if (merged.accessory === 10 || merged.accessory === 15) {
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath(); ctx.arc(cx, cy, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (merged.accessory === 11 || merged.accessory === 13 || merged.accessory === 16) {
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.moveTo(cx - 4, cy + 4); ctx.quadraticCurveTo(cx - 4, cy - 4, cx, cy - 4); ctx.quadraticCurveTo(cx + 4, cy - 4, cx + 4, cy + 4); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.fillStyle = accCol;
      ctx.beginPath(); ctx.roundRect(cx - 4, cy - 4, 8, 9, 2); ctx.fill(); ctx.stroke();
    }
  }

  // Front Weapon Arm + Metal-Tiered Weapon
  ctx.save();
  ctx.translate(-topW + 1, -11);
  ctx.rotate(slash);
  ctx.fillStyle = activeTopCol;
  ctx.beginPath(); ctx.roundRect(-4, 0, 6, 8, 2.5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = skinCol;
  ctx.beginPath(); ctx.roundRect(-4, 6, 6, 7, 2.5); ctx.fill(); ctx.stroke();
  drawMetalWeapon(ctx, wepObj.shape, wepCol, t);
  ctx.restore();

  ctx.restore();
}
