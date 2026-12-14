// VarLab Cosmetics & Drop Engine (cosmetics.js)
// Designed for https://mrmaxwellklein.github.io/KleinLessons/testing/ and /Game/

window.VARLAB_COSMETICS = {
  "meta": {
    "version": "v2_cosmetics_2026",
    "legacyEpoch": "v1_legacy",
    "dropRates": {
      "common": 54.0,
      "rare": 28.0,
      "epic": 14.0,
      "legendary": 3.5,
      "mythic": 0.5
    },
    "batchOptions": [
      1,
      10,
      100,
      "MAX"
    ]
  },
  "items": [
    {
      "id": "av_researcher",
      "slot": "avatar",
      "rarity": "common",
      "icon": "🧑‍🔬",
      "name": "Lab Researcher",
      "esName": "Investigador",
      "aura": "#38bdf8",
      "visualType": "researcher",
      "desc": "Standard VarLab field scientist with goggles and lab coat."
    },
    {
      "id": "av_cadet",
      "slot": "avatar",
      "rarity": "common",
      "icon": "👩‍🚀",
      "name": "Orbital Cadet",
      "esName": "Cadete Orbital",
      "aura": "#34d399",
      "visualType": "cadet",
      "desc": "Trained in zero-gravity kinematics and orbital trajectories."
    },
    {
      "id": "av_jarvis",
      "slot": "avatar",
      "rarity": "rare",
      "icon": "🤖",
      "name": "A.I. Jarvis Unit",
      "esName": "Unidad Jarvis",
      "aura": "#22d3ee",
      "visualType": "jarvis",
      "desc": "Tactical physics calculation android with telemetry visor."
    },
    {
      "id": "av_alchemist",
      "slot": "avatar",
      "rarity": "rare",
      "icon": "🧙‍♂️",
      "name": "Quantum Alchemist",
      "esName": "Alquimista Cuántico",
      "aura": "#a855f7",
      "visualType": "alchemist",
      "desc": "Master of enthalpy, stoichiometry, and molarity."
    },
    {
      "id": "av_cyber",
      "slot": "avatar",
      "rarity": "rare",
      "icon": "🦾",
      "name": "Cybernetic Physicist",
      "esName": "Físico Cibernético",
      "aura": "#38bdf8",
      "visualType": "cyber",
      "desc": "Bionic vector resolution and force-diagram specialist."
    },
    {
      "id": "av_chronos",
      "slot": "avatar",
      "rarity": "rare",
      "icon": "⏳",
      "name": "Chrono Keeper",
      "esName": "Guardián del Tiempo",
      "aura": "#fbbf24",
      "visualType": "chronos",
      "desc": "Measures relativistic time dilation and hourglass decay."
    },
    {
      "id": "av_prism",
      "slot": "avatar",
      "rarity": "rare",
      "icon": "🔮",
      "name": "Optics Oracle",
      "esName": "Oráculo Óptico",
      "aura": "#e879f9",
      "visualType": "prism",
      "desc": "Sees every refraction angle, normal line, and wave interference."
    },
    {
      "id": "av_faraday",
      "slot": "avatar",
      "rarity": "epic",
      "icon": "⚡",
      "name": "Faraday Sentinel",
      "esName": "Centinela Faraday",
      "aura": "#facc15",
      "visualType": "faraday",
      "desc": "Channels electromagnetic flux and induction coils."
    },
    {
      "id": "av_xenon",
      "slot": "avatar",
      "rarity": "epic",
      "icon": "👽",
      "name": "Xenon Theorist",
      "esName": "Teórico Xenón",
      "aura": "#4ade80",
      "visualType": "xenon",
      "desc": "Visitor from a non-inertial relativistic reference frame."
    },
    {
      "id": "av_nova_mage",
      "slot": "avatar",
      "rarity": "epic",
      "icon": "☄️",
      "name": "Comet Rider",
      "esName": "Jinete de Cometas",
      "aura": "#fb923c",
      "visualType": "comet_rider",
      "desc": "Surfs hyperbolic orbital trajectories with a blazing tail."
    },
    {
      "id": "av_vortex",
      "slot": "avatar",
      "rarity": "epic",
      "icon": "🌀",
      "name": "Vortex Architect",
      "esName": "Arquitecto Vórtice",
      "aura": "#818cf8",
      "visualType": "vortex_architect",
      "desc": "Full-bodied geometric architect commanding swirling rotational vortices."
    },
    {
      "id": "av_leviathan",
      "slot": "avatar",
      "rarity": "legendary",
      "icon": "🐉",
      "name": "Plasma Leviathan",
      "esName": "Leviatán Plasma",
      "aura": "#f43f5e",
      "visualType": "leviathan",
      "desc": "Serpentine plasma wyrm radiating thermonuclear energy."
    },
    {
      "id": "av_sovereign",
      "slot": "avatar",
      "rarity": "legendary",
      "icon": "👑",
      "name": "Solar Sovereign",
      "esName": "Soberano Solar",
      "aura": "#fbbf24",
      "visualType": "sovereign",
      "desc": "Radiates peak solar blackbody luminosity and golden crown flare."
    },
    {
      "id": "ball_steel",
      "slot": "ball",
      "rarity": "common",
      "icon": "⚪",
      "name": "Tungsten Sphere",
      "esName": "Esfera Tungsteno",
      "color": "#e2e8f0",
      "glow": "#94a3b8",
      "visualType": "tungsten",
      "desc": "High-density precision tungsten test mass."
    },
    {
      "id": "ball_ion",
      "slot": "ball",
      "rarity": "rare",
      "icon": "🔵",
      "name": "Cryo Ion Orb",
      "esName": "Orbe Iónico Criogénico",
      "color": "#38bdf8",
      "glow": "#0284c7",
      "visualType": "cryo_orb",
      "desc": "Supercooled charged orb with frost lattice rings."
    },
    {
      "id": "ball_emerald",
      "slot": "ball",
      "rarity": "rare",
      "icon": "🟢",
      "name": "Isotope Core",
      "esName": "Núcleo Isótopo",
      "color": "#34d399",
      "glow": "#059669",
      "visualType": "isotope",
      "desc": "Pulsing emerald isotope core with orbiting nucleons."
    },
    {
      "id": "ball_amber",
      "slot": "ball",
      "rarity": "rare",
      "icon": "🟠",
      "name": "Solar Amber Sphere",
      "esName": "Esfera Ámbar Solar",
      "color": "#fb923c",
      "glow": "#ea580c",
      "visualType": "amber_sphere",
      "desc": "Superheated molten amber sphere."
    },
    {
      "id": "ball_probe",
      "slot": "ball",
      "rarity": "rare",
      "icon": "🛰️",
      "name": "Deep-Space Probe",
      "esName": "Sonda Espacial",
      "color": "#60a5fa",
      "glow": "#2563eb",
      "visualType": "probe",
      "desc": "Articulated space probe with solar wings, dish, and sensor boom."
    },
    {
      "id": "ball_pascal",
      "slot": "ball",
      "rarity": "rare",
      "icon": "🔵",
      "name": "Pascal Pressure",
      "esName": "Presión de Pascal",
      "color": "#06b6d4",
      "glow": "#0891b2",
      "visualType": "pascal_pressure",
      "desc": "Pressurized hydraulic sphere with inward force vectors (P = F/A)."
    },
    {
      "id": "ball_void",
      "slot": "ball",
      "rarity": "epic",
      "icon": "🟣",
      "name": "Singularity Core",
      "esName": "Núcleo Singularidad",
      "color": "#c084fc",
      "glow": "#7e22ce",
      "visualType": "singularity",
      "desc": "Event-horizon core bending light and nearby debris."
    },
    {
      "id": "ball_neutron",
      "slot": "ball",
      "rarity": "epic",
      "icon": "💠",
      "name": "Neutron Starlet",
      "esName": "Estrella de Neutrones",
      "color": "#22d3ee",
      "glow": "#0891b2",
      "visualType": "neutron",
      "desc": "Ultra-dense crystalline starlet with twin polar pulsar beams."
    },
    {
      "id": "ball_angry_bird",
      "slot": "ball",
      "rarity": "epic",
      "icon": "🐦",
      "name": "Angry Bird",
      "esName": "Pájaro Furioso",
      "color": "#ef4444",
      "glow": "#dc2626",
      "visualType": "angry_bird",
      "desc": "Feisty crimson avian projectile with fierce eyebrows and tail feathers."
    },
    {
      "id": "ball_shuriken",
      "slot": "ball",
      "rarity": "epic",
      "icon": "✴️",
      "name": "Shuriken",
      "esName": "Shuriken",
      "color": "#cbd5e1",
      "glow": "#38bdf8",
      "visualType": "shuriken",
      "desc": "Four-pointed spinning throwing star with beveled metallic blades."
    },
    {
      "id": "ball_lorentz",
      "slot": "ball",
      "rarity": "epic",
      "icon": "🧲",
      "name": "Lorentz",
      "esName": "Fuerza de Lorentz",
      "color": "#f43f5e",
      "glow": "#e11d48",
      "visualType": "lorentz",
      "desc": "Charged magnetic orb with q(E + v×B) helical deflection."
    },
    {
      "id": "ball_gold",
      "slot": "ball",
      "rarity": "legendary",
      "icon": "🟡",
      "name": "24K Omega Bullion",
      "esName": "Lingote Omega 24K",
      "color": "#fde047",
      "glow": "#f59e0b",
      "visualType": "omega_gold",
      "desc": "Solid 24K gold relativistic cannonball with engraved facets."
    },
    {
      "id": "trail_thermal",
      "slot": "trail",
      "rarity": "common",
      "icon": "🔥",
      "name": "Thermal Exhaust",
      "esName": "Escape Térmico",
      "colors": [
        "#fb923c",
        "#fde047"
      ],
      "visualType": "thermal",
      "desc": "Classic exothermic combustion flame plume."
    },
    {
      "id": "trail_cryo",
      "slot": "trail",
      "rarity": "rare",
      "icon": "❄️",
      "name": "Cryo Ion Stream",
      "esName": "Estela Criogénica",
      "colors": [
        "#38bdf8",
        "#e0f2fe",
        "#818cf8"
      ],
      "visualType": "cryo",
      "desc": "Sub-zero ionized frost crystals and vapor stream."
    },
    {
      "id": "trail_emerald",
      "slot": "trail",
      "rarity": "rare",
      "icon": "🧪",
      "name": "Alchemical Vapor",
      "esName": "Vapor Alquímico",
      "colors": [
        "#10b981",
        "#6ee7b7",
        "#a7f3d0"
      ],
      "visualType": "alchemical",
      "desc": "Bubbling emerald reagent vapor and flask droplets."
    },
    {
      "id": "trail_voltage",
      "slot": "trail",
      "rarity": "rare",
      "icon": "🌩️",
      "name": "Arc Lightning Wake",
      "esName": "Estela Eléctrica",
      "colors": [
        "#facc15",
        "#38bdf8",
        "#ffffff"
      ],
      "visualType": "lightning",
      "desc": "Jagged high-voltage electric arc bolts trailing behind flight."
    },
    {
      "id": "trail_prism",
      "slot": "trail",
      "rarity": "epic",
      "icon": "🌈",
      "name": "Prism Spectrum",
      "esName": "Espectro Prisma",
      "colors": [
        "#f43f5e",
        "#facc15",
        "#22c55e",
        "#38bdf8",
        "#a855f7"
      ],
      "visualType": "prism",
      "desc": "Multi-band refracted rainbow spectrum ribbon."
    },
    {
      "id": "trail_horizon",
      "slot": "trail",
      "rarity": "epic",
      "icon": "🕳️",
      "name": "Event Horizon Wake",
      "esName": "Horizonte de Eventos",
      "colors": [
        "#a855f7",
        "#6366f1",
        "#ec4899"
      ],
      "visualType": "horizon",
      "desc": "Warped gravity-well rings and accretion wake."
    },
    {
      "id": "trail_nebula",
      "slot": "trail",
      "rarity": "legendary",
      "icon": "✨",
      "name": "Zero-Point Nebula",
      "esName": "Nebulosa Punto Cero",
      "colors": [
        "#f472b6",
        "#c084fc",
        "#38bdf8",
        "#ffffff"
      ],
      "visualType": "nebula",
      "desc": "Shimmering quantum vacuum stardust and nebula cloud."
    },
    {
      "id": "cannon_std",
      "slot": "cannon",
      "rarity": "common",
      "icon": "🔭",
      "name": "Alloy Launcher",
      "esName": "Lanzador Aleación",
      "primary": "#475569",
      "trim": "#94a3b8",
      "visualType": "alloy",
      "desc": "Standard classroom rail launcher."
    },
    {
      "id": "cannon_cobalt",
      "slot": "cannon",
      "rarity": "rare",
      "icon": "🛡️",
      "name": "Cobalt Railgun",
      "esName": "Riel de Cobalto",
      "primary": "#1e40af",
      "trim": "#60a5fa",
      "visualType": "cobalt",
      "desc": "Reinforced cobalt electromagnetic barrel."
    },
    {
      "id": "cannon_emerald",
      "slot": "cannon",
      "rarity": "rare",
      "icon": "🔋",
      "name": "Capacitor Barrel",
      "esName": "Cañón Capacitor",
      "primary": "#065f46",
      "trim": "#34d399",
      "visualType": "capacitor",
      "desc": "High-discharge bank with glowing charge bars."
    },
    {
      "id": "cannon_medieval_iron",
      "slot": "cannon",
      "rarity": "rare",
      "icon": "🏰",
      "name": "Medieval Iron Bombard",
      "esName": "Bombarda de Hierro Medieval",
      "primary": "#44403c",
      "trim": "#a8a29e",
      "visualType": "medieval_bombard",
      "desc": "Heavy riveted medieval iron bombard on timber carriage."
    },
    {
      "id": "cannon_circus_bigtop",
      "slot": "cannon",
      "rarity": "rare",
      "icon": "🎪",
      "name": "Circus Big-Top Cannon",
      "esName": "Cañón de Circo",
      "primary": "#dc2626",
      "trim": "#fde047",
      "visualType": "circus_cannon",
      "desc": "Red-and-gold striped stunt cannon with star trim."
    },
    {
      "id": "cannon_tesla",
      "slot": "cannon",
      "rarity": "epic",
      "icon": "⚡",
      "name": "Tesla Coil Barrel",
      "esName": "Cañón Bobina Tesla",
      "primary": "#1e3a8a",
      "trim": "#38bdf8",
      "visualType": "tesla_coil",
      "desc": "Copper-and-arc Tesla coil accelerator with toroidal rings and sparks."
    },
    {
      "id": "cannon_medieval_culverin",
      "slot": "cannon",
      "rarity": "epic",
      "icon": "⚔️",
      "name": "Royal Siege Culverin",
      "esName": "Culebrina Real de Asedio",
      "primary": "#713f12",
      "trim": "#facc15",
      "visualType": "siege_culverin",
      "desc": "Long-barreled medieval bronze siege culverin with reinforced bands."
    },
    {
      "id": "cannon_circus_calliope",
      "slot": "cannon",
      "rarity": "epic",
      "icon": "🎠",
      "name": "Calliope Circus Blaster",
      "esName": "Lanzador Calesita de Circo",
      "primary": "#be185d",
      "trim": "#38bdf8",
      "visualType": "circus_calliope",
      "desc": "Festive carousel-styled circus cannon with pennants and brass pipes."
    },
    {
      "id": "cannon_gold",
      "slot": "cannon",
      "rarity": "legendary",
      "icon": "🏆",
      "name": "Celestial Overlord",
      "esName": "Cañón Celestial",
      "primary": "#78350f",
      "trim": "#fbbf24",
      "visualType": "celestial",
      "desc": "Masterwork gilded star-artillery."
    },
    {
      "id": "eff_spark",
      "slot": "effect",
      "rarity": "common",
      "icon": "💥",
      "name": "Kinetic Burst",
      "esName": "Estallido Cinético",
      "burstColor": "#facc15",
      "visualType": "spark",
      "desc": "Standard target impact spark."
    },
    {
      "id": "eff_plasma",
      "slot": "effect",
      "rarity": "rare",
      "icon": "💠",
      "name": "Cyan Pulse Wave",
      "esName": "Onda de Pulso Cian",
      "burstColor": "#22d3ee",
      "visualType": "plasma_wave",
      "desc": "Crisp cyan harmonic shock ring."
    },
    {
      "id": "eff_nova",
      "slot": "effect",
      "rarity": "legendary",
      "icon": "🌟",
      "name": "Supernova Shock",
      "esName": "Choque Supernova",
      "burstColor": "#f43f5e",
      "visualType": "supernova",
      "desc": "Brilliant stellar detonation."
    },
    {
      "id": "pet_strawberry_elephant",
      "slot": "pet",
      "rarity": "legendary",
      "icon": "🍓🐘",
      "name": "Strawberry Elephant",
      "esName": "Elefante de Fresa",
      "aura": "#fb7185",
      "visualType": "strawberry_elephant",
      "desc": "Four-legged strawberry-textured elephant with green leafy crown, trunk, tusks, and seed dimples."
    },
    {
      "id": "pet_balerion",
      "slot": "pet",
      "rarity": "mythic",
      "icon": "🐈‍⬛",
      "name": "Balerion, the Black Kitty",
      "esName": "Balerion, el Gatito Negro",
      "aura": "#a855f7",
      "visualType": "balerion_kitty",
      "desc": "MYTHIC — Velvety obsidian black kitty with glowing violet-gold eyes, twitching whiskers, and curled tail."
    }
  ]
};

window.VarLabCosmeticEngine = {
  rollRarity(weights) {
    const w = weights || window.VARLAB_COSMETICS.meta.dropRates;
    const roll = Math.random() * 100;
    let cumulative = 0;
    for (const r of ['mythic', 'legendary', 'epic', 'rare', 'common']) {
      cumulative += Number(w[r] || 0);
      if (roll < cumulative) return r;
    }
    return 'common';
  },

  rollCosmetic(pool, weights) {
    const items = Array.isArray(pool) && pool.length > 0 ? pool : window.VARLAB_COSMETICS.items;
    const rarity = this.rollRarity(weights);
    const matching = items.filter(i => i.rarity === rarity);
    const bucket = matching.length > 0 ? matching : items;
    return bucket[Math.floor(Math.random() * bucket.length)];
  },

  computeMaxOpens(coins, unitCost) {
    if (!unitCost || unitCost <= 0) return 0;
    return Math.floor(Math.max(0, coins) / unitCost);
  }
};
