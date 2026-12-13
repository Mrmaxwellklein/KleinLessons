// js/wardrobe.js — Unified Modular Player Model, Hair Styles, Hats/Helmets Above Eyes, Tops, Bottoms, Purchasable Color Swatches & Metal Weapons

const WARDROBE_COLORS = [
  { id: 1,  name: 'Crimson Red',     hex: '#dc2626', cost: 0 },
  { id: 2,  name: 'Royal Navy',      hex: '#1e3a8a', cost: 0 },
  { id: 3,  name: 'Emerald Green',   hex: '#15803d', cost: 0 },
  { id: 4,  name: 'Imperial Gold',   hex: '#f59e0b', cost: 0 },
  { id: 5,  name: 'Obsidian Black',  hex: '#18181b', cost: 0 },
  { id: 6,  name: 'Ivory White',     hex: '#f8fafc', cost: 0 },
  { id: 7,  name: 'Amethyst Purple', hex: '#7e22ce', cost: 50 },
  { id: 8,  name: 'Cyan Plasma',     hex: '#06b6d4', cost: 50 },
  { id: 9,  name: 'Saddle Leather',  hex: '#78350f', cost: 50 },
  { id: 10, name: 'Burnt Sienna',    hex: '#9a3412', cost: 50 },
  { id: 11, name: 'Steel Slate',     hex: '#475569', cost: 50 },
  { id: 12, name: 'Bubblegum Pink',  hex: '#ec4899', cost: 50 },
  { id: 13, name: 'Lavender Lilac',  hex: '#c084fc', cost: 50 },
  { id: 14, name: 'Mint Teal',       hex: '#14b8a6', cost: 50 },
  { id: 15, name: 'Coral Rose',      hex: '#fb7185', cost: 50 },
  { id: 16, name: 'Sunburst Yellow', hex: '#eab308', cost: 50 }
];

