// js/wardrobe.js — Modular Custom Character Builder (12 Categories, 20 Skin Tones, 16 Colors)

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

const WARDROBE_PARTS = {
  body: [
    { id: 1,  name: 'Pirate V-Taper',      topW: 16,   waistW: 10,  hipW: 11,   sx: 1.00, sy: 1.00, cost: 0 },
    { id: 2,  name: 'Hourglass Corset',    topW: 15,   waistW: 7.5, hipW: 14.5, sx: 0.98, sy: 1.02, cost: 180 },
    { id: 3,  name: 'Soft Feminine Curve', topW: 14.5, waistW: 9,   hipW: 13.5, sx: 0.96, sy: 1.00, cost: 150 },
    { id: 4,  name: 'Heavy Bruiser',       topW: 20,   waistW: 14,  hipW: 13,   sx: 1.14, sy: 1.05, cost: 250 },
    { id: 5,  name: 'Agile Swashbuckler',  topW: 14,   waistW: 8.5, hipW: 10,   sx: 0.94, sy: 1.04, cost: 200 },
    { id: 6,  name: 'Heroic Paladin',      topW: 18,   waistW: 11,  hipW: 12,   sx: 1.06, sy: 1.02, cost: 350 },
    { id: 7,  name: 'Petite Cutie',        topW: 13.5, waistW: 8.5, hipW: 11.5, sx: 0.90, sy: 0.90, cost: 220 },
    { id: 8,  name: 'Tall & Slender',      topW: 14,   waistW: 8,   hipW: 10.5, sx: 0.92, sy: 1.10, cost: 320 },
    { id: 9,  name: 'Arcane Scholar',      topW: 15,   waistW: 11,  hipW: 11,   sx: 0.98, sy: 1.00, cost: 150 },
    { id: 10, name: 'Curvy Valkyrie',      topW: 17.5, waistW: 9,   hipW: 15,   sx: 1.04, sy: 1.04, cost: 450 },
    { id: 11, name: 'Compact Rogue',       topW: 15,   waistW: 10,  hipW: 10,   sx: 0.96, sy: 0.88, cost: 260 },
    { id: 12, name: 'Royal Sovereign',     topW: 17,   waistW: 9.5, hipW: 13,   sx: 1.02, sy: 1.05, cost: 500 }
  ],
  shirt: [
    { id: 1,  name: 'Sailor Striped Tee',     cost: 0 },
    { id: 2,  name: 'Captain Coat-Tails',     cost: 400 },
    { id: 3,  name: 'Ruffle Frill Blouse',    cost: 180 },
    { id: 4,  name: 'Sweetheart Crop Top',    cost: 220 },
    { id: 5,  name: 'Laced Corset Top',       cost: 300 },
    { id: 6,  name: 'Open Vest & Shirt',      cost: 120 },
    { id: 7,  name: 'Cross-Strap Brigand',    cost: 180 },
    { id: 8,  name: 'Physics Lab Coat',       cost: 150 },
    { id: 9,  name: 'Plate Cuirass',          cost: 500 },
    { id: 10, name: 'Puff-Sleeve Cardig.',    cost: 260 },
    { id: 11, name: 'Arcane Tunic',           cost: 300 },
    { id: 12, name: 'Shinobi Wrap',           cost: 450 },
    { id: 13, name: 'Royal Doublet',          cost: 600 },
    { id: 14, name: 'Cozy Star Hoodie',       cost: 240 },
    { id: 15, name: 'Templar Cross Surcoat',  cost: 540 },
    { id: 16, name: 'Crusader Chain-Tabard',  cost: 580 },
    { id: 17, name: 'Gilded Paladin Hauberk', cost: 680 },
    { id: 18, name: 'Dragonscale Brigandine', cost: 720 },
    { id: 19, name: 'Shadow Jonin Vest',      cost: 520 },
    { id: 20, name: 'Kunoichi Mesh & Gi',     cost: 560 },
    { id: 21, name: 'Crimson Shinobi Robe',   cost: 640 }
  ],
  dress: [
    { id: 1,  name: 'None (Use Shirt/Pants)', cost: 0 },
    { id: 2,  name: 'Ruffled Tea Dress',      cost: 260 },
    { id: 3,  name: 'A-Line Ribbon Dress',    cost: 320 },
    { id: 4,  name: 'Tiered Princess Gown',   cost: 650 },
    { id: 5,  name: 'Belted Wrap Dress',      cost: 380 },
    { id: 6,  name: 'Off-Shoulder Sundress',  cost: 280 },
    { id: 7,  name: 'Corset Gothic Dress',    cost: 550 },
    { id: 8,  name: 'Celestial Star Dress',   cost: 750 },
    { id: 9,  name: 'Royal Hoop Ballgown',    cost: 820 },
    { id: 10, name: 'Victorian Lace Bustle',  cost: 680 },
    { id: 11, name: 'Velvet Empress Gown',    cost: 780 },
    { id: 12, name: 'Valkyrie Battle-Gown',   cost: 740 },
    { id: 13, name: 'Moonlit Silk Slip',      cost: 490 },
    { id: 14, name: 'Sakura Kimono Dress',    cost: 710 },
    { id: 15, name: 'Tattered Necro Robes',   cost: 880 }
  ],
  pants: [
    { id: 1,  name: 'Cuffed Pirate Boots',    cost: 0 },
    { id: 2,  name: 'Pleated School Skirt',   cost: 160 },
    { id: 3,  name: 'Ruffled Tier Skirt',     cost: 240 },
    { id: 4,  name: 'Baggy Pantaloons',       cost: 140 },
    { id: 5,  name: 'Armored Greaves',        cost: 380 },
    { id: 6,  name: 'Tailored Slacks',        cost: 120 },
    { id: 7,  name: 'High-Slit Maxi Skirt',   cost: 340 },
    { id: 8,  name: 'Shinobi Leg-Wraps',      cost: 320 },
    { id: 9,  name: 'Pastel Bloomers',        cost: 210 },
    { id: 10, name: 'Ragged Deck Shorts',     cost: 80 },
    { id: 11, name: 'Chivalric Plate Tassets',cost: 440 },
    { id: 12, name: 'Flowing Ninja Hakama',   cost: 420 }
  ],
  shoes: [
    { id: 1,  name: 'Leather Boots',          cost: 0 },
    { id: 2,  name: 'Ribbon Mary Janes',      cost: 180 },
    { id: 3,  name: 'Sparkle Platform Heels', cost: 360 },
    { id: 4,  name: 'Thigh-High Boots',       cost: 450 },
    { id: 5,  name: 'Winged Boots',           cost: 520 },
    { id: 6,  name: 'Steel Greave Boots',     cost: 400 },
    { id: 7,  name: 'Strap Sandals',          cost: 140 },
    { id: 8,  name: 'Velvet Slippers',        cost: 220 },
    { id: 9,  name: 'Roller Skates',          cost: 480 },
    { id: 10, name: 'Barefoot / Anklets',     cost: 90 },
    { id: 11, name: 'Gilded Knight Sabatons', cost: 490 },
    { id: 12, name: 'Split-Toe Ninja Tabi',   cost: 360 }
  ],
  hat: [
    { id: 1,  name: 'Pirate Bandana',         cost: 0 },
    { id: 2,  name: 'Captain Tricorn',        cost: 450 },
    { id: 3,  name: 'Giant Bow & Headband',   cost: 220 },
    { id: 4,  name: 'French Beret',           cost: 200 },
    { id: 5,  name: 'Wizard Pointed Hat',     cost: 250 },
    { id: 6,  name: 'Knight Plumed Helm',     cost: 500 },
    { id: 7,  name: 'Royal Tiara / Crown',    cost: 850 },
    { id: 8,  name: 'Inventor Goggles',       cost: 220 },
    { id: 9,  name: 'Balerion Cat Ears',      cost: 750 },
    { id: 10, name: 'Long Pigtails',          cost: 240 },
    { id: 11, name: 'Viking Horned Helm',     cost: 480 },
    { id: 12, name: 'Spiky Hero Hair',        cost: 100 },
    { id: 13, name: 'Crusader Great-Helm',    cost: 580 },
    { id: 14, name: 'Winged Paladin Visor',   cost: 690 },
    { id: 15, name: 'Shinobi Cowl & Crest',   cost: 520 },
    { id: 16, name: 'Kitsune ANBU Mask',      cost: 660 },
    { id: 17, name: 'Woven Ronin Kasa',       cost: 480 },
    { id: 18, name: 'Spiked Iron Necro-Hood', cost: 890 }
  ],
  face: [
    { id: 1,  name: 'Classic Determined',    cost: 0 },
    { id: 2,  name: 'Sweet Lashes & Blush',  cost: 160 },
    { id: 3,  name: 'Sparkle Eyes & Smile',  cost: 260 },
    { id: 4,  name: 'Eyepatch & Scar',       cost: 200 },
    { id: 5,  name: 'Bearded Captain',       cost: 300 },
    { id: 6,  name: 'Confident Smirk',       cost: 120 },
    { id: 7,  name: 'Feline :3 Whiskers',    cost: 420 },
    { id: 8,  name: 'Wink & Lip Gloss',      cost: 240 },
    { id: 9,  name: 'Einstein Mustache',     cost: 400 },
    { id: 10, name: 'Neon Laser Visor',      cost: 550 },
    { id: 11, name: 'Battle Roar Fangs',     cost: 320 },
    { id: 12, name: 'Heart Sunglasses',      cost: 340 }
  ],
  handbag: [
    { id: 1,  name: 'None',                  cost: 0 },
    { id: 2,  name: 'Quilted Chain Purse',   cost: 320 },
    { id: 3,  name: 'Heart Crossbody Bag',   cost: 280 },
    { id: 4,  name: 'Leather Satchel',       cost: 220 },
    { id: 5,  name: 'Bow Tote Bag',          cost: 260 },
    { id: 6,  name: 'Mini Backpack',         cost: 240 },
    { id: 7,  name: 'Treasure Pouch',        cost: 180 },
    { id: 8,  name: 'Starlight Clutch',      cost: 420 },
    { id: 9,  name: 'Cat-Ear Handbag',       cost: 540 },
    { id: 10, name: 'Potion Flask Bag',      cost: 360 },
    { id: 11, name: 'Pearl Evening Bag',     cost: 620 },
    { id: 12, name: 'Boombox Sling Bag',     cost: 480 }
  ],
  necklace: [
    { id: 1,  name: 'None',                  cost: 0 },
    { id: 2,  name: 'Gold Link Chain',       cost: 200 },
    { id: 3,  name: 'Pearl Strand',          cost: 280 },
    { id: 4,  name: 'Heart Locket Pendant',  cost: 260 },
    { id: 5,  name: 'Ribbon Choker',         cost: 180 },
    { id: 6,  name: 'Crystal Gem Choker',    cost: 380 },
    { id: 7,  name: 'Heavy Cuban Chain',     cost: 440 },
    { id: 8,  name: 'Star Charm Chain',      cost: 340 },
    { id: 9,  name: 'Skull Medallion',       cost: 320 },
    { id: 10, name: 'Royal Collar',          cost: 700 }
  ],
  earrings: [
    { id: 1,  name: 'None',                  cost: 0 },
    { id: 2,  name: 'Gold Hoop Earrings',    cost: 180 },
    { id: 3,  name: 'Pearl Studs',           cost: 160 },
    { id: 4,  name: 'Heart Dangle Drops',    cost: 240 },
    { id: 5,  name: 'Star Drop Earrings',    cost: 260 },
    { id: 6,  name: 'Crystal Chandeliers',   cost: 460 },
    { id: 7,  name: 'Cross Drop Earrings',   cost: 220 },
    { id: 8,  name: 'Feather Dangles',       cost: 250 },
    { id: 9,  name: 'Crescent Moon Drops',   cost: 320 },
    { id: 10, name: 'Diamond Solitaires',    cost: 680 }
  ],
  weapon: [
    { id: 1,  name: 'Curved Cutlass',         cost: 0 },
    { id: 2,  name: 'Starlight Wand',         cost: 220 },
    { id: 3,  name: 'Vector Orb Staff',       cost: 150 },
    { id: 4,  name: 'Broad Greatsword',       cost: 300 },
    { id: 5,  name: 'Neon Laser Katana',      cost: 650 },
    { id: 6,  name: 'Heart Ribbon Scythe',    cost: 580 },
    { id: 7,  name: 'Viking Battle Axe',      cost: 400 },
    { id: 8,  name: 'Volcanic Warhammer',     cost: 550 },
    { id: 9,  name: 'Void Energy Kunai',      cost: 350 },
    { id: 10, name: 'Noble Rapier',           cost: 280 },
    { id: 11, name: 'Tesla Plasma Coil',      cost: 600 },
    { id: 12, name: 'Singularity Mace',       cost: 850 },
    { id: 13, name: 'Holy Templar Claymore',  cost: 620 },
    { id: 14, name: 'Spiked Morning Star',    cost: 590 },
    { id: 15, name: 'Kusarigama Chain-Sickle',cost: 670 },
    { id: 16, name: 'Twin Shinobi Sai',       cost: 540 },
    { id: 17, name: 'Flowing Necro Scroll',   cost: 780 }
  ],
  accessory: [
    { id: 1,  name: 'Gold Buckle Sash',         cost: 0 },
    { id: 2,  name: 'Flowing Hero Cape',        cost: 350 },
    { id: 3,  name: 'Crossbody Bandolier',      cost: 240 },
    { id: 4,  name: 'Shoulder Parrot',          cost: 700 },
    { id: 5,  name: 'Armored Pauldrons',        cost: 420 },
    { id: 6,  name: 'Floating Quantum Halo',    cost: 950 },
    { id: 7,  name: 'Heroic Neck Scarf',        cost: 180 },
    { id: 8,  name: 'Butterfly Wing Back',      cost: 640 },
    { id: 9,  name: 'Brass Ritual Censer',      cost: 460 },
    { id: 10, name: 'Skull Reliquary Censer',   cost: 680 },
    { id: 11, name: 'Golden Sanctuary Bell',    cost: 520 },
    { id: 12, name: 'Twin Hanging Censers',     cost: 760 },
    { id: 13, name: 'Spiked Iron Collar & Bells',cost: 720 },
    { id: 14, name: 'Flowing Grimoire & Censer',cost: 840 }
  ]
};

