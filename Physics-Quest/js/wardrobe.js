// js/wardrobe.js — Modular Player Model, Separate Weapon/Helmet Type + Material Selector, Non-Blocking Hair & Miniaturized Item Previews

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

/* ==================== HAIR STYLES (19 STYLES — INCLUDING 2 AFRO SIZES, NEVER BLOCKING FACE) ==================== */
const HAIR_CATALOG = [
  { id: 'hair_none',       name: 'No Hair / Bald',         rarity: 'Common',    defaultUnlocked: true },
  { id: 'hair_short',      name: 'Short Tousled Crop',     rarity: 'Common',    defaultUnlocked: true },
  { id: 'hair_fringe',     name: 'Side-Swept Fringe',      rarity: 'Common',    defaultUnlocked: true },
  { id: 'hair_spiky',      name: 'Spiky Shonen Crest',     rarity: 'Common',    defaultUnlocked: true },
  { id: 'hair_long',       name: 'Long Flowing Locks',     rarity: 'Common',    defaultUnlocked: true },
  { id: 'hair_ponytail',   name: 'High Hero Ponytail',     rarity: 'Common',    defaultUnlocked: true },
  { id: 'hair_pigtails',   name: 'Twin Pigtails',          rarity: 'Common',    defaultUnlocked: true },
  { id: 'hair_bob',        name: 'Classic Shoulder Bob',   rarity: 'Common',    defaultUnlocked: true },
  { id: 'hair_bun',        name: 'Scholar Top Bun',        rarity: 'Common',    defaultUnlocked: true },
  { id: 'hair_afro',       name: 'Medium Afro Puff',       rarity: 'Common',    defaultUnlocked: true },
  { id: 'hair_afro_mega',  name: 'Colossal Afro Cloud',    rarity: 'Rare',      defaultUnlocked: true },
  { id: 'hair_parted',     name: 'Neat Side-Part',         rarity: 'Common',    defaultUnlocked: true },
  { id: 'hair_pixie',      name: 'Feathered Pixie Cut',    rarity: 'Common',    defaultUnlocked: true },
  { id: 'hair_braid',      name: 'Royal Braided Crown',    rarity: 'Rare',      defaultUnlocked: false },
  { id: 'hair_topknot',    name: 'Samurai Topknot',        rarity: 'Rare',      defaultUnlocked: false },
  { id: 'hair_mermaid',    name: 'Wavy Mermaid Cascade',   rarity: 'Epic',      defaultUnlocked: false },
  { id: 'hair_mohawk',     name: 'Punk Mohawk Crest',      rarity: 'Rare',      defaultUnlocked: false },
  { id: 'hair_elven',      name: 'Half-Up Elven Locks',    rarity: 'Epic',      defaultUnlocked: false },
  { id: 'hair_drills',     name: 'Noble Twin Drill Curls', rarity: 'Legendary', defaultUnlocked: false }
];

/* ==================== FORGED MATERIALS (SELECTABLE AFTER PICKING WEAPON OR METAL HELM) ==================== */
const METAL_TIERS = {
  bronze:     { id: 'bronze',     name: 'Bronze',        rarity: 'Common',    primary: '#b45309', highlight: '#fbbf24', shadow: '#78350f', accent: '#fde68a', glow: null, defaultUnlocked: true },
  iron:       { id: 'iron',       name: 'Forged Iron',   rarity: 'Common',    primary: '#64748b', highlight: '#cbd5e1', shadow: '#334155', accent: '#e2e8f0', glow: null, defaultUnlocked: true },
  steel:      { id: 'steel',      name: 'Tempered Steel',rarity: 'Rare',      primary: '#94a3b8', highlight: '#f8fafc', shadow: '#475569', accent: '#38bdf8', glow: 'rgba(56,189,248,0.35)', defaultUnlocked: false },
  mithril:    { id: 'mithril',    name: 'Mithril',       rarity: 'Rare',      primary: '#38bdf8', highlight: '#e0f2fe', shadow: '#0369a1', accent: '#bae6fd', glow: 'rgba(56,189,248,0.55)', defaultUnlocked: false },
  gold:       { id: 'gold',       name: 'Imperial Gold', rarity: 'Epic',      primary: '#f59e0b', highlight: '#fef08a', shadow: '#92400e', accent: '#ffffff', glow: 'rgba(250,204,21,0.55)', defaultUnlocked: false },
  obsidian:   { id: 'obsidian',   name: 'Void Obsidian', rarity: 'Epic',      primary: '#312e81', highlight: '#c084fc', shadow: '#090d16', accent: '#e879f9', glow: 'rgba(168,85,247,0.6)', defaultUnlocked: false },
  dragonfire: { id: 'dragonfire', name: 'Dragonfire',    rarity: 'Legendary', primary: '#dc2626', highlight: '#fde047', shadow: '#7f1d1d', accent: '#fb923c', glow: 'rgba(244,63,94,0.7)', defaultUnlocked: false },
  celestial:  { id: 'celestial',  name: 'Celestial',     rarity: 'Mythic',    primary: 'RAINBOW', highlight: '#ffffff', shadow: '#1e1b4b', accent: '#fde047', glow: 'rgba(253,224,71,0.85)', defaultUnlocked: false }
};

const MATERIAL_LIST = Object.values(METAL_TIERS);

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

/* ==================== HATS & HELMETS ==================== */
const HELMET_CATALOG = [
  { id: 'none',           shape: 'none',          name: 'No Hat / Helmet',        rarity: 'Common',    isMetal: false, defaultUnlocked: true },
  { id: 'hat_cat_ears',   shape: 'cat_ears',      name: 'Balerion Cat Ears',      rarity: 'Rare',      isMetal: false, defaultUnlocked: false },
  { id: 'hat_bunny_ears', shape: 'bunny_ears',    name: 'Meadow Bunny Ears',      rarity: 'Rare',      isMetal: false, defaultUnlocked: false },
  { id: 'hat_witch',      shape: 'wizard_hat',    name: 'Pointed Witch/Mage Hat', rarity: 'Common',    isMetal: false, defaultUnlocked: true },
  { id: 'hat_bandana',    shape: 'bandana',       name: 'Corsair Bandana',        rarity: 'Common',    isMetal: false, defaultUnlocked: true },
  { id: 'hat_tricorn',    shape: 'tricorn',       name: 'Captain Tricorn Hat',    rarity: 'Rare',      isMetal: false, defaultUnlocked: false },
  { id: 'hat_flower',     shape: 'flower_crown',  name: 'Fae Blossom Wreath',     rarity: 'Rare',      isMetal: false, defaultUnlocked: false },
  { id: 'hat_headband',   shape: 'headband',      name: 'Shinobi Cloth Headband', rarity: 'Common',    isMetal: false, defaultUnlocked: true },
  { id: 'hat_christmas',  shape: 'christmas_hat', name: 'Christmas Santa Hat',    rarity: 'Rare',      isMetal: false, seasonal: 'christmas', defaultUnlocked: false },
  { id: 'hat_necro_hood', shape: 'necro_hood',    name: 'Necromancer Executioner Hood', rarity: 'Mythic', isMetal: false, defaultUnlocked: false },
  { id: 'viking_horned',  shape: 'viking_horned', name: 'Viking Horned Helm',     rarity: 'Rare',      isMetal: true,  defaultUnlocked: false },
  { id: 'spartan_crest',  shape: 'spartan_crest', name: 'Spartan Plumed Helm',    rarity: 'Rare',      isMetal: true,  defaultUnlocked: false },
  { id: 'lion_visor',     shape: 'lion_visor',    name: 'Lion-Crest Open Helm',   rarity: 'Epic',      isMetal: true,  defaultUnlocked: false },
  { id: 'armet_visor',    shape: 'armet_visor',   name: 'Raised-Visor Armet',     rarity: 'Rare',      isMetal: true,  defaultUnlocked: false },
  { id: 'plumed_paladin', shape: 'plumed_paladin',name: 'Plumed Paladin Brow',    rarity: 'Epic',      isMetal: true,  defaultUnlocked: false },
  { id: 'spangenhelm',    shape: 'spangenhelm',   name: 'Open Spangenhelm',       rarity: 'Common',    isMetal: true,  defaultUnlocked: false },
  { id: 'valkyrie_wing',  shape: 'valkyrie_wing', name: 'Valkyrie Winged Helm',   rarity: 'Epic',      isMetal: true,  defaultUnlocked: false },
  { id: 'samurai_kabuto', shape: 'samurai_kabuto',name: 'Samurai Kabuto Helm',    rarity: 'Legendary', isMetal: true,  defaultUnlocked: false },
  { id: 'kitsune_anbu',   shape: 'kitsune_anbu',  name: 'Kitsune Side-Mask',      rarity: 'Epic',      isMetal: true,  defaultUnlocked: false },
  { id: 'royal_crown',    shape: 'royal_crown',   name: 'Sovereign Crown',        rarity: 'Legendary', isMetal: true,  defaultUnlocked: false },
  { id: 'templar_cross',  shape: 'templar_cross', name: 'Templar Great-Helm',     rarity: 'Epic',      isMetal: true,  defaultUnlocked: false },
  { id: 'dread_horns',    shape: 'dread_horns',   name: 'Dread Horned Great-Helm',rarity: 'Mythic',    isMetal: true,  defaultUnlocked: false }
];

/* ==================== TOPS & BOTTOMS ==================== */
const TOP_CATALOG = [
  { id: 'top_sailor',    name: 'Striped Corsair Tee',    rarity: 'Common',    defaultUnlocked: true },
  { id: 'top_tunic',     name: 'Adventurer Tunic',       rarity: 'Common',    defaultUnlocked: true },
  { id: 'top_blouse',    name: 'Ruffled Blouse',         rarity: 'Common',    defaultUnlocked: true },
  { id: 'top_corset',    name: 'Laced Corset Bodice',    rarity: 'Common',    defaultUnlocked: true },
  { id: 'top_labcoat',   name: 'Physics Lab Coat',       rarity: 'Common',    defaultUnlocked: true },
  { id: 'top_tabard',    name: 'Templar Cross Tabard',   rarity: 'Rare',      defaultUnlocked: false },
  { id: 'top_cuirass',   name: 'Forged Plate Cuirass',   rarity: 'Rare',      defaultUnlocked: false },
  { id: 'top_shinobi',   name: 'Shinobi Wrap Gi',        rarity: 'Rare',      defaultUnlocked: false },
  { id: 'top_jonin',     name: 'Dragon-Clan Jonin Vest', rarity: 'Epic',      defaultUnlocked: false },
  { id: 'top_cyber',     name: 'Neon Netrunner Jacket',  rarity: 'Epic',      defaultUnlocked: false },
  { id: 'top_dragon',    name: 'Phoenix Winged Armor',   rarity: 'Legendary', defaultUnlocked: false },
  { id: 'top_wizard',    name: 'Starlight Archmage Top', rarity: 'Epic',      defaultUnlocked: false }
];

const BOTTOM_CATALOG = [
  { id: 'bot_trousers',  name: 'Rolled Trousers',        rarity: 'Common',    defaultUnlocked: true },
  { id: 'bot_slacks',    name: 'Tailored Slacks',        rarity: 'Common',    defaultUnlocked: true },
  { id: 'bot_mini',      name: 'Pleated Skirt',          rarity: 'Common',    defaultUnlocked: true },
  { id: 'bot_breeches',  name: 'Corsair Breeches',       rarity: 'Common',    defaultUnlocked: true },
  { id: 'bot_maxi',      name: 'Flowing Long Skirt',     rarity: 'Rare',      defaultUnlocked: false },
  { id: 'bot_ruffle',    name: 'Tiered Ruffle Skirt',    rarity: 'Rare',      defaultUnlocked: false },
  { id: 'bot_tutu',      name: 'Swan Feather Tutu',      rarity: 'Epic',      defaultUnlocked: false },
  { id: 'bot_greaves',   name: 'Armored Knight Greaves', rarity: 'Rare',      defaultUnlocked: false },
  { id: 'bot_hakama',    name: 'Shinobi Hakama Pants',   rarity: 'Rare',      defaultUnlocked: false },
  { id: 'bot_ballgown',  name: 'Royal Hoop Ballgown',    rarity: 'Legendary', defaultUnlocked: false },
  { id: 'bot_necro',     name: 'Tattered Necro Skirt',   rarity: 'Epic',      defaultUnlocked: false }
];