const HAIR_COLORS = [
  { id: 1,  name: 'Jet Black',       hex: '#0f172a', cost: 0 },
  { id: 2,  name: 'Chestnut Brown',  hex: '#5c2d16', cost: 0 },
  { id: 3,  name: 'Golden Blonde',   hex: '#facc15', cost: 0 },
  { id: 4,  name: 'Auburn Copper',   hex: '#b45309', cost: 0 },
  { id: 5,  name: 'Platinum Silver', hex: '#e2e8f0', cost: 0 },
  { id: 6,  name: 'Crimson Red',     hex: '#dc2626', cost: 50 },
  { id: 7,  name: 'Sakura Pink',     hex: '#f472b6', cost: 50 },
  { id: 8,  name: 'Electric Blue',   hex: '#2563eb', cost: 50 },
  { id: 9,  name: 'Violet Plum',     hex: '#7e22ce', cost: 50 },
  { id: 10, name: 'Emerald Mint',    hex: '#10b981', cost: 50 },
  { id: 11, name: 'Turquoise Teal',  hex: '#06b6d4', cost: 50 },
  { id: 12, name: 'Lavender Mist',   hex: '#c084fc', cost: 50 }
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

/* ==================== HAIR STYLES (18 STYLES, 12 UNLOCKED BY DEFAULT) ==================== */
const HAIR_CATALOG = [
  { id: 'hair_none',       name: 'No Hair / Bald',         rarity: 'Common', icon: '🧑‍🦲', defaultUnlocked: true },
  { id: 'hair_short',      name: 'Short Tousled Crop',     rarity: 'Common', icon: '💇', defaultUnlocked: true },
  { id: 'hair_fringe',     name: 'Side-Swept Fringe',      rarity: 'Common', icon: '💇‍♂️', defaultUnlocked: true },
  { id: 'hair_spiky',      name: 'Spiky Shonen Crest',     rarity: 'Common', icon: '⚡', defaultUnlocked: true },
  { id: 'hair_long',       name: 'Long Flowing Locks',     rarity: 'Common', icon: '💇‍♀️', defaultUnlocked: true },
  { id: 'hair_ponytail',   name: 'High Hero Ponytail',     rarity: 'Common', icon: '🎀', defaultUnlocked: true },
  { id: 'hair_pigtails',   name: 'Twin Pigtails',          rarity: 'Common', icon: '👧', defaultUnlocked: true },
  { id: 'hair_bob',        name: 'Classic Shoulder Bob',   rarity: 'Common', icon: '👩', defaultUnlocked: true },
  { id: 'hair_bun',        name: 'Scholar Top Bun',        rarity: 'Common', icon: 'bun', defaultUnlocked: true },
  { id: 'hair_afro',       name: 'Curly Afro Puff',        rarity: 'Common', icon: '🌀', defaultUnlocked: true },
  { id: 'hair_parted',     name: 'Neat Side-Part',         rarity: 'Common', icon: '🧑', defaultUnlocked: true },
  { id: 'hair_pixie',      name: 'Feathered Pixie Cut',    rarity: 'Common', icon: '✨', defaultUnlocked: true },
  { id: 'hair_braid',      name: 'Royal Braided Crown',    rarity: 'Rare',   icon: '👑', defaultUnlocked: false },
  { id: 'hair_topknot',    name: 'Samurai Topknot',        rarity: 'Rare',   icon: '👹', defaultUnlocked: false },
  { id: 'hair_mermaid',    name: 'Wavy Mermaid Cascade',   rarity: 'Epic',   icon: '🌊', defaultUnlocked: false },
  { id: 'hair_mohawk',     name: 'Punk Mohawk Crest',      rarity: 'Rare',   icon: '🎸', defaultUnlocked: false },
  { id: 'hair_elven',      name: 'Half-Up Elven Locks',    rarity: 'Epic',   icon: '🌿', defaultUnlocked: false },
  { id: 'hair_drills',     name: 'Noble Twin Drill Curls', rarity: 'Legendary', icon: '💫', defaultUnlocked: false }
];

/* ==================== METAL & RARITY SYSTEM ==================== */
const METAL_TIERS = {
  bronze:     { id: 'bronze',     name: 'Bronze',        rarity: 'Common',    primary: '#b45309', highlight: '#fbbf24', shadow: '#78350f', accent: '#fde68a', glow: null },
  iron:       { id: 'iron',       name: 'Forged Iron',   rarity: 'Common',    primary: '#64748b', highlight: '#cbd5e1', shadow: '#334155', accent: '#e2e8f0', glow: null },
  steel:      { id: 'steel',      name: 'Tempered Steel',rarity: 'Rare',      primary: '#94a3b8', highlight: '#f8fafc', shadow: '#475569', accent: '#38bdf8', glow: 'rgba(56,189,248,0.35)' },
  mithril:    { id: 'mithril',    name: 'Mithril',       rarity: 'Rare',      primary: '#38bdf8', highlight: '#e0f2fe', shadow: '#0369a1', accent: '#bae6fd', glow: 'rgba(56,189,248,0.55)' },
  gold:       { id: 'gold',       name: 'Imperial Gold', rarity: 'Epic',      primary: '#f59e0b', highlight: '#fef08a', shadow: '#92400e', accent: '#ffffff', glow: 'rgba(250,204,21,0.55)' },
  obsidian:   { id: 'obsidian',   name: 'Void Obsidian', rarity: 'Epic',      primary: '#312e81', highlight: '#c084fc', shadow: '#090d16', accent: '#e879f9', glow: 'rgba(168,85,247,0.6)' },
  dragonfire: { id: 'dragonfire', name: 'Dragonfire',    rarity: 'Legendary', primary: '#dc2626', highlight: '#fde047', shadow: '#7f1d1d', accent: '#fb923c', glow: 'rgba(244,63,94,0.7)' },
  celestial:  { id: 'celestial',  name: 'Celestial',     rarity: 'Mythic',    primary: 'RAINBOW', highlight: '#ffffff', shadow: '#1e1b4b', accent: '#fde047', glow: 'rgba(253,224,71,0.85)' }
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

/* ==================== HATS (NON-METAL, DYEABLE) & METAL HELMETS (ALL ABOVE EYES!) ==================== */
const NON_METAL_HATS = [
  { id: 'none',           shape: 'none',          name: 'No Hat / Helmet',       rarity: 'Common',    icon: '🙂', defaultUnlocked: true,  desc: 'Show off your hairstyle!' },
  { id: 'hat_cat_ears',   shape: 'cat_ears',      name: 'Balerion Cat Ears',     rarity: 'Rare',      icon: '🐱', defaultUnlocked: false, desc: 'Cute cat ears (supports purchasable color swatches!).' },
  { id: 'hat_bunny_ears', shape: 'bunny_ears',    name: 'Meadow Bunny Ears',     rarity: 'Rare',      icon: '🐰', defaultUnlocked: false, desc: 'Tall floppy bunny ears (dyeable!).' },
  { id: 'hat_witch',      shape: 'wizard_hat',    name: 'Pointed Witch/Mage Hat',rarity: 'Common',    icon: '🧙', defaultUnlocked: true,  desc: 'Classic wide-brimmed pointed hat (dyeable!).' },
  { id: 'hat_bandana',    shape: 'bandana',       name: 'Corsair Bandana',       rarity: 'Common',    icon: '🏴‍☠️', defaultUnlocked: true,  desc: 'Tied pirate bandana sitting cleanly above the brow.' },
  { id: 'hat_tricorn',    shape: 'tricorn',       name: 'Captain Tricorn Hat',   rarity: 'Rare',      icon: '⛵', defaultUnlocked: false, desc: 'Three-cornered captain hat (dyeable!).' },
  { id: 'hat_flower',     shape: 'flower_crown',  name: 'Fae Blossom Wreath',    rarity: 'Rare',      icon: '🌸', defaultUnlocked: false, desc: 'Woven flower crown (dyeable!).' },
  { id: 'hat_headband',   shape: 'headband',      name: 'Shinobi Cloth Headband',rarity: 'Common',    icon: '🥷', defaultUnlocked: true,  desc: 'Tied forehead band above the eyes (dyeable!).' }
];

const HELMET_ARCHETYPES = [
  { shape: 'viking_horned',  name: 'Viking Horned Helm',    icon: '🪓', metals: ['bronze', 'iron', 'steel', 'mithril', 'gold', 'dragonfire'] },
  { shape: 'spartan_crest',  name: 'Spartan Plumed Helm',   icon: '🏛️', metals: ['bronze', 'iron', 'steel', 'gold', 'dragonfire'] },
  { shape: 'lion_visor',     name: 'Lion-Crest Open Helm',  icon: '🦁', metals: ['bronze', 'steel', 'gold', 'dragonfire', 'celestial'] },
  { shape: 'armet_visor',    name: 'Raised-Visor Armet',    icon: '🛡️', metals: ['iron', 'steel', 'mithril', 'gold', 'obsidian'] },
  { shape: 'plumed_paladin', name: 'Plumed Paladin Brow',   icon: '🪶', metals: ['steel', 'mithril', 'gold', 'dragonfire', 'celestial'] },
  { shape: 'spangenhelm',    name: 'Open Spangenhelm',      icon: '🗡️', metals: ['bronze', 'iron', 'steel', 'mithril'] },
  { shape: 'valkyrie_wing',  name: 'Valkyrie Winged Helm',  icon: '🪽', metals: ['steel', 'mithril', 'gold', 'celestial'] },
  { shape: 'samurai_kabuto', name: 'Samurai Kabuto Helm',   icon: '👹', metals: ['iron', 'steel', 'gold', 'dragonfire', 'celestial'] },
  { shape: 'kitsune_anbu',   name: 'Kitsune Side-Mask',     icon: '🦊', metals: ['steel', 'mithril', 'obsidian', 'dragonfire', 'celestial'] },
  { shape: 'royal_crown',    name: 'Sovereign Crown',       icon: '👑', metals: ['bronze', 'gold', 'mithril', 'dragonfire', 'celestial'] },
  { shape: 'templar_cross',  name: 'Templar Great-Helm',    icon: '✝️', metals: ['iron', 'steel', 'mithril', 'gold', 'celestial'] },
  { shape: 'dread_horns',    name: 'Dread Horned Great-Helm',icon:'😈', metals: ['iron', 'obsidian', 'dragonfire', 'celestial'] }
];

const HELMET_CATALOG = NON_METAL_HATS.map(h => ({ ...h, isMetal: false, metal: null }));
HELMET_ARCHETYPES.forEach(arch => {
  arch.metals.forEach(mKey => {
    const m = METAL_TIERS[mKey];
    HELMET_CATALOG.push({
      id: `helm_${arch.shape}_${mKey}`,
      shape: arch.shape,
      isMetal: true,
      metal: mKey,
      name: `${m.name} ${arch.name}`,
      rarity: m.rarity,
      icon: arch.icon,
      desc: `${m.rarity}-tier ${m.name.toLowerCase()} forged ${arch.name.toLowerCase()}.`
    });
  });
});

/* ==================== TOPS & BOTTOMS (SEPARATE CUSTOMIZABLE PIECES) ==================== */
const TOP_CATALOG = [
  { id: 'top_sailor',    name: 'Striped Corsair Tee',   rarity: 'Common',    icon: '👕', defaultUnlocked: true },
  { id: 'top_tunic',     name: 'Adventurer Tunic',      rarity: 'Common',    icon: '🧥', defaultUnlocked: true },
  { id: 'top_blouse',    name: 'Ruffled Blouse',        rarity: 'Common',    icon: '👚', defaultUnlocked: true },
  { id: 'top_corset',    name: 'Laced Corset Bodice',   rarity: 'Common',    icon: '🎀', defaultUnlocked: true },
  { id: 'top_labcoat',   name: 'Physics Lab Coat',      rarity: 'Common',    icon: '🥼', defaultUnlocked: true },
  { id: 'top_tabard',    name: 'Templar Cross Tabard',  rarity: 'Rare',      icon: '✝️', defaultUnlocked: false },
  { id: 'top_cuirass',   name: 'Forged Plate Cuirass',  rarity: 'Rare',      icon: '🛡️', defaultUnlocked: false },
  { id: 'top_shinobi',   name: 'Shinobi Wrap Gi',       rarity: 'Rare',      icon: '🥷', defaultUnlocked: false },
  { id: 'top_jonin',     name: 'Dragon-Clan Jonin Vest',rarity: 'Epic',      icon: '🐉', defaultUnlocked: false },
  { id: 'top_cyber',     name: 'Neon Netrunner Jacket', rarity: 'Epic',      icon: '🌆', defaultUnlocked: false },
  { id: 'top_dragon',    name: 'Phoenix Scale Mail',    rarity: 'Legendary', icon: '🔥', defaultUnlocked: false },
  { id: 'top_wizard',    name: 'Starlight Archmage Top',rarity: 'Epic',      icon: '✨', defaultUnlocked: false }
];

const BOTTOM_CATALOG = [
  { id: 'bot_trousers',  name: 'Rolled Trousers',       rarity: 'Common',    icon: '👖', defaultUnlocked: true },
  { id: 'bot_slacks',    name: 'Tailored Slacks',       rarity: 'Common',    icon: '👔', defaultUnlocked: true },
  { id: 'bot_mini',      name: 'Pleated Skirt',         rarity: 'Common',    icon: '👗', defaultUnlocked: true },
  { id: 'bot_breeches',  name: 'Corsair Breeches',      rarity: 'Common',    icon: '🏴‍☠️', defaultUnlocked: true },
  { id: 'bot_maxi',      name: 'Flowing Long Skirt',    rarity: 'Rare',      icon: '💃', defaultUnlocked: false },
  { id: 'bot_ruffle',    name: 'Tiered Ruffle Skirt',   rarity: 'Rare',      icon: '🌸', defaultUnlocked: false },
  { id: 'bot_tutu',      name: 'Swan Feather Tutu',     rarity: 'Epic',      icon: '🦢', defaultUnlocked: false },
  { id: 'bot_greaves',   name: 'Armored Knight Greaves',rarity: 'Rare',      icon: '🛡️', defaultUnlocked: false },
  { id: 'bot_hakama',    name: 'Shinobi Hakama Pants',  rarity: 'Rare',      icon: '🥷', defaultUnlocked: false },
  { id: 'bot_ballgown',  name: 'Royal Hoop Ballgown',   rarity: 'Legendary', icon: '👑', defaultUnlocked: false },
  { id: 'bot_necro',     name: 'Tattered Necro Skirt',  rarity: 'Epic',      icon: '💀', defaultUnlocked: false }
];

/* ==================== WEAPON ARCHETYPES (22 SILHOUETTES ACROSS METALS) ==================== */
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

/* ==================== COMPLETE OUTFITS ==================== */
const COMPLETE_OUTFITS = [
  { id: 'custom', name: 'Custom Mix & Match', rarity: 'Common', icon: '🎨', desc: 'Uses your chosen Top & Bottom!' },
  { id: 'outfit_paladin', name: 'Lionheart Royal Paladin', rarity: 'Legendary', icon: '🦁', topId: 'top_cuirass', botId: 'bot_greaves', topColor: 2, trimColor: 4, botColor: 11, accId: 2, accColor: 4 },
  { id: 'outfit_crusader', name: 'Templar Crusader', rarity: 'Epic', icon: '✝️', topId: 'top_tabard', botId: 'bot_greaves', topColor: 6, trimColor: 1, botColor: 11, accId: 2, accColor: 1 },
  { id: 'outfit_shinobi_viper', name: 'Phantom Viper Shinobi', rarity: 'Legendary', icon: '🥷', topId: 'top_shinobi', botId: 'bot_hakama', topColor: 5, trimColor: 7, botColor: 5, accId: 7, accColor: 7 },
  { id: 'outfit_shinobi_dragon', name: 'Dragon-Clan Jonin', rarity: 'Epic', icon: '🐉', topId: 'top_jonin', botId: 'bot_hakama', topColor: 2, trimColor: 4, botColor: 5, accId: 3, accColor: 9 },
  { id: 'outfit_ballgown', name: 'Royal Hoop Ballgown', rarity: 'Legendary', icon: '👗', topId: 'top_corset', botId: 'bot_ballgown', topColor: 12, trimColor: 4, botColor: 12, accId: 11, accColor: 4 },
  { id: 'outfit_swan_tutu', name: 'Swan Feather Tutu', rarity: 'Epic', icon: '🦢', topId: 'top_blouse', botId: 'bot_tutu', topColor: 6, trimColor: 12, botColor: 6, accId: 8, accColor: 13 },
  { id: 'outfit_necromancer', name: 'Crimson Bone Necromancer', rarity: 'Mythic', icon: '💀', topId: 'top_wizard', botId: 'bot_necro', topColor: 1, trimColor: 5, botColor: 1, accId: 15, accColor: 4 },
  { id: 'outfit_priestess', name: 'Sanctuary High Priestess', rarity: 'Legendary', icon: '🕯️', topId: 'top_blouse', botId: 'bot_maxi', topColor: 6, trimColor: 4, botColor: 6, accId: 17, accColor: 1 },
  { id: 'outfit_solar_phoenix', name: 'Solar Phoenix Armor', rarity: 'Legendary', icon: '🔥', topId: 'top_dragon', botId: 'bot_greaves', topColor: 1, trimColor: 16, botColor: 10, accId: 8, accColor: 16 },
  { id: 'outfit_cyberpunk', name: 'Neon Netrunner Suit', rarity: 'Epic', icon: '🌆', topId: 'top_cyber', botId: 'bot_slacks', topColor: 5, trimColor: 8, botColor: 5, accId: 6, accColor: 8 },
  { id: 'outfit_labcoat', name: 'Quantum Lab Scientist', rarity: 'Rare', icon: '🥼', topId: 'top_labcoat', botId: 'bot_slacks', topColor: 6, trimColor: 8, botColor: 11, accId: 3, accColor: 8 }
];

const FACES_CATALOG = [
  { id: 1,  name: 'Classic Determined',   rarity: 'Common', icon: '🙂', defaultUnlocked: true },
  { id: 2,  name: 'Sweet Lashes & Blush', rarity: 'Common', icon: '😊', defaultUnlocked: true },
  { id: 3,  name: 'Sparkle Eyes & Smile', rarity: 'Common', icon: '✨', defaultUnlocked: true },
  { id: 6,  name: 'Confident Smirk',      rarity: 'Common', icon: '😏', defaultUnlocked: true },
  { id: 8,  name: 'Playful Wink',         rarity: 'Common', icon: '😉', defaultUnlocked: true },
  { id: 4,  name: 'Corsair Eyepatch',     rarity: 'Rare',   icon: '🏴‍☠️', defaultUnlocked: false },
  { id: 5,  name: 'Bearded Captain',      rarity: 'Rare',   icon: '🧔', defaultUnlocked: false },
  { id: 7,  name: 'Balerion :3 Whiskers', rarity: 'Epic',   icon: '🐱', defaultUnlocked: false },
  { id: 9,  name: 'Einstein Mustache',    rarity: 'Epic',   icon: '👨‍🔬', defaultUnlocked: false },
  { id: 10, name: 'Neon Laser Visor',     rarity: 'Epic',   icon: '🥽', defaultUnlocked: false },
  { id: 11, name: 'Battle Roar Fangs',    rarity: 'Epic',   icon: '🧛', defaultUnlocked: false },
  { id: 12, name: 'Heart Sunglasses',     rarity: 'Rare',   icon: '😍', defaultUnlocked: false }
];

const ACCESSORIES_CATALOG = [
  { id: 1,  name: 'Gold Buckle Sash',         rarity: 'Common',    icon: '🎗️', defaultUnlocked: true },
  { id: 2,  name: 'Flowing Hero Cape',        rarity: 'Common',    icon: '🦸', defaultUnlocked: true },
  { id: 3,  name: 'Crossbody Bandolier',      rarity: 'Common',    icon: '🎒', defaultUnlocked: true },
  { id: 7,  name: 'Shinobi Neck Scarf',       rarity: 'Common',    icon: '🧣', defaultUnlocked: true },
  { id: 4,  name: 'Shoulder Parrot',          rarity: 'Epic',      icon: '🦜', defaultUnlocked: false },
  { id: 5,  name: 'Armored Pauldrons',        rarity: 'Rare',      icon: '🛡️', defaultUnlocked: false },
  { id: 6,  name: 'Floating Quantum Halo',    rarity: 'Mythic',    icon: '😇', defaultUnlocked: false },
  { id: 8,  name: 'Butterfly Wings',          rarity: 'Legendary', icon: '🦋', defaultUnlocked: false },
  { id: 9,  name: 'Brass Ritual Censer',      rarity: 'Rare',      icon: '🪔', defaultUnlocked: false },
  { id: 10, name: 'Skull Reliquary Censer',   rarity: 'Epic',      icon: '💀', defaultUnlocked: false },
  { id: 11, name: 'Golden Sanctuary Bell',    rarity: 'Rare',      icon: '🔔', defaultUnlocked: false },
  { id: 12, name: 'Twin Hanging Censers',     rarity: 'Epic',      icon: '⛓️', defaultUnlocked: false },
  { id: 13, name: 'Spiked Collar & Bells',    rarity: 'Epic',      icon: '📿', defaultUnlocked: false },
  { id: 14, name: 'Flowing Grimoire & Censer',rarity: 'Legendary', icon: '📜', defaultUnlocked: false },
  { id: 15, name: 'Triple-Skull Chain Censer',rarity: 'Legendary', icon: '☠️', defaultUnlocked: false },
  { id: 16, name: 'Cathedral Bell-Censer',    rarity: 'Epic',      icon: '⛪', defaultUnlocked: false },
  { id: 17, name: 'Crimson Necro Cloak',      rarity: 'Mythic',    icon: '🧛', defaultUnlocked: false }
];

const WARDROBE_PARTS = {
  body: [
    { id: 1, name: 'Classic Balanced',     topW: 15.5, waistW: 10.5, hipW: 11,   sx: 1.00, sy: 1.00 },
    { id: 2, name: 'Hourglass Curve',      topW: 14.5, waistW: 7.8,  hipW: 14,   sx: 0.98, sy: 1.02 },
    { id: 3, name: 'Soft Petite',          topW: 13.5, waistW: 8.8,  hipW: 11.5, sx: 0.92, sy: 0.93 },
    { id: 4, name: 'Broad Heroic',         topW: 19,   waistW: 13,   hipW: 12.5, sx: 1.10, sy: 1.04 },
    { id: 5, name: 'Slender Tall',         topW: 14,   waistW: 8.5,  hipW: 10.5, sx: 0.94, sy: 1.08 },
    { id: 6, name: 'Athletic Guardian',    topW: 17.5, waistW: 11,   hipW: 12,   sx: 1.05, sy: 1.02 }
  ]
};

function defaultWardrobeConfig() {
  return {
    enabled: true,
    outfitId: 'custom',
    topId: 'top_sailor',
    botId: 'bot_trousers',
    helmetId: 'none', // Pirate bandana NOT equipped by default!
    weaponId: 'default',
    hairId: 'hair_short',
    hairColor: 2,
    body: 1,
    shirtColor: 2, shirtTrim: 6,
    pantsColor: 11, shoeColor: 9,
    hatColor: 5, // Dye color for non-metal hats (including cat ears!)
    accColor: 4,
    face: 1, skinTone: 1,
    accessory: 1,
    unlockedColors: [1, 2, 3, 4, 5, 6],
    unlockedHairColors: [1, 2, 3, 4, 5],
    unlockedHairs: HAIR_CATALOG.filter(h => h.defaultUnlocked).map(h => h.id),
    unlockedTops: TOP_CATALOG.filter(t => t.defaultUnlocked).map(t => t.id),
    unlockedBottoms: BOTTOM_CATALOG.filter(b => b.defaultUnlocked).map(b => b.id),
    unlockedOutfits: ['custom'],
    unlockedHelmets: NON_METAL_HATS.filter(h => h.defaultUnlocked).map(h => h.id),
    unlockedWeapons: ['default'],
    unlockedFaces: FACES_CATALOG.filter(f => f.defaultUnlocked).map(f => f.id),
    unlockedAccessories: ACCESSORIES_CATALOG.filter(a => a.defaultUnlocked).map(a => a.id)
  };
}

function getWardrobeColorHex(list, id) {
  return (list.find(x => x.id === id) || list[0]).hex;
}

/* ==================== RENDER HAIRSTYLES ==================== */
function drawHeroHair(ctx, hairId, hairHex, p) {
  if (!hairId || hairId === 'hair_none') return;
  const wave = Math.sin(p * 1.4) * 2.2;
  ctx.save();
  ctx.fillStyle = hairHex;
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 1.6;

  if (hairId === 'hair_short' || hairId === 'hair_parted') {
    ctx.beginPath();
    ctx.arc(0, -24, 10.2, Math.PI * 0.9, Math.PI * 2.1);
    ctx.quadraticCurveTo(4, -27, -2, -26);
    ctx.quadraticCurveTo(-7, -27, -10, -22);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hairId === 'hair_fringe' || hairId === 'hair_pixie') {
    ctx.beginPath();
    ctx.arc(0, -23.5, 10.4, Math.PI * 0.85, Math.PI * 2.15);
    ctx.lineTo(8, -24); ctx.lineTo(3, -27); ctx.lineTo(-1, -24); ctx.lineTo(-6, -27); ctx.lineTo(-10, -22);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hairId === 'hair_spiky') {
    ctx.beginPath();
    ctx.moveTo(-10, -22); ctx.lineTo(-13, -31); ctx.lineTo(-6, -29); ctx.lineTo(-4, -37);
    ctx.lineTo(1, -30); ctx.lineTo(6, -36); ctx.lineTo(8, -28); ctx.lineTo(13, -30); ctx.lineTo(10, -22);
    ctx.quadraticCurveTo(0, -27, -10, -22);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hairId === 'hair_long' || hairId === 'hair_mermaid' || hairId === 'hair_elven') {
    // Back flowing hair curtain
    ctx.beginPath();
    ctx.moveTo(-10, -24); ctx.quadraticCurveTo(-14, -6, -12 + wave, 6);
    ctx.lineTo(12 + wave, 6); ctx.quadraticCurveTo(14, -6, 10, -24);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Top crown bangs
    ctx.beginPath(); ctx.arc(0, -24, 10.2, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hairId === 'hair_bob') {
    ctx.beginPath();
    ctx.arc(0, -23, 10.8, Math.PI * 0.8, Math.PI * 2.2);
    ctx.lineTo(11, -13); ctx.lineTo(-11, -13);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hairId === 'hair_ponytail') {
    ctx.beginPath();
    ctx.moveTo(8, -26); ctx.quadraticCurveTo(19, -25 + wave, 16, -11 + wave); ctx.quadraticCurveTo(11, -14, 8, -22);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -24, 10.2, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hairId === 'hair_pigtails' || hairId === 'hair_drills') {
    [-1, 1].forEach(dir => {
      ctx.beginPath();
      ctx.moveTo(dir * 9, -24);
      ctx.quadraticCurveTo(dir * 17, -20 + wave, dir * 14, -8 + wave);
      ctx.quadraticCurveTo(dir * 9, -11, dir * 8, -20);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    });
    ctx.beginPath(); ctx.arc(0, -24, 10.2, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hairId === 'hair_bun' || hairId === 'hair_topknot') {
    ctx.beginPath(); ctx.arc(0, -34, hairId === 'hair_bun' ? 5 : 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -24, 10.2, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hairId === 'hair_afro') {
    ctx.beginPath();
    ctx.arc(0, -27, 13.5, Math.PI * 0.85, Math.PI * 2.15);
    ctx.arc(-9, -24, 6, 0, Math.PI * 2);
    ctx.arc(9, -24, 6, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  } else if (hairId === 'hair_braid') {
    ctx.beginPath(); ctx.arc(0, -24, 10.6, Math.PI * 0.9, Math.PI * 2.1); ctx.fill(); ctx.stroke();
    ctx.fillRect(-10.5, -27, 21, 3.5); ctx.strokeRect(-10.5, -27, 21, 3.5);
  } else if (hairId === 'hair_mohawk') {
    ctx.beginPath();
    ctx.moveTo(-3, -29); ctx.lineTo(-2, -41); ctx.lineTo(3, -39); ctx.lineTo(4, -29);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

/* ==================== RENDER HATS & HELMETS (ALL STRICTLY ABOVE EYES, y <= -26) ==================== */
function drawHatOrHelmet(ctx, helmObj, customHatHex, p) {
  if (!helmObj || helmObj.shape === 'none') return;
  const isMetal = Boolean(helmObj.isMetal);
  const mCol = isMetal
    ? resolveMetalColors(helmObj.metal, p * 11)
    : { primary: customHatHex, highlight: '#fde047', shadow: '#0f172a', accent: '#f472b6', glow: null };

  ctx.save();
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = '#090d16';
  if (mCol.glow) {
    ctx.shadowColor = mCol.glow;
    ctx.shadowBlur = 7;
  }

  const shape = helmObj.shape;

  // Non-metal dyeable hats
  if (shape === 'cat_ears') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath();
    ctx.moveTo(-9, -28); ctx.lineTo(-11, -39); ctx.lineTo(-2, -31);
    ctx.moveTo(9, -28); ctx.lineTo(11, -39); ctx.lineTo(2, -31);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f472b6';
    ctx.beginPath();
    ctx.moveTo(-8, -29); ctx.lineTo(-9.5, -36); ctx.lineTo(-4, -31);
    ctx.moveTo(8, -29); ctx.lineTo(9.5, -36); ctx.lineTo(4, -31);
    ctx.fill();
  } else if (shape === 'bunny_ears') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath();
    ctx.ellipse(-5, -37, 2.8, 8.5, -0.15, 0, Math.PI * 2);
    ctx.ellipse(5, -37, 2.8, 8.5, 0.15, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fbcfe8';
    ctx.beginPath();
    ctx.ellipse(-5, -37, 1.3, 5.5, -0.15, 0, Math.PI * 2);
    ctx.ellipse(5, -37, 1.3, 5.5, 0.15, 0, Math.PI * 2);
    ctx.fill();
  } else if (shape === 'wizard_hat') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.ellipse(0, -29, 16, 3.2, 0, 0, Math.PI * 2);
    ctx.moveTo(-10, -29); ctx.lineTo(0, -49); ctx.lineTo(10, -29); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mCol.highlight; ctx.fillRect(-8, -32, 16, 2.5);
  } else if (shape === 'bandana') {
    // Sits cleanly above the eyes (y <= -26.5)
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.arc(0, -26.5, 9.5, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    const fl = Math.sin(p * 1.5) * 2.5;
    ctx.beginPath(); ctx.moveTo(9, -27); ctx.lineTo(16, -29 + fl); ctx.lineTo(14, -24 + fl); ctx.closePath(); ctx.fill();
  } else if (shape === 'tricorn') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath();
    ctx.moveTo(-17, -28); ctx.quadraticCurveTo(0, -26, 17, -28);
    ctx.lineTo(10, -38); ctx.quadraticCurveTo(0, -34, -10, -38);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15'; ctx.fillRect(-3, -34, 6, 3);
  } else if (shape === 'flower_crown') {
    const cols = [mCol.primary, '#facc15', '#38bdf8', '#f472b6', '#4ade80'];
    for (let i = -2; i <= 2; i++) {
      ctx.fillStyle = cols[(i + 2) % cols.length];
      ctx.beginPath(); ctx.arc(i * 4, -29.5 + Math.abs(i) * 0.6, 2.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  } else if (shape === 'headband') {
    ctx.fillStyle = mCol.primary;
    ctx.fillRect(-9.5, -29.5, 19, 3.5); ctx.strokeRect(-9.5, -29.5, 19, 3.5);
  }
  // Metal half-helms — ALL positioned strictly ABOVE the eyes (rim at y = -26.5!)
  else if (shape === 'viking_horned') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.arc(0, -26.5, 9.8, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mCol.highlight; ctx.fillRect(-10, -28.5, 20, 2.5);
    ctx.fillStyle = mCol.accent;
    ctx.beginPath();
    ctx.moveTo(-9, -28); ctx.quadraticCurveTo(-18, -34, -15, -43); ctx.lineTo(-7, -32);
    ctx.moveTo(9, -28); ctx.quadraticCurveTo(18, -34, 15, -43); ctx.lineTo(7, -32);
    ctx.fill(); ctx.stroke();
  } else if (shape === 'spartan_crest' || shape === 'plumed_paladin') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.arc(0, -26.5, 9.8, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mCol.highlight; ctx.fillRect(-10, -28, 20, 2.2);
    ctx.fillStyle = mCol.accent;
    ctx.beginPath();
    ctx.moveTo(-4, -35); ctx.quadraticCurveTo(4, -46, 15, -35); ctx.quadraticCurveTo(8, -32, 3, -35);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (shape === 'lion_visor') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.arc(0, -26.5, 10, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mCol.highlight;
    ctx.beginPath();
    ctx.moveTo(-10, -28); ctx.lineTo(-13, -34); ctx.lineTo(-5, -33); ctx.lineTo(0, -38); ctx.lineTo(5, -33); ctx.lineTo(13, -34); ctx.lineTo(10, -28);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (shape === 'armet_visor' || shape === 'spangenhelm') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.arc(0, -26.5, 9.8, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mCol.highlight;
    ctx.fillRect(-10, -28.5, 20, 2.5);
    if (shape === 'armet_visor') {
      // Raised visor peak above brow!
      ctx.beginPath(); ctx.moveTo(-8, -28); ctx.lineTo(0, -34); ctx.lineTo(8, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  } else if (shape === 'valkyrie_wing') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.arc(0, -26.5, 9.8, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mCol.highlight;
    ctx.beginPath();
    ctx.moveTo(-9, -28); ctx.lineTo(-20, -39); ctx.lineTo(-11, -33);
    ctx.moveTo(9, -28); ctx.lineTo(20, -39); ctx.lineTo(11, -33);
    ctx.fill(); ctx.stroke();
  } else if (shape === 'samurai_kabuto') {
    // Kabuto dome & brow plate strictly above eyes (y = -27)!
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.arc(0, -27, 10.2, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillRect(-12, -28.5, 24, 2.5);
    ctx.fillStyle = mCol.highlight;
    ctx.beginPath();
    ctx.moveTo(0, -30); ctx.quadraticCurveTo(-11, -36, -9, -44); ctx.lineTo(-3, -33);
    ctx.moveTo(0, -30); ctx.quadraticCurveTo(11, -36, 9, -44); ctx.lineTo(3, -33);
    ctx.fill(); ctx.stroke();
  } else if (shape === 'kitsune_anbu') {
    // Fox mask worn tilted on top of forehead above eyes!
    ctx.fillStyle = mCol.highlight;
    ctx.beginPath();
    ctx.moveTo(-7, -31); ctx.lineTo(-8, -39); ctx.lineTo(-2, -33);
    ctx.moveTo(7, -31); ctx.lineTo(8, -39); ctx.lineTo(2, -33);
    ctx.ellipse(0, -30, 8, 4.5, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  } else if (shape === 'royal_crown') {
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.moveTo(-9, -29); ctx.lineTo(-10, -39); ctx.lineTo(-4, -33); ctx.lineTo(0, -41); ctx.lineTo(4, -33); ctx.lineTo(10, -39); ctx.lineTo(9, -29); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (shape === 'templar_cross' || shape === 'dread_horns') {
    // Full great-helm (explicitly a full-face helm)
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.roundRect(-10.5, -34, 21, 20, [8, 8, 3, 3]); ctx.fill(); ctx.stroke();
    if (shape === 'templar_cross') {
      ctx.fillStyle = mCol.highlight;
      ctx.fillRect(-1.8, -33, 3.6, 18);
      ctx.fillRect(-9, -25, 18, 3);
    } else {
      ctx.fillStyle = mCol.highlight;
      ctx.beginPath();
      ctx.moveTo(-9, -31); ctx.quadraticCurveTo(-18, -38, -14, -46); ctx.lineTo(-6, -33);
      ctx.moveTo(9, -31); ctx.quadraticCurveTo(18, -38, 14, -46); ctx.lineTo(6, -33);
      ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#090d16';
    ctx.fillRect(-7, -24.5, 5, 2); ctx.fillRect(2, -24.5, 5, 2);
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
  const useOutfit = outfitObj.id !== 'custom';

  const activeTopId  = useOutfit ? outfitObj.topId    : (cfg.topId || 'top_sailor');
  const activeBotId  = useOutfit ? outfitObj.botId    : (cfg.botId || 'bot_trousers');
  const topColorId   = useOutfit ? outfitObj.topColor : (cfg.shirtColor || 2);
  const trimColorId  = useOutfit ? outfitObj.trimColor: (cfg.shirtTrim || 6);
  const botColorId   = useOutfit ? outfitObj.botColor : (cfg.pantsColor || 11);
  const activeAccId  = useOutfit ? outfitObj.accId    : (cfg.accessory || 1);
  const accColorId   = useOutfit ? outfitObj.accColor : (cfg.accColor || 4);

  const body      = WARDROBE_PARTS.body.find(b => b.id === (cfg.body || 1)) || WARDROBE_PARTS.body[0];
  const topCol    = getWardrobeColorHex(WARDROBE_COLORS, topColorId);
  const trimCol   = getWardrobeColorHex(WARDROBE_COLORS, trimColorId);
  const botCol    = getWardrobeColorHex(WARDROBE_COLORS, botColorId);
  const shoeCol   = getWardrobeColorHex(WARDROBE_COLORS, cfg.shoeColor || 9);
  const hatCol    = getWardrobeColorHex(WARDROBE_COLORS, cfg.hatColor || 5);
  const accCol    = getWardrobeColorHex(WARDROBE_COLORS, accColorId);
  const hairCol   = getWardrobeColorHex(HAIR_COLORS, cfg.hairColor || 2);
  const skinCol   = getWardrobeColorHex(WARDROBE_SKIN_TONES, cfg.skinTone || 1);

  const helmObj   = HELMET_CATALOG.find(h => h.id === cfg.helmetId) || HELMET_CATALOG[0];
  const wepObj    = WEAPON_CATALOG.find(w => w.id === cfg.weaponId) || WEAPON_CATALOG[0];
  const wepCol    = resolveMetalColors(wepObj.metal, t);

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

  // Back Wings (#8) or Cape (#2 / #17)
  if (activeAccId === 8) {
    const flap = Math.sin(p * 1.6) * 4;
    ctx.fillStyle = accCol;
    ctx.beginPath();
    ctx.moveTo(-4, -8); ctx.quadraticCurveTo(-24, -24 + flap, -18, 4); ctx.quadraticCurveTo(-10, 6, -4, 0);
    ctx.moveTo(4, -8);  ctx.quadraticCurveTo(24, -24 + flap, 18, 4);  ctx.quadraticCurveTo(10, 6, 4, 0);
    ctx.fill(); ctx.stroke();
  } else if (activeAccId === 2 || activeAccId === 17) {
    const wave = Math.sin(p * 1.3) * 4;
    ctx.fillStyle = activeAccId === 17 ? '#7f1d1d' : accCol;
    ctx.beginPath();
    ctx.moveTo(-topW + 1, -14); ctx.lineTo(topW - 1, -14);
    ctx.lineTo(topW + 9 + wave, 22);
    ctx.lineTo(-topW - 9 + wave, 22);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  // Bottoms (Pants, Skirts, Ballgown, Greaves)
  const isSkirt = ['bot_mini', 'bot_maxi', 'bot_ruffle', 'bot_tutu', 'bot_ballgown', 'bot_necro'].includes(activeBotId);
  if (isSkirt) {
    const skH = (activeBotId === 'bot_maxi' || activeBotId === 'bot_ballgown') ? 19 : 13;
    const skW = activeBotId === 'bot_ballgown' ? 21 : 16;
    if (skH < 18) {
      ctx.fillStyle = skinCol;
      ctx.fillRect(-hipW * 0.65, 6, 5.5, 9); ctx.fillRect(hipW * 0.65 - 5.5, 6, 5.5, 9);
      ctx.fillStyle = shoeCol;
      ctx.beginPath(); ctx.roundRect(-hipW * 0.68, 13, 6.5, 6, 2); ctx.roundRect(hipW * 0.68 - 6.5, 13, 6.5, 6, 2); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = botCol;
    ctx.beginPath();
    ctx.moveTo(-waistW, 2); ctx.lineTo(waistW, 2); ctx.lineTo(skW, skH); ctx.lineTo(-skW, skH);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = trimCol; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-skW + 2, skH - 2.5); ctx.lineTo(skW - 2, skH - 2.5); ctx.stroke();
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
  } else {
    ctx.fillStyle = botCol;
    ctx.beginPath();
    ctx.roundRect(-hipW * 0.78 + stride * 0.35, 4, 7.5, 11, 3);
    ctx.roundRect(hipW * 0.78 - 7.5 - stride * 0.35, 4, 7.5, 11, 3);
    ctx.fill(); ctx.stroke();

    const lx = -hipW * 0.78 + stride * 0.35 - 0.5;
    const rx = hipW * 0.78 - 7.5 - stride * 0.35 + 0.5;
    ctx.fillStyle = activeBotId === 'bot_greaves' ? '#94a3b8' : shoeCol;
    ctx.beginPath();
    ctx.roundRect(lx, 11, 8.5, 8, 2);
    ctx.roundRect(rx, 11, 8.5, 8, 2);
    ctx.fill(); ctx.stroke();
  }

  // Tops (Shirts, Tunics, Corset, Tabard, Cuirass, Lab Coat)
  ctx.fillStyle = topCol;
  ctx.beginPath();
  ctx.moveTo(-topW, -14); ctx.lineTo(topW, -14);
  ctx.lineTo(hipW, 5); ctx.lineTo(-hipW, 5);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  if (activeTopId === 'top_sailor') {
    ctx.fillStyle = trimCol;
    ctx.fillRect(-topW + 3, -9, (topW - 3) * 2, 2.5);
    ctx.fillRect(-topW + 5, -3, (topW - 5) * 2, 2.5);
  } else if (activeTopId === 'top_tabard') {
    ctx.fillStyle = trimCol;
    ctx.fillRect(-2, -13, 4, 17);
    ctx.fillRect(-8, -7, 16, 3.5);
  } else if (activeTopId === 'top_corset' || activeTopId === 'top_shinobi') {
    ctx.strokeStyle = trimCol; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-topW + 2, -13); ctx.lineTo(waistW, 3);
    ctx.moveTo(topW - 2, -13); ctx.lineTo(-waistW, 3);
    ctx.stroke();
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
  } else if (activeTopId === 'top_labcoat') {
    ctx.fillStyle = trimCol;
    ctx.fillRect(-2.5, -13, 5, 17);
  }

  // Waist Sash / Belt
  ctx.fillStyle = activeAccId === 1 ? accCol : trimCol;
  ctx.fillRect(-hipW + 1, 1, (hipW - 1) * 2, 4);
  ctx.strokeRect(-hipW + 1, 1, (hipW - 1) * 2, 4);
  ctx.fillStyle = '#fde047';
  ctx.fillRect(-3, 0.5, 6, 5);

  // Back Arm
  ctx.save();
  ctx.translate(topW - 1, -11);
  ctx.rotate(-slash * 0.35);
  ctx.fillStyle = topCol;
  ctx.beginPath(); ctx.roundRect(-2, 0, 6, 8, 2.5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = skinCol;
  ctx.beginPath(); ctx.roundRect(-2, 6, 6, 7, 2.5); ctx.fill(); ctx.stroke();
  ctx.restore();

  // Shoulder Pauldrons (#5) or Parrot (#4)
  if (activeAccId === 5) {
    ctx.fillStyle = accCol;
    ctx.beginPath(); ctx.arc(-topW, -12, 6, 0, Math.PI * 2); ctx.arc(topW, -12, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (activeAccId === 4) {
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
    ctx.fillStyle = '#22d3ee'; ctx.fillRect(-8, -24.5, 16, 4);
  } else if (faceId === 12) {
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath(); ctx.arc(-4.5, -22.5, 3.1, 0, Math.PI * 2); ctx.arc(4.5, -22.5, 3.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else {
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(-4, -22.5, 1.8, 0, Math.PI * 2); ctx.fill();
    if (faceId === 4) {
      ctx.beginPath(); ctx.arc(3.5, -22, 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-8, -25.5); ctx.lineTo(8, -19.5); ctx.stroke(); ctx.lineWidth = 2;
    } else if (faceId === 8) {
      ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(4, -22.5, 2, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke(); ctx.lineWidth = 2;
    } else {
      ctx.beginPath(); ctx.arc(4, -22.5, 1.8, 0, Math.PI * 2); ctx.fill();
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

  // Hair (rendered underneath open hats/helmets so hair peeks out naturally!)
  if (helmObj.shape !== 'templar_cross' && helmObj.shape !== 'dread_horns') {
    drawHeroHair(ctx, cfg.hairId || 'hair_short', hairCol, p);
  }

  // Hat or Metal Helmet (strictly above eyes!)
  drawHatOrHelmet(ctx, helmObj, hatCol, p);

  // Halo (#6), Scarf (#7) & Censers/Bells (#9-#17)
  if (activeAccId === 6) {
    ctx.strokeStyle = accCol; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(0, -43, 11, 3, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
  } else if (activeAccId === 7) {
    ctx.fillStyle = accCol;
    ctx.fillRect(-8, -14, 16, 4);
    ctx.beginPath(); ctx.moveTo(6, -12); ctx.lineTo(14, -6); ctx.lineTo(10, -4); ctx.closePath(); ctx.fill();
  } else if (activeAccId >= 9 && activeAccId <= 17) {
    const swingC = Math.sin(t * 0.08) * 2.2;
    const cx = topW + 5 + swingC;
    const cy = 6;
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(topW - 1, -2); ctx.lineTo(cx, cy - 5); ctx.stroke();
    if (activeAccId === 10 || activeAccId === 15) {
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath(); ctx.arc(cx, cy, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (activeAccId === 11 || activeAccId === 13 || activeAccId === 16) {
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
  ctx.fillStyle = topCol;
  ctx.beginPath(); ctx.roundRect(-4, 0, 6, 8, 2.5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = skinCol;
  ctx.beginPath(); ctx.roundRect(-4, 6, 6, 7, 2.5); ctx.fill(); ctx.stroke();
  drawMetalWeapon(ctx, wepObj.shape, wepCol, t);
  ctx.restore();

  ctx.restore();
}
