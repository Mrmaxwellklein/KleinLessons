const REALMS = [
  {
    unit: 1, title: 'Introduction to Physics',
    zone: 'Whispering Forest', icon: '🌲',
    sky: ['#38bdf8', '#bae6fd'], ground: '#15803d', accent: '#22c55e', prop: 'forest',
    boss: 'Summit Forest Overlord',
    bossType: 'treant',
    minions: ['Sig-Fig Slime', 'Metric Goblin', 'Parallax Wolf', 'Variable Treant'],
    enemyTypes: ['slime', 'goblin', 'wolf', 'treant']
  },
  {
    unit: 2, title: 'Linear Motion',
    zone: 'Toxic Dusk Swamp', icon: '🐸',
    sky: ['#1e1035', '#7c2d12'], ground: '#1a2e1a', accent: '#84cc16', prop: 'swamp',
    boss: 'Arch-Hag of the Mire',
    bossType: 'witch',
    minions: ['Venom Slime', 'Bog Goblin', 'Hex Witch', 'Mire Stalker'],
    enemyTypes: ['slime', 'goblin', 'witch', 'goblin']
  },
  {
    unit: 3, title: 'Projectiles',
    zone: 'Parabolic Peaks', icon: '⛰️',
    sky: ['#0c2d48', '#38bdf8'], ground: '#2e5a27', accent: '#38bdf8', prop: 'peaks',
    boss: 'Apex Trajectory Wyvern',
    bossType: 'wyvern',
    minions: ['Crag Goblin', 'Pickaxe Dwarf', 'Hill-Tunnel Goblin', 'Forge-Guard Dwarf'],
    enemyTypes: ['goblin', 'dwarf', 'goblin', 'dwarf']
  },
  {
    unit: 4, title: 'Forces',
    zone: 'Frostbite Summit', icon: '❄️',
    sky: ['#0f172a', '#60a5fa'], ground: '#e2e8f0', accent: '#38bdf8', prop: 'icy_peaks',
    boss: 'Glacial Yeti Monarch',
    bossType: 'yeti',
    minions: ['Ice Slime', 'Frostbite Zombie', 'Avalanche Yeti', 'Permafrost Ghoul'],
    enemyTypes: ['ice_slime', 'frozen_zombie', 'yeti', 'frozen_zombie']
  },
  {
    unit: 5, title: 'Gravitation & Circular Motion',
    zone: 'Vale of the Arryns', icon: '🏰',
    sky: ['#2e1065', '#f59e0b'], ground: '#57534e', accent: '#fbbf24', prop: 'vale',
    boss: 'High Warden of the Eyrie',
    bossType: 'warden',
    minions: ['Crag Bandit', 'Hill-Clan Raider', 'Vale Knight', 'Sky-Gate Warden'],
    enemyTypes: ['bandit', 'hill_clan', 'knight', 'warden']
  },
  {
    unit: 6, title: 'Work, Energy, and Power',
    zone: 'Portside Corsair Deck', icon: '🏴‍☠️',
    sky: ['#0c4a6e', '#bae6fd'], ground: '#78350f', accent: '#f59e0b', prop: 'dockside',
    boss: 'Dread Captain of the Tide',
    bossType: 'pirate_captain',
    minions: ['Deckhand Buccaneer', 'Harbor Corsair', 'Swashbuckler Mate', 'Cannoneer Pirate'],
    enemyTypes: ['pirate', 'pirate', 'pirate', 'pirate']
  },
  {
    unit: 7, title: 'Momentum and Collisions',
    zone: 'Magma Joule Foundry', icon: '🌋',
    sky: ['#1f0704', '#9a3412'], ground: '#292524', accent: '#f97316', prop: 'lava',
    boss: 'Infernal Magma Golem',
    bossType: 'magma_golem',
    minions: ['Magma Slime', 'Cinder Fire Spirit', 'Molten Slime', 'Solar Wisp'],
    enemyTypes: ['magma_slime', 'fire_spirit', 'magma_slime', 'fire_spirit']
  },
  {
    unit: 8, title: 'Electrostatics',
    zone: 'Gemstone Impulse Cavern', icon: '💎',
    sky: ['#02090d', '#0b2b2c'], ground: '#0f3938', accent: '#2dd4bf', prop: 'cavern',
    boss: 'Crystal Cavern Lich',
    bossType: 'lich',
    minions: ['Impulse Skeleton', 'Sonic Cavern Bat', 'Subterranean Cavedweller', 'Bone Crusher'],
    enemyTypes: ['skeleton', 'bat', 'cavedweller', 'skeleton']
  },
  {
    unit: 9, title: 'Circuits and Magnetism',
    zone: 'Twilight Fae Forest', icon: '🧚',
    sky: ['#2e1065', '#be185d'], ground: '#581c87', accent: '#f472b6', prop: 'fae',
    boss: 'Elder Fae Owlbear',
    bossType: 'owlbear',
    minions: ['Pixie Trickster', 'Sylvan Dryad', 'Thorn Sprite', 'Fae-Wild Satyr'],
    enemyTypes: ['fae_sprite', 'fae_dryad', 'fae_sprite', 'fae_dryad']
  },
  {
    unit: 10, title: 'Waves and Sound',
    zone: 'Haunted Barrow Graveyard', icon: '🪦',
    sky: ['#090d16', '#1e1b4b'], ground: '#1a2e22', accent: '#67e8f9', prop: 'graveyard',
    boss: 'Graveyard Necromancer',
    bossType: 'necromancer',
    minions: ['Wailing Ghost', 'Mist Phantom', 'Barrow Specter', 'Cursed Wisp'],
    enemyTypes: ['ghost', 'ghost', 'ghost', 'ghost']
  },
  {
    unit: 11, title: 'Light and Optics',
    zone: 'Overgrown Optic Jungle', icon: '🕷️',
    sky: ['#052e16', '#15803d'], ground: '#14532d', accent: '#4ade80', prop: 'jungle',
    boss: 'Plantera-Queen Arachnid',
    bossType: 'giant_spider',
    minions: ['Jungle Slime', 'Moss Hornet', 'Giant Enemy Spider', 'Man-Eater Vine'],
    enemyTypes: ['slime', 'bat', 'giant_spider', 'treant']
  },
  {
    unit: 12, title: 'Quantum Physics',
    zone: 'Balerion’s Lair', icon: '🐱',
    sky: ['#1c0a00', '#451a03'], ground: '#292524', accent: '#facc15', prop: 'smaug_den',
    boss: 'Balerion, The Black Dread',
    bossType: 'balerion_kitty',
    minions: ['Vault Sentry', 'Gold-Hoard Construct', 'Torchlit Guardian', 'Obsidian Stalker'],
    enemyTypes: ['golem', 'knight', 'golem', 'warden']
  }
];