function defaultWardrobeConfig() {
  return {
    enabled: true,
    body: 1,
    shirt: 1, shirtColor: 1, shirtTrim: 6,
    dress: 1, dressColor: 12, dressTrim: 6,
    pants: 1, pantsColor: 15,
    shoes: 1, shoeColor: 9,
    hat: 1, hatColor: 1,
    face: 1, skinTone: 1,
    handbag: 1, bagColor: 12,
    necklace: 1, chainColor: 4,
    earrings: 1, earringColor: 4,
    weapon: 1, weaponColor: 6,
    accessory: 1, accColor: 4,
    unlocked: {
      body: [1],
      shirt: [1],
      dress: [1],
      pants: [1],
      shoes: [1],
      hat: [1],
      face: [1],
      handbag: [1],
      necklace: [1],
      earrings: [1],
      weapon: [1],
      accessory: [1]
    }
  };
}

function getWardrobeColorHex(list, id) {
  return (list.find(x => x.id === id) || list[0]).hex;
}

function drawWardrobeHero(ctx, x, y, t, cfg, isAttacking = false) {
  const body = WARDROBE_PARTS.body.find(b => b.id === cfg.body) || WARDROBE_PARTS.body[0];
  const shirtCol   = getWardrobeColorHex(WARDROBE_COLORS, cfg.shirtColor);
  const trimCol    = getWardrobeColorHex(WARDROBE_COLORS, cfg.shirtTrim);
  const dressCol   = getWardrobeColorHex(WARDROBE_COLORS, cfg.dressColor);
  const dressTrim  = getWardrobeColorHex(WARDROBE_COLORS, cfg.dressTrim);
  const pantsCol   = getWardrobeColorHex(WARDROBE_COLORS, cfg.pantsColor);
  const shoeCol    = getWardrobeColorHex(WARDROBE_COLORS, cfg.shoeColor);
  const hatCol     = getWardrobeColorHex(WARDROBE_COLORS, cfg.hatColor);
  const bagCol     = getWardrobeColorHex(WARDROBE_COLORS, cfg.bagColor);
  const chainCol   = getWardrobeColorHex(WARDROBE_COLORS, cfg.chainColor);
  const earringCol = getWardrobeColorHex(WARDROBE_COLORS, cfg.earringColor);
  const wepCol     = getWardrobeColorHex(WARDROBE_COLORS, cfg.weaponColor);
  const accCol     = getWardrobeColorHex(WARDROBE_COLORS, cfg.accColor);
  const skinCol    = getWardrobeColorHex(WARDROBE_SKIN_TONES, cfg.skinTone);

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

  // Back Pigtails (Hat #10)
  if (cfg.hat === 10) {
    const wag = Math.sin(p * 1.4) * 3;
    ctx.fillStyle = hatCol;
    ctx.beginPath();
    ctx.ellipse(-topW - 3, -14 + wag * 0.5, 4.5, 11, 0.2, 0, Math.PI * 2);
    ctx.ellipse(topW + 3, -14 - wag * 0.5, 4.5, 11, -0.2, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  }

  // Back Wings (Accessory #8) or Cape (Accessory #2)
  if (cfg.accessory === 8) {
    const flap = Math.sin(p * 1.6) * 4;
    ctx.fillStyle = accCol;
    ctx.beginPath();
    ctx.moveTo(-4, -8); ctx.quadraticCurveTo(-24, -24 + flap, -18, 4); ctx.quadraticCurveTo(-10, 6, -4, 0);
    ctx.moveTo(4, -8);  ctx.quadraticCurveTo(24, -24 + flap, 18, 4);  ctx.quadraticCurveTo(10, 6, 4, 0);
    ctx.fill(); ctx.stroke();
  } else if (cfg.accessory === 2) {
    const wave = Math.sin(p * 1.3) * 3;
    ctx.fillStyle = accCol;
    ctx.beginPath();
    ctx.moveTo(-topW + 2, -13); ctx.lineTo(topW - 2, -13);
    ctx.lineTo(topW + 7 + wave, 19); ctx.lineTo(-topW - 7 + wave, 19);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  // Coat-Tails if Dress is off & Shirt #2
  if (cfg.dress === 1 && cfg.shirt === 2) {
    ctx.fillStyle = shirtCol;
    ctx.beginPath();
    ctx.moveTo(-waistW, 3); ctx.lineTo(-waistW - 7, 18); ctx.lineTo(-4, 15);
    ctx.lineTo(0, 8); ctx.lineTo(4, 15); ctx.lineTo(waistW + 7, 18); ctx.lineTo(waistW, 3);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  // Legs & Shoes (when no full-length dress)
  if (cfg.dress !== 4 && cfg.dress !== 8) {
    ctx.fillStyle = pantsCol;
    ctx.beginPath();
    ctx.roundRect(-hipW * 0.78 + stride * 0.35, 4, 7.5, 11, 3);
    ctx.roundRect(hipW * 0.78 - 7.5 - stride * 0.35, 4, 7.5, 11, 3);
    ctx.fill(); ctx.stroke();

    // Skirts (#2, #3, #7)
    if (cfg.pants === 2 || cfg.pants === 3 || cfg.pants === 7) {
      const flare = cfg.pants === 3 ? 19 : cfg.pants === 7 ? 17 : 16;
      const skH = cfg.pants === 7 ? 17 : 11;
      ctx.fillStyle = pantsCol;
      ctx.beginPath();
      ctx.moveTo(-waistW, 3); ctx.lineTo(waistW, 3);
      ctx.lineTo(flare, 3 + skH); ctx.lineTo(-flare, 3 + skH);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      if (cfg.pants === 3) {
        ctx.strokeStyle = trimCol; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-flare + 2, 10); ctx.lineTo(flare - 2, 10); ctx.stroke();
        ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
      }
    }

    // Shoes (#1-#10)
    if (cfg.shoes !== 10) {
      const lx = -hipW * 0.78 + stride * 0.35 - 0.5;
      const rx = hipW * 0.78 - 7.5 - stride * 0.35 + 0.5;
      const heelLift = cfg.shoes === 3 ? -3 : 0;
      ctx.fillStyle = shoeCol;
      ctx.beginPath();
      ctx.roundRect(lx, 11 + heelLift, 8.5, 8 - heelLift, 2);
      ctx.roundRect(rx, 11 + heelLift, 8.5, 8 - heelLift, 2);
      ctx.fill(); ctx.stroke();

      if (cfg.shoes === 1 || cfg.shoes === 4) {
        ctx.fillStyle = trimCol;
        ctx.fillRect(lx - 0.5, 10, 9.5, 2.5);
        ctx.fillRect(rx - 0.5, 10, 9.5, 2.5);
      } else if (cfg.shoes === 2) {
        ctx.fillStyle = '#f472b6';
        ctx.beginPath(); ctx.arc(lx + 4, 13, 2, 0, Math.PI * 2); ctx.arc(rx + 4, 13, 2, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  // Torso (or Dress Bodice + Skirt)
  if (cfg.dress > 1) {
    const skSpread = cfg.dress === 4 ? 22 : cfg.dress === 2 || cfg.dress === 3 ? 18 : 15;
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
  } else {
    ctx.fillStyle = shirtCol;
    ctx.beginPath();
    ctx.moveTo(-topW, -14); ctx.lineTo(topW, -14);
    ctx.lineTo(hipW, 5); ctx.lineTo(-hipW, 5);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    if (cfg.shirt === 1) {
      ctx.fillStyle = trimCol;
      ctx.fillRect(-topW + 3, -9, (topW - 3) * 2, 2.5);
      ctx.fillRect(-topW + 5, -3, (topW - 5) * 2, 2.5);
    } else if (cfg.shirt === 2 || cfg.shirt === 3 || cfg.shirt === 6 || cfg.shirt === 8) {
      ctx.fillStyle = trimCol;
      ctx.beginPath(); ctx.moveTo(-4.5, -14); ctx.lineTo(4.5, -14); ctx.lineTo(2.5, 4); ctx.lineTo(-2.5, 4); ctx.closePath(); ctx.fill();
    } else if (cfg.shirt === 5) {
      ctx.strokeStyle = trimCol; ctx.lineWidth = 1.6;
      for (let ly = -10; ly <= 1; ly += 4) {
        ctx.beginPath(); ctx.moveTo(-3, ly); ctx.lineTo(3, ly + 2); ctx.moveTo(3, ly); ctx.lineTo(-3, ly + 2); ctx.stroke();
      }
      ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
    }

    // Belt / Sash
    ctx.fillStyle = cfg.accessory === 1 ? accCol : trimCol;
    ctx.fillRect(-hipW + 1, 1, (hipW - 1) * 2, 4);
    ctx.strokeRect(-hipW + 1, 1, (hipW - 1) * 2, 4);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(-3, 0.5, 6, 5);
  }


  // Extended Dress Details (#9-#15)
  if (cfg.dress >= 9) {
    if (cfg.dress === 9 || cfg.dress === 10 || cfg.dress === 11) {
      // Tiered ruffles & corset lacing on Royal Hoop / Victorian Bustle / Velvet Empress
      ctx.strokeStyle = dressTrim; ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-14, 9); ctx.quadraticCurveTo(0, 13, 14, 9);
      ctx.moveTo(-18, 14); ctx.quadraticCurveTo(0, 18, 18, 14);
      ctx.stroke();
      ctx.fillStyle = dressTrim;
      ctx.beginPath(); ctx.arc(0, 2, 2.3, 0, Math.PI * 2); ctx.fill();
    } else if (cfg.dress === 12) {
      // Valkyrie Battle-Gown breastplate & gold trim
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath(); ctx.moveTo(-topW + 2, -13); ctx.lineTo(topW - 2, -13); ctx.lineTo(waistW, 0); ctx.lineTo(-waistW, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (cfg.dress === 14) {
      // Sakura Kimono Obi sash & floral dots
      ctx.fillStyle = dressTrim;
      ctx.fillRect(-waistW - 1, -2, (waistW + 1) * 2, 5.5);
      ctx.fillStyle = '#fbcfe8';
      ctx.beginPath(); ctx.arc(-6, 11, 1.8, 0, Math.PI * 2); ctx.arc(7, 13, 1.8, 0, Math.PI * 2); ctx.fill();
    } else if (cfg.dress === 15) {
      // Tattered Necro Robes with stitched seams & jagged hem
      ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.4;
      for (let st = -10; st <= 12; st += 5) {
        ctx.beginPath(); ctx.moveTo(-6, st); ctx.lineTo(-2, st + 1); ctx.stroke();
      }
      ctx.fillStyle = '#090d16';
      ctx.beginPath();
      ctx.moveTo(-16, 19); ctx.lineTo(-12, 14); ctx.lineTo(-7, 19); ctx.lineTo(-1, 13); ctx.lineTo(5, 19); ctx.lineTo(11, 14); ctx.lineTo(16, 19);
      ctx.closePath(); ctx.fill();
    }
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
  }

  // Extended Shirt Details (#15-#21: Knighthood & Ninja)
  if (cfg.dress === 1 && cfg.shirt >= 15) {
    if (cfg.shirt === 15 || cfg.shirt === 16) {
      // Templar Cross / Crusader Tabard
      ctx.fillStyle = trimCol;
      ctx.fillRect(-2, -13, 4, 17);
      ctx.fillRect(-8, -7, 16, 3.5);
    } else if (cfg.shirt === 17 || cfg.shirt === 18) {
      // Gilded Paladin Hauberk / Dragonscale Brigandine
      ctx.strokeStyle = trimCol; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-topW + 2, -12); ctx.lineTo(0, -3); ctx.lineTo(topW - 2, -12);
      ctx.moveTo(-waistW, 0); ctx.lineTo(waistW, 0);
      ctx.stroke();
    } else if (cfg.shirt >= 19) {
      // Shadow Jonin / Kunoichi / Crimson Shinobi cross-wrap & scarf
      ctx.strokeStyle = trimCol; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-topW + 2, -13); ctx.lineTo(waistW, 3);
      ctx.moveTo(topW - 2, -13); ctx.lineTo(-waistW, 3);
      ctx.stroke();
    }
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
  }

  // Necklace / Chain (#2-#10)
  if (cfg.necklace > 1) {
    ctx.strokeStyle = chainCol; ctx.lineWidth = cfg.necklace === 7 ? 2.6 : 1.7;
    ctx.beginPath(); ctx.arc(0, -13, 6.5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    if (cfg.necklace === 4 || cfg.necklace === 6 || cfg.necklace === 8 || cfg.necklace === 9) {
      ctx.fillStyle = cfg.necklace === 6 ? '#38bdf8' : chainCol;
      ctx.beginPath(); ctx.arc(0, -6, 2.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
  }

  // Back Arm
  const activeTopCol = cfg.dress > 1 ? dressCol : shirtCol;
  ctx.save();
  ctx.translate(topW - 1, -11);
  ctx.rotate(-slash * 0.35);
  ctx.fillStyle = activeTopCol;
  ctx.beginPath(); ctx.roundRect(-2, 0, 6, 8, 2.5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = skinCol;
  ctx.beginPath(); ctx.roundRect(-2, 6, 6, 7, 2.5); ctx.fill(); ctx.stroke();
  ctx.restore();

  // Shoulder Pauldrons (#5) or Parrot (#4)
  if (cfg.accessory === 5) {
    ctx.fillStyle = accCol;
    ctx.beginPath(); ctx.arc(-topW, -12, 6, 0, Math.PI * 2); ctx.arc(topW, -12, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (cfg.accessory === 4) {
    ctx.fillStyle = accCol;
    ctx.beginPath(); ctx.ellipse(topW + 1, -19, 4.5, 6, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.moveTo(topW - 3, -21); ctx.lineTo(topW - 7, -19); ctx.lineTo(topW - 3, -18); ctx.fill();
  }

  // Head & Detailed Faces (#1-#12)
  ctx.fillStyle = skinCol;
  ctx.beginPath(); ctx.arc(0, -22, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  if (cfg.face === 5) {
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath(); ctx.arc(0, -20, 9.5, 0.12 * Math.PI, 0.88 * Math.PI); ctx.fill();
  }

  // Blush (#2, #3, #7, #8)
  if ([2, 3, 7, 8].includes(cfg.face)) {
    ctx.fillStyle = 'rgba(244, 114, 182, 0.55)';
    ctx.beginPath(); ctx.ellipse(-6.5, -20, 2.3, 1.3, 0, 0, Math.PI * 2); ctx.ellipse(6.5, -20, 2.3, 1.3, 0, 0, Math.PI * 2); ctx.fill();
  }

  // Eyes & Eyewear
  if (cfg.face === 10) {
    ctx.fillStyle = '#22d3ee'; ctx.fillRect(-8, -25, 16, 4.5);
  } else if (cfg.face === 12) {
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath(); ctx.arc(-4.5, -23, 3.3, 0, Math.PI * 2); ctx.arc(4.5, -23, 3.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else {
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(-4, -23, cfg.face === 3 ? 2.1 : 1.7, 0, Math.PI * 2); ctx.fill();
    if ([2, 3, 7, 8].includes(cfg.face)) {
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(-6, -24); ctx.lineTo(-7.5, -25.5); ctx.moveTo(6, -24); ctx.lineTo(7.5, -25.5); ctx.stroke();
      ctx.lineWidth = 2;
    }
    if (cfg.face === 4) {
      ctx.beginPath(); ctx.arc(3.5, -22.5, 2.7, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-8, -26); ctx.lineTo(8, -20); ctx.stroke(); ctx.lineWidth = 2;
    } else if (cfg.face === 8) {
      ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(4, -23, 2, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke(); ctx.lineWidth = 2;
    } else {
      ctx.beginPath(); ctx.arc(4, -23, cfg.face === 3 ? 2.1 : 1.7, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Mouths (#1-#12)
  if (cfg.face === 7) {
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(-1.8, -18, 1.8, 0, Math.PI); ctx.arc(1.8, -18, 1.8, 0, Math.PI); ctx.stroke(); ctx.lineWidth = 2;
  } else if (cfg.face === 9) {
    ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.ellipse(0, -18, 6.5, 2.3, 0, 0, Math.PI * 2); ctx.fill();
  } else if (cfg.face === 11) {
    ctx.fillStyle = '#7f1d1d'; ctx.fillRect(-4, -19, 8, 4);
  } else if ([2, 3, 8].includes(cfg.face)) {
    ctx.fillStyle = '#f43f5e'; ctx.beginPath(); ctx.arc(0, -18, 2.2, 0, 0.9 * Math.PI); ctx.fill();
  } else {
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(0, -18.5, 2.5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); ctx.lineWidth = 2;
  }

  // Earrings (#2-#10)
  if (cfg.earrings > 1) {
    ctx.fillStyle = earringCol; ctx.strokeStyle = earringCol; ctx.lineWidth = 1.5;
    if (cfg.earrings === 2) {
      ctx.beginPath(); ctx.arc(-9.8, -19, 2.6, 0, Math.PI * 2); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(-9.8, -19, 2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-9.8, -17); ctx.lineTo(-10.5, -13); ctx.stroke();
    }
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
  }

  // Neck Scarf (#7)
  if (cfg.accessory === 7) {
    ctx.fillStyle = accCol;
    ctx.fillRect(-8, -14, 16, 4);
    ctx.beginPath(); ctx.moveTo(6, -12); ctx.lineTo(14, -6); ctx.lineTo(10, -4); ctx.closePath(); ctx.fill();
  }

  // Hats (#1-#12)
  if (cfg.hat === 1) {
    ctx.fillStyle = hatCol;
    ctx.beginPath(); ctx.arc(0, -24, 10, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    const fl = Math.sin(p * 1.5) * 2.5;
    ctx.beginPath(); ctx.moveTo(9, -25); ctx.lineTo(16, -27 + fl); ctx.lineTo(14, -22 + fl); ctx.closePath(); ctx.fill();
  } else if (cfg.hat === 2) {
    ctx.fillStyle = hatCol;
    ctx.beginPath(); ctx.moveTo(-19, -27); ctx.quadraticCurveTo(0, -24, 19, -27); ctx.lineTo(11, -37); ctx.quadraticCurveTo(0, -33, -11, -37); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15'; ctx.fillRect(-3, -33, 6, 3);
  } else if (cfg.hat === 3) {
    ctx.fillStyle = hatCol;
    ctx.beginPath(); ctx.arc(0, -24, 10, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -31); ctx.lineTo(-11, -37); ctx.lineTo(-10, -27); ctx.moveTo(0, -31); ctx.lineTo(11, -37); ctx.lineTo(10, -27); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -31, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (cfg.hat === 4) {
    ctx.fillStyle = hatCol;
    ctx.beginPath(); ctx.ellipse(0, -30, 11, 5.5, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (cfg.hat === 5) {
    ctx.fillStyle = hatCol;
    ctx.beginPath(); ctx.ellipse(0, -28, 16, 3.5, 0, 0, Math.PI * 2); ctx.moveTo(-10, -28); ctx.lineTo(0, -47); ctx.lineTo(10, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (cfg.hat === 6) {
    ctx.fillStyle = '#cbd5e1'; ctx.beginPath(); ctx.arc(0, -24, 10.5, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.fillStyle = hatCol; ctx.beginPath(); ctx.ellipse(3, -35, 8, 4, -0.3, 0, Math.PI * 2); ctx.fill();
  } else if (cfg.hat === 7) {
    ctx.fillStyle = hatCol;
    ctx.beginPath(); ctx.moveTo(-9, -29); ctx.lineTo(-10, -38); ctx.lineTo(-4, -33); ctx.lineTo(0, -40); ctx.lineTo(4, -33); ctx.lineTo(10, -38); ctx.lineTo(9, -29); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (cfg.hat === 8) {
    ctx.fillStyle = '#78350f'; ctx.fillRect(-10, -30, 20, 4);
    ctx.fillStyle = hatCol; ctx.beginPath(); ctx.arc(-4, -28, 3.5, 0, Math.PI * 2); ctx.arc(4, -28, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (cfg.hat === 9) {
    ctx.fillStyle = hatCol;
    ctx.beginPath(); ctx.moveTo(-9, -28); ctx.lineTo(-11, -39); ctx.lineTo(-2, -31); ctx.moveTo(9, -28); ctx.lineTo(11, -39); ctx.lineTo(2, -31); ctx.fill(); ctx.stroke();
  } else if (cfg.hat === 11) {
    ctx.fillStyle = hatCol; ctx.beginPath(); ctx.arc(0, -24, 10.2, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.moveTo(-9, -26); ctx.quadraticCurveTo(-18, -32, -15, -40); ctx.lineTo(-8, -30); ctx.moveTo(9, -26); ctx.quadraticCurveTo(18, -32, 15, -40); ctx.lineTo(8, -30); ctx.fill(); ctx.stroke();
  } else if (cfg.hat === 13) {
    // Crusader Great-Helm with brass cross visor
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath(); ctx.roundRect(-10.5, -33, 21, 19, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-1.8, -32, 3.6, 17);
    ctx.fillRect(-9, -24, 18, 3);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-7, -23.5, 5, 1.8); ctx.fillRect(2, -23.5, 5, 1.8);
  } else if (cfg.hat === 14) {
    // Winged Paladin Visor
    ctx.fillStyle = hatCol;
    ctx.beginPath(); ctx.arc(0, -24, 10.5, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.moveTo(-10, -25); ctx.lineTo(-19, -35); ctx.lineTo(-11, -31);
    ctx.moveTo(10, -25); ctx.lineTo(19, -35); ctx.lineTo(11, -31);
    ctx.fill(); ctx.stroke();
  } else if (cfg.hat === 15) {
    // Shinobi Cowl & Metal Forehead Plate
    ctx.fillStyle = hatCol;
    ctx.beginPath(); ctx.arc(0, -22, 10.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = skinCol;
    ctx.fillRect(-6.5, -25, 13, 4.5);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-4.5, -23.8, 2.5, 2.2); ctx.fillRect(2, -23.8, 2.5, 2.2);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(-7, -29, 14, 3.5);
  } else if (cfg.hat === 16) {
    // Kitsune ANBU Fox Mask
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(-9, -29); ctx.lineTo(-10, -37); ctx.lineTo(-3, -31);
    ctx.moveTo(9, -29); ctx.lineTo(10, -37); ctx.lineTo(3, -31);
    ctx.arc(0, -22, 9.8, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-6, -24); ctx.lineTo(-2, -22); ctx.moveTo(6, -24); ctx.lineTo(2, -22); ctx.stroke();
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
  } else if (cfg.hat === 17) {
    // Woven Ronin Kasa Hat
    ctx.fillStyle = hatCol;
    ctx.beginPath();
    ctx.moveTo(-21, -26); ctx.lineTo(0, -38); ctx.lineTo(21, -26); ctx.quadraticCurveTo(0, -22, -21, -26);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (cfg.hat === 18) {
    // Spiked Iron Collar & Crimson Necro Hood
    ctx.fillStyle = '#991b1b';
    ctx.beginPath(); ctx.arc(0, -22, 11, Math.PI * 0.85, Math.PI * 2.15); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#090d16';
    ctx.beginPath(); ctx.arc(0, -21, 7.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(0, -21, 12.5, Math.PI * 0.85, Math.PI * 2.15); ctx.stroke();
    ctx.fillStyle = '#cbd5e1';
    [-13, -8, 0, 8, 13].forEach(sx => {
      ctx.beginPath(); ctx.arc(sx, -28 + Math.abs(sx) * 0.45, 2.2, 0, Math.PI * 2); ctx.fill();
    });
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
  } else {
    ctx.fillStyle = hatCol;
    ctx.beginPath(); ctx.moveTo(-10, -26); ctx.lineTo(-12, -36); ctx.lineTo(-5, -32); ctx.lineTo(0, -39); ctx.lineTo(5, -32); ctx.lineTo(12, -36); ctx.lineTo(10, -26); ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  // Halo (#6)
  if (cfg.accessory === 6) {
    ctx.strokeStyle = accCol; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(0, -43, 11, 3, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
  }


  // Hanging Censers, Skulls, Bells & Flowing Tome Accessories (#9-#14)
  if (cfg.accessory >= 9 && cfg.accessory <= 14) {
    const swingC = Math.sin(t * 0.11) * 4;
    const cx = topW + 5 + swingC;
    const cy = 6;
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(topW - 1, -2); ctx.lineTo(cx, cy - 5); ctx.stroke();

    if (cfg.accessory === 10) {
      // Skull Reliquary Censer
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath(); ctx.arc(cx, cy, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(cx - 2.2, cy - 1, 1.5, 1.5); ctx.fillRect(cx + 0.8, cy - 1, 1.5, 1.5);
    } else if (cfg.accessory === 11 || cfg.accessory === 13) {
      // Golden Sanctuary Bell / Spiked Collar & Bells
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.moveTo(cx - 4, cy + 4); ctx.quadraticCurveTo(cx - 4, cy - 4, cx, cy - 4); ctx.quadraticCurveTo(cx + 4, cy - 4, cx + 4, cy + 4); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      // Brass / Twin / Flowing Grimoire Censer with rising incense smoke
      ctx.fillStyle = accCol;
      ctx.beginPath(); ctx.roundRect(cx - 4, cy - 4, 8, 9, 2); ctx.fill(); ctx.stroke();
      if (cfg.accessory === 12) {
        ctx.beginPath(); ctx.roundRect(cx - 10, cy - 2, 6, 8, 2); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(226, 232, 240, 0.55)';
      ctx.beginPath(); ctx.arc(cx + Math.sin(t * 0.15) * 2, cy - 9, 2.2, 0, Math.PI * 2); ctx.fill();
    }
    if (cfg.accessory === 14) {
      // Flowing Grimoire Scroll trailing down
      const waveS = Math.sin(t * 0.12) * 3;
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath(); ctx.moveTo(-4, -2); ctx.quadraticCurveTo(8, 8, 16 + waveS, 20); ctx.lineTo(10 + waveS, 22); ctx.quadraticCurveTo(3, 10, -7, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
  }

  // Handbag / Purse (#2-#12)
  if (cfg.handbag > 1) {
    const bx = topW + 5;
    const by = 6 + Math.sin(p) * 1.5;
    ctx.strokeStyle = bagCol; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(topW - 2, -10); ctx.lineTo(bx, by - 4); ctx.stroke();
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
    ctx.fillStyle = bagCol;
    if (cfg.handbag === 3) {
      ctx.beginPath(); ctx.moveTo(bx, by + 6); ctx.bezierCurveTo(bx - 7, by - 1, bx - 7, by - 6, bx, by - 2); ctx.bezierCurveTo(bx + 7, by - 6, bx + 7, by - 1, bx, by + 6); ctx.fill(); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.roundRect(bx - 5, by - 4, 10, 10, 2.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fde047'; ctx.fillRect(bx - 1.5, by - 1, 3, 2.5);
    }
  }

  // Front Weapon Arm + Weapons (#1-#12)
  ctx.save();
  ctx.translate(-topW + 1, -11);
  ctx.rotate(slash);
  ctx.fillStyle = activeTopCol;
  ctx.beginPath(); ctx.roundRect(-4, 0, 6, 8, 2.5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = skinCol;
  ctx.beginPath(); ctx.roundRect(-4, 6, 6, 7, 2.5); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#facc15';
  ctx.fillRect(-6.5, 11, 10.5, 3);

  if (cfg.weapon === 1) {
    ctx.fillStyle = wepCol;
    ctx.beginPath(); ctx.moveTo(-3, 11); ctx.quadraticCurveTo(-11, -4, -5, -19); ctx.quadraticCurveTo(-2, -5, 1, 11); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (cfg.weapon === 2 || cfg.weapon === 3 || cfg.weapon === 11) {
    ctx.fillStyle = '#78350f'; ctx.fillRect(-3, -18, 3.5, 34);
    ctx.fillStyle = wepCol;
    ctx.beginPath(); ctx.arc(-1.2, -21, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (cfg.weapon === 2) {
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.moveTo(-1.2, -28); ctx.lineTo(1, -22); ctx.lineTo(6, -21); ctx.lineTo(1, -19); ctx.lineTo(-1.2, -14); ctx.lineTo(-3.5, -19); ctx.lineTo(-8, -21); ctx.lineTo(-3.5, -22); ctx.closePath(); ctx.fill();
    }
  } else if (cfg.weapon === 4 || cfg.weapon === 5 || cfg.weapon === 10) {
    const bw = cfg.weapon === 4 ? 5 : 3;
    ctx.fillStyle = wepCol;
    ctx.fillRect(-1 - bw / 2, -22, bw, 33); ctx.strokeRect(-1 - bw / 2, -22, bw, 33);
  } else if (cfg.weapon === 6) {
    ctx.fillStyle = '#78350f'; ctx.fillRect(-2.5, -16, 3, 30);
    ctx.strokeStyle = wepCol; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(-6, -14, 10, Math.PI * 0.9, Math.PI * 1.9); ctx.stroke();
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
  } else if (cfg.weapon === 7) {
    ctx.fillStyle = '#78350f'; ctx.fillRect(-2.5, -16, 3, 30);
    ctx.fillStyle = wepCol; ctx.beginPath(); ctx.arc(-2, -13, 8, Math.PI * 0.5, Math.PI * 1.5); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (cfg.weapon === 8 || cfg.weapon === 12) {
    ctx.fillStyle = '#78350f'; ctx.fillRect(-2.5, -16, 3, 30);
    ctx.fillStyle = wepCol;
    if (cfg.weapon === 8) { ctx.fillRect(-8, -21, 14, 8); ctx.strokeRect(-8, -21, 14, 8); }
    else { ctx.beginPath(); ctx.arc(-1, -18, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
  } else {
    ctx.fillStyle = wepCol;
    ctx.beginPath(); ctx.moveTo(-1, -14); ctx.lineTo(-5, -4); ctx.lineTo(-1, 11); ctx.lineTo(3, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.restore();

  ctx.restore();
}