/* ==================== UNIQUE WEAPONS ONLY ==================== */
const WEAPON_CATALOG = [
  { id: 'cutlass',      shape: 'cutlass',      name: 'Corsair Cutlass',     rarity: 'Common',    defaultUnlocked: true },
  { id: 'fortnite_pick',   shape: 'fortnite_pick',   name: 'Fortnite Pick',          rarity: 'Rare',      defaultUnlocked: false },
  { id: 'llama_pick',      shape: 'llama_pick',      name: 'Llama Pick',             rarity: 'Epic',      defaultUnlocked: false },
  { id: 'zengetsu',        shape: 'zengetsu',        name: 'The Zengetsu',           rarity: 'Mythic',    defaultUnlocked: false },
  { id: 'z_sword',         shape: 'z_sword',         name: 'The Z Sword',            rarity: 'Legendary', defaultUnlocked: false },
  { id: 'six_sages_sword', shape: 'six_sages_sword', name: 'Sword of the Six Sages', rarity: 'Mythic',    defaultUnlocked: false },
  { id: 'demon_slayer',    shape: 'demon_slayer',    name: 'The Demon Slayer',       rarity: 'Mythic',    defaultUnlocked: false },
  { id: 'gum_gum_fruit',   shape: 'gum_gum_fruit',   name: 'Gum Gum Fruit',          rarity: 'Legendary', defaultUnlocked: false },
  { id: 'fish_fish_fruit', shape: 'fish_fish_fruit', name: 'Fish Fish Fruit',        rarity: 'Legendary', defaultUnlocked: false },
  { id: 'boxing_gloves_w', shape: 'boxing_gloves_w', name: 'Boxing Gloves',          rarity: 'Rare',      defaultUnlocked: false },
  { id: 'greatsword',   shape: 'greatsword',   name: 'Greatsword',          rarity: 'Common',    defaultUnlocked: false },
  { id: 'claymore',     shape: 'claymore',     name: 'Templar Claymore',    rarity: 'Rare',      defaultUnlocked: false },
  { id: 'katana',       shape: 'katana',       name: 'Forged Katana',       rarity: 'Rare',      defaultUnlocked: false },
  { id: 'rapier',       shape: 'rapier',       name: 'Duelist Rapier',      rarity: 'Rare',      defaultUnlocked: false },
  { id: 'battle_axe',   shape: 'battle_axe',   name: 'Viking Battle Axe',   rarity: 'Common',    defaultUnlocked: false },
  { id: 'exec_axe',     shape: 'exec_axe',     name: 'Double-Bit Greataxe', rarity: 'Epic',      defaultUnlocked: false },
  { id: 'halberd',      shape: 'halberd',      name: 'Royal Halberd',       rarity: 'Rare',      defaultUnlocked: false },
  { id: 'warhammer',    shape: 'warhammer',    name: 'Siege Warhammer',     rarity: 'Rare',      defaultUnlocked: false },
  { id: 'morning_star', shape: 'morning_star', name: 'Morning Star Flail',  rarity: 'Epic',      defaultUnlocked: false },
  { id: 'mace',         shape: 'mace',         name: 'Flanged Mace',        rarity: 'Common',    defaultUnlocked: false },
  { id: 'trident',      shape: 'trident',      name: 'Tidal Trident',       rarity: 'Epic',      defaultUnlocked: false },
  { id: 'glaive',       shape: 'glaive',       name: 'Crescent Glaive',     rarity: 'Rare',      defaultUnlocked: false },
  { id: 'scythe',       shape: 'scythe',       name: 'Reaper Scythe',       rarity: 'Legendary', defaultUnlocked: false },
  { id: 'sai',          shape: 'sai',          name: 'Shinobi Sai',         rarity: 'Rare',      defaultUnlocked: false },
  { id: 'kusarigama',   shape: 'kusarigama',   name: 'Kusarigama Sickle',   rarity: 'Epic',      defaultUnlocked: false },
  { id: 'kunai',        shape: 'kunai',        name: 'Shadow Kunai',        rarity: 'Common',    defaultUnlocked: false },
  { id: 'shuriken',     shape: 'shuriken',     name: 'Giant Shuriken',      rarity: 'Epic',      defaultUnlocked: false },
  { id: 'star_wand',    shape: 'star_wand',    name: 'Starlight Wand',      rarity: 'Rare',      defaultUnlocked: false },
  { id: 'orb_staff',    shape: 'orb_staff',    name: 'Vector Orb Staff',    rarity: 'Epic',      defaultUnlocked: false },
  { id: 'tesla_coil',   shape: 'tesla_coil',   name: 'Tesla Plasma Spire',  rarity: 'Legendary', defaultUnlocked: false },
  { id: 'necro_scroll', shape: 'necro_scroll', name: 'Eldritch Scroll',     rarity: 'Mythic',    defaultUnlocked: false },
  { id: 'snowball',          shape: 'snowball',          name: 'Frosty Snowball',          rarity: 'Rare',      seasonal: 'christmas', defaultUnlocked: false },
  { id: 'wado_ichimonji',    shape: 'wado_ichimonji',    name: 'Wado Ichimonji',            rarity: 'Legendary', defaultUnlocked: false },
  { id: 'sandai_kitetsu',    shape: 'sandai_kitetsu',    name: 'Sandai Kitetsu',            rarity: 'Epic',      defaultUnlocked: false },
  { id: 'yubashiri',         shape: 'yubashiri',         name: 'Yubashiri',                 rarity: 'Rare',      defaultUnlocked: false },
  { id: 'shusui',            shape: 'shusui',            name: 'Shusui (Black Blade)',      rarity: 'Legendary', defaultUnlocked: false },
  { id: 'enma_zoro',         shape: 'enma_zoro',         name: 'Enma (Haki Drain)',         rarity: 'Mythic',    defaultUnlocked: false },
  { id: 'saber_jedi',        shape: 'saber_jedi',        name: 'Guardian Lightsaber',       rarity: 'Rare',      defaultUnlocked: false },
  { id: 'saber_sith',        shape: 'saber_sith',        name: 'Sith Crossguard Saber',     rarity: 'Epic',      defaultUnlocked: false },
  { id: 'saber_curved',      shape: 'saber_curved',      name: 'Curved Duelist Saber',      rarity: 'Legendary', defaultUnlocked: false },
  { id: 'saber_double',      shape: 'saber_double',      name: 'Double-Bladed Saberstaff',  rarity: 'Legendary', defaultUnlocked: false },
  { id: 'saber_assassin',    shape: 'saber_assassin',    name: 'Shadow Assassin Saber',     rarity: 'Mythic',    defaultUnlocked: false },
  { id: 'wrist_assassin',    shape: 'wrist_assassin',    name: 'Hidden Assassin Blade',     rarity: 'Epic',      defaultUnlocked: false },
  { id: 'wrist_twin_claw',   shape: 'wrist_twin_claw',   name: 'Dual Razor Gauntlet',       rarity: 'Legendary', defaultUnlocked: false },
  { id: 'wrist_plasma',      shape: 'wrist_plasma',      name: 'Arcane Wrist-Blade',        rarity: 'Mythic',    defaultUnlocked: false },
  { id: 'staff_elder_v2',    shape: 'staff_elder_v2',    name: 'Elder Wand (Upgraded)',     rarity: 'Mythic',    defaultUnlocked: false },
  { id: 'staff_astral_v2',   shape: 'staff_astral_v2',   name: 'Astral Staff (Upgraded)',   rarity: 'Mythic',    defaultUnlocked: false },
  { id: 'staff_pyre_v2',     shape: 'staff_pyre_v2',     name: 'Pyre Staff (Upgraded)',     rarity: 'Legendary', defaultUnlocked: false },
  { id: 'staff_frost_v2',    shape: 'staff_frost_v2',    name: 'Glacial Rod (Upgraded)',    rarity: 'Epic',      defaultUnlocked: false },
  { id: 'wand_phoenix',      shape: 'wand_phoenix',      name: 'Phoenix Feather Wand',      rarity: 'Legendary', defaultUnlocked: false },
  { id: 'wand_starfall',     shape: 'wand_starfall',     name: 'Starfall Crystal Wand',     rarity: 'Epic',      defaultUnlocked: false },
  { id: 'rod_archmage_void', shape: 'rod_archmage_void', name: 'Void Archmage Rod',         rarity: 'Mythic',    defaultUnlocked: false }
];

/* ==================== DISTINCT COMPLETE OUTFITS ==================== */
const COMPLETE_OUTFITS = [
  { id: 'custom',               name: 'Custom Mix & Match',       rarity: 'Common',    defaultUnlocked: true },
  { id: 'outfit_fishstick',     name: 'Fishstick',              rarity: 'Epic',      topId: 'top_tunic', botId: 'bot_trousers', topColor: 14, trimColor: 9,  botColor: 10, accId: 1, accColor: 9 },
  { id: 'outfit_cuddle_leader', name: 'Cuddle Team Leader',     rarity: 'Epic',      topId: 'top_tunic', botId: 'bot_trousers', topColor: 12, trimColor: 6,  botColor: 12, accId: 1, accColor: 6 },
  { id: 'outfit_peely',         name: 'Peely',                  rarity: 'Epic',      topId: 'top_tunic', botId: 'bot_trousers', topColor: 16, trimColor: 9,  botColor: 16, accId: 1, accColor: 9 },
  { id: 'outfit_renegade',      name: 'Renegade Raider',        rarity: 'Legendary', topId: 'top_tunic', botId: 'bot_trousers', topColor: 10, trimColor: 9,  botColor: 11, accId: 1, accColor: 9 },
  { id: 'outfit_galaxy',        name: 'Galaxy Skin',            rarity: 'Mythic',    topId: 'top_tunic', botId: 'bot_trousers', topColor: 7,  trimColor: 8,  botColor: 7,  accId: 6, accColor: 8 },
  { id: 'outfit_paladin',       name: 'Lionheart Royal Paladin',  rarity: 'Legendary', topId: 'top_cuirass', botId: 'bot_greaves',  topColor: 2,  trimColor: 4,  botColor: 11, accId: 5,  accColor: 4 },
  { id: 'outfit_crusader',      name: 'Templar Crusader',         rarity: 'Epic',      topId: 'top_tabard',  botId: 'bot_trousers', topColor: 6,  trimColor: 1,  botColor: 5,  accId: 2,  accColor: 1 },
  { id: 'outfit_shinobi_viper', name: 'Phantom Viper Shinobi',    rarity: 'Legendary', topId: 'top_shinobi', botId: 'bot_hakama',   topColor: 5,  trimColor: 7,  botColor: 5,  accId: 7,  accColor: 7 },
  { id: 'outfit_shinobi_dragon',name: 'Dragon-Clan Jonin',        rarity: 'Epic',      topId: 'top_jonin',   botId: 'bot_breeches', topColor: 3,  trimColor: 4,  botColor: 9,  accId: 3,  accColor: 9 },
  { id: 'outfit_ballgown',      name: 'Royal Hoop Ballgown',      rarity: 'Legendary', topId: 'top_corset',  botId: 'bot_ballgown', topColor: 12, trimColor: 4,  botColor: 12, accId: 11, accColor: 4 },
  { id: 'outfit_swan_tutu',     name: 'Swan Feather Tutu',        rarity: 'Epic',      topId: 'top_corset',  botId: 'bot_tutu',     topColor: 6,  trimColor: 12, botColor: 6,  accId: 1,  accColor: 12 },
  { id: 'outfit_necromancer',   name: 'Crimson Bone Necromancer', rarity: 'Mythic',    topId: 'top_wizard',  botId: 'bot_necro',    topColor: 1,  trimColor: 5,  botColor: 5,  accId: 17, accColor: 1, helmetId: 'hat_necro_hood' },
  { id: 'outfit_priestess',     name: 'Sanctuary High Priestess', rarity: 'Legendary', topId: 'top_tunic',   botId: 'bot_maxi',     topColor: 6,  trimColor: 4,  botColor: 14, accId: 11, accColor: 4 },
  { id: 'outfit_solar_phoenix', name: 'Solar Phoenix Armor',      rarity: 'Legendary', topId: 'top_dragon',  botId: 'bot_greaves',  topColor: 1,  trimColor: 4,  botColor: 4,  accId: 5,  accColor: 4 },
  { id: 'outfit_cyberpunk',     name: 'Neon Netrunner Suit',      rarity: 'Epic',      topId: 'top_cyber',   botId: 'bot_slacks',   topColor: 5,  trimColor: 8,  botColor: 5,  accId: 6,  accColor: 8 },
  { id: 'outfit_labcoat',       name: 'Quantum Lab Scientist',    rarity: 'Rare',      topId: 'top_labcoat', botId: 'bot_slacks',   topColor: 6,  trimColor: 8,  botColor: 2,  accId: 1,  accColor: 8 },
  { id: 'outfit_snowman',       name: 'Frosty Snowman Suit',      rarity: 'Epic',      seasonal: 'christmas', topId: 'top_tunic',   botId: 'bot_trousers', topColor: 6,  trimColor: 1,  botColor: 6,  accId: 7,  accColor: 1 },
  { id: 'outfit_santa',         name: 'Santa Claus Costume',      rarity: 'Legendary', seasonal: 'christmas', topId: 'top_tunic',   botId: 'bot_trousers', topColor: 1,  trimColor: 6,  botColor: 1,  accId: 1,  accColor: 4, helmetId: 'hat_christmas' },
  { id: 'outfit_grinch',        name: 'Grinch Holiday Suit',      rarity: 'Legendary', seasonal: 'christmas', topId: 'top_tunic',   botId: 'bot_trousers', topColor: 1,  trimColor: 6,  botColor: 3,  accId: 18, accColor: 3 }
];

