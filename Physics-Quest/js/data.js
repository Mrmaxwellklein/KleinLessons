const REALMS = [
      {
        unit: 1, title: 'Introduction to Physics', titleEs: 'Introducción a la Física',
        zone: 'Whispering Forest', zoneEs: 'Bosque Susurrante', icon: '🌲',
        sky: ['#38bdf8', '#bae6fd'], ground: '#15803d', accent: '#22c55e', prop: 'forest',
        boss: 'Summit Forest Overlord',
        bossType: 'treant',
        minions: ['Sig-Fig Slime', 'Metric Goblin', 'Parallax Wolf', 'Variable Treant'],
        enemyTypes: ['slime', 'goblin', 'wolf', 'treant']
      },
      {
        unit: 2, title: 'Linear Motion', titleEs: 'Movimiento Lineal',
        zone: 'Toxic Dusk Swamp', zoneEs: 'Pantano Tóxico del Crepúsculo', icon: '🐸',
        sky: ['#1e1035', '#7c2d12'], ground: '#1a2e1a', accent: '#84cc16', prop: 'swamp',
        boss: 'Bog Hag',
        bossType: 'witch',
        minions: ['Mire Slime', 'Shambler', 'Woody Horror', 'Bog-Man'],
        enemyTypes: ['slime', 'shambler', 'woody_horror', 'bog_man']
      },
      {
        unit: 3, title: 'Projectiles', titleEs: 'Proyectiles',
        zone: 'Parabolic Peaks', zoneEs: 'Picos Parabólicos', icon: '🏔️',
        sky: ['#0c2d48', '#38bdf8'], ground: '#2e5a27', accent: '#38bdf8', prop: 'peaks',
        boss: 'Highland War Mammoth',
        bossType: 'war_mammoth',
        minions: ['Crag Goblin', 'Iron-Maul Ogre', 'Hill-Tunnel Goblin', 'Siege-Guard Ogre'],
        enemyTypes: ['goblin', 'ogre', 'goblin', 'ogre']
      },
      {
        unit: 4, title: 'Forces', titleEs: 'Fuerzas',
        zone: 'Frostbite Summit', zoneEs: 'Cima Glacial', icon: '❄️',
        sky: ['#0f172a', '#60a5fa'], ground: '#e2e8f0', accent: '#38bdf8', prop: 'icy_peaks',
        boss: 'The Other',
        bossType: 'the_other',
        minions: ['Ice Slime', 'Frostbound Wight', 'Avalanche Yeti', 'Rime-Forged Wight'],
        enemyTypes: ['ice_slime', 'wight', 'yeti', 'wight']
      },
      {
        unit: 5, title: 'Gravitation & Circular Motion', titleEs: 'Gravitación y Movimiento Circular',
        zone: 'Vale of the Arryns', zoneEs: 'Valle de los Arryn', icon: '🏰',
        sky: ['#2e1065', '#f59e0b'], ground: '#57534e', accent: '#fbbf24', prop: 'vale',
        boss: 'High Warden of the Eyrie',
        bossType: 'warden',
        minions: ['Crag Bandit', 'Hill-Clan Raider', 'Vale Knight', 'Sky-Gate Warden'],
        enemyTypes: ['bandit', 'hill_clan', 'knight', 'warden']
      },
      {
        unit: 6, title: 'Work, Energy, and Power', titleEs: 'Trabajo, Energía y Potencia',
        zone: 'Portside Corsair Deck', zoneEs: 'Cubierta Corsaria del Puerto', icon: '🏴‍☠️',
        sky: ['#0c4a6e', '#bae6fd'], ground: '#78350f', accent: '#f59e0b', prop: 'dockside',
        boss: 'Dread Captain of the Tide',
        bossType: 'pirate_captain',
        minions: ['Deckhand Buccaneer', 'Harbor Corsair', 'Swashbuckler Mate', 'Cannoneer Pirate'],
        enemyTypes: ['pirate', 'pirate', 'pirate', 'pirate']
      },
      {
        unit: 7, title: 'Momentum and Collisions', titleEs: 'Momento Lineal y Colisiones',
        zone: 'Magma Joule Foundry', zoneEs: 'Fundición de Magma', icon: '🌋',
        sky: ['#1f0704', '#9a3412'], ground: '#292524', accent: '#f97316', prop: 'lava',
        boss: 'Infernal Magma Golem',
        bossType: 'magma_golem',
        minions: ['Magma Slime', 'Cinder Firegheist', 'Molten Slime', 'Pyre Firegheist'],
        enemyTypes: ['magma_slime', 'firegheist', 'magma_slime', 'firegheist']
      },
      {
        unit: 8, title: 'Electrostatics', titleEs: 'Electrostática',
        zone: 'Gemstone Impulse Cavern', zoneEs: 'Caverna de Gemas', icon: '💎',
        sky: ['#02090d', '#0b2b2c'], ground: '#0f3938', accent: '#2dd4bf', prop: 'cavern',
        boss: 'Crystal Cavern Lich',
        bossType: 'lich',
        minions: ['Impulse Skeleton', 'Sonic Cavern Bat', 'Subterranean Cavedweller', 'Bone Crusher'],
        enemyTypes: ['skeleton', 'bat', 'cavedweller', 'skeleton']
      },
      {
        unit: 9, title: 'Circuits and Magnetism', titleEs: 'Circuitos y Magnetismo',
        zone: 'Twilight Fae Forest', zoneEs: 'Bosque Feérico', icon: '🧚',
        sky: ['#2e1065', '#be185d'], ground: '#581c87', accent: '#f472b6', prop: 'fae',
        boss: 'Prism-Vine Fae Treant',
        bossType: 'fae_treant',
        minions: ['Pixie Trickster', 'Sylvan Dryad', 'Thorn Sprite', 'Fae-Wild Satyr'],
        enemyTypes: ['fae_sprite', 'fae_dryad', 'thorn_sprite', 'satyr']
      },
      {
        unit: 10, title: 'Waves and Sound', titleEs: 'Ondas y Sonido',
        zone: 'Moonlit Boneyard', zoneEs: 'Cementerio de Huesos', icon: '🪦',
        sky: ['#010206', '#090d1a'], ground: '#1c1917', accent: '#94a3b8', prop: 'graveyard',
        boss: 'Colossal Bone Necromancer',
        bossType: 'necromancer',
        minions: ['Bone Militia', 'Bone Courtier', 'Howling Madman', 'Bone Captain Juggernaut'],
        enemyTypes: ['bone_militia', 'bone_courtier', 'madman', 'bone_captain']
      },
      {
        unit: 11, title: 'Light and Optics', titleEs: 'Luz y Óptica',
        zone: 'Overgrown Optic Jungle', zoneEs: 'Selva Óptica Densa', icon: '🕷️',
        sky: ['#052e16', '#15803d'], ground: '#14532d', accent: '#4ade80', prop: 'jungle',
        boss: 'Queen Arachne',
        bossType: 'jungle_spider_boss',
        minions: ['Jungle Slime', 'Moss Hornet', 'Giant Enemy Spider', 'Man-Eater Vine'],
        enemyTypes: ['slime', 'moss_hornet', 'giant_spider', 'treant']
      },
      {
        unit: 12, title: 'Quantum Physics', titleEs: 'Física Cuántica',
        zone: 'Balerion’s Lair', zoneEs: 'Guarida de Balerion', icon: '🐱',
        sky: ['#1c0a00', '#451a03'], ground: '#292524', accent: '#facc15', prop: 'smaug_den',
        boss: 'Balerion, The Black Dread',
        bossType: 'balerion_kitty',
        minions: ['Vault Sentry', 'Gold-Hoard Construct', 'Torchlit Guardian', 'Obsidian Stalker'],
        enemyTypes: ['golem', 'knight', 'golem', 'warden']
      }
    ];

    const CLASSES = {
      mage:   { id: 'mage',   name: 'Vector Mage',     nameEs: 'Mago Vectorial',    rarity: 'Common', icon: '🧙‍♂️', cost: 0,   atk: 6,  hp: 0,  skill: '⚡ Eliminate 2 Choices', skillEs: '⚡ Eliminar 2 Opciones', desc: '+6 ATK. Fires Arcane Vector Bolts.', descEs: '+6 ATQ. Lanza rayos vectoriales arcanos.' },
      knight: { id: 'knight', name: 'Scalar Paladin',  nameEs: 'Paladín Escalar',   rarity: 'Rare',   icon: '🛡️', cost: 220, atk: 0,  hp: 45, skill: '💚 Heal +45 HP',         skillEs: '💚 Curar +45 PS',        desc: '+45 HP. Golden Crescent Slash.',     descEs: '+45 PS. Tajo creciente dorado.' },
      rogue:  { id: 'rogue',  name: 'Quantum Striker', nameEs: 'Asesino Cuántico',  rarity: 'Epic',   icon: '🗡️', cost: 350, atk: 12, hp: 15, skill: '💥 2.5× Crit Strike',    skillEs: '💥 Golpe Crítico 2.5×',  desc: '+12 ATK, +15 HP. Shadow-blink strike.', descEs: '+12 ATQ, +15 PS. Golpe sombra crítico.' }
    };

    const ARMORS = {
      cloth:    { id: 'cloth',    name: 'Lab Coat',           nameEs: 'Bata de Laboratorio', rarity: 'Common',    icon: '🥼', cost: 0,   def: 0,  hp: 0,  desc: '0% DEF.',            descEs: '0% DEF.' },
      leather:  { id: 'leather',  name: 'Vernier Leather',    nameEs: 'Cuero Vernier',       rarity: 'Rare',      icon: '🦺', cost: 140, def: 18, hp: 20, desc: '18% DEF, +20 HP.',   descEs: '18% DEF, +20 PS.' },
      titanium: { id: 'titanium', name: 'SI-Alloy Plate',     nameEs: 'Placa Aleación SI',   rarity: 'Epic',      icon: '🛡️', cost: 320, def: 34, hp: 45, desc: '34% DEF, +45 HP.',   descEs: '34% DEF, +45 PS.' },
      aegis:    { id: 'aegis',    name: 'Summit Aegis Armor', nameEs: 'Armadura Égida',      rarity: 'Legendary', icon: '👑', cost: 600, def: 48, hp: 80, desc: '48% DEF, +80 HP.',   descEs: '48% DEF, +80 PS.' }
    };

    /* ==================== 3. COSMETIC CATALOG & LAZY Skins.html LOADER ==================== */
    const RARITY_STYLES = {
      Common:    { badge: 'bg-slate-800 text-slate-300 border-slate-600',       border: 'border-slate-700' },
      Rare:      { badge: 'bg-sky-950 text-sky-300 border-sky-500/60',          border: 'border-sky-500/70' },
      Epic:      { badge: 'bg-purple-950 text-purple-300 border-purple-500/60', border: 'border-purple-500/70' },
      Legendary: { badge: 'bg-amber-950 text-amber-300 border-amber-400/70',    border: 'border-amber-400/80' },
      Mythic:    { badge: 'bg-rose-950 text-rose-300 border-rose-400/80',       border: 'border-rose-400/80' }
    };

    const COSMETIC_CATALOG = {
      skins: [
        { id: 'default',     name: 'Classic Adventurer',    rarity: 'Common',    icon: '🧑', desc: 'Standard starting look.' },
        { id: 'celestial',   name: 'Celestial Archon',      rarity: 'Mythic',    icon: '🌌', desc: 'Golden orbital halo, starfield cloak & spinning star staff.' },
        { id: 'voidninja',   name: 'Void Shadow Ninja',     rarity: 'Legendary', icon: '🥷', desc: 'Carbon weave armor, violet scarf & void energy kunai.' },
        { id: 'mecha',       name: 'Mecha Scientist',       rarity: 'Epic',      icon: '🤖', desc: 'Circuit-board chassis, vocoder LED mouth & Tesla coil.' },
        { id: 'solarknight', name: 'Solar Phoenix',         rarity: 'Legendary', icon: '🔥', desc: 'Blazing phoenix wings, dragon-scale texture & solar blade.' },
        { id: 'cyberpunk',   name: 'Neon Netrunner',        rarity: 'Epic',      icon: '🌆', desc: 'Magenta circuit armor, cyan laser visor & laser katana.' },
        { id: 'biopunk',     name: 'Mutagen Alchemist',     rarity: 'Rare',      icon: '🧪', desc: 'Reactor hazard stripes, brass goggles & mutagen staff.' },
        { id: 'frostlich',   name: 'Absolute Zero',         rarity: 'Legendary', icon: '❄️', desc: 'Arcane cryo runes, ice crown & frost scythe.' },
        { id: 'magmacore',   name: 'Thermite Titan',        rarity: 'Epic',      icon: '🌋', desc: 'Molten magma armor, obsidian horns & volcanic hammer.' },
        { id: 'quantum',     name: 'Schrödinger Cat',       rarity: 'Mythic',    icon: '🐱', desc: 'Cosmic cat ears, whiskers :3 & wave-function blade.' },
        { id: 'steampunk',   name: 'Tesla Clockwork',       rarity: 'Rare',      icon: '⚙️', desc: 'Brass goggles, handlebar mustache & heavy wrench-axe.' },
        { id: 'synthwave',   name: '80s Vector Outrun',     rarity: 'Epic',      icon: '🕶️', desc: 'Retro neon grid, synthwave shades & keytar.' },
        { id: 'samurai',     name: 'Ronin of Momentum',     rarity: 'Legendary', icon: '👹', desc: 'Crimson samurai scales, golden oni horns & katana.' },
        { id: 'astronaut',   name: 'Orbital Cosmonaut',     rarity: 'Rare',      icon: '👨‍🚀', desc: 'Glass space dome, thruster jetpack & atom blaster.' },
        { id: 'druid',       name: 'Entropy Forest Sage',   rarity: 'Rare',      icon: '🌿', desc: 'Verdant antlers, white mustache & living oak staff.' },
        { id: 'supernova',   name: 'Supernova Singularity', rarity: 'Mythic',    icon: '💫', desc: 'Stellar plasma halo & orbiting black hole singularity.' }
      ],
      faces: [
        { id: 'default',     name: 'Skin Default Face',     rarity: 'Common',    icon: '🙂', desc: 'Uses the selected skin default face.' },
        { id: 'visor',       name: 'Neon Laser Visor',      rarity: 'Rare',      icon: '🥽', desc: 'Cyan optical HUD visor.' },
        { id: 'shades',      name: 'Synthwave Shades',      rarity: 'Rare',      icon: '🕶️', desc: '80s neon-rimmed sunglasses.' },
        { id: 'goggles',     name: 'Lab Brass Goggles',     rarity: 'Rare',      icon: '🥼', desc: 'Steampunk inventor goggles.' },
        { id: 'catears',     name: 'Balerion Cat Ears',     rarity: 'Epic',      icon: '🐱', desc: 'Sleek black feline ears with pink inner trim.' },
        { id: 'cyber',       name: 'Bionic Scanner Eye',    rarity: 'Rare',      icon: '👁️', desc: 'Red tactical targeting lens.' },
        { id: 'horns',       name: 'Obsidian Horns',        rarity: 'Epic',      icon: '😈', desc: 'Curved crimson horns.' },
        { id: 'halo',        name: 'Quantum Halo',          rarity: 'Legendary', icon: '😇', desc: 'Floating golden energy ring.' },
        { id: 'crown',       name: 'Cryo Ice Crown',        rarity: 'Legendary', icon: '👑', desc: 'Crystalline glacial crown.' },
        { id: 'antlers',     name: 'Verdant Antlers',       rarity: 'Epic',      icon: '🦌', desc: 'Glowing forest antlers.' },
        { id: 'helmet',      name: 'Glass Space Dome',      rarity: 'Epic',      icon: '🪐', desc: 'Pressurized orbital helmet.' },
        { id: 'emoji_cool',  name: 'Cool Shades Emoji',     rarity: 'Rare',      icon: '😎', desc: 'Full emoji head replacement.' },
        { id: 'emoji_fox',   name: 'Kitsune Fox Emoji',     rarity: 'Epic',      icon: '🦊', desc: 'Sly fox mask emoji head.' },
        { id: 'emoji_alien', name: 'Cosmic Alien Emoji',    rarity: 'Epic',      icon: '👾', desc: 'Retro arcade invader head.' },
        { id: 'emoji_bolt',  name: 'High-Voltage Emoji',    rarity: 'Legendary', icon: '⚡', desc: 'Pure electric bolt head.' },
        { id: 'emoji_robot', name: 'Mecha Bot Emoji',       rarity: 'Rare',      icon: '🤖', desc: 'Classic robot head.' },
        { id: 'emoji_skull', name: 'Spectral Skull Emoji',  rarity: 'Legendary', icon: '💀', desc: 'Fearsome skull mask.' }
      ],
      mouths: [
        { id: 'default',     name: 'Skin Default Mouth',    rarity: 'Common',    icon: '😶', desc: 'Uses the selected skin default expression.' },
        { id: 'smile',       name: 'Heroic Smile',          rarity: 'Common',    icon: '😊', desc: 'Friendly confident grin.' },
        { id: 'smirk',       name: 'Confident Smirk',       rarity: 'Common',    icon: '😏', desc: 'Sly half-smile.' },
        { id: 'grin',        name: 'Toothy Battle Grin',    rarity: 'Rare',      icon: '😁', desc: 'Ready for physics combat.' },
        { id: 'cat',         name: 'Cat Whiskers :3',       rarity: 'Epic',      icon: '😺', desc: 'Feline :3 mouth with whiskers.' },
        { id: 'fangs',       name: 'Vampire Fangs',         rarity: 'Rare',      icon: '🧛', desc: 'Sharp nocturnal fangs.' },
        { id: 'mask',        name: 'Stealth Ninja Mask',    rarity: 'Rare',      icon: '😷', desc: 'Violet cloth shinobi wrap.' },
        { id: 'beard',       name: 'Einstein Mustache',     rarity: 'Epic',      icon: '🧔', desc: 'Iconic physicist white mustache.' },
        { id: 'mustache',    name: 'Dapper Handlebar',      rarity: 'Rare',      icon: '🧐', desc: 'Curled Victorian mustache.' },
        { id: 'grid',        name: 'Vocoder LED Grill',     rarity: 'Epic',      icon: '📟', desc: 'Animated cyan equalizer bars.' },
        { id: 'roar',        name: 'Magma Battle Roar',     rarity: 'Legendary', icon: '🤬', desc: 'Fierce roaring expression.' },
        { id: 'oni',         name: 'Samurai Oni Tusks',     rarity: 'Legendary', icon: '👹', desc: 'Golden warrior tusks.' },
        { id: 'shock',       name: 'Eureka :O',             rarity: 'Common',    icon: '😮', desc: 'Surprised discovery face.' }
      ],
      clothes: [
        { id: 'default',     name: 'Skin Default Outfit',   rarity: 'Common',    icon: '👕', desc: 'Uses your equipped skin or armor texture.' },
        { id: 'tux',         name: 'Quantum Tuxedo',        rarity: 'Rare',      icon: '🤵', desc: 'Carbon-weave formal suit with cyan bowtie.' },
        { id: 'astral',      name: 'Astral Star Cloak',     rarity: 'Epic',      icon: '🧥', desc: 'Deep indigo cape with starfield texture.' },
        { id: 'dragon',      name: 'Dragon Scale Mail',     rarity: 'Legendary', icon: '🐉', desc: 'Crimson overlapping scales with gold trim.' },
        { id: 'golden',      name: 'Royal Gold Plate',      rarity: 'Legendary', icon: '👑', desc: 'Mirror-polished 24-karat battle cuirass.' },
        { id: 'circuitcoat', name: 'Cyber Circuit Coat',    rarity: 'Epic',      icon: '🔌', desc: 'Neon PCB circuit-trace jacket.' },
        { id: 'hazmat',      name: 'Reactor Hazard Suit',   rarity: 'Rare',      icon: '☢️', desc: 'Diagonal hazard-striped containment gear.' },
        { id: 'obsidian',    name: 'Molten Obsidian Plate', rarity: 'Legendary', icon: '🌋', desc: 'Cracked volcanic rock with glowing lava veins.' }
      ],
      weapons: [
        { id: 'default',     name: 'Skin Default Weapon',   rarity: 'Common',    icon: '⚔️', desc: 'Uses your equipped skin or class weapon.' },
        { id: 'starstaff',   name: 'Orbiting Star Staff',   rarity: 'Mythic',    icon: '🌟', desc: 'Rotating dual-star celestial staff.' },
        { id: 'laserkatana', name: 'Neon Laser Katana',     rarity: 'Epic',      icon: '🗡️', desc: 'High-energy cyan plasma blade.' },
        { id: 'plasmacoil',  name: 'Tesla Plasma Coil',     rarity: 'Epic',      icon: '⚡', desc: 'Crackling electromagnetic spire.' },
        { id: 'icescythe',   name: 'Cryo Frost Scythe',     rarity: 'Legendary', icon: '❄️', desc: 'Sub-zero crystalline reaper blade.' },
        { id: 'magmahammer', name: 'Volcanic Warhammer',    rarity: 'Legendary', icon: '🔨', desc: 'Heavy molten-core greathammer.' },
        { id: 'blackhole',   name: 'Singularity Orb',       rarity: 'Mythic',    icon: '🕳️', desc: 'Miniature event horizon with accretion disk.' },
        { id: 'raygun',      name: 'Retro Atom Blaster',    rarity: 'Rare',      icon: '🔫', desc: 'Classic sci-fi particle pistol.' },
        { id: 'kunai',       name: 'Void Energy Kunai',     rarity: 'Rare',      icon: '🔪', desc: 'Violet shadow-forged throwing blade.' },
        { id: 'sunblade',    name: 'Solar Flare Blade',     rarity: 'Legendary', icon: '🔥', desc: 'Radiant golden broadsword.' },
        { id: 'keytar',      name: 'Synthwave Keytar',      rarity: 'Epic',      icon: '🎹', desc: '80s harmonic wave synthesizer.' }
      ],
      pets: [
        { id: 'none',            name: 'No Companion',         rarity: 'Common',    icon: '🚫', desc: 'Heh, I work alone, kid.' },
        { id: 'robson',          name: 'Robson',               rarity: 'Legendary', icon: '🐶', desc: 'Fluffy pure-white curly pup with a pink collar.' },
        { id: 'balerion',        name: 'Balerion',             rarity: 'Mythic',    icon: '🐈‍⬛', desc: 'Sleek black kitty with bright green eyes.' },
        { id: 'puppy',           name: 'Golden Pup',           rarity: 'Common',    icon: '🐶', desc: 'Loyal floppy-eared adventure pup.' },
        { id: 'weiner_dog',      name: 'Dachshund Dash',       rarity: 'Rare',      icon: '🌭', desc: 'Long-bodied wiener dog with boundless energy.' },
        { id: 'house_cat',       name: 'Ginger Tabby',         rarity: 'Common',    icon: '🐱', desc: 'Playful whiskered feline companion.' },
        { id: 'duckling',        name: 'Sunny Duckling',       rarity: 'Common',    icon: '🐥', desc: 'Waddles happily beside your boots.' },
        { id: 'bunny',           name: 'Cloud Bunny',          rarity: 'Common',    icon: '🐰', desc: 'Floppy-eared meadow hopper.' },
        { id: 'frog',            name: 'Lilypad Frog',         rarity: 'Common',    icon: '🐸', desc: 'Bouncy emerald pond friend.' },
        { id: 'turtle',          name: 'Mossback Turtle',      rarity: 'Common',    icon: '🐢', desc: 'Sturdy little shelled scholar.' },
        { id: 'crab',            name: 'Snapper Crab',         rarity: 'Common',    icon: '🦀', desc: 'Side-scuttling crimson tide crab.' },
        { id: 'cute_cow',        name: 'Strawberry Moo',       rarity: 'Rare',      icon: '🐮', desc: 'Spotted dairy calf with tiny gold horns.' },
        { id: 'cute_fawn',       name: 'Woodland Fawn',        rarity: 'Rare',      icon: '🦌', desc: 'Dappled forest deer with big bright eyes.' },
        { id: 'cute_bee',        name: 'Bumble Buddy',         rarity: 'Rare',      icon: '🐝', desc: 'Buzzing striped honeybee.' },
        { id: 'cute_ladybug',    name: 'Lucky Ladybug',        rarity: 'Rare',      icon: '🐞', desc: 'Polka-dotted scarlet beetle.' },
        { id: 'penguin',         name: 'Tuxedo Penguin',       rarity: 'Rare',      icon: '🐧', desc: 'Waddling Antarctic friend.' },
        { id: 'otter',           name: 'River Otter',          rarity: 'Rare',      icon: '🦦', desc: 'Playful sleek-furred swimmer.' },
                { id: 'scrat',           name: 'Scrat & Acorn',        rarity: 'Legendary', icon: '🌰', desc: 'Saber-toothed Ice Age squirrel forever chasing a rolling acorn.' },
        { id: 'squirrel',        name: 'Acorn Squirrel',       rarity: 'Rare',      icon: '🐿️', desc: 'Bushy-tailed woodland scrambler.' },
        { id: 'skunk',           name: 'Stripey Skunk',        rarity: 'Rare',      icon: '🦨', desc: 'Fluffy black-and-white critter.' },
        { id: 'raccoon',         name: 'Bandit Raccoon',       rarity: 'Rare',      icon: '🦝', desc: 'Masked nocturnal tinkerer.' },
        { id: 'red_panda',       name: 'Crimson Red Panda',    rarity: 'Epic',      icon: '🦊', desc: 'Ring-tailed bamboo forest Acrobat.' },
        { id: 'axolotl',         name: 'Pink Axolotl',         rarity: 'Epic',      icon: '🦎', desc: 'Frilly-gilled aquatic smile buddy.' },
        { id: 'koala',           name: 'Sleepy Koala',         rarity: 'Epic',      icon: '🐨', desc: 'Fuzzy eucalyptus tree-hugger.' },
        { id: 'sloth',           name: 'Chill Sloth',          rarity: 'Epic',      icon: '🦥', desc: 'Unbothered slow-motion climber.' },
        { id: 'barn_owl',        name: 'Snowy Barn Owl',       rarity: 'Epic',      icon: '🦉', desc: 'Silent-winged nocturnal scholar.' },
        { id: 'shark_pup',       name: 'Chomp Shark Pup',      rarity: 'Epic',      icon: '🦈', desc: 'Fin-tastic little ocean pup.' },
        { id: 'octopus',         name: 'Violet Octopus',       rarity: 'Epic',      icon: '🐙', desc: 'Eight-armed cephalopod pal.' },
        { id: 'puffle',          name: 'Blue Puffle',          rarity: 'Epic',      icon: '🔵', desc: 'Bouncy spiky-tufted fuzzball.' },
        { id: 'spork_buddy',     name: 'Forky Spork Pal',      rarity: 'Epic',      icon: '🥄', desc: 'Handmade pipe-cleaner utensil buddy.' },
        { id: 'rubber_chicken',  name: 'Squeaky Chicken',      rarity: 'Epic',      icon: '🐔', desc: 'Loudly squawking comedy companion.' },
        { id: 'baby_slime',      name: 'Bouncy Slimelet',      rarity: 'Rare',      icon: '🟢', desc: 'Gelatinous little cube buddy.' },
        { id: 'baby_golem',      name: 'Pebble Golem',         rarity: 'Epic',      icon: '🗿', desc: 'Miniature rune-eyed stone guardian.' },
        { id: 'yellow_guy',      name: 'Overalls Buddy',       rarity: 'Epic',      icon: '👷', desc: 'Cheerful blue-overalls pal.' },
        { id: 'skull',           name: 'Chattering Skull',     rarity: 'Epic',      icon: '💀', desc: 'Floating cyan-eyed cranium.' },
        { id: 'blue_hedgehog',   name: 'Cobalt Hedgehog',      rarity: 'Legendary', icon: '🦔', desc: 'Supersonic blue-spined speedster.' },
        { id: 'dark_hedgehog',   name: 'Shadow Hedgehog',      rarity: 'Legendary', icon: '🖤', desc: 'Crimson-striped obsidian hedgehog.' },
        { id: 'silver_hedgehog', name: 'Psychic Hedgehog',     rarity: 'Legendary', icon: '🤍', desc: 'Telekinetic silver-spined hedgehog.' },
        { id: 'volt_hedgehog',   name: 'Super Volt Hedgehog',  rarity: 'Mythic',    icon: '⚡', desc: 'Crackling golden-spined dynamo.' },
        { id: 'spark_mouse',     name: 'Volt Spark Mouse',     rarity: 'Legendary', icon: '🐭', desc: 'Chubby lightning-tailed electric mouse.' },
        { id: 'pastel_pony',     name: 'Pastel Meadow Pony',   rarity: 'Rare',      icon: '🐴', desc: 'Prancing rose-coated pony.' },
        { id: 'baby_unicorn',    name: 'Starlight Unicorn',    rarity: 'Epic',      icon: '🦄', desc: 'Pearl-white unicorn with golden horn.' },
        { id: 'pegasus_pony',    name: 'Skyward Pegasus',      rarity: 'Epic',      icon: '🪽', desc: 'Feathered sky-blue winged pony.' },
        { id: 'royal_pony',      name: 'Royal Alicorn',        rarity: 'Mythic',    icon: '👑', desc: 'Winged & horned celestial alicorn.' },
        { id: 'strawberry_ele',  name: 'Berry Elephant',       rarity: 'Legendary', icon: '🐘', desc: 'Seed-speckled pink strawberry elephant.' },
        { id: 'mini_dragon',        name: 'Ember Wyrmling',       rarity: 'Mythic',    icon: '🐉', desc: 'Adorable chibi pastel-mint baby dragon.' },
        { id: 'ice_spiderling',     name: 'Ice Spiderling',       rarity: 'Epic',      icon: '🕷️', desc: 'Frosted baby spider with bright glacial eyes.' },
        { id: 'ember_gheist',       name: 'Ember Gheist',         rarity: 'Epic',      icon: '🔥', desc: 'Tiny hooded pyre spirit floating beside you.' },
        { id: 'magma_salamander',   name: 'Magma Salamander',     rarity: 'Legendary', icon: '🦎', desc: 'Obsidian lizard with glowing molten spots.' },
        { id: 'honey_hornet',       name: 'Honey Hornet',         rarity: 'Rare',      icon: '🐝', desc: 'Bouncy moss-green & black jungle hornet cub.' },
        { id: 'crystal_fox',        name: 'Crystal Fox',          rarity: 'Legendary', icon: '🦊', desc: 'Translucent ice-crystal kitsune companion.' },
        { id: 'frost_wisp',         name: 'Frost Wisp',           rarity: 'Rare',      icon: '❄️', desc: 'Orbiting spirit of glacial starlight.' },
        { id: 'snowball_pet',       name: 'Snowball Pet',         rarity: 'Common',    icon: '⚪', seasonal: 'christmas', desc: 'Chilly bouncing snowball buddy with rosy cheeks.' },
        { id: 'snowman_pet',        name: 'Frosty Snowman',       rarity: 'Rare',      icon: '⛄', seasonal: 'christmas', desc: 'Jolly three-tier snowman with a carrot nose & top hat.' },
        { id: 'present_pet',        name: 'Holiday Present Box',  rarity: 'Epic',      icon: '🎁', seasonal: 'christmas', desc: 'Bouncing wrapped gift box tied with a golden ribbon.' },
        { id: 'max_grinch_dog',     name: 'Max (Antler Pup)',     rarity: 'Legendary', icon: '🦌', seasonal: 'christmas', desc: 'Loyal brown pup wearing a single tied-on reindeer antler.' },
        { id: 'christmas_balerion', name: 'Christmas Balerion',   rarity: 'Mythic',    icon: '🎅', seasonal: 'christmas', desc: 'Balerion the black kitty wearing a festive Santa hat.' },
        { id: 'amogus',             name: 'Amogus',               rarity: 'Mythic',    icon: 'ඞ',  desc: 'Stretched-leg light-blue meme bean with visor sheen.' },
        { id: 'amongus',            name: 'Amongus (Crewmate)',   rarity: 'Legendary', icon: '📮', desc: 'Crimson crewmate with shaded backpack and visor.' },
        { id: 'verity',             name: 'Verity',               rarity: 'Legendary', icon: '🙂', desc: 'Classic yellow smiley face bouncing into battle.' },
        { id: 'rav4_2027',          name: '2027 Toyota RAV4',     rarity: 'Rare',      icon: '🚙', desc: 'Slate-blue 2027 SUV with black cladding and alloy wheels.' },
        { id: 'kei_truck',          name: 'Baby Blue Kei Truck',  rarity: 'Rare',      icon: '🛻', desc: 'Compact baby-blue mini pickup with flatbed and stakes.' },
        { id: 'mei_mei',            name: 'Mei Mei',              rarity: 'Epic',      icon: '🐱', desc: 'Golden-brown tabby loaf with tucked paws and airplane ears.' },
        { id: 'minecraft_steve',    name: 'Minecraft Steve',      rarity: 'Rare',      icon: '🧱', desc: 'Blocky builder in teal shirt and indigo trousers.' },
        { id: 'goku',               name: 'Goku',                 rarity: 'Legendary', icon: '🟠', desc: 'Spiky-haired Saiyan warrior in an orange gi.' },
        { id: 'star_platinum',      name: 'Star Platinum',        rarity: 'Mythic',    icon: '⭐', desc: 'Violet powerhouse Stand throwing rapid punches.' },
        { id: 'the_world',          name: 'The World',            rarity: 'Mythic',    icon: '⏱️', desc: 'Golden time-stopping Stand with rapid strikes.' }
      ]
    };

    const PET_VARIANTS = [
      { id: 'classic',    name: 'Classic Coat',    rarity: 'Common',    primary: null,      secondary: null,      eye: null },
      { id: 'golden',     name: '24K Golden',      rarity: 'Rare',      primary: '#facc15', secondary: '#fef08a', eye: '#0f172a' },
      { id: 'chocolate',  name: 'Cocoa Mocha',     rarity: 'Common',    primary: '#78350f', secondary: '#d97706', eye: '#0f172a' },
      { id: 'snow_frost', name: 'Arctic Frost',    rarity: 'Common',    primary: '#f8fafc', secondary: '#bae6fd', eye: '#0284c7' },
      { id: 'dalmatian',  name: 'Spotty White',    rarity: 'Common',    primary: '#f8fafc', secondary: '#1e293b', eye: '#0f172a' },
      { id: 'calico',     name: 'Autumn Calico',   rarity: 'Common',    primary: '#fdba74', secondary: '#1e293b', eye: '#15803d' },
      { id: 'midnight',   name: 'Midnight Void',   rarity: 'Epic',      primary: '#090d16', secondary: '#4c1d95', eye: '#f43f5e' },
      { id: 'sakura',     name: 'Sakura Blossom',  rarity: 'Epic',      primary: '#f472b6', secondary: '#fbcfe8', eye: '#881337' },
      { id: 'emerald',    name: 'Jade Spirit',     rarity: 'Rare',      primary: '#10b981', secondary: '#a7f3d0', eye: '#064e3b' },
      { id: 'cobalt',     name: 'Sapphire Wave',   rarity: 'Rare',      primary: '#2563eb', secondary: '#93c5fd', eye: '#fef08a' },
      { id: 'amethyst',   name: 'Amethyst Glow',   rarity: 'Epic',      primary: '#9333ea', secondary: '#e9d5ff', eye: '#fde047' },
      { id: 'crimson',    name: 'Ruby Ember',      rarity: 'Epic',      primary: '#dc2626', secondary: '#fca5a5', eye: '#fef08a' },
      { id: 'rainbow',    name: 'Prismatic Aura',  rarity: 'Mythic',    primary: 'RAINBOW', secondary: '#ffffff', eye: '#0f172a' }
    ];

    const PET_PATTERNS = [
      { id: 'solid',   name: 'Solid Coat' },
      { id: 'spots',   name: 'Dalmatian Spots' },
      { id: 'stripes', name: 'Tabby Stripes' },
      { id: 'tuxedo',  name: 'Tuxedo Bib' },
      { id: 'calico',  name: 'Calico Patches' },
      { id: 'siamese', name: 'Siamese Points' }
    ];

    const CHEST_VARIATIONS = [
      { id: 'basic',     name: 'Basic Chest',     icon: '📦', cost: 100, bossReq: 1,  border: 'border-slate-400',  palette: { body: '#78350f', lid: '#92400e', trim: '#cbd5e1', glow: 'rgba(148,163,184,0.22)' }, desc: '100% Common' },
      { id: 'rare',      name: 'Rare Chest',      icon: '🧰', cost: 200, bossReq: 3,  border: 'border-sky-400',    palette: { body: '#0369a1', lid: '#0284c7', trim: '#7dd3fc', glow: 'rgba(56,189,248,0.32)' },  desc: '45% Rare • 55% Common' },
      { id: 'epic',      name: 'Epic Chest',      icon: '🔮', cost: 400, bossReq: 5,  border: 'border-purple-400', palette: { body: '#581c87', lid: '#7e22ce', trim: '#e879f9', glow: 'rgba(192,132,252,0.38)' }, desc: '35% Epic • 0.1% Legendary' },
      { id: 'ultra',     name: 'Ultra Chest',     icon: '💠', cost: 600, bossReq: 8,  border: 'border-amber-400',  palette: { body: '#b45309', lid: '#d97706', trim: '#fef08a', glow: 'rgba(250,204,21,0.42)' },  desc: '45% Epic • 1% Legendary' },
      { id: 'legendary', name: 'Mythic Chest',    icon: '👑', cost: 1000, bossReq: 10, border: 'border-rose-400',  palette: { body: '#9f1239', lid: '#e11d48', trim: '#fde047', glow: 'rgba(251,113,133,0.48)' }, desc: '60% Epic • 10% Legendary' }
    ];

    const PET_CHEST_TIERS = CHEST_VARIATIONS.map(c => ({
      ...c,
      name: c.name.replace('Chest', 'Pet Chest')
    }));

    const RELIC_CHEST_TIERS = CHEST_VARIATIONS.map(c => ({
      ...c,
      name: c.name.replace('Chest', 'Relic Chest')
    }));

    const SEASONAL_CHEST_DEF = {
      id: 'seasonal_christmas',
      name: 'Seasonal Chest',
      icon: '🎄',
      cost: 200,
      border: 'border-emerald-400',
      palette: { body: '#b91c1c', lid: '#15803d', trim: '#facc15', glow: 'rgba(34,197,94,0.42)', holly: true },
      desc: 'Limited Holiday Pets, Costumes & Gear!'
    };