const CLASSES = {
  mage:   { id: 'mage',   name: 'Vector Mage',     rarity: 'Common', icon: '🧙‍♂️', cost: 0,   atk: 6,  hp: 0,  skill: '⚡ Eliminate 2 Choices' },
  knight: { id: 'knight', name: 'Scalar Paladin',  rarity: 'Rare',   icon: '🛡️', cost: 220, atk: 0,  hp: 45, skill: '💚 Heal +45 HP' },
  rogue:  { id: 'rogue',  name: 'Quantum Striker', rarity: 'Epic',   icon: '🗡️', cost: 350, atk: 12, hp: 15, skill: '💥 2.5x Crit Strike' },
};

const RARITY_STYLES = {
  Common:    { badge: 'bg-slate-800 text-slate-300 border-slate-600',       border: 'border-slate-700' },
  Rare:      { badge: 'bg-sky-950 text-sky-300 border-sky-500/60',           border: 'border-sky-500/70' },
  Epic:      { badge: 'bg-purple-950 text-purple-300 border-purple-500/60',  border: 'border-purple-500/70' },
  Legendary: { badge: 'bg-amber-950 text-amber-300 border-amber-400/70',     border: 'border-amber-400/80' },
  Mythic:    { badge: 'bg-rose-950 text-rose-300 border-rose-400/80',        border: 'border-rose-400/80' }
};