const FACES_CATALOG = [
  { id: 1,  name: 'Classic Determined',   rarity: 'Common', defaultUnlocked: true },
  { id: 2,  name: 'Sweet Lashes & Blush', rarity: 'Common', defaultUnlocked: true },
  { id: 3,  name: 'Sparkle Eyes & Smile', rarity: 'Common', defaultUnlocked: true },
  { id: 6,  name: 'Confident Smirk',      rarity: 'Common', defaultUnlocked: true },
  { id: 8,  name: 'Playful Wink',         rarity: 'Common', defaultUnlocked: true },
  { id: 4,  name: 'Corsair Eyepatch',     rarity: 'Rare',   defaultUnlocked: false },
  { id: 5,  name: 'Bearded Captain',      rarity: 'Rare',   defaultUnlocked: false },
  { id: 7,  name: 'Balerion :3 Whiskers', rarity: 'Epic',   defaultUnlocked: false },
  { id: 9,  name: 'Einstein Mustache',    rarity: 'Epic',   defaultUnlocked: false },
  { id: 10, name: 'Neon Laser Visor',     rarity: 'Epic',   defaultUnlocked: false },
  { id: 11, name: 'Battle Roar Fangs',    rarity: 'Epic',   defaultUnlocked: false },
  { id: 12, name: 'Heart Sunglasses',     rarity: 'Rare',   defaultUnlocked: false }
];

const ACCESSORIES_CATALOG = [
  { id: 1,  name: 'Gold Buckle Sash',          rarity: 'Common',    defaultUnlocked: true },
  { id: 2,  name: 'Flowing Hero Cape',         rarity: 'Common',    defaultUnlocked: true },
  { id: 3,  name: 'Crossbody Bandolier',       rarity: 'Common',    defaultUnlocked: true },
  { id: 7,  name: 'Shinobi Neck Scarf',        rarity: 'Common',    defaultUnlocked: true },
  { id: 4,  name: 'Shoulder Parrot',           rarity: 'Epic',      defaultUnlocked: false },
  { id: 5,  name: 'Armored Pauldrons',         rarity: 'Rare',      defaultUnlocked: false },
  { id: 6,  name: 'Floating Quantum Halo',     rarity: 'Mythic',    defaultUnlocked: false },
  { id: 8,  name: 'Butterfly Wings',           rarity: 'Legendary', defaultUnlocked: false },
  { id: 9,  name: 'Brass Ritual Censer',       rarity: 'Rare',      defaultUnlocked: false },
  { id: 10, name: 'Skull Reliquary Censer',    rarity: 'Epic',      defaultUnlocked: false },
  { id: 11, name: 'Golden Sanctuary Bell',     rarity: 'Rare',      defaultUnlocked: false },
  { id: 12, name: 'Twin Hanging Censers',      rarity: 'Epic',      defaultUnlocked: false },
  { id: 13, name: 'Spiked Collar & Bells',     rarity: 'Epic',      defaultUnlocked: false },
  { id: 14, name: 'Eldritch Hip Grimoire',     rarity: 'Legendary', defaultUnlocked: false },
  { id: 15, name: 'Triple-Skull Chain Censer', rarity: 'Legendary', defaultUnlocked: false },
  { id: 16, name: 'Cathedral Bell-Censer',     rarity: 'Epic',      defaultUnlocked: false },
  { id: 17, name: 'Crimson Necro Cloak',       rarity: 'Mythic',    defaultUnlocked: false },
  { id: 18, name: 'Holly Sprig',               rarity: 'Rare',      seasonal: 'christmas', defaultUnlocked: false },
  { id: 19, name: 'Pink Spiky Coat',    rarity: 'Epic',      defaultUnlocked: false },
  { id: 20, name: 'Black Spiky Coat',   rarity: 'Epic',      defaultUnlocked: false },
  { id: 21, name: 'Boxing Gloves',      rarity: 'Rare',      defaultUnlocked: false },
  { id: 22, name: 'Bandana',            rarity: 'Common',    defaultUnlocked: false },
  { id: 23, name: 'Shades',             rarity: 'Rare',      defaultUnlocked: false },
  { id: 24, name: 'Kung Fu Panda',      rarity: 'Legendary', defaultUnlocked: false },
  { id: 25, name: 'SKULL TROOPER',      rarity: 'Mythic',    defaultUnlocked: false },
  
];

const WARDROBE_PARTS = {
  body: [
    { id: 1, name: 'Classic Balanced',  topW: 15.5, waistW: 10.5, hipW: 11,   sx: 1.00, sy: 1.00 },
    { id: 2, name: 'Hourglass Curve',   topW: 14.5, waistW: 7.8,  hipW: 14,   sx: 0.98, sy: 1.02 },
    { id: 3, name: 'Soft Petite',       topW: 13.5, waistW: 8.8,  hipW: 11.5, sx: 0.92, sy: 0.93 },
    { id: 4, name: 'Broad Heroic',      topW: 19,   waistW: 13,   hipW: 12.5, sx: 1.10, sy: 1.04 },
    { id: 5, name: 'Slender Tall',      topW: 14,   waistW: 8.5,  hipW: 10.5, sx: 0.94, sy: 1.08 },
    { id: 6, name: 'Athletic Guardian', topW: 17.5, waistW: 11,   hipW: 12,   sx: 1.05, sy: 1.02 }
  ]
};

function defaultWardrobeConfig() {
  return {
    enabled: true,
    outfitId: 'custom',
    topId: 'top_sailor',
    botId: 'bot_trousers',
    helmetId: 'none',
    helmetMetal: 'iron',
    weaponId: 'cutlass',
    weaponMetal: 'iron',
    hairId: 'hair_short',
    hairColor: 2,
    body: 1,
    shirtColor: 2, shirtTrim: 6,
    pantsColor: 11, shoeColor: 9,
    hatColor: 5,
    accColor: 4,
    face: 1, skinTone: 1,
    accessory: 1,
    unlockedColors: [1, 2, 3, 4, 5, 6],
    unlockedHairColors: [1, 2, 3, 4, 5],
    unlockedMaterials: ['bronze', 'iron'],
    unlockedHairs: HAIR_CATALOG.filter(h => h.defaultUnlocked).map(h => h.id),
    unlockedTops: TOP_CATALOG.filter(t => t.defaultUnlocked).map(t => t.id),
    unlockedBottoms: BOTTOM_CATALOG.filter(b => b.defaultUnlocked).map(b => b.id),
    unlockedOutfits: ['custom'],
    unlockedHelmets: HELMET_CATALOG.filter(h => h.defaultUnlocked).map(h => h.id),
    unlockedWeapons: ['cutlass'],
    unlockedFaces: FACES_CATALOG.filter(f => f.defaultUnlocked).map(f => f.id),
    unlockedAccessories: ACCESSORIES_CATALOG.filter(a => a.defaultUnlocked).map(a => a.id)
  };
}

function getWardrobeColorHex(list, id) {
  return (list.find(x => x.id === id) || list[0]).hex;
}

/* ==================== HAIR LAYER 1: BACK HAIR (RENDERED BEHIND HEAD SO FACE IS NEVER BLOCKED) ==================== */
function drawHeroBackHair(ctx, hairId, hairHex, p) {
  if (!hairId || hairId === 'hair_none') return;
  const wave = Math.sin(p * 1.4) * 2.2;
  ctx.save();
  ctx.fillStyle = hairHex;
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 1.6;

  if (hairId === 'hair_long' || hairId === 'hair_mermaid' || hairId === 'hair_elven') {
    ctx.beginPath();
    ctx.moveTo(-10.5, -23);
    ctx.quadraticCurveTo(-15, -6, -12 + wave, 7);
    ctx.lineTo(12 + wave, 7);
    ctx.quadraticCurveTo(15, -6, 10.5, -23);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else if (hairId === 'hair_bob') {
    ctx.beginPath();
    ctx.moveTo(-10.5, -24);
    ctx.lineTo(-12.5, -12);
    ctx.lineTo(12.5, -12);
    ctx.lineTo(10.5, -24);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else if (hairId === 'hair_ponytail') {
    ctx.beginPath();
    ctx.moveTo(8, -26);
    ctx.quadraticCurveTo(19, -24 + wave, 16, -9 + wave);
    ctx.quadraticCurveTo(11, -13, 8, -21);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else if (hairId === 'hair_pigtails' || hairId === 'hair_drills') {
    [-1, 1].forEach(dir => {
      ctx.beginPath();
      ctx.moveTo(dir * 8.5, -23);
      ctx.quadraticCurveTo(dir * 18, -19 + wave, dir * 14.5, -7 + wave);
      ctx.quadraticCurveTo(dir * 9.5, -11, dir * 8, -19);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    });
  } else if (hairId === 'hair_afro') {
    // Medium Curly Afro Puff
    ctx.beginPath();
    ctx.arc(0, -25, 13.5, Math.PI * 0.78, Math.PI * 2.22);
    ctx.arc(-9.5, -22, 5.5, 0, Math.PI * 2);
    ctx.arc(9.5, -22, 5.5, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  } else if (hairId === 'hair_afro_mega') {
    // Colossal Curly Afro Cloud (2nd large afro size!)
    ctx.beginPath();
    ctx.arc(0, -27, 19.5, Math.PI * 0.72, Math.PI * 2.28);
    ctx.arc(-14.5, -23, 8.2, 0, Math.PI * 2);
    ctx.arc(14.5, -23, 8.2, 0, Math.PI * 2);
    ctx.arc(-9.5, -36, 7.5, 0, Math.PI * 2);
    ctx.arc(9.5, -36, 7.5, 0, Math.PI * 2);
    ctx.arc(0, -40, 8.0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

/* ==================== HAIR LAYER 2: TOP CROWN & SIDE LOCKS (STRICTLY ABOVE EYES y <= -26.5 & OUTSIDE FACE) ==================== */
function drawHeroFrontHair(ctx, hairId, hairHex, p) {
  if (!hairId || hairId === 'hair_none') return;
  ctx.save();
  ctx.fillStyle = hairHex;
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 1.6;

  if (hairId === 'hair_short' || hairId === 'hair_parted' || hairId === 'hair_long' || hairId === 'hair_bob' || hairId === 'hair_ponytail' || hairId === 'hair_pigtails' || hairId === 'hair_mermaid' || hairId === 'hair_elven' || hairId === 'hair_drills') {
    ctx.beginPath();
    ctx.arc(0, -26.5, 9.6, Math.PI, 0);
    ctx.lineTo(10.2, -20);
    ctx.lineTo(8.5, -25.5);
    ctx.lineTo(-8.5, -25.5);
    ctx.lineTo(-10.2, -20);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else if (hairId === 'hair_fringe' || hairId === 'hair_pixie') {
    ctx.beginPath();
    ctx.arc(0, -26.5, 9.8, Math.PI, 0);
    ctx.lineTo(10.2, -20.5);
    ctx.lineTo(7, -26);
    ctx.lineTo(2, -28);
    ctx.lineTo(-3, -25.8);
    ctx.lineTo(-7, -27.5);
    ctx.lineTo(-10.2, -20.5);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else if (hairId === 'hair_spiky') {
    ctx.beginPath();
    ctx.moveTo(-9.8, -24.5);
    ctx.lineTo(-13, -32);
    ctx.lineTo(-6, -29.5);
    ctx.lineTo(-4, -37.5);
    ctx.lineTo(1, -30.5);
    ctx.lineTo(6, -36.5);
    ctx.lineTo(8, -29);
    ctx.lineTo(13, -31.5);
    ctx.lineTo(9.8, -24.5);
    ctx.quadraticCurveTo(0, -28, -9.8, -24.5);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else if (hairId === 'hair_bun' || hairId === 'hair_topknot') {
    ctx.beginPath();
    ctx.arc(0, -35, hairId === 'hair_bun' ? 5 : 4, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -26.5, 9.6, Math.PI, 0);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else if (hairId === 'hair_braid') {
    ctx.beginPath();
    ctx.arc(0, -27.5, 9.8, Math.PI, 0);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(-9.5, -30.5, 19, 3.2, 1.5);
    ctx.fill(); ctx.stroke();
  } else if (hairId === 'hair_mohawk') {
    ctx.beginPath();
    ctx.moveTo(-3, -29.5);
    ctx.lineTo(-2, -41.5);
    ctx.lineTo(3, -39.5);
    ctx.lineTo(4, -29.5);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

/* ==================== RENDER HATS & HELMETS ==================== */
function drawHatOrHelmet(ctx, helmObj, customHatHex, helmMetalId, p) {
  if (!helmObj || helmObj.shape === 'none') return;
  const isMetal = Boolean(helmObj.isMetal);
  const mCol = isMetal
    ? resolveMetalColors(helmMetalId || 'iron', p * 11)
    : { primary: customHatHex, highlight: '#fde047', shadow: '#0f172a', accent: '#f472b6', glow: null };

  ctx.save();
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = '#090d16';
  if (mCol.glow) {
    ctx.shadowColor = mCol.glow;
    ctx.shadowBlur = 7;
  }

  const shape = helmObj.shape;

  if (shape === 'cat_ears') {
    // Solid one color: pure jet-black Balerion Cat Ears!
    ctx.fillStyle = '#090d16';
    ctx.beginPath();
    ctx.moveTo(-9.5, -27.5); ctx.lineTo(-11.5, -39.5); ctx.lineTo(-2, -30.5);
    ctx.moveTo(9.5, -27.5);  ctx.lineTo(11.5, -39.5);  ctx.lineTo(2, -30.5);
    ctx.fill(); ctx.stroke();
  } else if (shape === 'necro_hood') {
    // Crimson Necromancer Executioner Hood with spiked iron halo & shadowed cowl
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(0, -23, 13.5, Math.PI * 0.80, Math.PI * 2.20); ctx.stroke();
    ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.2;
    for (let k = 0; k < 5; k++) {
      const a = Math.PI * 0.85 + (k / 4) * Math.PI * 1.30;
      const bx = Math.cos(a) * 13.5, by = -23 + Math.sin(a) * 13.5;
      ctx.beginPath();
      ctx.moveTo(bx - Math.sin(a) * 2, by + Math.cos(a) * 2);
      ctx.lineTo(Math.cos(a) * 19.5, -23 + Math.sin(a) * 19.5);
      ctx.lineTo(bx + Math.sin(a) * 2, by - Math.cos(a) * 2);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#881b1b'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-11.5, -17);
    ctx.quadraticCurveTo(-12.5, -34, 0, -37);
    ctx.quadraticCurveTo(12.5, -34, 11.5, -17);
    ctx.lineTo(8.5, -25);
    ctx.quadraticCurveTo(0, -29, -8.5, -25);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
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
  } else if (shape === 'christmas_hat') {
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.moveTo(-10, -28);
    ctx.quadraticCurveTo(-3, -46, 13, -38);
    ctx.quadraticCurveTo(16, -33, 14, -29);
    ctx.lineTo(10, -28);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.roundRect(-11, -30.5, 22, 4.5, 2.2);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.arc(15, -31, 3.2, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  } else if (shape === 'headband') {
    ctx.fillStyle = mCol.primary;
    ctx.fillRect(-9.5, -29.5, 19, 3.5); ctx.strokeRect(-9.5, -29.5, 19, 3.5);
  } else if (shape === 'viking_horned') {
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
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.arc(0, -27, 10.2, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillRect(-12, -28.5, 24, 2.5);
    ctx.fillStyle = mCol.highlight;
    ctx.beginPath();
    ctx.moveTo(0, -30); ctx.quadraticCurveTo(-11, -36, -9, -44); ctx.lineTo(-3, -33);
    ctx.moveTo(0, -30); ctx.quadraticCurveTo(11, -36, 9, -44); ctx.lineTo(3, -33);
    ctx.fill(); ctx.stroke();
  } else if (shape === 'kitsune_anbu') {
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

/* ==================== RENDER WEAPON BY SHAPE & MATERIAL ==================== */
function drawMetalWeapon(ctx, shape, mCol, t) {
  ctx.save();
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = '#090d16';
  if (mCol.glow) {
    ctx.shadowColor = mCol.glow;
    ctx.shadowBlur = 9;
  }

  if (!['orb_staff', 'tesla_coil', 'star_wand', 'necro_scroll', 'snowball', 'shuriken', 'glaive'].includes(shape)) {
    ctx.fillStyle = mCol.highlight;
    ctx.fillRect(-6.5, 10, 11, 3);
  }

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
  } else if (shape === 'halberd') {
    ctx.fillStyle = '#78350f'; ctx.fillRect(-2.5, -24, 3, 40);
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.moveTo(-1, -29); ctx.lineTo(2, -18); ctx.lineTo(-1, -10); ctx.lineTo(-12, -14); ctx.lineTo(-12, -23); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (shape === 'glaive') {
    // #98 Crescent Glaive: Long polearm stick with a natural curved guandao/glaive blade mounted at the END of the stick!
    ctx.fillStyle = '#78350f';
    ctx.fillRect(-2.5, -18, 3.2, 36);
    ctx.strokeRect(-2.5, -18, 3.2, 36);
    // Brass socket collar at top end of stick
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-3.5, -21, 5.2, 4);
    // Sweeping single-edged curved polearm blade extending from the top end of the stick
    ctx.fillStyle = mCol.primary;
    ctx.beginPath();
    ctx.moveTo(-2.5, -21);
    ctx.lineTo(1.5, -21);
    ctx.quadraticCurveTo(4.5, -31, -3.5, -40);
    ctx.quadraticCurveTo(-11, -31, -6.5, -23);
    ctx.lineTo(-2.5, -21);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = mCol.highlight; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-1, -22); ctx.quadraticCurveTo(1.5, -30, -3.5, -38); ctx.stroke();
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
    // #95 Morning Star Flail: Spiked iron ball swinging dynamically on its chain!
    const swingAng = Math.sin(t * 0.16) * 0.72;
    ctx.fillStyle = '#78350f';
    ctx.fillRect(-2.5, -8, 3.2, 22);
    ctx.strokeRect(-2.5, -8, 3.2, 22);

    ctx.save();
    ctx.translate(-1, -8);
    ctx.rotate(swingAng);
    // Chain links swinging from tip of handle
    ctx.strokeStyle = mCol.highlight; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -14); ctx.stroke();
    // Spiked flail ball at end of chain
    ctx.fillStyle = mCol.primary; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(0, -19, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mCol.highlight;
    for (let s = 0; s < 6; s++) {
      const a = (s / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 4.5, -19 + Math.sin(a) * 4.5);
      ctx.lineTo(Math.cos(a) * 8.5, -19 + Math.sin(a) * 8.5);
      ctx.lineTo(Math.cos(a + 0.4) * 4.5, -19 + Math.sin(a + 0.4) * 4.5);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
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
  } else if (shape === 'fortnite_pick') {
    ctx.fillStyle = '#334155'; ctx.fillRect(-2.2, -14, 3.2, 26); ctx.strokeRect(-2.2, -14, 3.2, 26);
    ctx.fillStyle = '#eab308'; ctx.fillRect(-2.8, -14, 4.4, 2.2);
    ctx.fillStyle = mCol.primary; ctx.beginPath(); ctx.arc(-0.6, -15, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mCol.highlight;
    ctx.beginPath(); ctx.moveTo(2, -16); ctx.quadraticCurveTo(15, -14, 18, -2); ctx.quadraticCurveTo(9, -8, 2, -13); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-3, -16); ctx.quadraticCurveTo(-13, -19, -18, -23); ctx.quadraticCurveTo(-8, -16, -3, -13); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (shape === 'llama_pick') {
    ctx.fillStyle = '#ec4899'; ctx.fillRect(-2.2, -12, 3.2, 26); ctx.strokeRect(-2.2, -12, 3.2, 26);
    ctx.fillStyle = '#ec4899'; ctx.beginPath(); ctx.arc(0, -19, 8.5, -0.4 * Math.PI, 0.55 * Math.PI); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.moveTo(-9, -13); ctx.lineTo(-11, -21); ctx.lineTo(-3, -23); ctx.lineTo(2, -18); ctx.lineTo(2, -12); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15'; ctx.fillRect(-3.5, -18, 2, 5); ctx.fillStyle = '#ec4899'; ctx.fillRect(-1.5, -18, 2, 5);
    ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.moveTo(-9, -19); ctx.lineTo(-16, -24); ctx.lineTo(-7, -21); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (shape === 'zengetsu') {
    const w1 = Math.sin(t * 0.14) * 6;
    const w2 = Math.cos(t * 0.12 + 1.2) * 8;
    const w3 = Math.sin(t * 0.10 + 2.1) * 6;
    ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-1, 14);
    ctx.bezierCurveTo(5 + w1, 22, -7 + w2, 32, 4 - w3, 43);
    ctx.stroke();
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(0.2, 15);
    ctx.bezierCurveTo(6.2 + w1, 23, -5.8 + w2, 33, 5.2 - w3, 44);
    ctx.stroke();
    ctx.fillStyle = '#f1f5f9'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.4;
    ctx.fillRect(-3.5, -5, 5, 19); ctx.strokeRect(-3.5, -5, 5, 19);
    ctx.beginPath(); ctx.moveTo(-3.5, -1); ctx.lineTo(1.5, 1); ctx.moveTo(-3.5, 4); ctx.lineTo(1.5, 6); ctx.moveTo(-3.5, 9); ctx.lineTo(1.5, 11); ctx.stroke();
    ctx.fillStyle = '#090d16';
    ctx.beginPath();
    ctx.moveTo(-2.5, -5); ctx.lineTo(2.5, -5); ctx.lineTo(2, -33); ctx.lineTo(-2.5, -37); ctx.lineTo(-9.5, -19); ctx.lineTo(-6.5, -6);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.moveTo(-2.5, -37); ctx.lineTo(-9.5, -19); ctx.lineTo(-6.5, -6); ctx.lineTo(-4.2, -7); ctx.lineTo(-7, -18); ctx.lineTo(-1.2, -34);
    ctx.closePath(); ctx.fill();
  } else if (shape === 'z_sword') {
    ctx.fillStyle = '#38bdf8'; ctx.fillRect(-3.8, -23, 6.5, 32); ctx.strokeRect(-3.8, -23, 6.5, 32);
    ctx.fillStyle = '#facc15'; ctx.fillRect(-7.5, 8, 14, 3.5); ctx.strokeRect(-7.5, 8, 14, 3.5);
  } else if (shape === 'six_sages_sword') {
    ctx.fillStyle = '#e0f2fe'; ctx.beginPath(); ctx.moveTo(-3.5, 10); ctx.lineTo(-5.5, -20); ctx.lineTo(-0.5, -28); ctx.lineTo(4.5, -20); ctx.lineTo(2.5, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(-0.5, -7, 2.8, 0, Math.PI * 2); ctx.fill();
  } else if (shape === 'demon_slayer') {
    ctx.fillStyle = '#18181b'; ctx.beginPath(); ctx.moveTo(-5.5, 10); ctx.lineTo(-7.5, -23); ctx.lineTo(-0.5, -31); ctx.lineTo(6.5, -23); ctx.lineTo(4.5, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (shape === 'gum_gum_fruit') {
    ctx.fillStyle = '#a855f7'; ctx.beginPath(); ctx.arc(-0.5, -3, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (shape === 'fish_fish_fruit') {
    ctx.fillStyle = '#0ea5e9'; ctx.beginPath(); ctx.arc(-0.5, -3, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (shape === 'boxing_gloves_w') {
    ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(-0.5, -1, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f8fafc'; ctx.fillRect(-4.5, 4, 8, 3.2); ctx.strokeRect(-4.5, 4, 8, 3.2);
  } else if (shape === 'star_wand') {
    // #104 Starlight Wand: Sleek wand topped with a crisp 5-pointed star!
    ctx.fillStyle = '#78350f';
    ctx.fillRect(-2, -14, 2.6, 26);
    ctx.strokeRect(-2, -14, 2.6, 26);
    ctx.save();
    ctx.translate(-0.7, -20);
    ctx.rotate(Math.sin(t * 0.08) * 0.2);
    ctx.fillStyle = mCol.highlight;
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let pt = 0; pt < 10; pt++) {
      const r = pt % 2 === 0 ? 8.5 : 3.6;
      const ang = -Math.PI / 2 + (pt * Math.PI) / 5;
      const sx = Math.cos(ang) * r, sy = Math.sin(ang) * r;
      if (pt === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
  } else if (shape === 'orb_staff') {
    // #105 Vector Orb Staff: Full-length staff extending all the way down to the ground!
    ctx.fillStyle = '#78350f';
    ctx.fillRect(-2.4, -22, 3.2, 46);
    ctx.strokeRect(-2.4, -22, 3.2, 46);
    // Glowing vector orb & orbital ring at top
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.arc(-0.8, -26, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = mCol.highlight; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.ellipse(-0.8, -26, 10.5, 3.5, -0.45, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(-2.5, -28, 2.0, 0, Math.PI * 2); ctx.fill();
  } else if (shape === 'tesla_coil') {
    // #106 Tesla Plasma Spire: Copper/steel coils with crackling electric lightning sparks!
    ctx.fillStyle = '#475569';
    ctx.fillRect(-2.5, -20, 3.4, 34);
    ctx.strokeRect(-2.5, -20, 3.4, 34);
    // Copper induction rings
    ctx.fillStyle = '#d97706';
    [-16, -11, -6].forEach(ry => {
      ctx.fillRect(-5.5, ry, 9.4, 2.5);
    });
    // Top toroid emitter
    ctx.fillStyle = mCol.primary;
    ctx.beginPath(); ctx.ellipse(-0.8, -22, 7.5, 3.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Crackling electric sparks around emitter!
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.6;
    for (let sp = 0; sp < 4; sp++) {
      const a = t * 0.28 + sp * (Math.PI / 2);
      const x1 = -0.8 + Math.cos(a) * 6;
      const y1 = -22 + Math.sin(a) * 3.5;
      const xm = -0.8 + Math.cos(a + 0.25) * 11;
      const ym = -22 + Math.sin(a + 0.25) * 8;
      const x2 = -0.8 + Math.cos(a - 0.15) * 15;
      const y2 = -22 + Math.sin(a - 0.15) * 11;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(xm, ym); ctx.lineTo(x2, y2); ctx.stroke();
    }
    ctx.fillStyle = '#fef08a';
    ctx.beginPath(); ctx.arc(-0.8 + Math.cos(t * 0.4) * 9, -22 + Math.sin(t * 0.4) * 6, 1.6, 0, Math.PI * 2); ctx.fill();
  } else if (shape === 'necro_scroll') {
    // #107 Eldritch Scroll: Single solid unrolled parchment sheet just like the Colossal Bone Necromancer!
    const sway = Math.sin(t * 0.08) * 1.4;
    ctx.fillStyle = '#e7d5b5';
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-7, -14);
    ctx.quadraticCurveTo(-1, -17, 5, -14);
    ctx.lineTo(6 + sway * 0.5, 22);
    ctx.lineTo(1 + sway * 0.5, 20);
    ctx.lineTo(-6 + sway * 0.5, 23);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Curled top wooden scroll roller
    ctx.fillStyle = '#c4ab83';
    ctx.beginPath(); ctx.ellipse(-1, -14, 6.5, 2.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Dark arcane runes inscribed down the solid parchment
    ctx.strokeStyle = '#291d14'; ctx.lineWidth = 1.2;
    for (let ly = -8; ly <= 15; ly += 4.5) {
      ctx.beginPath();
      ctx.moveTo(-4 + sway * 0.2, ly);
      ctx.lineTo(3 + sway * 0.2, ly + 0.5);
      ctx.stroke();
    }
  } else if (shape === 'snowball') {
    const bob = Math.sin(t * 0.16) * 1.5;
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(-1, -4 + bob, 7.5, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#bae6fd';
    ctx.beginPath();
    ctx.arc(-3.2, -6 + bob, 2.2, 0, Math.PI * 2);
    ctx.arc(2.5, -2 + bob, 1.5, 0, Math.PI * 2);
    ctx.fill();

  } else if (shape === 'wado_ichimonji') {
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.moveTo(-2.2, 6); ctx.quadraticCurveTo(-4, -14, 0.5, -30); ctx.lineTo(2.5, -27); ctx.quadraticCurveTo(-0.5, -14, 1.5, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15'; ctx.fillRect(-5.5, 5, 10, 2.5); ctx.strokeRect(-5.5, 5, 10, 2.5);

  } else if (shape === 'sandai_kitetsu') {
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath(); ctx.moveTo(-2.2, 6); ctx.quadraticCurveTo(-4.2, -14, 0.5, -30); ctx.lineTo(2.5, -27); ctx.quadraticCurveTo(-0.5, -14, 1.5, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-1.8, 4); ctx.lineTo(-2.5, -12); ctx.lineTo(-1.2, -26); ctx.stroke();
    ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#090d16';
    ctx.fillRect(-5, 5, 9, 2.5); ctx.strokeRect(-5, 5, 9, 2.5);

  } else if (shape === 'yubashiri') {
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.moveTo(-2.0, 6); ctx.quadraticCurveTo(-3.8, -14, 0.5, -29); ctx.lineTo(2.4, -26); ctx.quadraticCurveTo(-0.4, -14, 1.4, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#94a3b8'; ctx.fillRect(-5.5, 5, 10, 2.2); ctx.strokeRect(-5.5, 5, 10, 2.2);

  } else if (shape === 'shusui') {
    ctx.fillStyle = '#090d16'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-2.4, 6); ctx.quadraticCurveTo(-4.4, -14, 0.5, -30); ctx.lineTo(2.8, -27); ctx.quadraticCurveTo(-0.5, -14, 1.8, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#b91c1c'; ctx.strokeStyle = '#facc15';
    ctx.beginPath(); ctx.arc(-1, 6, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  } else if (shape === 'enma_zoro') {
    ctx.fillStyle = '#f1f5f9'; ctx.strokeStyle = '#a855f7'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-2.4, 6); ctx.quadraticCurveTo(-4.4, -14, 0.5, -30); ctx.lineTo(2.8, -27); ctx.quadraticCurveTo(-0.5, -14, 1.8, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7e22ce'; ctx.strokeStyle = '#facc15';
    ctx.fillRect(-5.5, 5, 10, 2.5); ctx.strokeRect(-5.5, 5, 10, 2.5);

  } else if (shape === 'saber_jedi' || shape === 'saber_sith' || shape === 'saber_curved' || shape === 'saber_double' || shape === 'saber_assassin') {
    const isSith = shape === 'saber_sith';
    const isCurved = shape === 'saber_curved';
    const isDouble = shape === 'saber_double';
    const isAssassin = shape === 'saber_assassin';
    const coreCol = isSith ? '#ef4444' : isDouble ? '#22c55e' : isAssassin ? '#c084fc' : '#38bdf8';

    ctx.save();
    ctx.shadowColor = coreCol; ctx.shadowBlur = 9;
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-1, -12); ctx.lineTo(-1, -35); ctx.stroke();
    ctx.strokeStyle = coreCol; ctx.lineWidth = 4.6; ctx.globalAlpha = 0.55;
    ctx.beginPath(); ctx.moveTo(-1, -12); ctx.lineTo(-1, -35); ctx.stroke();
    ctx.globalAlpha = 1;
    if (isSith) {
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.9;
      ctx.beginPath(); ctx.moveTo(-7.5, -10); ctx.lineTo(5.5, -10); ctx.stroke();
    }
    if (isDouble) {
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-1, 12); ctx.lineTo(-1, 33); ctx.stroke();
    }
    ctx.restore();

    ctx.fillStyle = isAssassin ? '#18181b' : '#94a3b8';
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.4;
    if (isCurved) {
      ctx.beginPath();
      ctx.moveTo(-3, -11); ctx.quadraticCurveTo(3.5, 0, -2.5, 11);
      ctx.lineTo(2.5, 11); ctx.quadraticCurveTo(7.5, 0, 1.5, -11);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.fillRect(-3.4, -11, 4.8, 22); ctx.strokeRect(-3.4, -11, 4.8, 22);
      ctx.fillStyle = isAssassin ? '#7e22ce' : '#334155';
      [-7, -2, 3, 7].forEach(gy => ctx.fillRect(-4.0, gy, 6.0, 1.8));
    }

  } else if (shape === 'wrist_assassin' || shape === 'wrist_twin_claw' || shape === 'wrist_plasma') {
    ctx.fillStyle = '#78350f'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(-7, 2, 11, 8, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15'; ctx.fillRect(-3, 2, 2, 8); ctx.fillRect(1, 2, 2, 8);
    if (shape === 'wrist_twin_claw') {
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath(); ctx.moveTo(4, 2); ctx.lineTo(18, -2); ctx.lineTo(4, 5); ctx.moveTo(4, 6); ctx.lineTo(18, 8); ctx.lineTo(4, 9); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.save();
      if (shape === 'wrist_plasma') { ctx.shadowColor = '#22d3ee'; ctx.shadowBlur = 8; }
      ctx.fillStyle = shape === 'wrist_plasma' ? '#38bdf8' : '#e2e8f0';
      ctx.beginPath(); ctx.moveTo(4, 3); ctx.lineTo(20, 6); ctx.lineTo(4, 9); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

  } else if (shape === 'staff_elder_v2' || shape === 'wand_phoenix' || shape === 'wand_starfall') {
    const isPhoenix = shape === 'wand_phoenix';
    const isStar = shape === 'wand_starfall';
    const shaftCol = isPhoenix ? '#991b1b' : isStar ? '#3b0764' : '#451a03';
    const tipCol = isPhoenix ? '#f97316' : isStar ? '#fde047' : '#fef08a';

    ctx.fillStyle = shaftCol; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-2.6, 18); ctx.lineTo(-1.4, -24); ctx.lineTo(0.8, -24); ctx.lineTo(1.8, 18); ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.strokeStyle = tipCol; ctx.lineWidth = 1.2;
    [-12, -2, 8].forEach(ry => {
      ctx.beginPath(); ctx.moveTo(-3.2, ry); ctx.lineTo(2.2, ry); ctx.stroke();
    });

    if (isStar) {
      ctx.save(); ctx.translate(-0.3, -27); ctx.rotate(t * 0.08);
      ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? 6.5 : 2.5;
        const ang = (i * Math.PI) / 4;
        if (i === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    } else {
      ctx.save(); ctx.shadowColor = tipCol; ctx.shadowBlur = 8;
      ctx.fillStyle = tipCol; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(-0.3, -26, 4.2 + Math.sin(t * 0.15) * 0.7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

  } else if (shape === 'staff_astral_v2' || shape === 'staff_pyre_v2' || shape === 'staff_frost_v2' || shape === 'rod_archmage_void') {
    const isPyre = shape === 'staff_pyre_v2';
    const isFrost = shape === 'staff_frost_v2';
    const isVoid = shape === 'rod_archmage_void';
    const shaftCol = isPyre ? '#78350f' : isFrost ? '#cbd5e1' : isVoid ? '#090d16' : '#312e81';
    const orbCol = isPyre ? '#f97316' : isFrost ? '#38bdf8' : isVoid ? '#c084fc' : '#7dd3fc';

    ctx.fillStyle = shaftCol; ctx.strokeStyle = isVoid ? '#a855f7' : '#090d16'; ctx.lineWidth = 1.4;
    ctx.fillRect(-2.4, -18, 3.4, 36); ctx.strokeRect(-2.4, -18, 3.4, 36);

    if (shape === 'staff_astral_v2') {
      ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#090d16';
      ctx.beginPath(); ctx.arc(-0.7, -23, 8.5, 0.25 * Math.PI, 1.75 * Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(1.5, -23, 3.5, 0, Math.PI * 2); ctx.fill();
    } else if (isFrost) {
      ctx.fillStyle = '#7dd3fc'; ctx.strokeStyle = '#0284c7';
      ctx.beginPath(); ctx.moveTo(-0.7, -33); ctx.lineTo(4.8, -23); ctx.lineTo(-0.7, -17); ctx.lineTo(-6.2, -23); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.save(); ctx.shadowColor = orbCol; ctx.shadowBlur = 9;
      ctx.fillStyle = orbCol; ctx.strokeStyle = '#090d16';
      ctx.beginPath(); ctx.arc(-0.7, -23, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.ellipse(-0.7, -23, 9.2, 3.0, -0.35 + Math.sin(t * 0.08) * 0.15, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
  }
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
  const skinCol   = outfitObj.id === 'outfit_snowman' ? '#f8fafc'
                  : outfitObj.id === 'outfit_grinch'  ? '#65a30d'
                  : getWardrobeColorHex(WARDROBE_SKIN_TONES, cfg.skinTone || 1);

  const effectiveHelmId = (useOutfit && outfitObj.helmetId && (!cfg.helmetId || cfg.helmetId === 'none'))
    ? outfitObj.helmetId
    : (cfg.helmetId || 'none');
  const helmObj   = HELMET_CATALOG.find(h => h.id === effectiveHelmId) || HELMET_CATALOG[0];
  const wepObj    = WEAPON_CATALOG.find(w => w.id === cfg.weaponId) || WEAPON_CATALOG[0];
  const wepCol    = resolveMetalColors(cfg.weaponMetal || 'iron', t);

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

  // Custom full-body Fortnite skins (Fishstick, Cuddle Team Leader, Peely, Renegade Raider, Galaxy)
  if (['outfit_fishstick', 'outfit_cuddle_leader', 'outfit_peely', 'outfit_renegade', 'outfit_galaxy'].includes(outfitObj.id)) {
    const sid = outfitObj.id;
    if (sid === 'outfit_fishstick') {
      ctx.fillStyle = '#ea580c'; ctx.fillRect(-8, 5, 6.5, 11); ctx.strokeRect(-8, 5, 6.5, 11); ctx.fillRect(1.5, 5, 6.5, 11); ctx.strokeRect(1.5, 5, 6.5, 11);
      ctx.fillStyle = '#0d9488'; ctx.beginPath(); ctx.moveTo(-12, -12); ctx.lineTo(12, -12); ctx.lineTo(10, 7); ctx.lineTo(-10, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#78350f'; ctx.fillRect(-10, 1, 20, 3.5); ctx.strokeRect(-10, 1, 20, 3.5);
      ctx.fillStyle = '#f97316'; ctx.fillRect(-15.5, -11, 4, 12); ctx.strokeRect(-15.5, -11, 4, 12); ctx.fillRect(11.5, -11, 4, 12); ctx.strokeRect(11.5, -11, 4, 12);
      ctx.beginPath(); ctx.arc(0, -20, 8.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#92400e'; ctx.beginPath(); ctx.arc(0, -23, 8.8, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(-4.5, -20.5, 2.4, 0, Math.PI * 2); ctx.arc(4.5, -20.5, 2.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#090d16'; ctx.beginPath(); ctx.arc(-4.5, -20.5, 1.0, 0, Math.PI * 2); ctx.arc(4.5, -20.5, 1.0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.ellipse(0, -16.5, 4.2, 2.0, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (sid === 'outfit_cuddle_leader') {
      ctx.fillStyle = '#ec4899';
      ctx.fillRect(-8, 5, 6.5, 11); ctx.strokeRect(-8, 5, 6.5, 11); ctx.fillRect(1.5, 5, 6.5, 11); ctx.strokeRect(1.5, 5, 6.5, 11);
      ctx.beginPath(); ctx.moveTo(-12, -13); ctx.lineTo(12, -13); ctx.lineTo(9.5, 6); ctx.lineTo(-9.5, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f1f5f9'; ctx.beginPath(); ctx.ellipse(0, -2, 5.5, 7.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1e1b4b'; ctx.beginPath(); ctx.arc(-1.8, -3.5, 2.2, 0, Math.PI * 2); ctx.arc(1.8, -3.5, 2.2, 0, Math.PI * 2); ctx.lineTo(0, 1.5); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#7e22ce'; ctx.fillRect(-15.5, -5, 4.5, 7); ctx.strokeRect(-15.5, -5, 4.5, 7); ctx.fillRect(11, -5, 4.5, 7); ctx.strokeRect(11, -5, 4.5, 7);
      ctx.fillStyle = '#ec4899'; ctx.beginPath(); ctx.arc(0, -21, 8.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(-7.5, -28.5, 3.2, 0, Math.PI * 2); ctx.arc(7.5, -28.5, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f1f5f9'; ctx.beginPath(); ctx.ellipse(0, -18.5, 3.5, 2.4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#090d16'; ctx.beginPath(); ctx.arc(-3.6, -22, 1.8, 0, Math.PI * 2); ctx.arc(3.6, -22, 1.8, 0, Math.PI * 2); ctx.fill();
    } else if (sid === 'outfit_peely') {
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.moveTo(-6, 16); ctx.quadraticCurveTo(-13, -2, -5, -24); ctx.lineTo(5, -24); ctx.quadraticCurveTo(13, -2, 6, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.moveTo(-6, -21); ctx.quadraticCurveTo(-15, -18, -12, -10); ctx.lineTo(-7, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(6, -21); ctx.quadraticCurveTo(15, -18, 12, -10); ctx.lineTo(7, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#78350f'; ctx.fillRect(-2.5, -27, 5, 3.5); ctx.strokeRect(-2.5, -27, 5, 3.5);
      ctx.fillStyle = '#090d16'; ctx.beginPath(); ctx.arc(-3.5, -11, 2.2, 0, Math.PI * 2); ctx.arc(3.5, -11, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(0, -7, 2.2, 0, Math.PI); ctx.closePath(); ctx.fill();
    } else if (sid === 'outfit_renegade') {
      ctx.fillStyle = '#57534e'; ctx.fillRect(-8, 5, 6.5, 11); ctx.strokeRect(-8, 5, 6.5, 11); ctx.fillRect(1.5, 5, 6.5, 11); ctx.strokeRect(1.5, 5, 6.5, 11);
      ctx.fillStyle = '#451a03'; ctx.fillRect(-8.5, 13.5, 7.5, 4); ctx.fillRect(1, 13.5, 7.5, 4);
      ctx.fillStyle = '#64748b'; ctx.fillRect(1.2, 10.5, 7, 3.5); ctx.strokeRect(1.2, 10.5, 7, 3.5);
      ctx.fillStyle = '#7c2d12'; ctx.beginPath(); ctx.moveTo(-12, -13); ctx.lineTo(12, -13); ctx.lineTo(9.5, 6); ctx.lineTo(-9.5, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e8b4a2'; ctx.beginPath(); ctx.arc(0, -21, 8.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#090d16'; ctx.fillRect(-3.8, -21.5, 1.8, 1.8); ctx.fillRect(2.2, -21.5, 1.8, 1.8);
      ctx.fillStyle = '#78350f'; ctx.beginPath(); ctx.arc(0, -23.5, 9.2, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#334155'; ctx.fillRect(-7.5, -28.5, 6.2, 3.4); ctx.strokeRect(-7.5, -28.5, 6.2, 3.4); ctx.fillRect(1.3, -28.5, 6.2, 3.4); ctx.strokeRect(1.3, -28.5, 6.2, 3.4);
    } else if (sid === 'outfit_galaxy') {
      const gGrad = ctx.createLinearGradient(-14, -30, 14, 18);
      gGrad.addColorStop(0, '#3b0764'); gGrad.addColorStop(0.45, '#2563eb'); gGrad.addColorStop(0.75, '#ec4899'); gGrad.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = gGrad;
      ctx.fillRect(-8, 5, 6.5, 11); ctx.strokeRect(-8, 5, 6.5, 11); ctx.fillRect(1.5, 5, 6.5, 11); ctx.strokeRect(1.5, 5, 6.5, 11);
      ctx.beginPath(); ctx.moveTo(-12, -13); ctx.lineTo(12, -13); ctx.lineTo(9.5, 6); ctx.lineTo(-9.5, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -21, 8.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e2e8f0'; ctx.beginPath(); ctx.arc(0, -24.5, 8.8, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#38bdf8'; ctx.fillRect(-4.2, -22, 2.2, 2.0); ctx.fillRect(2.0, -22, 2.2, 2.0);
      ctx.fillStyle = '#f8fafc';
      for (let s = 0; s < 7; s++) {
        ctx.beginPath(); ctx.arc(Math.sin(s * 2.1 + t * 0.05) * 9, -18 + ((s * 6) % 24), 1.0, 0, Math.PI * 2); ctx.fill();
      }
    }
    // Equipped weapon on front arm
    ctx.save();
    ctx.translate(-topW + 1, -11);
    ctx.rotate(slash);
    drawMetalWeapon(ctx, wepObj.shape, wepCol, t);
    ctx.restore();
    ctx.restore();
    return;
  }

  // Back Phoenix Wings (#26 / `top_dragon` / `outfit_solar_phoenix`)
  if (activeTopId === 'top_dragon' || outfitObj.id === 'outfit_solar_phoenix') {
    const flap = Math.sin(p * 1.8) * 5;
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.moveTo(-6, -12); ctx.quadraticCurveTo(-34, -30 + flap, -28, 4); ctx.lineTo(-18, 0); ctx.lineTo(-22, 8); ctx.lineTo(-8, 2);
    ctx.moveTo(6, -12);  ctx.quadraticCurveTo(34, -30 + flap, 28, 4);  ctx.lineTo(18, 0);  ctx.lineTo(22, 8);  ctx.lineTo(8, 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.moveTo(-7, -10); ctx.quadraticCurveTo(-24, -22 + flap, -20, -2); ctx.lineTo(-9, -1);
    ctx.moveTo(7, -10);  ctx.quadraticCurveTo(24, -22 + flap, 20, -2);  ctx.lineTo(9, -1);
    ctx.fill();
  }

  // #128 Bigger, Colorable Butterfly Wings (#8) or Cape (#2 / #17 Crimson Necro Cloak)
  if (activeAccId === 8) {
    const flap = Math.sin(p * 1.8) * 5;
    ctx.fillStyle = accCol;
    // Upper large butterfly wing lobes
    ctx.beginPath();
    ctx.moveTo(-3, -10);
    ctx.bezierCurveTo(-26, -34 + flap, -38, -14 + flap, -18, 0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(3, -10);
    ctx.bezierCurveTo(26, -34 + flap, 38, -14 + flap, 18, 0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Lower swallowtail wing lobes
    ctx.beginPath();
    ctx.moveTo(-4, -2);
    ctx.bezierCurveTo(-28, 2 + flap * 0.5, -24, 22, -6, 10);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(4, -2);
    ctx.bezierCurveTo(28, 2 + flap * 0.5, 24, 22, 6, 10);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Wing vein highlights
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.beginPath();
    ctx.arc(-20, -14 + flap * 0.5, 3, 0, Math.PI * 2);
    ctx.arc(20, -14 + flap * 0.5, 3, 0, Math.PI * 2);
    ctx.fill();
  } else if (activeAccId === 2 || activeAccId === 17) {
    const wave = Math.sin(p * 1.3) * 4;
    ctx.fillStyle = activeAccId === 17 ? '#6b0f1a' : accCol;
    ctx.beginPath();
    ctx.moveTo(-topW + 1, -14); ctx.lineTo(topW - 1, -14);
    ctx.lineTo(topW + 10 + wave, 23);
    if (activeAccId === 17) {
      // Jagged tattered necromancer cloak hem
      ctx.lineTo(6 + wave, 19); ctx.lineTo(0 + wave, 24); ctx.lineTo(-6 + wave, 19);
    }
    ctx.lineTo(-topW - 10 + wave, 23);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  // Bottoms (#7 & #34 Tutu, #28 Trousers, #29 Slacks, #31 Breeches, #36 Hakama, etc.)
  const isSkirt = ['bot_mini', 'bot_maxi', 'bot_ruffle', 'bot_tutu', 'bot_ballgown', 'bot_necro'].includes(activeBotId);
  if (activeBotId === 'bot_tutu') {
    // #7 & #34 Real multi-layered fluffy ballet tutu + ballet slippers!
    ctx.fillStyle = skinCol;
    ctx.fillRect(-hipW * 0.62, 6, 5.2, 10); ctx.fillRect(hipW * 0.62 - 5.2, 6, 5.2, 10);
    ctx.fillStyle = trimCol;
    ctx.beginPath();
    ctx.roundRect(-hipW * 0.66, 14, 6.2, 5, 2.5);
    ctx.roundRect(hipW * 0.66 - 6.2, 14, 6.2, 5, 2.5);
    ctx.fill(); ctx.stroke();
    // Wide horizontal flared tulle tutu tiers with scalloped frills
    ctx.fillStyle = botCol;
    ctx.beginPath();
    ctx.ellipse(0, 7.5, 22, 5.2, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(0, 5.5, 19.5, 4.4, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // Scalloped ruffle bumps along tutu rim
    ctx.fillStyle = botCol;
    for (let sc = -16; sc <= 16; sc += 6.4) {
      ctx.beginPath(); ctx.arc(sc, 7.5, 3.2, 0, Math.PI); ctx.fill(); ctx.stroke();
    }
  } else if (isSkirt) {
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
    const lx = -hipW * 0.78 + stride * 0.35;
    const rx = hipW * 0.78 - 7.5 - stride * 0.35;
    if (activeBotId === 'bot_hakama') {
      // #36 Wide pleated samurai/shinobi hakama trousers + white tabi sandals
      ctx.fillStyle = botCol;
      ctx.beginPath();
      ctx.moveTo(-hipW * 0.85, 3); ctx.lineTo(-1, 3); ctx.lineTo(-1.5 + stride * 0.3, 15); ctx.lineTo(-hipW * 1.05 + stride * 0.3, 15);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(1, 3); ctx.lineTo(hipW * 0.85, 3); ctx.lineTo(hipW * 1.05 - stride * 0.3, 15); ctx.lineTo(1.5 - stride * 0.3, 15);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Pleat lines
      ctx.strokeStyle = trimCol; ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-6, 4); ctx.lineTo(-7 + stride * 0.3, 14);
      ctx.moveTo(6, 4);  ctx.lineTo(7 - stride * 0.3, 14);
      ctx.stroke();
      ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(lx, 15, 7.5, 4); ctx.strokeRect(lx, 15, 7.5, 4);
      ctx.fillRect(rx, 15, 7.5, 4); ctx.strokeRect(rx, 15, 7.5, 4);
    } else if (activeBotId === 'bot_breeches') {
      // #31 Puffed corsair breeches tucked into tall cuffed boots
      ctx.fillStyle = botCol;
      ctx.beginPath();
      ctx.ellipse(lx + 3.8, 7.5, 5.2, 5.5, 0, 0, Math.PI * 2);
      ctx.ellipse(rx + 3.8, 7.5, 5.2, 5.5, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = shoeCol;
      ctx.beginPath();
      ctx.roundRect(lx - 0.5, 10, 8.5, 9, 2);
      ctx.roundRect(rx - 0.5, 10, 8.5, 9, 2);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.fillRect(lx - 1, 10, 9.5, 2.5);
      ctx.fillRect(rx - 1, 10, 9.5, 2.5);
    } else {
      // #28 Rolled Trousers vs #29 Tailored Slacks vs #35 Armored Greaves
      ctx.fillStyle = botCol;
      ctx.beginPath();
      ctx.roundRect(lx, 4, 7.5, 11, 2.5);
      ctx.roundRect(rx, 4, 7.5, 11, 2.5);
      ctx.fill(); ctx.stroke();

      if (activeBotId === 'bot_trousers') {
        // Rolled-up lighter ankle cuffs
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(lx - 0.5, 11.5, 8.5, 2.8);
        ctx.fillRect(rx - 0.5, 11.5, 8.5, 2.8);
      } else if (activeBotId === 'bot_slacks') {
        // Tailored vertical center crease line
        ctx.strokeStyle = 'rgba(255,255,255,0.38)'; ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(lx + 3.7, 5); ctx.lineTo(lx + 3.7, 13);
        ctx.moveTo(rx + 3.7, 5); ctx.lineTo(rx + 3.7, 13);
        ctx.stroke();
        ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
      }

      ctx.fillStyle = activeBotId === 'bot_greaves' ? '#94a3b8' : shoeCol;
      ctx.beginPath();
      ctx.roundRect(lx - 0.5, 13.5, 8.5, 5.5, 2);
      ctx.roundRect(rx - 0.5, 13.5, 8.5, 5.5, 2);
      ctx.fill(); ctx.stroke();
    }
  }

  // Tops (#17 Tunic, #18 Blouse, #20 Labcoat, #22 Cuirass, #24 Jonin, #25 Cyberpunk, #26 Phoenix, #27 Archmage)
  ctx.fillStyle = topCol;
  ctx.beginPath();
  ctx.moveTo(-topW, -14); ctx.lineTo(topW, -14);
  ctx.lineTo(hipW, 5); ctx.lineTo(-hipW, 5);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  if (activeTopId === 'top_sailor') {
    ctx.fillStyle = trimCol;
    ctx.fillRect(-topW + 3, -9, (topW - 3) * 2, 2.5);
    ctx.fillRect(-topW + 5, -3, (topW - 5) * 2, 2.5);
  } else if (activeTopId === 'top_tunic') {
    // #17 Adventurer Tunic: V-neck collar, diagonal leather strap & bottom hem border
    ctx.fillStyle = trimCol;
    ctx.beginPath(); ctx.moveTo(-5, -14); ctx.lineTo(0, -6); ctx.lineTo(5, -14); ctx.closePath(); ctx.fill();
    ctx.fillRect(-hipW + 1, 2.5, (hipW - 1) * 2, 2.5);
  } else if (activeTopId === 'top_blouse') {
    // #18 Ruffled Blouse: Crisp white ruffled jabot front & Victorian lace collar
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-6, -14); ctx.lineTo(6, -14); ctx.lineTo(4, 3); ctx.lineTo(-4, 3);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = trimCol; ctx.lineWidth = 1.4;
    [-10, -6, -2].forEach(ry => {
      ctx.beginPath(); ctx.arc(0, ry, 3.2, 0.1, Math.PI - 0.1); ctx.stroke();
    });
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
  } else if (activeTopId === 'top_labcoat' || outfitObj.id === 'outfit_labcoat') {
    // #12 & #20 Long flowing white lab coat going down to the sides of the legs!
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(-topW, -14); ctx.lineTo(topW, -14);
    ctx.lineTo(hipW + 4.5, 16);
    ctx.lineTo(hipW - 2.5, 16);
    ctx.lineTo(hipW - 2.5, 4);
    ctx.lineTo(-hipW + 2.5, 4);
    ctx.lineTo(-hipW + 2.5, 16);
    ctx.lineTo(-hipW - 4.5, 16);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Lab coat lapels & breast pocket with pens
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-4, -14); ctx.lineTo(0, -5); ctx.lineTo(4, -14);
    ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(4, -8, 4.5, 4);
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
  } else if (activeTopId === 'top_cuirass') {
    // #22 Forged Metal Plate Cuirass with sculpted pectoral plates, center ridge & rivets!
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.moveTo(-topW, -14); ctx.lineTo(topW, -14); ctx.lineTo(hipW, 5); ctx.lineTo(-hipW, 5);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath(); ctx.roundRect(-topW + 2, -12, topW - 3, 8, 3); ctx.roundRect(1, -12, topW - 3, 8, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    [-topW + 4, topW - 5].forEach(rx => { ctx.fillRect(rx, -10, 2, 2); ctx.fillRect(rx, -2, 2, 2); });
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
  } else if (activeTopId === 'top_jonin') {
    // #24 Dragon-Clan Jonin Quilted Flak Vest with chest pouches & high collar
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.moveTo(-topW, -14); ctx.lineTo(topW, -14); ctx.lineTo(hipW, 5); ctx.lineTo(-hipW, 5);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#166534';
    ctx.fillRect(-10, -8, 7, 6); ctx.strokeRect(-10, -8, 7, 6);
    ctx.fillRect(3, -8, 7, 6);   ctx.strokeRect(3, -8, 7, 6);
    ctx.fillStyle = '#dc2626';
    ctx.beginPath(); ctx.arc(0, -11, 2.5, 0, Math.PI * 2); ctx.fill();
  } else if (activeTopId === 'top_cyber') {
    // #11 & #25 Neon Netrunner Jacket: Dark carbon chassis, high glowing collar & cyan/magenta circuit traces!
    ctx.fillStyle = '#090d16';
    ctx.beginPath();
    ctx.moveTo(-topW - 1, -15); ctx.lineTo(topW + 1, -15); ctx.lineTo(hipW, 5); ctx.lineTo(-hipW, 5);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-topW + 2, -12); ctx.lineTo(-4, -5); ctx.lineTo(-4, 4);
    ctx.moveTo(topW - 2, -12);  ctx.lineTo(4, -5);  ctx.lineTo(4, 4);
    ctx.stroke();
    ctx.fillStyle = '#ec4899';
    ctx.beginPath(); ctx.arc(0, -7, 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
  } else if (activeTopId === 'top_dragon') {
    // #10 & #26 Phoenix Winged Gold-and-Crimson Armor Breastplate
    ctx.fillStyle = '#b91c1c';
    ctx.beginPath();
    ctx.moveTo(-topW, -14); ctx.lineTo(topW, -14); ctx.lineTo(hipW, 5); ctx.lineTo(-hipW, 5);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(-topW + 2, -12); ctx.lineTo(0, -4); ctx.lineTo(topW - 2, -12);
    ctx.moveTo(-8, -3); ctx.lineTo(0, 3); ctx.lineTo(8, -3);
    ctx.stroke();
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
  } else if (activeTopId === 'top_wizard') {
    // #27 Starlight Archmage Top: High mystic collar, golden trim & star/moon embroidery!
    ctx.fillStyle = '#312e81';
    ctx.beginPath();
    ctx.moveTo(-topW - 1, -15); ctx.lineTo(topW + 1, -15); ctx.lineTo(hipW + 1, 5); ctx.lineTo(-hipW - 1, 5);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#facc15'; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-6, -14); ctx.lineTo(0, -4); ctx.lineTo(6, -14);
    ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.arc(0, -8, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
  }

  if (outfitObj.id === 'outfit_snowman') {
    ctx.fillStyle = '#0f172a';
    [-9, -4, 0.5].forEach(by => {
      ctx.beginPath(); ctx.arc(0, by, 1.6, 0, Math.PI * 2); ctx.fill();
    });
  } else if (outfitObj.id === 'outfit_santa') {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-2.2, -13, 4.4, 17);
    ctx.fillRect(-hipW, 2.5, hipW * 2, 3);
  } else if (outfitObj.id === 'outfit_grinch') {
    // #15 Furry Grinch-green collar, cuffs & shaggy fur tufts!
    ctx.fillStyle = '#65a30d';
    ctx.beginPath();
    ctx.arc(-6, -13, 3.2, 0, Math.PI * 2);
    ctx.arc(0, -13, 3.5, 0, Math.PI * 2);
    ctx.arc(6, -13, 3.2, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-hipW, 2.5, hipW * 2, 3);
  }

  // Waist Sash / Belt (hidden on full labcoat)
  if (activeTopId !== 'top_labcoat' && outfitObj.id !== 'outfit_labcoat') {
    ctx.fillStyle = activeAccId === 1 ? accCol : trimCol;
    ctx.fillRect(-hipW + 1, 1, (hipW - 1) * 2, 4);
    ctx.strokeRect(-hipW + 1, 1, (hipW - 1) * 2, 4);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(-3, 0.5, 6, 5);
  }

  // #123 Crossbody Bandolier (#3)
  if (activeAccId === 3) {
    ctx.save();
    ctx.strokeStyle = accCol;
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(-topW + 2, -13);
    ctx.lineTo(hipW - 2, 4);
    ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.fillRect(-2, -6, 4.5, 4.5);
    ctx.restore();
  }

  // #133 Spiked Collar & Bells (#13)
  if (activeAccId === 13) {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(-8.5, -15, 17, 3.8);
    ctx.strokeRect(-8.5, -15, 17, 3.8);
    ctx.fillStyle = '#e2e8f0';
    [-6, 0, 6].forEach(sx => {
      ctx.beginPath();
      ctx.moveTo(sx - 1.5, -15); ctx.lineTo(sx, -18.5); ctx.lineTo(sx + 1.5, -15);
      ctx.closePath(); ctx.fill();
    });
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.arc(0, -10.5, 2.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // Back Arm
  ctx.save();
  ctx.translate(topW - 1, -11);
  ctx.rotate(-slash * 0.35);
  ctx.fillStyle = (activeTopId === 'top_labcoat' || outfitObj.id === 'outfit_labcoat') ? '#f8fafc' : topCol;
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

  // BACK HAIR LAYER (Strictly BEHIND the head & face!)
  if (!['templar_cross', 'dread_horns', 'necro_hood'].includes(helmObj.shape)) {
    drawHeroBackHair(ctx, cfg.hairId || 'hair_short', hairCol, p);
  }

  // Head & Face (Rendered IN FRONT of back hair so face is never covered!)
  const faceId = cfg.face || 1;
  ctx.fillStyle = skinCol;
  ctx.beginPath(); ctx.arc(0, -22, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  if (outfitObj.id === 'outfit_grinch') {
    // Shaggy furry green cheek tufts on Grinch!
    ctx.fillStyle = '#65a30d';
    ctx.beginPath();
    ctx.moveTo(-9, -21); ctx.lineTo(-13, -19); ctx.lineTo(-9, -17);
    ctx.moveTo(9, -21);  ctx.lineTo(13, -19);  ctx.lineTo(9, -17);
    ctx.fill();
  }

  if (faceId === 5) {
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath(); ctx.arc(0, -20, 9.5, 0.12 * Math.PI, 0.88 * Math.PI); ctx.fill();
  }
  if ([2, 3, 7, 8].includes(faceId)) {
    ctx.fillStyle = 'rgba(244, 114, 182, 0.55)';
    ctx.beginPath(); ctx.ellipse(-6.5, -20, 2.3, 1.3, 0, 0, Math.PI * 2); ctx.ellipse(6.5, -20, 2.3, 1.3, 0, 0, Math.PI * 2); ctx.fill();
  }

  // Distinct Eyes & Expressions for #109-#112 (`1`, `2`, `3`, `6`) and all other faces!
  if (faceId === 10) {
    ctx.fillStyle = '#22d3ee'; ctx.fillRect(-8, -24.5, 16, 4);
  } else if (faceId === 12) {
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath(); ctx.arc(-4.5, -22.5, 3.1, 0, Math.PI * 2); ctx.arc(4.5, -22.5, 3.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (faceId === 3) {
    // #111 Sparkle Eyes & Smile: Big anime eyes with white star-sparkle highlights
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(-4, -22.5, 2.4, 0, Math.PI * 2); ctx.arc(4, -22.5, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(-4.6, -23.3, 1.0, 0, Math.PI * 2); ctx.arc(3.4, -23.3, 1.0, 0, Math.PI * 2); ctx.fill();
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
    if (faceId === 2) {
      // #110 Sweet Lashes
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-6, -23.5); ctx.lineTo(-7.5, -25);
      ctx.moveTo(6, -23.5);  ctx.lineTo(7.5, -25);
      ctx.stroke();
      ctx.lineWidth = 2;
    }
  }

  // Eyebrows & Mouth variations for #109 (`1`), #110 (`2`), #111 (`3`), #112 (`6`)
  if (faceId === 1) {
    // #109 Classic Determined: Angled heroic eyebrows + firm straight grin
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-6.5, -25.5); ctx.lineTo(-2.5, -24.5);
    ctx.moveTo(6.5, -25.5);  ctx.lineTo(2.5, -24.5);
    ctx.moveTo(-2.8, -18);   ctx.lineTo(2.8, -18);
    ctx.stroke(); ctx.lineWidth = 2;
  } else if (faceId === 6) {
    // #112 Confident Smirk: Raised brow + asymmetric lopsided smirk
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(2, -26); ctx.quadraticCurveTo(4.5, -27.5, 6.8, -25.5);
    ctx.moveTo(-2.5, -18); ctx.quadraticCurveTo(1, -17.5, 3.8, -20);
    ctx.stroke(); ctx.lineWidth = 2;
  } else if (faceId === 3) {
    // #111 Big open happy smile
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath(); ctx.arc(0, -18.5, 2.8, 0, Math.PI); ctx.closePath(); ctx.fill();
  } else if (faceId === 7) {
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(-1.8, -18, 1.8, 0, Math.PI); ctx.arc(1.8, -18, 1.8, 0, Math.PI); ctx.stroke(); ctx.lineWidth = 2;
  } else if (faceId === 9) {
    ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.ellipse(0, -18, 6.5, 2.3, 0, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(0, -18.5, 2.5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); ctx.lineWidth = 2;
  }

  // FRONT CROWN & SIDE LOCKS (Strictly above y = -26.5 & beside temples)
  if (!['templar_cross', 'dread_horns', 'necro_hood'].includes(helmObj.shape)) {
    drawHeroFrontHair(ctx, cfg.hairId || 'hair_short', hairCol, p);
  }

  // Hat or Metal Helmet (strictly above eyes!)
  drawHatOrHelmet(ctx, helmObj, hatCol, cfg.helmetMetal || 'iron', p);

  if (outfitObj.id === 'outfit_snowman') {
    ctx.fillStyle = '#f97316';
    ctx.strokeStyle = '#9a3412';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(0, -21.5); ctx.lineTo(-7.5, -19.5); ctx.lineTo(0, -18.5);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  // Halo (#6), Scarf (#7), Censers/Bells/Skull/Grimoire (#9-#17) & Holly Sprig (#18)
  if (activeAccId === 18) {
    ctx.save();
    ctx.translate(-5, -9);
    ctx.fillStyle = '#15803d';
    ctx.strokeStyle = '#052e16';
    ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.ellipse(-3.5, -1.5, 4.2, 2.1, -0.45, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(3.5, -1.5, 4.2, 2.1, 0.45, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(-1.4, 0.6, 1.7, 0, Math.PI * 2);
    ctx.arc(1.5, 0.6, 1.7, 0, Math.PI * 2);
    ctx.arc(0, -1.2, 1.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  if (activeAccId === 25) {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(-8.5, 5, 7, 11); ctx.strokeRect(-8.5, 5, 7, 11);
    ctx.fillRect(1.5, 5, 7, 11);  ctx.strokeRect(1.5, 5, 7, 11);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(-6.5, 6.5, 2.2, 6); ctx.fillRect(3.5, 6.5, 2.2, 6);
    ctx.beginPath(); ctx.moveTo(-12.5, -13); ctx.lineTo(12.5, -13); ctx.lineTo(10, 6); ctx.lineTo(-10, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1e293b'; ctx.fillRect(-10, -12, 20, 17);
    ctx.fillStyle = '#f1f5f9';
    [-9.5, -6.5, -3.5, -0.5].forEach(ry => { ctx.fillRect(-8, ry, 6.2, 1.8); ctx.fillRect(1.8, ry, 6.2, 1.8); });
    ctx.fillStyle = '#e2e8f0'; ctx.beginPath(); ctx.arc(0, -21.5, 8.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#090d16'; ctx.beginPath(); ctx.arc(-3.6, -22, 2.5, 0, Math.PI * 2); ctx.arc(3.6, -22, 2.5, 0, Math.PI * 2); ctx.fill();
  } else if (activeAccId === 24) {
    ctx.fillStyle = '#1e293b'; ctx.fillRect(-8.5, 5, 7, 9); ctx.strokeRect(-8.5, 5, 7, 9); ctx.fillRect(1.5, 5, 7, 9); ctx.strokeRect(1.5, 5, 7, 9);
    ctx.fillStyle = '#090d16'; ctx.beginPath(); ctx.ellipse(-5, 16, 4.5, 2.5, 0, 0, Math.PI * 2); ctx.ellipse(5, 16, 4.5, 2.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.moveTo(-12.5, -13); ctx.lineTo(12.5, -13); ctx.lineTo(10, 6); ctx.lineTo(-10, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#090d16'; ctx.fillRect(-12.5, -13, 25, 4.5); ctx.fillRect(-16, -11, 4.5, 11); ctx.fillRect(11.5, -11, 4.5, 11);
    ctx.fillStyle = '#b45309'; ctx.fillRect(-10, 2.5, 20, 3.2); ctx.strokeRect(-10, 2.5, 20, 3.2);
    ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.arc(0, -21, 8.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#090d16'; ctx.beginPath(); ctx.arc(-7.2, -28.5, 3.3, 0, Math.PI * 2); ctx.arc(7.2, -28.5, 3.3, 0, Math.PI * 2); ctx.ellipse(-3.8, -21.5, 2.7, 2.1, -0.2, 0, Math.PI * 2); ctx.ellipse(3.8, -21.5, 2.7, 2.1, 0.2, 0, Math.PI * 2); ctx.fill();
  } else if (activeAccId === 19 || activeAccId === 20) {
    ctx.fillStyle = activeAccId === 19 ? '#ec4899' : '#090d16';
    ctx.beginPath(); ctx.moveTo(-13, -12); ctx.lineTo(-21, -20); ctx.lineTo(-10, -14); ctx.lineTo(10, -14); ctx.lineTo(21, -20); ctx.lineTo(13, -12); ctx.lineTo(10.5, 4); ctx.lineTo(7, 4); ctx.lineTo(8, -10); ctx.lineTo(-8, -10); ctx.lineTo(-7, 4); ctx.lineTo(-10.5, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (activeAccId === 21) {
    ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(-13.5, 1.5, 5.2, 0, Math.PI * 2); ctx.arc(13.5, 1.5, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (activeAccId === 22) {
    ctx.fillStyle = accCol; ctx.fillRect(-9.2, -26.5, 18.4, 3.6); ctx.strokeRect(-9.2, -26.5, 18.4, 3.6);
  } else if (activeAccId === 23) {
    ctx.fillStyle = '#090d16'; ctx.fillRect(-7.8, -23.5, 6.4, 3.6); ctx.fillRect(1.4, -23.5, 6.4, 3.6); ctx.fillRect(-1.4, -22.5, 2.8, 1.4);
  }
  if (activeAccId === 6) {
    ctx.strokeStyle = accCol; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(0, -43, 11, 3, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
  } else if (activeAccId === 7) {
    ctx.fillStyle = accCol;
    ctx.fillRect(-8, -14, 16, 4);
    ctx.beginPath(); ctx.moveTo(6, -12); ctx.lineTo(14, -6); ctx.lineTo(10, -4); ctx.closePath(); ctx.fill();
  } else if (activeAccId >= 9 && activeAccId <= 16) {
    const swingC = Math.sin(t * 0.08) * 2.2;
    const cx = topW + 5 + swingC;
    const cy = 6;
    const drawMiniSkull = (sx, sy, sc = 1) => {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(sc, sc);
      ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(0, -1, 4.4, Math.PI * 0.85, Math.PI * 2.15); ctx.fill(); ctx.stroke();
      ctx.fillRect(-2.5, 2, 5, 2.4); ctx.strokeRect(-2.5, 2, 5, 2.4);
      ctx.fillStyle = '#090d16';
      ctx.beginPath(); ctx.arc(-1.6, -1, 1.1, 0, Math.PI * 2); ctx.arc(1.6, -1, 1.1, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    };

    if (activeAccId === 10) {
      // #130 Skull Reliquary Censer: Clearly shaped bone skull at hip!
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(topW - 1, -2); ctx.lineTo(cx, cy - 5); ctx.stroke();
      drawMiniSkull(cx, cy, 1.15);
    } else if (activeAccId === 12) {
      // #132 Twin Hanging Censers: TWO brass censers side by side!
      [0, 6.5].forEach((dx, idx) => {
        ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(topW - 1 + idx * 2, -2); ctx.lineTo(cx + dx, cy - 4 + idx * 2); ctx.stroke();
        ctx.fillStyle = accCol; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.roundRect(cx + dx - 3.2, cy - 4 + idx * 2, 6.4, 8.5, 2); ctx.fill(); ctx.stroke();
      });
    } else if (activeAccId === 14) {
      // #134 Eldritch Hip Grimoire: Book with spooky purple aura at the hip!
      ctx.save();
      ctx.translate(cx + 2, cy);
      const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, 14);
      aura.addColorStop(0, 'rgba(168, 85, 247, 0.85)');
      aura.addColorStop(1, 'rgba(168, 85, 247, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
      // Leather spellbook cover & gold clasp
      ctx.fillStyle = '#4c1d95'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(-5, -6, 10, 12, 1.8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(3.2, -5, 1.8, 10);
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.arc(0, 0, 2.0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (activeAccId === 15) {
      // #135 Triple-Skull Chain Censer: THREE skulls hanging on chains!
      [-2, 3.5, 9].forEach((dx, idx) => {
        const sy = cy + (idx === 1 ? 3.5 : 0);
        ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(topW - 1 + idx, -2); ctx.lineTo(cx + dx, sy - 4); ctx.stroke();
        drawMiniSkull(cx + dx, sy, 0.85);
      });
    } else if (activeAccId === 11 || activeAccId === 16) {
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(topW - 1, -2); ctx.lineTo(cx, cy - 5); ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.moveTo(cx - 4, cy + 4); ctx.quadraticCurveTo(cx - 4, cy - 4, cx, cy - 4); ctx.quadraticCurveTo(cx + 4, cy - 4, cx + 4, cy + 4); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(topW - 1, -2); ctx.lineTo(cx, cy - 5); ctx.stroke();
      ctx.fillStyle = accCol;
      ctx.beginPath(); ctx.roundRect(cx - 4, cy - 4, 8, 9, 2); ctx.fill(); ctx.stroke();
    }
  }

  // Front Weapon Arm + Metal-Tiered Weapon
  ctx.save();
  ctx.translate(-topW + 1, -11);
  ctx.rotate(slash);
  ctx.fillStyle = (activeTopId === 'top_labcoat' || outfitObj.id === 'outfit_labcoat') ? '#f8fafc' : topCol;
  ctx.beginPath(); ctx.roundRect(-4, 0, 6, 8, 2.5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = skinCol;
  ctx.beginPath(); ctx.roundRect(-4, 6, 6, 7, 2.5); ctx.fill(); ctx.stroke();
  drawMetalWeapon(ctx, wepObj.shape, wepCol, t);
  ctx.restore();

  ctx.restore();
}

/* ==================== MINIATURIZED ITEM CANVAS RENDERER ==================== */
function renderMiniItemThumbnail(canvasEl, slot, itemObj, stateRef) {
  if (!canvasEl || !itemObj) return;
  const g = canvasEl.getContext('2d');
  const cw = canvasEl.width, ch = canvasEl.height;
  g.clearRect(0, 0, cw, ch);

  const wBase = (stateRef && stateRef.wardrobe) ? JSON.parse(JSON.stringify(stateRef.wardrobe)) : defaultWardrobeConfig();
  const t = (typeof tick !== 'undefined') ? tick : 0;

  if (slot === 'weapon') {
    const mCol = resolveMetalColors(wBase.weaponMetal || 'iron', t);
    g.save();
    g.translate(cw * 0.54, ch * 0.56);
    g.rotate(0.42);
    g.scale(1.18, 1.18);
    drawMetalWeapon(g, itemObj.shape || 'cutlass', mCol, t);
    g.restore();
    return;
  }

  if (slot === 'helmet') {
    const hatHex = getWardrobeColorHex(WARDROBE_COLORS, wBase.hatColor || 5);
    g.save();
    g.translate(cw * 0.5, ch * 1.18);
    g.scale(1.45, 1.45);
    if (itemObj.shape === 'none') {
      g.fillStyle = '#94a3b8';
      g.font = 'bold 10px "JetBrains Mono", monospace';
      g.textAlign = 'center';
      g.fillText('NONE', 0, -26);
    } else {
      drawHatOrHelmet(g, itemObj, hatHex, wBase.helmetMetal || 'iron', t * 0.09);
    }
    g.restore();
    return;
  }

  if (slot === 'hair') {
    const hairHex = getWardrobeColorHex(HAIR_COLORS, wBase.hairColor || 2);
    g.save();
    g.translate(cw * 0.5, ch * 1.02);
    g.scale(1.35, 1.35);
    drawHeroBackHair(g, itemObj.id, hairHex, t * 0.09);
    g.fillStyle = '#fed7aa';
    g.strokeStyle = '#090d16';
    g.lineWidth = 1.6;
    g.beginPath(); g.arc(0, -22, 9.2, 0, Math.PI * 2); g.fill(); g.stroke();
    drawHeroFrontHair(g, itemObj.id, hairHex, t * 0.09);
    g.restore();
    return;
  }

  if (slot === 'pet') {
    if (typeof drawPetCompanion === 'function') {
      drawPetCompanion(g, cw * 0.5, ch * 0.62, itemObj.id, (stateRef && stateRef.cosmetics?.petVariant) || 'classic', (stateRef && stateRef.cosmetics?.petPattern) || 'solid', t);
    }
    return;
  }

  const previewCfg = JSON.parse(JSON.stringify(wBase));
  previewCfg.helmetId = 'none';
  if (slot === 'outfit') previewCfg.outfitId = itemObj.id;
  else if (slot === 'top') { previewCfg.outfitId = 'custom'; previewCfg.topId = itemObj.id; }
  else if (slot === 'bottom') { previewCfg.outfitId = 'custom'; previewCfg.botId = itemObj.id; }
  else if (slot === 'face') previewCfg.face = Number(itemObj.id);
  else if (slot === 'accessory') previewCfg.accessory = Number(itemObj.id);

  g.save();
  g.translate(cw * 0.5, ch * 0.60);
  g.scale(0.86, 0.86);
  drawWardrobeHero(g, 0, 0, t, previewCfg, false);
  g.restore();
}
