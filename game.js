// Pippin's Belly Slide — Multi-Level Cute Arctic Adventure
(() => {
  "use strict";

  const VIRTUAL_W = 960;
  const VIRTUAL_H = 540;
  const GROUND_Y = 446;
  const GRAVITY = 2380;
  const JUMP_VEL = -755;
  const DOUBLE_JUMP_VEL = -690;
  const SEAL_BOUNCE_VEL = -900;

  const STORAGE_KEY = "pippins_belly_slide_save_v2";

  // Accessories: Starter items + 20 Level-Reward items added to Closet upon beating each level!
  const HATS = [
    { id: "none", name: "Fluffy Tuft", emoji: "🐧", cost: 0, unlockLevel: 0 },
    { id: "beanie", name: "Pom Beanie", emoji: "🧶", cost: 0, unlockLevel: 0 },
    { id: "earmuffs", name: "Pink Earmuffs", emoji: "🎧", cost: 250, unlockLevel: 0 },
    { id: "crown", name: "Tiny Crown", emoji: "👑", cost: 600, unlockLevel: 0 },
    { id: "duck", name: "Ducky Buddy", emoji: "🐤", cost: 1000, unlockLevel: 0 },
    { id: "wizard", name: "Frost Wizard", emoji: "🧙", cost: 1600, unlockLevel: 0 },
    { id: "ribbon", name: "Frosty Ribbon", emoji: "🎀", cost: 400, unlockLevel: 1 },
    { id: "shades", name: "Ice Shades", emoji: "🕶️", cost: 550, unlockLevel: 2 },
    { id: "tophat", name: "Penguin Top Hat", emoji: "🎩", cost: 800, unlockLevel: 4 },
    { id: "unicorn", name: "Ice Unicorn", emoji: "🦄", cost: 1100, unlockLevel: 6 },
    { id: "cowboy", name: "Snow Cowboy", emoji: "🤠", cost: 1250, unlockLevel: 8 },
    { id: "djphones", name: "DJ Frost Phones", emoji: "🎵", cost: 1500, unlockLevel: 10 },
    { id: "pirate", name: "Ice Pirate Hat", emoji: "🏴‍☠️", cost: 1750, unlockLevel: 12 },
    { id: "kitty", name: "Snow Kitty Ears", emoji: "🐱", cost: 2000, unlockLevel: 14 },
    { id: "gradcap", name: "Smart Cap", emoji: "🎓", cost: 2300, unlockLevel: 16 },
    { id: "astro", name: "Astro Helmet", emoji: "🚀", cost: 2650, unlockLevel: 18 },
    { id: "emperor", name: "Emperor Crown", emoji: "🏆", cost: 3200, unlockLevel: 20 }
  ];

  const SCARVES = [
    { id: "none", name: "No Scarf", emoji: "❄️", cost: 0, unlockLevel: 0, colors: null },
    { id: "red", name: "Cozy Red", emoji: "🧣", cost: 0, unlockLevel: 0, colors: ["#f05468", "#ffd1d9"] },
    { id: "mint", name: "Mint Stripe", emoji: "🌿", cost: 200, unlockLevel: 0, colors: ["#3ec9a7", "#e0fff7"] },
    { id: "sakura", name: "Sakura Pink", emoji: "🌸", cost: 500, unlockLevel: 0, colors: ["#ff8db8", "#fff0f6"] },
    { id: "gold", name: "Sunny Gold", emoji: "⭐", cost: 900, unlockLevel: 0, colors: ["#ffbb38", "#fff5cc"] },
    { id: "aurora", name: "Aurora Magic", emoji: "🌈", cost: 1800, unlockLevel: 0, colors: ["#5ef2c8", "#74c8ff", "#c78bff", "#ff8fc4"] },
    { id: "butterfly", name: "Butterfly Scarf", emoji: "🦋", cost: 650, unlockLevel: 3, colors: ["#b884ff", "#7ee8fa", "#ffd4f0"] },
    { id: "galaxy", name: "Galaxy Cape", emoji: "🌟", cost: 950, unlockLevel: 5, colors: ["#343a99", "#7b5ce6", "#ffe066"] },
    { id: "berry", name: "Berry Knit", emoji: "🍓", cost: 1150, unlockLevel: 7, colors: ["#e63956", "#ff9bb3", "#fff0f4"] },
    { id: "wave", name: "Glacier Wave", emoji: "🌊", cost: 1350, unlockLevel: 9, colors: ["#0096c7", "#48cae4", "#caf0f8"] },
    { id: "peppermint", name: "Peppermint", emoji: "🍬", cost: 1600, unlockLevel: 11, colors: ["#ef233c", "#ffffff"] },
    { id: "lemon", name: "Lemon Zest", emoji: "🍋", cost: 1850, unlockLevel: 13, colors: ["#ffd60a", "#aacc00", "#fff9cc"] },
    { id: "volcano", name: "Volcano Warmth", emoji: "🔥", cost: 2150, unlockLevel: 15, colors: ["#ff595e", "#ff924c", "#ffca3a"] },
    { id: "velvet", name: "Royal Velvet", emoji: "💜", cost: 2450, unlockLevel: 17, colors: ["#6a4c93", "#b583e6", "#ffd166"] },
    { id: "diamond", name: "Diamond Shimmer", emoji: "💎", cost: 2850, unlockLevel: 19, colors: ["#80edff", "#ffffff", "#d0bfff"] }
  ];

  const WORLDS = [
    { name: "World 1: Frosty Foothills", desc: "Crisp morning slopes, playful seals, polar bears & snowballs!" },
    { name: "World 2: Glacier Canyon", desc: "Falling icicles, breezy canyons, and icy berry ridges!" },
    { name: "World 3: Crystal Peaks", desc: "Twilight owl squadrons, starry slaloms & frosty blizzards!" },
    { name: "World 4: Aurora Kingdom", desc: "Dancing Northern Lights, diamond drifts & the Emperor's Finale!" }
  ];

  // 20 High-Energy Arctic Levels across 4 Worlds, keeping the beloved "Normal" to "Slightly Faster" pace!
  const LEVELS = [
    // === WORLD 1: FROSTY FOOTHILLS (Levels 1-5) ===
    {
      id: 1, name: "Snowy Slope", difficulty: "🔥 Normal", hazardTag: "Bears, Snowballs & Owls!",
      goalType: "fish", goalTarget: 1000, specialCount: 2, paletteIndex: 0,
      baseSpeed: 435, maxSpeed: 455, spawnScale: 0.84,
      hazards: ["snowdrift", "seal", "platform", "owl", "icecrack", "snowball", "polarbear", "snowball_duo"],
      rewardSlot: "hat", rewardId: "ribbon"
    },
    {
      id: 2, name: "Cotton-Candy Glide", difficulty: "⚡ Normal+", hazardTag: "+ Falling Icicles!",
      goalType: "time", goalTarget: 60, specialCount: 2, paletteIndex: 1,
      baseSpeed: 440, maxSpeed: 465, spawnScale: 0.82,
      hazards: ["snowdrift", "seal", "platform", "owl", "icecrack", "snowball", "polarbear", "snowball_duo", "icicle"],
      rewardSlot: "hat", rewardId: "shades"
    },
    {
      id: 3, name: "Owl Canyon", difficulty: "⚡ Brisk", hazardTag: "+ Owl Squadrons!",
      goalType: "fish", goalTarget: 1100, specialCount: 2, paletteIndex: 2,
      baseSpeed: 445, maxSpeed: 470, spawnScale: 0.8,
      hazards: ["snowdrift", "seal", "platform", "owl_squad", "icecrack", "snowball_duo", "polarbear", "icicle"],
      rewardSlot: "scarf", rewardId: "butterfly"
    },
    {
      id: 4, name: "Frozen Rush", difficulty: "⚡ Brisk", hazardTag: "+ Bear Gauntlets!",
      goalType: "time", goalTarget: 65, specialCount: 2, paletteIndex: 4,
      baseSpeed: 450, maxSpeed: 475, spawnScale: 0.78,
      hazards: ["snowdrift", "seal", "platform", "owl_squad", "icecrack", "snowball_duo", "bear_gauntlet", "icicle"],
      rewardSlot: "hat", rewardId: "tophat"
    },
    {
      id: 5, name: "Snowdrift Summit", difficulty: "🔥 Lively", hazardTag: "+ Triple Snowballs!",
      goalType: "fish", goalTarget: 1150, specialCount: 3, paletteIndex: 3,
      baseSpeed: 455, maxSpeed: 480, spawnScale: 0.76,
      hazards: ["seal", "platform", "owl_squad", "snowball_trio", "bear_gauntlet", "icicle", "snowdrift"],
      rewardSlot: "scarf", rewardId: "galaxy"
    },

    // === WORLD 2: GLACIER CANYON (Levels 6-10) ===
    {
      id: 6, name: "Glacier Crossing", difficulty: "🔥 Lively", hazardTag: "Icicles & Polar Bears!",
      goalType: "time", goalTarget: 70, specialCount: 2, paletteIndex: 4,
      baseSpeed: 455, maxSpeed: 480, spawnScale: 0.75,
      hazards: ["seal", "platform", "owl", "snowball_duo", "polarbear", "icicle", "icecrack"],
      rewardSlot: "hat", rewardId: "unicorn"
    },
    {
      id: 7, name: "Berry Frost Trail", difficulty: "🔥 Lively", hazardTag: "Snowdrift Smash Run!",
      goalType: "fish", goalTarget: 1200, specialCount: 2, paletteIndex: 1,
      baseSpeed: 460, maxSpeed: 485, spawnScale: 0.74,
      hazards: ["snowdrift", "snowdrift", "seal", "owl_squad", "snowball_duo", "polarbear", "icicle"],
      rewardSlot: "scarf", rewardId: "berry"
    },
    {
      id: 8, name: "Snowball Gulch", difficulty: "⚡ Brisk+", hazardTag: "Snowball Storm!",
      goalType: "time", goalTarget: 70, specialCount: 3, paletteIndex: 0,
      baseSpeed: 460, maxSpeed: 485, spawnScale: 0.73,
      hazards: ["snowball_duo", "snowball_trio", "seal", "platform", "snowdrift", "icicle"],
      rewardSlot: "hat", rewardId: "cowboy"
    },
    {
      id: 9, name: "Tidal Ice Shelf", difficulty: "⚡ Brisk+", hazardTag: "Ice Cracks & Seals!",
      goalType: "fish", goalTarget: 1250, specialCount: 2, paletteIndex: 4,
      baseSpeed: 465, maxSpeed: 490, spawnScale: 0.72,
      hazards: ["icecrack", "seal", "platform", "owl_squad", "bear_gauntlet", "snowball_duo"],
      rewardSlot: "scarf", rewardId: "wave"
    },
    {
      id: 10, name: "Polar Bear Pass", difficulty: "💀 Tricky", hazardTag: "Polar Bear Parade!",
      goalType: "time", goalTarget: 75, specialCount: 3, paletteIndex: 2,
      baseSpeed: 465, maxSpeed: 490, spawnScale: 0.71,
      hazards: ["polarbear", "bear_gauntlet", "seal", "platform", "icicle", "snowball_duo"],
      rewardSlot: "hat", rewardId: "djphones"
    },

    // === WORLD 3: CRYSTAL PEAKS (Levels 11-15) ===
    {
      id: 11, name: "Peppermint Ridge", difficulty: "💀 Tricky", hazardTag: "Sweet Slide Sprint!",
      goalType: "fish", goalTarget: 1300, specialCount: 2, paletteIndex: 1,
      baseSpeed: 470, maxSpeed: 495, spawnScale: 0.7,
      hazards: ["snowdrift", "owl_squad", "snowball_trio", "seal", "platform", "icicle"],
      rewardSlot: "scarf", rewardId: "peppermint"
    },
    {
      id: 12, name: "Icicle Cavern", difficulty: "💀 Tricky", hazardTag: "Crystal Icicle Rain!",
      goalType: "time", goalTarget: 75, specialCount: 3, paletteIndex: 5,
      baseSpeed: 470, maxSpeed: 495, spawnScale: 0.69,
      hazards: ["icicle", "icicle", "icecrack", "owl_squad", "bear_gauntlet", "seal"],
      rewardSlot: "hat", rewardId: "pirate"
    },
    {
      id: 13, name: "Starlight Slalom", difficulty: "💀 Tricky+", hazardTag: "Twilight Mix-Up!",
      goalType: "fish", goalTarget: 1350, specialCount: 3, paletteIndex: 2,
      baseSpeed: 475, maxSpeed: 500, spawnScale: 0.68,
      hazards: ["platform", "seal", "owl_squad", "snowball_trio", "polarbear", "snowdrift"],
      rewardSlot: "scarf", rewardId: "lemon"
    },
    {
      id: 14, name: "Midnight Owl Run", difficulty: "☄️ Epic", hazardTag: "Owl Squadron Skies!",
      goalType: "time", goalTarget: 80, specialCount: 3, paletteIndex: 5,
      baseSpeed: 475, maxSpeed: 500, spawnScale: 0.68,
      hazards: ["owl_squad", "owl_squad", "bear_gauntlet", "snowball_duo", "seal", "icicle"],
      rewardSlot: "hat", rewardId: "kitty"
    },
    {
      id: 15, name: "Blizzard Bounce", difficulty: "☄️ Epic", hazardTag: "High-Flying Seals!",
      goalType: "fish", goalTarget: 1400, specialCount: 3, paletteIndex: 0,
      baseSpeed: 480, maxSpeed: 505, spawnScale: 0.67,
      hazards: ["seal", "seal", "snowball_trio", "bear_gauntlet", "icicle", "platform"],
      rewardSlot: "scarf", rewardId: "volcano"
    },

    // === WORLD 4: AURORA KINGDOM (Levels 16-20) ===
    {
      id: 16, name: "Northern Lights Leap", difficulty: "☄️ Epic", hazardTag: "Aurora Gauntlet!",
      goalType: "time", goalTarget: 80, specialCount: 3, paletteIndex: 3,
      baseSpeed: 480, maxSpeed: 505, spawnScale: 0.66,
      hazards: ["bear_gauntlet", "owl_squad", "icicle", "snowball_trio", "seal", "platform"],
      rewardSlot: "hat", rewardId: "gradcap"
    },
    {
      id: 17, name: "Emerald Sky Slide", difficulty: "☄️ Epic+", hazardTag: "Emerald Fish Rush!",
      goalType: "fish", goalTarget: 1450, specialCount: 3, paletteIndex: 3,
      baseSpeed: 485, maxSpeed: 510, spawnScale: 0.66,
      hazards: ["snowdrift", "seal", "platform", "owl_squad", "snowball_trio", "bear_gauntlet", "icicle"],
      rewardSlot: "scarf", rewardId: "velvet"
    },
    {
      id: 18, name: "Comet Glacier", difficulty: "☄️ Epic+", hazardTag: "Comet Snowballs!",
      goalType: "time", goalTarget: 85, specialCount: 3, paletteIndex: 5,
      baseSpeed: 485, maxSpeed: 510, spawnScale: 0.65,
      hazards: ["snowball_trio", "icicle", "bear_gauntlet", "owl_squad", "icecrack", "seal"],
      rewardSlot: "hat", rewardId: "astro"
    },
    {
      id: 19, name: "Diamond Drift", difficulty: "👑 Royal", hazardTag: "1,500 Fish Challenge!",
      goalType: "fish", goalTarget: 1500, specialCount: 3, paletteIndex: 4,
      baseSpeed: 490, maxSpeed: 515, spawnScale: 0.65,
      hazards: ["seal", "platform", "snowdrift", "owl_squad", "snowball_trio", "bear_gauntlet", "icicle"],
      rewardSlot: "scarf", rewardId: "diamond"
    },
    {
      id: 20, name: "Emperor's Grand Finale", difficulty: "👑 Legend", hazardTag: "All Arctic Hazards!",
      goalType: "time", goalTarget: 90, specialCount: 3, paletteIndex: 3,
      baseSpeed: 495, maxSpeed: 520, spawnScale: 0.64,
      hazards: ["seal", "platform", "owl_squad", "snowball_trio", "bear_gauntlet", "icicle", "icecrack"],
      rewardSlot: "hat", rewardId: "emperor"
    }
  ];

  // 6 Gorgeous Arctic Sky Palettes
  const SKY_PALETTES = [
    { top: [110, 192, 248], mid: [188, 232, 255], bot: [241, 250, 255], starAlpha: 0, auroraAlpha: 0 },
    { top: [122, 134, 214], mid: [232, 162, 196], bot: [255, 224, 204], starAlpha: 0.25, auroraAlpha: 0.08 },
    { top: [34, 54, 114], mid: [82, 108, 178], bot: [164, 186, 235], starAlpha: 0.78, auroraAlpha: 0.32 },
    { top: [14, 30, 68], mid: [28, 72, 118], bot: [74, 146, 174], starAlpha: 1.0, auroraAlpha: 0.95 },
    { top: [72, 175, 196], mid: [152, 234, 232], bot: [236, 254, 252], starAlpha: 0.1, auroraAlpha: 0.18 },
    { top: [42, 24, 92], mid: [108, 66, 168], bot: [204, 152, 235], starAlpha: 0.92, auroraAlpha: 0.65 }
  ];

  // DOM References
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");
  const previewCanvas = document.getElementById("previewCanvas");
  const previewCtx = previewCanvas.getContext("2d");
  const gameFrame = document.getElementById("gameFrame");

  const hud = document.getElementById("hud");
  const heartsDisplay = document.getElementById("heartsDisplay");
  const fishDisplay = document.getElementById("fishDisplay");
  const specialFishPill = document.getElementById("specialFishPill");
  const specialFishDisplay = document.getElementById("specialFishDisplay");
  const powerupPill = document.getElementById("powerupPill");
  const powerupText = document.getElementById("powerupText");
  const touchControls = document.getElementById("touchControls");
  const touchSlideBtn = document.getElementById("touchSlideBtn");
  const touchJumpBtn = document.getElementById("touchJumpBtn");
  const comboBadge = document.getElementById("comboBadge");
  const goalWrap = document.getElementById("goalWrap");
  const hudLevelTag = document.getElementById("hudLevelTag");
  const hudGoalText = document.getElementById("hudGoalText");
  const goalBarBg = document.getElementById("goalBarBg");
  const goalBarFill = document.getElementById("goalBarFill");
  const auroraFill = document.getElementById("auroraFill");
  const auroraLabel = document.getElementById("auroraLabel");
  const auroraWrap = document.querySelector(".aurora-meter-wrap");

  const titleOverlay = document.getElementById("titleOverlay");
  const levelSelectOverlay = document.getElementById("levelSelectOverlay");
  const wardrobeOverlay = document.getElementById("wardrobeOverlay");
  const pauseOverlay = document.getElementById("pauseOverlay");
  const levelWinOverlay = document.getElementById("levelWinOverlay");
  const gameOverOverlay = document.getElementById("gameOverOverlay");

  const titleLevelsCleared = document.getElementById("titleLevelsCleared");
  const titleBestScore = document.getElementById("titleBestScore");
  const titleFishBank = document.getElementById("titleFishBank");
  const levelsFishBank = document.getElementById("levelsFishBank");
  const wardrobeFishBank = document.getElementById("wardrobeFishBank");
  const overFishBank = document.getElementById("overFishBank");
  const playBtn = document.getElementById("playBtn");

  const levelsGrid = document.getElementById("levelsGrid");
  const worldTabs = document.getElementById("worldTabs");
  const hatGrid = document.getElementById("hatGrid");
  const scarfGrid = document.getElementById("scarfGrid");
  const tabHatsBtn = document.getElementById("tabHatsBtn");
  const tabScarvesBtn = document.getElementById("tabScarvesBtn");

  // Level Win UI
  const winLevelBadge = document.getElementById("winLevelBadge");
  const winLevelTitle = document.getElementById("winLevelTitle");
  const winFishEarned = document.getElementById("winFishEarned");
  const winSpecialFish = document.getElementById("winSpecialFish");
  const winFishBank = document.getElementById("winFishBank");
  const winRewardEmoji = document.getElementById("winRewardEmoji");
  const winRewardKicker = document.getElementById("winRewardKicker");
  const winRewardName = document.getElementById("winRewardName");
  const winRewardDesc = document.getElementById("winRewardDesc");
  const winBuyRewardBtn = document.getElementById("winBuyRewardBtn");
  const nextLevelBtn = document.getElementById("nextLevelBtn");

  // Game Over UI
  const finalStat1Label = document.getElementById("finalStat1Label");
  const finalStat2Label = document.getElementById("finalStat2Label");
  const finalScoreEl = document.getElementById("finalScore");
  const finalBestEl = document.getElementById("finalBest");
  const finalFishEl = document.getElementById("finalFish");
  const newRecordBanner = document.getElementById("newRecordBanner");
  const gameOverTitle = document.getElementById("gameOverTitle");
  const gameOverSubtitle = document.getElementById("gameOverSubtitle");
  const gameOverMood = document.getElementById("gameOverMood");

  const musicToggleBtn = document.getElementById("musicToggleBtn");
  const sfxToggleBtn = document.getElementById("sfxToggleBtn");

  // Save Data (migrates smoothly from v1 if present!)
  function loadSave() {
    const defaults = {
      bestScore: 0,
      fishBank: 0,
      completedLevels: [],
      unlockedHats: ["none", "beanie"],
      unlockedScarves: ["none", "red"],
      equippedHat: "beanie",
      equippedScarf: "red"
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("pippins_belly_slide_save_v1");
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return {
        ...defaults,
        ...parsed,
        completedLevels: Array.isArray(parsed.completedLevels) ? parsed.completedLevels : [],
        unlockedHats: Array.from(new Set([...defaults.unlockedHats, ...(parsed.unlockedHats || [])])),
        unlockedScarves: Array.from(new Set([...defaults.unlockedScarves, ...(parsed.unlockedScarves || [])]))
      };
    } catch {
      return defaults;
    }
  }

  function persistSave() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch {
      // ignore storage quota errors
    }
  }

  let save = loadSave();

  // Game State
  let mode = "title"; // title | levels | playing | paused | levelwin | gameover | wardrobe
  let returnToAfterWardrobe = "title";
  let activeClosetTab = "hats"; // hats | scarves
  let activeWorldIndex = 0; // 0..3 (5 levels per world)
  let currentLevel = null; // LEVEL object or null for Endless Mode

  let lastTime = performance.now();
  let worldTime = 0;

  let distance = 0;
  let score = 0;
  let runFish = 0; // actual fish currency collected (Blue=1, Yellow=5, Special=10)
  let runElapsed = 0;
  let speed = 330;
  let combo = 0;
  let comboTimer = 0;
  let auroraMeter = 0;
  let auroraTimer = 0;
  let shakeTime = 0;
  let shakeMag = 0;
  let hitStop = 0;

  // Special Fish & Power-Up scheduling
  let specialSpawnedCount = 0;
  let specialCaughtCount = 0;
  let specialTriggers = [];
  let endlessSpecialTimer = 18;
  let powerupCooldown = 10;

  const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;

  // Input State
  const keys = { jumpHeld: false, slideHeld: false };
  let jumpBufferTimer = 0;

  // Pippin Player
  const pippin = {
    x: 185,
    y: GROUND_Y,
    vy: 0,
    grounded: true,
    onPlatform: false,
    jumpsLeft: 2,
    coyoteTimer: 0,
    sliding: false,
    hearts: 3,
    maxHearts: 3,
    invulnTimer: 0,
    hasShield: false,
    magnetTimer: 0,
    wingsTimer: 0,
    scaleX: 1,
    scaleY: 1,
    waddlePhase: 0,
    blinkTimer: 2.5,
    blinking: false,
    happyTimer: 0,
    bonkTimer: 0,
    scarfNodes: []
  };

  function resetScarfNodes() {
    pippin.scarfNodes = [];
    for (let i = 0; i < 6; i++) {
      pippin.scarfNodes.push({ x: pippin.x - i * 8, y: pippin.y - 34 });
    }
  }
  resetScarfNodes();

  // World Arrays
  let obstacles = [];
  let collectibles = [];
  let platforms = [];
  let particles = [];
  let floatingTexts = [];
  let snowflakes = [];
  let stars = [];
  let clouds = [];
  let igloos = [];
  let pines = [];
  let spawnCooldown = 1.0;

  function initScenery() {
    snowflakes = [];
    for (let i = 0; i < 65; i++) {
      snowflakes.push({
        x: Math.random() * VIRTUAL_W,
        y: Math.random() * VIRTUAL_H,
        r: 1.4 + Math.random() * 2.8,
        vy: 24 + Math.random() * 44,
        vx: -18 - Math.random() * 26,
        phase: Math.random() * Math.PI * 2
      });
    }
    stars = [];
    for (let i = 0; i < 55; i++) {
      stars.push({
        x: Math.random() * VIRTUAL_W,
        y: 16 + Math.random() * 210,
        r: 1 + Math.random() * 1.9,
        twinkleSpeed: 1.5 + Math.random() * 3,
        phase: Math.random() * Math.PI * 2
      });
    }
    clouds = [];
    for (let i = 0; i < 6; i++) {
      clouds.push({
        x: i * 190 + Math.random() * 80,
        y: 55 + Math.random() * 115,
        scale: 0.65 + Math.random() * 0.65,
        speed: 14 + Math.random() * 16
      });
    }
    pines = [];
    for (let i = 0; i < 14; i++) {
      pines.push({ x: i * 95 + Math.random() * 45, scale: 0.72 + Math.random() * 0.6 });
    }
    igloos = [
      { x: 260, scale: 0.85 },
      { x: 760, scale: 0.75 }
    ];
  }
  initScenery();

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(VIRTUAL_W * dpr);
    canvas.height = Math.round(VIRTUAL_H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    previewCanvas.width = 108 * dpr;
    previewCanvas.height = 108 * dpr;
    previewCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  // Helpers
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const randRange = (min, max) => min + Math.random() * (max - min);

  function lerpColor(c1, c2, t) {
    return `rgb(${Math.round(lerp(c1[0], c2[0], t))}, ${Math.round(lerp(c1[1], c2[1], t))}, ${Math.round(lerp(c1[2], c2[2], t))})`;
  }

  function isLevelUnlocked(levelId) {
    if (levelId <= 1) return true;
    return save.completedLevels.includes(levelId - 1);
  }

  function getNextPlayableLevel() {
    for (const lvl of LEVELS) {
      if (!save.completedLevels.includes(lvl.id)) return lvl;
    }
    return LEVELS[LEVELS.length - 1];
  }

  function getAccessoryObj(slot, id) {
    const list = slot === "hat" ? HATS : SCARVES;
    return list.find((a) => a.id === id);
  }

  function isAccessoryStocked(item) {
    return item.unlockLevel === 0 || save.completedLevels.includes(item.unlockLevel);
  }

  function isAccessoryOwned(slot, id) {
    return slot === "hat" ? save.unlockedHats.includes(id) : save.unlockedScarves.includes(id);
  }

  // Particles & Floating Texts
  function spawnParticles(x, y, count, opts = {}) {
    const {
      color = "#ffffff",
      colors = null,
      minSpeed = 60,
      maxSpeed = 220,
      minAngle = -Math.PI,
      maxAngle = 0,
      life = 0.55,
      size = 4,
      gravity = 420
    } = opts;

    for (let i = 0; i < count; i++) {
      const ang = randRange(minAngle, maxAngle);
      const spd = randRange(minSpeed, maxSpeed);
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: size * randRange(0.65, 1.35),
        life: life * randRange(0.7, 1.25),
        maxLife: life,
        color: colors ? colors[Math.floor(Math.random() * colors.length)] : color,
        gravity
      });
    }
  }

  function addFloatingText(x, y, text, color = "#ffffff", scale = 1) {
    floatingTexts.push({ x, y, text, color, scale, life: 1.05, maxLife: 1.05, vy: -64 });
  }

  function triggerShake(mag = 6, duration = 0.2) {
    shakeMag = Math.max(shakeMag, mag);
    shakeTime = Math.max(shakeTime, duration);
  }

  // UI Sync
  function renderHearts() {
    heartsDisplay.innerHTML = "";
    for (let i = 0; i < pippin.maxHearts; i++) {
      const span = document.createElement("span");
      span.className = "heart-icon" + (i >= pippin.hearts ? " lost" : "");
      span.textContent = "❤️";
      heartsDisplay.appendChild(span);
    }
  }

  function getComboMultiplier() {
    if (combo >= 12) return 5;
    if (combo >= 7) return 3;
    if (combo >= 3) return 2;
    return 1;
  }

  function syncHud() {
    fishDisplay.textContent = runFish.toLocaleString();

    if (currentLevel) {
      specialFishPill.classList.remove("hidden");
      specialFishDisplay.textContent = `${specialCaughtCount}/${currentLevel.specialCount}`;
      hudLevelTag.textContent = `LV ${currentLevel.id}`;
      goalBarBg.classList.remove("hidden");

      if (currentLevel.goalType === "fish") {
        const pct = clamp((runFish / currentLevel.goalTarget) * 100, 0, 100);
        hudGoalText.textContent = `🐟 ${Math.min(runFish, currentLevel.goalTarget).toLocaleString()} / ${currentLevel.goalTarget.toLocaleString()}`;
        goalBarFill.style.width = `${pct}%`;
        goalBarFill.classList.remove("time-mode");
        goalWrap.classList.remove("urgent");
      } else {
        const remaining = Math.max(0, currentLevel.goalTarget - runElapsed);
        const pct = clamp((runElapsed / currentLevel.goalTarget) * 100, 0, 100);
        hudGoalText.textContent = `⏱️ ${remaining.toFixed(1)}s`;
        goalBarFill.style.width = `${pct}%`;
        goalBarFill.classList.add("time-mode");
        goalWrap.classList.toggle("urgent", remaining <= 5 && remaining > 0);
      }
    } else {
      specialFishPill.classList.toggle("hidden", specialCaughtCount === 0);
      specialFishDisplay.textContent = `${specialCaughtCount}`;
      hudLevelTag.textContent = "ENDLESS";
      hudGoalText.textContent = `SCORE ${Math.floor(score).toLocaleString()}`;
      goalBarBg.classList.add("hidden");
      goalWrap.classList.remove("urgent");
    }

    if (combo >= 2 && comboTimer > 0) {
      comboBadge.classList.remove("hidden");
      comboBadge.textContent = `x${getComboMultiplier()}`;
    } else {
      comboBadge.classList.add("hidden");
    }

    // Active Power-Up HUD Pill
    const activeParts = [];
    if (pippin.hasShield) activeParts.push("🛡️ SHIELD");
    if (pippin.magnetTimer > 0) activeParts.push(`🧲 ${pippin.magnetTimer.toFixed(1)}s`);
    if (pippin.wingsTimer > 0) activeParts.push(`🪽 ${pippin.wingsTimer.toFixed(1)}s`);
    if (activeParts.length > 0) {
      powerupPill.classList.remove("hidden");
      powerupText.textContent = activeParts.join(" · ");
    } else {
      powerupPill.classList.add("hidden");
    }

    if (auroraTimer > 0) {
      auroraFill.style.width = `${clamp((auroraTimer / 6.5) * 100, 0, 100)}%`;
      auroraLabel.textContent = "🌈 ZOOMIES!";
      auroraWrap.classList.add("active");
    } else {
      auroraFill.style.width = `${clamp(auroraMeter, 0, 100)}%`;
      auroraLabel.textContent = "✨ AURORA";
      auroraWrap.classList.remove("active");
    }
  }

  function syncMetaBadges() {
    titleLevelsCleared.textContent = `${save.completedLevels.length}/${LEVELS.length}`;
    titleBestScore.textContent = save.bestScore.toLocaleString();
    titleFishBank.textContent = save.fishBank.toLocaleString();
    levelsFishBank.textContent = save.fishBank.toLocaleString();
    wardrobeFishBank.textContent = save.fishBank.toLocaleString();
    overFishBank.textContent = save.fishBank.toLocaleString();

    const nextLvl = getNextPlayableLevel();
    if (save.completedLevels.length >= LEVELS.length) {
      playBtn.textContent = "▶ Play Endless Slide";
    } else {
      playBtn.textContent = `▶ Play Level ${nextLvl.id}`;
    }
  }

  // Level Select UI (4 Worlds x 5 Levels = 20 Levels!)
  function setWorldTab(worldIdx) {
    activeWorldIndex = clamp(worldIdx, 0, WORLDS.length - 1);
    worldTabs.querySelectorAll(".world-tab-btn").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.world) === activeWorldIndex);
    });
    renderLevelsGrid();
  }

  function renderLevelsGrid() {
    syncMetaBadges();
    levelsGrid.innerHTML = "";

    const startIdx = activeWorldIndex * 5;
    const worldLevels = LEVELS.slice(startIdx, startIdx + 5);
    const clearedInWorld = worldLevels.filter((l) => save.completedLevels.includes(l.id)).length;

    worldLevels.forEach((lvl) => {
      const unlocked = isLevelUnlocked(lvl.id);
      const cleared = save.completedLevels.includes(lvl.id);
      const reward = getAccessoryObj(lvl.rewardSlot, lvl.rewardId);

      const tile = document.createElement("button");
      tile.className = `level-tile ${cleared ? "cleared" : ""} ${!unlocked ? "locked" : ""}`;
      tile.disabled = !unlocked;

      const goalStr =
        lvl.goalType === "fish" ? `🐟 ${lvl.goalTarget.toLocaleString()} Fish` : `⏱️ ${lvl.goalTarget}s Survive`;
      const statusStr = cleared ? "⭐ Cleared" : unlocked ? "▶ Play" : "🔒 Locked";

      tile.innerHTML = `
        <div class="level-tile-top">
          <span class="level-num">Lv ${lvl.id} · ${lvl.difficulty}</span>
          <span class="level-status">${statusStr}</span>
        </div>
        <div class="level-name">${lvl.name}</div>
        <div class="level-meta-row">
          <span class="meta-chip">${goalStr}</span>
          <span class="meta-chip">💎 ${lvl.specialCount} Special</span>
        </div>
        <div class="level-diff-line">⚡ ${lvl.hazardTag}</div>
        <div class="level-reward-line">🎁 Unlocks: ${reward.emoji} ${reward.name}</div>
      `;

      tile.addEventListener("click", () => {
        if (unlocked) startRun(lvl);
      });
      levelsGrid.appendChild(tile);
    });

    // 6th slot in the 3x2 grid: World Info & Progress Card!
    const wInfo = WORLDS[activeWorldIndex];
    const summary = document.createElement("div");
    summary.className = "world-summary-tile";
    summary.innerHTML = `
      <strong>${wInfo.name}</strong>
      <span>${wInfo.desc}</span>
      <span style="color:#2b74b3;">⭐ World Progress: ${clearedInWorld} / 5 Cleared</span>
      <span style="color:#6b26a8;">🗺️ Total: ${save.completedLevels.length} / ${LEVELS.length} Levels</span>
    `;
    levelsGrid.appendChild(summary);
  }

  // Wardrobe UI (with Hats / Scarves Tabs)
  function setClosetTab(tab) {
    activeClosetTab = tab;
    tabHatsBtn.classList.toggle("active", tab === "hats");
    tabScarvesBtn.classList.toggle("active", tab === "scarves");
    hatGrid.classList.toggle("hidden", tab !== "hats");
    scarfGrid.classList.toggle("hidden", tab !== "scarves");
  }

  function renderWardrobe() {
    syncMetaBadges();
    renderAccessoryGrid(hatGrid, HATS, "hat");
    renderAccessoryGrid(scarfGrid, SCARVES, "scarf");
    setClosetTab(activeClosetTab);
  }

  function renderAccessoryGrid(container, list, slot) {
    container.innerHTML = "";
    list.forEach((item) => {
      const stocked = isAccessoryStocked(item);
      const owned = isAccessoryOwned(slot, item.id);
      const equipped = (slot === "hat" ? save.equippedHat : save.equippedScarf) === item.id;

      const btn = document.createElement("button");
      let cls = "wardrobe-item";
      if (equipped) cls += " equipped";
      else if (!stocked) cls += " level-locked";
      else if (!owned) cls += " locked";
      btn.className = cls;

      const tagText = equipped
        ? "Equipped"
        : !stocked
          ? `🔒 Beat Lv.${item.unlockLevel}`
          : owned
            ? "Wear"
            : `🐟 ${item.cost}`;

      btn.innerHTML = `
        <span class="item-emoji">${stocked ? item.emoji : "🎁"}</span>
        <span class="item-name">${stocked ? item.name : `Lv.${item.unlockLevel} Reward`}</span>
        <span class="item-tag">${tagText}</span>
      `;

      btn.addEventListener("click", () => {
        if (!stocked) {
          window.cozyAudio.playBonk();
          return;
        }
        if (owned) {
          if (slot === "hat") save.equippedHat = item.id;
          else save.equippedScarf = item.id;
          window.cozyAudio.playFish(3, false);
          persistSave();
          renderWardrobe();
        } else if (save.fishBank >= item.cost) {
          save.fishBank -= item.cost;
          if (slot === "hat") {
            save.unlockedHats.push(item.id);
            save.equippedHat = item.id;
          } else {
            save.unlockedScarves.push(item.id);
            save.equippedScarf = item.id;
          }
          window.cozyAudio.playUnlock();
          persistSave();
          renderWardrobe();
        } else {
          window.cozyAudio.playBonk();
        }
      });

      container.appendChild(btn);
    });
  }

  // Overlays
  function showOnlyOverlay(overlayEl) {
    [titleOverlay, levelSelectOverlay, wardrobeOverlay, pauseOverlay, levelWinOverlay, gameOverOverlay].forEach((el) => {
      el.classList.add("hidden");
    });
    if (overlayEl) overlayEl.classList.remove("hidden");
  }

  function buildSpecialFishTriggers(lvl) {
    // Spread 2-3 special fish evenly across the entire level!
    const triggers = [];
    const n = lvl.specialCount;
    for (let i = 0; i < n; i++) {
      const frac = (i + 1) / (n + 1);
      if (lvl.goalType === "time") {
        triggers.push({
          timeTrigger: lvl.goalTarget * frac * 0.92,
          fishTrigger: Infinity,
          spawned: false
        });
      } else {
        triggers.push({
          fishTrigger: Math.max(80, Math.floor(lvl.goalTarget * frac * 0.85)),
          timeTrigger: 16 + i * 20,
          spawned: false
        });
      }
    }
    return triggers;
  }

  function startRun(levelObj = null) {
    window.cozyAudio.ensureContext();
    window.cozyAudio.startMusic();
    window.cozyAudio.setAuroraMode(false);

    currentLevel = levelObj;
    mode = "playing";
    distance = 0;
    score = 0;
    runFish = 0;
    runElapsed = 0;
    speed = levelObj ? levelObj.baseSpeed : 335;
    combo = 0;
    comboTimer = 0;
    auroraMeter = 0;
    auroraTimer = 0;
    shakeTime = 0;
    hitStop = 0;
    spawnCooldown = 0.85;

    specialSpawnedCount = 0;
    specialCaughtCount = 0;
    specialTriggers = levelObj ? buildSpecialFishTriggers(levelObj) : [];
    endlessSpecialTimer = 16;
    powerupCooldown = randRange(7.5, 11.5);

    obstacles = [];
    collectibles = [];
    platforms = [];
    particles = [];
    floatingTexts = [];

    pippin.x = 185;
    pippin.y = GROUND_Y;
    pippin.vy = 0;
    pippin.grounded = true;
    pippin.onPlatform = false;
    pippin.jumpsLeft = 2;
    pippin.coyoteTimer = 0;
    pippin.sliding = false;
    pippin.hearts = pippin.maxHearts;
    pippin.invulnTimer = 0;
    pippin.hasShield = false;
    pippin.magnetTimer = 0;
    pippin.wingsTimer = 0;
    pippin.scaleX = 1;
    pippin.scaleY = 1;
    pippin.happyTimer = 0.8;
    pippin.bonkTimer = 0;
    resetScarfNodes();

    // Friendly welcome arc of blue fish
    for (let i = 0; i < 4; i++) {
      collectibles.push({
        type: "fish",
        x: 560 + i * 54,
        y: GROUND_Y - 36 - Math.sin((i / 3) * Math.PI) * 58,
        r: 15,
        phase: i * 0.6,
        collected: false
      });
    }

    if (levelObj) {
      const goalBanner =
        levelObj.goalType === "fish"
          ? `LEVEL ${levelObj.id}: COLLECT ${levelObj.goalTarget.toLocaleString()} FISH!`
          : `LEVEL ${levelObj.id}: SURVIVE ${levelObj.goalTarget}s!`;
      addFloatingText(VIRTUAL_W * 0.52, 152, goalBanner, "#fff7b8", 1.2);
      addFloatingText(VIRTUAL_W * 0.52, 192, `⚡ ${levelObj.hazardTag}`, "#a8ecff", 0.95);
    }

    showOnlyOverlay(null);
    hud.classList.remove("hidden");
    touchControls.classList.toggle("hidden", !isTouchDevice);
    renderHearts();
    syncHud();
  }

  function pauseGame() {
    if (mode !== "playing") return;
    mode = "paused";
    touchControls.classList.add("hidden");
    showOnlyOverlay(pauseOverlay);
  }

  function resumeGame() {
    if (mode !== "paused") return;
    mode = "playing";
    showOnlyOverlay(null);
    touchControls.classList.toggle("hidden", !isTouchDevice);
    lastTime = performance.now();
  }

  function goToTitle() {
    mode = "title";
    currentLevel = null;
    auroraTimer = 0;
    obstacles = [];
    collectibles = [];
    platforms = [];
    floatingTexts = [];
    window.cozyAudio.setAuroraMode(false);
    hud.classList.add("hidden");
    touchControls.classList.add("hidden");
    syncMetaBadges();
    showOnlyOverlay(titleOverlay);
  }

  function openLevels() {
    mode = "levels";
    auroraTimer = 0;
    obstacles = [];
    collectibles = [];
    platforms = [];
    floatingTexts = [];
    window.cozyAudio.setAuroraMode(false);
    hud.classList.add("hidden");
    touchControls.classList.add("hidden");
    const nextLvl = getNextPlayableLevel();
    setWorldTab(Math.floor((nextLvl.id - 1) / 5));
    showOnlyOverlay(levelSelectOverlay);
  }

  function openWardrobe(fromMode, preferredTab = activeClosetTab) {
    returnToAfterWardrobe = fromMode;
    activeClosetTab = preferredTab;
    mode = "wardrobe";
    renderWardrobe();
    showOnlyOverlay(wardrobeOverlay);
  }

  function closeWardrobe() {
    if (returnToAfterWardrobe === "gameover") {
      mode = "gameover";
      syncMetaBadges();
      showOnlyOverlay(gameOverOverlay);
    } else if (returnToAfterWardrobe === "levelwin") {
      mode = "levelwin";
      refreshWinRewardButton();
      showOnlyOverlay(levelWinOverlay);
    } else if (returnToAfterWardrobe === "levels") {
      openLevels();
    } else {
      goToTitle();
    }
  }

  function refreshWinRewardButton() {
    if (!currentLevel) return;
    const reward = getAccessoryObj(currentLevel.rewardSlot, currentLevel.rewardId);
    winFishBank.textContent = `${save.fishBank.toLocaleString()} 🐟`;
    const owned = isAccessoryOwned(currentLevel.rewardSlot, reward.id);
    const equipped = (currentLevel.rewardSlot === "hat" ? save.equippedHat : save.equippedScarf) === reward.id;

    if (equipped) {
      winBuyRewardBtn.textContent = "✨ Wearing!";
      winBuyRewardBtn.disabled = true;
    } else if (owned) {
      winBuyRewardBtn.textContent = "Wear Now";
      winBuyRewardBtn.disabled = false;
    } else if (save.fishBank >= reward.cost) {
      winBuyRewardBtn.textContent = `Buy & Wear · ${reward.cost} 🐟`;
      winBuyRewardBtn.disabled = false;
    } else {
      winBuyRewardBtn.textContent = `Need ${reward.cost} 🐟`;
      winBuyRewardBtn.disabled = true;
    }
  }

  function triggerLevelWin() {
    if (!currentLevel) return;
    mode = "levelwin";
    window.cozyAudio.setAuroraMode(false);
    window.cozyAudio.playLevelWin();
    hud.classList.add("hidden");
    touchControls.classList.add("hidden");

    const firstClear = !save.completedLevels.includes(currentLevel.id);
    if (firstClear) {
      save.completedLevels.push(currentLevel.id);
    }

    // Bank all collected fish + clear bonus!
    const clearBonus = 50;
    const totalEarned = runFish + clearBonus;
    save.fishBank += totalEarned;
    if (Math.floor(score) > save.bestScore) {
      save.bestScore = Math.floor(score);
    }
    persistSave();
    syncMetaBadges();

    // Confetti burst behind overlay
    spawnParticles(VIRTUAL_W * 0.5, VIRTUAL_H * 0.45, 42, {
      colors: ["#ff7e8b", "#ffe066", "#5ef2c8", "#74c8ff", "#d494ff"],
      minSpeed: 100,
      maxSpeed: 360,
      minAngle: 0,
      maxAngle: Math.PI * 2,
      life: 1.2,
      size: 6,
      gravity: 160
    });

    const reward = getAccessoryObj(currentLevel.rewardSlot, currentLevel.rewardId);
    winLevelBadge.textContent = `🎉 LEVEL ${currentLevel.id} COMPLETE!`;
    winLevelTitle.textContent = `${currentLevel.name} Cleared!`;
    winFishEarned.textContent = `+${totalEarned} 🐟`;
    winSpecialFish.textContent = `💎 ${specialCaughtCount}/${currentLevel.specialCount}`;
    winFishBank.textContent = `${save.fishBank.toLocaleString()} 🐟`;

    winRewardEmoji.textContent = reward.emoji;
    winRewardKicker.textContent = firstClear
      ? "✨ NEW ACCESSORY ADDED TO CLOSET!"
      : "🎁 LEVEL ACCESSORY IN CLOSET";
    winRewardName.textContent = reward.name;
    winRewardDesc.textContent = `Buy with your fish currency (${reward.cost} 🐟) in Pippin's Closet!`;
    refreshWinRewardButton();

    const nextLvl = LEVELS.find((l) => l.id === currentLevel.id + 1);
    nextLevelBtn.textContent = nextLvl ? `▶ Level ${nextLvl.id}: ${nextLvl.name}` : "♾️ Play Endless Mode";

    showOnlyOverlay(levelWinOverlay);
  }

  function triggerGameOver() {
    mode = "gameover";
    window.cozyAudio.setAuroraMode(false);
    hud.classList.add("hidden");
    touchControls.classList.add("hidden");

    const finalScore = Math.floor(score);
    const isRecord = !currentLevel && finalScore > save.bestScore;
    if (finalScore > save.bestScore) {
      save.bestScore = finalScore;
    }
    // Always keep every fish collected as currency!
    save.fishBank += runFish;
    persistSave();
    syncMetaBadges();

    if (currentLevel) {
      finalStat1Label.textContent = currentLevel.goalType === "fish" ? "Fish Progress" : "Time Survived";
      finalScoreEl.textContent =
        currentLevel.goalType === "fish"
          ? `${runFish}/${currentLevel.goalTarget}`
          : `${Math.min(runElapsed, currentLevel.goalTarget).toFixed(1)}s/${currentLevel.goalTarget}s`;
      finalStat2Label.textContent = "Special Fish";
      finalBestEl.textContent = `💎 ${specialCaughtCount}/${currentLevel.specialCount}`;
    } else {
      finalStat1Label.textContent = "Score";
      finalScoreEl.textContent = finalScore.toLocaleString();
      finalStat2Label.textContent = "Best Score";
      finalBestEl.textContent = save.bestScore.toLocaleString();
    }
    finalFishEl.textContent = `+${runFish.toLocaleString()} 🐟`;

    if (isRecord && finalScore > 0) {
      newRecordBanner.classList.remove("hidden");
      gameOverMood.textContent = "👑🐧✨";
      gameOverTitle.textContent = "Arctic Champion!";
      gameOverSubtitle.textContent = "New high score! All your fish were added to your bank!";
    } else {
      newRecordBanner.classList.add("hidden");
      gameOverMood.textContent = "🐧❄️";
      gameOverTitle.textContent = currentLevel ? `Oops! Try Level ${currentLevel.id} Again!` : "Brrr! Snow Tumble!";
      gameOverSubtitle.textContent = "Pippin saved every fish you caught in your Fish Bank!";
    }

    showOnlyOverlay(gameOverOverlay);
  }

  // Player Actions
  function requestJump() {
    if (mode !== "playing") return;
    jumpBufferTimer = 0.13;
  }

  function executeJump() {
    if (pippin.grounded || pippin.coyoteTimer > 0) {
      pippin.vy = JUMP_VEL;
      pippin.grounded = false;
      pippin.onPlatform = false;
      pippin.coyoteTimer = 0;
      pippin.jumpsLeft = 1;
      pippin.sliding = false;
      pippin.scaleX = 0.78;
      pippin.scaleY = 1.26;
      pippin.happyTimer = 0.35;
      window.cozyAudio.playJump(false);
      spawnParticles(pippin.x, pippin.y, 10, {
        color: "#ffffff",
        minSpeed: 40,
        maxSpeed: 150,
        minAngle: -Math.PI,
        maxAngle: 0,
        life: 0.45,
        size: 4.5
      });
      return true;
    } else if (pippin.jumpsLeft > 0 || pippin.wingsTimer > 0) {
      pippin.vy = pippin.wingsTimer > 0 ? DOUBLE_JUMP_VEL * 0.92 : DOUBLE_JUMP_VEL;
      if (pippin.wingsTimer <= 0) pippin.jumpsLeft = 0;
      pippin.sliding = false;
      pippin.scaleX = 0.82;
      pippin.scaleY = 1.22;
      pippin.happyTimer = 0.4;
      window.cozyAudio.playJump(true);
      spawnParticles(pippin.x, pippin.y - 14, 12, {
        colors: pippin.wingsTimer > 0 ? ["#ffffff", "#fff2a8", "#a8f7ff"] : ["#ffffff", "#c8f2ff", "#ffe6f2"],
        minSpeed: 55,
        maxSpeed: 170,
        minAngle: 0,
        maxAngle: Math.PI * 2,
        life: 0.45,
        size: 4,
        gravity: 160
      });
      return true;
    }
    return false;
  }

  function releaseJump() {
    if (mode === "playing" && pippin.vy < -280) {
      pippin.vy *= 0.62;
    }
  }

  function startSlide() {
    if (mode !== "playing") return;
    keys.slideHeld = true;
    if (!pippin.grounded && pippin.vy < 580) {
      pippin.vy = 620;
      pippin.scaleX = 1.22;
      pippin.scaleY = 0.8;
    } else if (pippin.grounded && !pippin.sliding) {
      pippin.sliding = true;
      pippin.scaleX = 1.28;
      pippin.scaleY = 0.72;
      window.cozyAudio.playSlide();
      spawnParticles(pippin.x - 16, GROUND_Y, 8, {
        color: "#ffffff",
        minSpeed: 70,
        maxSpeed: 180,
        minAngle: -Math.PI * 0.9,
        maxAngle: -Math.PI * 0.45,
        life: 0.35,
        size: 4
      });
    }
  }

  function stopSlide() {
    keys.slideHeld = false;
    if (pippin.sliding) {
      pippin.sliding = false;
      pippin.scaleX = 0.9;
      pippin.scaleY = 1.12;
    }
  }

  // Input Listeners
  window.addEventListener("keydown", (e) => {
    if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) {
      e.preventDefault();
    }

    if (e.code === "KeyM") {
      const on = window.cozyAudio.toggleMusic();
      musicToggleBtn.classList.toggle("muted", !on);
      return;
    }

    if (e.code === "KeyF") {
      if (!document.fullscreenElement) gameFrame.requestFullscreen?.().catch(() => {});
      else document.exitFullscreen?.().catch(() => {});
      return;
    }

    // Pause / Resume key (P or Escape)
    if (e.code === "KeyP" || e.code === "Escape") {
      if (mode === "playing") pauseGame();
      else if (mode === "paused") resumeGame();
      else if (mode === "wardrobe") closeWardrobe();
      else if (mode === "levels") goToTitle();
      return;
    }

    if (e.repeat) return;

    if (e.code === "Space" || e.code === "Enter") {
      if (mode === "title") {
        startRun(save.completedLevels.length >= LEVELS.length ? null : getNextPlayableLevel());
        return;
      }
      if (mode === "gameover") {
        startRun(currentLevel);
        return;
      }
      if (mode === "paused") {
        resumeGame();
        return;
      }
    }

    if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
      keys.jumpHeld = true;
      requestJump();
    } else if (e.code === "ArrowDown" || e.code === "KeyS" || e.code === "ShiftLeft" || e.code === "ShiftRight") {
      startSlide();
    }
  });

  window.addEventListener("keyup", (e) => {
    if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
      keys.jumpHeld = false;
      releaseJump();
    } else if (e.code === "ArrowDown" || e.code === "KeyS" || e.code === "ShiftLeft" || e.code === "ShiftRight") {
      stopSlide();
    }
  });

  canvas.addEventListener("mousedown", (e) => {
    if (mode !== "playing") return;
    if (e.button === 2) startSlide();
    else if (e.button === 0) {
      keys.jumpHeld = true;
      requestJump();
    }
  });

  window.addEventListener("mouseup", (e) => {
    if (e.button === 2) stopSlide();
    if (e.button === 0) {
      keys.jumpHeld = false;
      releaseJump();
    }
  });

  canvas.addEventListener("contextmenu", (e) => e.preventDefault());

  // Mobile Touch Controls (On-screen buttons + direct touch-anywhere canvas support!)
  touchJumpBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    touchJumpBtn.classList.add("pressed");
    keys.jumpHeld = true;
    requestJump();
  }, { passive: false });

  touchJumpBtn.addEventListener("touchend", (e) => {
    e.preventDefault();
    touchJumpBtn.classList.remove("pressed");
    keys.jumpHeld = false;
    releaseJump();
  }, { passive: false });

  touchSlideBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    touchSlideBtn.classList.add("pressed");
    startSlide();
  }, { passive: false });

  touchSlideBtn.addEventListener("touchend", (e) => {
    e.preventDefault();
    touchSlideBtn.classList.remove("pressed");
    stopSlide();
  }, { passive: false });

  canvas.addEventListener("touchstart", (e) => {
    if (mode !== "playing") return;
    e.preventDefault();
    touchControls.classList.remove("hidden");
    const rect = canvas.getBoundingClientRect();
    for (const touch of e.changedTouches) {
      const relX = (touch.clientX - rect.left) / rect.width;
      if (relX < 0.42) {
        startSlide();
      } else {
        keys.jumpHeld = true;
        requestJump();
      }
    }
  }, { passive: false });

  canvas.addEventListener("touchend", (e) => {
    if (mode !== "playing") return;
    e.preventDefault();
    if (e.touches.length === 0) {
      keys.jumpHeld = false;
      releaseJump();
      stopSlide();
    }
  }, { passive: false });

  // Button Bindings
  playBtn.addEventListener("click", () => {
    startRun(save.completedLevels.length >= LEVELS.length ? null : getNextPlayableLevel());
  });
  document.getElementById("openLevelsBtn").addEventListener("click", openLevels);
  document.getElementById("openWardrobeBtn").addEventListener("click", () => openWardrobe("title"));
  document.getElementById("playEndlessBtn").addEventListener("click", () => startRun(null));
  document.getElementById("wardrobeFromLevelsBtn").addEventListener("click", () => openWardrobe("levels"));
  document.getElementById("backFromLevelsBtn").addEventListener("click", goToTitle);

  tabHatsBtn.addEventListener("click", () => setClosetTab("hats"));
  tabScarvesBtn.addEventListener("click", () => setClosetTab("scarves"));
  worldTabs.querySelectorAll(".world-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => setWorldTab(Number(btn.dataset.world)));
  });
  document.getElementById("closeWardrobeBtn").addEventListener("click", closeWardrobe);

  document.getElementById("resumeBtn").addEventListener("click", resumeGame);
  document.getElementById("restartFromPauseBtn").addEventListener("click", () => startRun(currentLevel));
  document.getElementById("levelsFromPauseBtn").addEventListener("click", openLevels);
  document.getElementById("homeFromPauseBtn").addEventListener("click", goToTitle);

  document.getElementById("playAgainBtn").addEventListener("click", () => startRun(currentLevel));
  document.getElementById("levelsFromOverBtn").addEventListener("click", openLevels);
  document.getElementById("wardrobeFromOverBtn").addEventListener("click", () => openWardrobe("gameover"));

  nextLevelBtn.addEventListener("click", () => {
    if (!currentLevel) {
      startRun(null);
      return;
    }
    const nextLvl = LEVELS.find((l) => l.id === currentLevel.id + 1);
    startRun(nextLvl || null);
  });
  document.getElementById("wardrobeFromWinBtn").addEventListener("click", () => {
    const tab = currentLevel && currentLevel.rewardSlot === "scarf" ? "scarves" : "hats";
    openWardrobe("levelwin", tab);
  });
  document.getElementById("levelsFromWinBtn").addEventListener("click", openLevels);

  winBuyRewardBtn.addEventListener("click", () => {
    if (!currentLevel) return;
    const reward = getAccessoryObj(currentLevel.rewardSlot, currentLevel.rewardId);
    const owned = isAccessoryOwned(currentLevel.rewardSlot, reward.id);
    if (owned) {
      if (currentLevel.rewardSlot === "hat") save.equippedHat = reward.id;
      else save.equippedScarf = reward.id;
      window.cozyAudio.playFish(4, false);
      persistSave();
      refreshWinRewardButton();
    } else if (save.fishBank >= reward.cost) {
      save.fishBank -= reward.cost;
      if (currentLevel.rewardSlot === "hat") {
        save.unlockedHats.push(reward.id);
        save.equippedHat = reward.id;
      } else {
        save.unlockedScarves.push(reward.id);
        save.equippedScarf = reward.id;
      }
      window.cozyAudio.playUnlock();
      persistSave();
      syncMetaBadges();
      refreshWinRewardButton();
    }
  });

  document.getElementById("pauseBtn").addEventListener("click", () => {
    if (mode === "playing") pauseGame();
    else if (mode === "paused") resumeGame();
  });

  musicToggleBtn.addEventListener("click", () => {
    const on = window.cozyAudio.toggleMusic();
    musicToggleBtn.classList.toggle("muted", !on);
  });

  sfxToggleBtn.addEventListener("click", () => {
    const on = window.cozyAudio.toggleSfx();
    sfxToggleBtn.classList.toggle("muted", !on);
  });

  // Spawn Special Rainbow Diamond Fish (Worth 10 Fish!)
  function spawnSpecialFish() {
    specialSpawnedCount += 1;
    collectibles.push({
      type: "specialfish",
      x: VIRTUAL_W + 65,
      y: GROUND_Y - randRange(95, 165),
      r: 22,
      phase: Math.random() * Math.PI * 2,
      collected: false
    });
    addFloatingText(VIRTUAL_W - 180, 128, "💎 SPECIAL FISH! (+10 🐟)", "#f3b3ff", 1.12);
  }

  // Spawn Random Power-Up (Bubble Shield, Fish Magnet, or Sky Flutter Wings!)
  function spawnRandomPowerup() {
    const types = ["powerup_shield", "powerup_magnet", "powerup_wings"];
    const pool = pippin.hasShield ? ["powerup_magnet", "powerup_wings"] : types;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    collectibles.push({
      type: chosen,
      x: VIRTUAL_W + 70,
      y: GROUND_Y - randRange(75, 150),
      r: 22,
      phase: Math.random() * Math.PI * 2,
      collected: false
    });
  }

  // Helper to spawn juicy ribbons of Yellow (5) & Blue (1) fish so 1,000+ fish levels feel electric!
  function spawnFishRibbon(startX, count, spacing, yFn, goldEvery = 2) {
    for (let i = 0; i < count; i++) {
      const isGold = i % goldEvery === 0;
      collectibles.push({
        type: isGold ? "goldfish" : "fish",
        x: startX + i * spacing,
        y: yFn(i, count),
        r: isGold ? 18 : 15,
        phase: i * 0.45,
        collected: false
      });
    }
  }

  // Pattern Spawner (Starts at former Level 6 intensity and ramps even wilder!)
  function spawnPattern() {
    const startX = VIRTUAL_W + 90;
    const lvlFactor = currentLevel ? (currentLevel.id - 1) / (LEVELS.length - 1) : clamp(distance / 9000, 0, 1);
    const spawnScale = currentLevel ? currentLevel.spawnScale : clamp(0.76 - lvlFactor * 0.24, 0.52, 0.76);

    let pool;
    if (currentLevel) {
      pool = currentLevel.hazards;
    } else if (distance < 2000) {
      pool = ["snowdrift", "seal", "platform", "owl", "icecrack", "snowball", "polarbear", "snowball_duo"];
    } else {
      pool = ["seal", "platform", "owl_squad", "snowball_trio", "bear_gauntlet", "icicle", "snowdrift", "icecrack"];
    }

    const pick = pool[Math.floor(Math.random() * pool.length)];

    if (pick === "snowdrift") {
      obstacles.push({ type: "snowdrift", x: startX, y: GROUND_Y, w: 64, h: 46, smashed: false });
      spawnFishRibbon(startX - 40, 5, 42, (i, n) => GROUND_Y - 102 - Math.sin((i / (n - 1)) * Math.PI) * 35, 2);
      spawnCooldown = randRange(1.22, 1.56) * spawnScale;
    } else if (pick === "seal") {
      obstacles.push({ type: "seal", x: startX, y: GROUND_Y, w: 84, h: 44, bounced: false, squish: 0, happyTimer: 0 });
      // Super juicy high-sky golden fish rainbow for bouncing off the seal!
      spawnFishRibbon(startX + 65, 7, 46, (i, n) => GROUND_Y - 125 - Math.sin((i / (n - 1)) * Math.PI) * 155, 1);
      spawnCooldown = randRange(1.7, 2.08) * spawnScale;
    } else if (pick === "owl" || pick === "owl_squad") {
      const count = pick === "owl_squad" ? 2 : 1;
      for (let o = 0; o < count; o++) {
        obstacles.push({
          type: "owl",
          x: startX + 35 + o * 240,
          y: GROUND_Y - (o % 2 === 0 ? 70 : 122),
          w: 58,
          h: 42,
          wingPhase: Math.random() * Math.PI * 2,
          speedExtra: 45 + lvlFactor * 35
        });
      }
      spawnFishRibbon(startX - 15, count === 2 ? 7 : 5, 44, () => GROUND_Y - 24, 2);
      spawnCooldown = (count === 2 ? randRange(1.75, 2.1) : randRange(1.28, 1.62)) * spawnScale;
    } else if (pick === "snowman" || pick === "icecrack") {
      if (pick === "icecrack") {
        obstacles.push({ type: "icecrack", x: startX, y: GROUND_Y, w: 82, h: 18 });
      } else {
        obstacles.push({ type: "snowman", x: startX, y: GROUND_Y, w: 46, h: 64 });
      }
      spawnFishRibbon(startX - 45, 5, 42, (i, n) => GROUND_Y - 108 - Math.sin((i / (n - 1)) * Math.PI) * 38, 2);
      spawnCooldown = randRange(1.2, 1.56) * spawnScale;
    } else if (pick === "snowball" || pick === "snowball_duo" || pick === "snowball_trio") {
      const count = pick === "snowball_trio" ? 3 : pick === "snowball_duo" ? 2 : 1;
      for (let s = 0; s < count; s++) {
        obstacles.push({
          type: "snowball",
          x: startX + s * 205,
          y: GROUND_Y - randRange(95, 155),
          vy: -randRange(180, 310),
          r: 19,
          w: 38,
          h: 38,
          rot: 0,
          speedExtra: 85 + lvlFactor * 35
        });
      }
      window.cozyAudio.playSnowballThrow();
      addFloatingText(VIRTUAL_W - 105, GROUND_Y - 158, count === 3 ? "⛄⛄ TRIPLE SNOWBALLS!" : "⛄ SNOWBALL!", "#d9f6ff", 0.94);
      spawnFishRibbon(startX, count * 2 + 3, 45, () => GROUND_Y - 28, 2);
      spawnCooldown = (count === 3 ? randRange(2.1, 2.45) : count === 2 ? randRange(1.75, 2.15) : randRange(1.3, 1.65)) * spawnScale;
    } else if (pick === "polarbear" || pick === "bear_gauntlet") {
      obstacles.push({
        type: "polarbear",
        x: startX + 30,
        y: GROUND_Y,
        w: 98,
        h: 72,
        walkPhase: Math.random() * Math.PI * 2,
        speedExtra: 40 + lvlFactor * 36
      });
      if (pick === "bear_gauntlet") {
        // Follow Polar Bear with a trailing high snowball or swooping owl!
        if (Math.random() < 0.55) {
          obstacles.push({
            type: "snowball",
            x: startX + 300,
            y: GROUND_Y - 140,
            vy: -240,
            r: 19,
            w: 38,
            h: 38,
            rot: 0,
            speedExtra: 80 + lvlFactor * 30
          });
        } else {
          obstacles.push({
            type: "owl",
            x: startX + 310,
            y: GROUND_Y - 72,
            w: 58,
            h: 42,
            wingPhase: 0,
            speedExtra: 45 + lvlFactor * 30
          });
        }
      }
      window.cozyAudio.playPolarBear();
      addFloatingText(VIRTUAL_W - 125, GROUND_Y - 124, pick === "bear_gauntlet" ? "🐻‍❄️ BEAR GAUNTLET!" : "🐻‍❄️ POLAR BEAR!", "#ffe4c4", 0.98);
      spawnFishRibbon(startX - 50, 6, 46, (i, n) => GROUND_Y - 124 - Math.sin((i / (n - 1)) * Math.PI) * 65, 1);
      spawnCooldown = (pick === "bear_gauntlet" ? randRange(2.15, 2.55) : randRange(1.7, 2.05)) * spawnScale;
    } else if (pick === "icicle") {
      // Shimmering Falling Icicles that shake briefly overhead then plummet!
      const count = lvlFactor > 0.55 ? 2 : 1;
      for (let ic = 0; ic < count; ic++) {
        obstacles.push({
          type: "icicle",
          x: startX - 60 + ic * 210,
          y: 36,
          vy: 0,
          w: 28,
          h: 64,
          warningTimer: 0.42 + ic * 0.25,
          falling: false,
          stuck: false
        });
      }
      addFloatingText(VIRTUAL_W - 115, 92, "❄️ FALLING ICICLE!", "#a8ecff", 0.95);
      spawnFishRibbon(startX - 110, 5, 44, () => GROUND_Y - 30, 2);
      spawnCooldown = randRange(1.45, 1.85) * spawnScale;
    } else {
      const platY = GROUND_Y - 118;
      platforms.push({ x: startX, y: platY, w: 220, h: 22 });
      spawnFishRibbon(startX + 20, 6, 38, () => platY - 30, 1);
      obstacles.push({ type: "snowdrift", x: startX + 100, y: GROUND_Y, w: 60, h: 44, smashed: false });
      spawnCooldown = randRange(1.55, 1.95) * spawnScale;
    }

    const cocoaChance = pippin.hearts < pippin.maxHearts ? 0.24 : 0.04;
    if (Math.random() < cocoaChance) {
      collectibles.push({
        type: "cocoa",
        x: startX + 240,
        y: GROUND_Y - randRange(60, 140),
        r: 19,
        phase: Math.random() * 6,
        collected: false
      });
    }
  }

  function hurtPippin() {
    if (pippin.invulnTimer > 0 || auroraTimer > 0) return;

    if (pippin.hasShield) {
      pippin.hasShield = false;
      pippin.invulnTimer = 1.25;
      pippin.vy = -310;
      pippin.grounded = false;
      triggerShake(5, 0.18);
      window.cozyAudio.playShieldPop();
      addFloatingText(pippin.x, pippin.y - 72, "🛡️ SHIELD SAVED!", "#7cf2ff", 1.15);
      spawnParticles(pippin.x, pippin.y - 28, 22, {
        colors: ["#9bf7ff", "#ffffff", "#63d2ff"],
        minSpeed: 80,
        maxSpeed: 260,
        minAngle: 0,
        maxAngle: Math.PI * 2,
        life: 0.55,
        size: 5
      });
      syncHud();
      return;
    }

    pippin.hearts -= 1;
    combo = 0;
    comboTimer = 0;
    pippin.invulnTimer = 1.65;
    pippin.bonkTimer = 0.55;
    pippin.vy = -340;
    pippin.grounded = false;
    pippin.sliding = false;
    pippin.scaleX = 1.25;
    pippin.scaleY = 0.78;
    hitStop = 0.055;
    triggerShake(9, 0.28);
    window.cozyAudio.playBonk();
    renderHearts();

    spawnParticles(pippin.x, pippin.y - 26, 16, {
      colors: ["#ffffff", "#ffd6e0", "#a6e1ff"],
      minSpeed: 80,
      maxSpeed: 240,
      minAngle: 0,
      maxAngle: Math.PI * 2,
      life: 0.55,
      size: 5
    });
    addFloatingText(pippin.x, pippin.y - 68, "OOF! ❄️", "#ff6b81", 1.1);

    if (pippin.hearts <= 0) {
      triggerGameOver();
    }
  }

  function addAurora(amount) {
    if (auroraTimer > 0) return;
    auroraMeter = clamp(auroraMeter + amount, 0, 100);
    if (auroraMeter >= 100) {
      auroraMeter = 0;
      auroraTimer = 6.5;
      pippin.happyTimer = 6.5;
      window.cozyAudio.playAuroraStart();
      window.cozyAudio.setAuroraMode(true);
      triggerShake(5, 0.25);
      addFloatingText(pippin.x + 20, pippin.y - 90, "🌈 AURORA ZOOMIES! ✨", "#8efbe2", 1.25);
      spawnParticles(pippin.x, pippin.y - 30, 28, {
        colors: ["#5ef2c8", "#74c8ff", "#d494ff", "#ff96c5", "#fff08a"],
        minSpeed: 90,
        maxSpeed: 290,
        minAngle: 0,
        maxAngle: Math.PI * 2,
        life: 0.8,
        size: 5.5,
        gravity: 90
      });
    }
  }

  // Update Loop
  function update(dt) {
    worldTime += dt;

    const ambientScroll =
      mode === "playing" ? speed * (pippin.sliding ? 1.07 : 1) * (auroraTimer > 0 ? 1.08 : 1) : 115;

    for (const sf of snowflakes) {
      sf.x += (sf.vx - ambientScroll * 0.08) * dt + Math.sin(worldTime * 1.6 + sf.phase) * 14 * dt;
      sf.y += sf.vy * dt;
      if (sf.y > VIRTUAL_H + 8) {
        sf.y = -8;
        sf.x = Math.random() * VIRTUAL_W;
      }
      if (sf.x < -10) sf.x = VIRTUAL_W + 10;
    }

    for (const c of clouds) {
      c.x -= (c.speed + ambientScroll * 0.04) * dt;
      if (c.x < -160) {
        c.x = VIRTUAL_W + 140;
        c.y = 48 + Math.random() * 125;
      }
    }

    for (const p of pines) {
      p.x -= ambientScroll * 0.28 * dt;
      if (p.x < -80) p.x = VIRTUAL_W + 80 + Math.random() * 50;
    }

    for (const ig of igloos) {
      ig.x -= ambientScroll * 0.22 * dt;
      if (ig.x < -130) ig.x = VIRTUAL_W + 160 + Math.random() * 240;
    }

    if (mode !== "playing") {
      pippin.waddlePhase += dt * 7.5;
      pippin.y = GROUND_Y;
      pippin.sliding = false;
      pippin.scaleX = lerp(pippin.scaleX, 1, dt * 8);
      pippin.scaleY = lerp(pippin.scaleY, 1, dt * 8);
      updateBlink(dt);
      updateScarf(dt, 140);
      // Keep celebration particles animating on win screen!
      for (const pt of particles) {
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += pt.gravity * dt;
        pt.life -= dt;
      }
      particles = particles.filter((pt) => pt.life > 0);
      return;
    }

    if (hitStop > 0) {
      hitStop -= dt;
      return;
    }

    if (shakeTime > 0) shakeTime = Math.max(0, shakeTime - dt);

    runElapsed += dt;

    if (auroraTimer > 0) {
      auroraTimer -= dt;
      if (Math.random() < 0.7) {
        spawnParticles(pippin.x - 18, pippin.y - randRange(12, 42), 1, {
          colors: ["#5ef2c8", "#74c8ff", "#d494ff", "#ff96c5", "#ffe57f"],
          minSpeed: 20,
          maxSpeed: 70,
          minAngle: Math.PI * 0.75,
          maxAngle: Math.PI * 1.25,
          life: 0.45,
          size: 5,
          gravity: 0
        });
      }
      if (auroraTimer <= 0) {
        auroraTimer = 0;
        window.cozyAudio.setAuroraMode(false);
      }
    }

    const baseSpd = currentLevel ? currentLevel.baseSpeed : 435;
    const maxSpd = currentLevel ? currentLevel.maxSpeed : 510;
    const targetSpeed = clamp(baseSpd + distance * 0.002, baseSpd, maxSpd);
    speed = lerp(speed, targetSpeed, dt * 2);
    const activeSpeed = speed * (pippin.sliding ? 1.07 : 1) * (auroraTimer > 0 ? 1.08 : 1);

    distance += activeSpeed * dt;
    score += activeSpeed * dt * 0.045 * (auroraTimer > 0 ? 2 : 1);

    if (comboTimer > 0) {
      comboTimer -= dt;
      if (comboTimer <= 0) combo = 0;
    }

    if (pippin.invulnTimer > 0) pippin.invulnTimer = Math.max(0, pippin.invulnTimer - dt);
    if (pippin.happyTimer > 0) pippin.happyTimer = Math.max(0, pippin.happyTimer - dt);
    if (pippin.bonkTimer > 0) pippin.bonkTimer = Math.max(0, pippin.bonkTimer - dt);
    if (pippin.magnetTimer > 0) pippin.magnetTimer = Math.max(0, pippin.magnetTimer - dt);
    if (pippin.wingsTimer > 0) pippin.wingsTimer = Math.max(0, pippin.wingsTimer - dt);

    if (pippin.grounded) pippin.coyoteTimer = 0.11;
    else if (pippin.coyoteTimer > 0) pippin.coyoteTimer -= dt;

    if (jumpBufferTimer > 0) {
      jumpBufferTimer -= dt;
      if (executeJump()) jumpBufferTimer = 0;
    }

    // Physics
    const prevY = pippin.y;
    pippin.vy += GRAVITY * dt;
    pippin.y += pippin.vy * dt;

    let landed = false;
    pippin.onPlatform = false;

    for (const plat of platforms) {
      plat.x -= activeSpeed * dt;
      if (
        pippin.vy >= 0 &&
        pippin.x + 16 > plat.x &&
        pippin.x - 16 < plat.x + plat.w &&
        prevY <= plat.y + 8 &&
        pippin.y >= plat.y
      ) {
        pippin.y = plat.y;
        pippin.vy = 0;
        landed = true;
        pippin.onPlatform = true;
      }
    }

    if (!landed && pippin.y >= GROUND_Y) {
      pippin.y = GROUND_Y;
      pippin.vy = 0;
      landed = true;
    }

    if (landed) {
      if (!pippin.grounded) {
        pippin.scaleX = 1.24;
        pippin.scaleY = 0.78;
        spawnParticles(pippin.x, pippin.y, 7, {
          color: "#ffffff",
          minSpeed: 30,
          maxSpeed: 120,
          minAngle: -Math.PI,
          maxAngle: 0,
          life: 0.35,
          size: 3.5
        });
        if (keys.slideHeld) {
          pippin.sliding = true;
          window.cozyAudio.playSlide();
        }
      }
      pippin.grounded = true;
      pippin.jumpsLeft = 2;
    } else {
      pippin.grounded = false;
      pippin.sliding = false;
    }

    if (pippin.grounded && keys.slideHeld && !pippin.sliding) {
      pippin.sliding = true;
      window.cozyAudio.playSlide();
    }

    if (pippin.sliding && Math.random() < 0.65) {
      spawnParticles(pippin.x - 22, pippin.y - 2, 1, {
        color: "#ffffff",
        minSpeed: 50,
        maxSpeed: 130,
        minAngle: -Math.PI * 0.92,
        maxAngle: -Math.PI * 0.52,
        life: 0.32,
        size: 3.8
      });
    }

    pippin.scaleX = lerp(pippin.scaleX, 1, dt * 11);
    pippin.scaleY = lerp(pippin.scaleY, 1, dt * 11);
    pippin.waddlePhase += dt * (pippin.grounded ? activeSpeed * 0.042 : 12);

    updateBlink(dt);
    updateScarf(dt, activeSpeed);

    // Check Special Fish spawn triggers (guaranteed 1-3 per level!)
    if (currentLevel) {
      for (const trig of specialTriggers) {
        if (!trig.spawned && (runElapsed >= trig.timeTrigger || runFish >= trig.fishTrigger)) {
          trig.spawned = true;
          spawnSpecialFish();
          break;
        }
      }
    } else {
      endlessSpecialTimer -= dt;
      if (endlessSpecialTimer <= 0) {
        endlessSpecialTimer = randRange(18, 25);
        spawnSpecialFish();
      }
    }

    powerupCooldown -= dt;
    if (powerupCooldown <= 0) {
      powerupCooldown = randRange(11, 16);
      spawnRandomPowerup();
    }

    spawnCooldown -= dt;
    if (spawnCooldown <= 0) spawnPattern();

    const pBox = pippin.sliding
      ? { x: pippin.x - 24, y: pippin.y - 28, w: 50, h: 26 }
      : { x: pippin.x - 16, y: pippin.y - 54, w: 34, h: 52 };

    // Obstacles
    for (const obs of obstacles) {
      const extra = obs.speedExtra || 0;
      obs.x -= (activeSpeed + extra) * dt;
      if (obs.type === "owl") {
        obs.wingPhase += dt * 13;
        obs.y += Math.sin(obs.wingPhase * 0.5) * 26 * dt;
      } else if (obs.type === "seal") {
        obs.squish = lerp(obs.squish, 0, dt * 8);
        if (obs.happyTimer > 0) obs.happyTimer -= dt;
      } else if (obs.type === "snowball") {
        obs.vy += 1250 * dt;
        obs.y += obs.vy * dt;
        obs.rot -= dt * 11;
        if (obs.y >= GROUND_Y - obs.r) {
          obs.y = GROUND_Y - obs.r;
          obs.vy = -490;
          spawnParticles(obs.x, GROUND_Y, 6, {
            color: "#ffffff",
            minSpeed: 30,
            maxSpeed: 120,
            minAngle: -Math.PI,
            maxAngle: 0,
            life: 0.3,
            size: 3.5
          });
        }
      } else if (obs.type === "polarbear") {
        obs.walkPhase += dt * 7;
      } else if (obs.type === "icicle") {
        if (!obs.falling && !obs.stuck) {
          obs.warningTimer -= dt;
          if (obs.warningTimer <= 0 || obs.x < pippin.x + 290) {
            obs.falling = true;
          }
        } else if (obs.falling) {
          obs.vy += 1750 * dt;
          obs.y += obs.vy * dt;
          if (obs.y >= GROUND_Y) {
            obs.y = GROUND_Y;
            obs.vy = 0;
            obs.falling = false;
            obs.stuck = true;
            spawnParticles(obs.x, GROUND_Y, 10, {
              colors: ["#ffffff", "#a8ecff"],
              minSpeed: 50,
              maxSpeed: 180,
              minAngle: -Math.PI,
              maxAngle: 0,
              life: 0.4,
              size: 4
            });
          }
        }
      }
      if (obs.smashed) continue;

      let oBox;
      if (obs.type === "owl") {
        oBox = { x: obs.x - obs.w * 0.42, y: obs.y - obs.h * 0.4, w: obs.w * 0.84, h: obs.h * 0.78 };
      } else if (obs.type === "snowball") {
        oBox = { x: obs.x - obs.r * 0.8, y: obs.y - obs.r * 0.8, w: obs.r * 1.6, h: obs.r * 1.6 };
      } else if (obs.type === "icecrack") {
        oBox = { x: obs.x - obs.w * 0.36, y: obs.y - 12, w: obs.w * 0.72, h: 16 };
      } else if (obs.type === "polarbear") {
        oBox = { x: obs.x - obs.w * 0.38, y: obs.y - obs.h * 0.84, w: obs.w * 0.76, h: obs.h * 0.82 };
      } else if (obs.type === "icicle") {
        oBox = { x: obs.x - 10, y: obs.y - obs.h * 0.9, w: 20, h: obs.h * 0.88 };
      } else {
        oBox = { x: obs.x - obs.w * 0.4, y: obs.y - obs.h * 0.88, w: obs.w * 0.8, h: obs.h * 0.85 };
      }

      if (rectsOverlap(pBox, oBox)) {
        if (obs.type === "seal") {
          if (!obs.bounced) {
            obs.bounced = true;
            obs.squish = 0.4;
            obs.happyTimer = 1.4;
            pippin.vy = SEAL_BOUNCE_VEL;
            pippin.grounded = false;
            pippin.sliding = false;
            pippin.jumpsLeft = 1;
            pippin.scaleX = 0.72;
            pippin.scaleY = 1.32;
            pippin.happyTimer = 0.8;
            score += 40;
            window.cozyAudio.playSealBounce();
            addFloatingText(obs.x, obs.y - 68, "BOING! ♡", "#ff7eb3", 1.15);
            spawnParticles(obs.x, obs.y - 34, 14, {
              colors: ["#ff8fb8", "#ffffff", "#ffe28a"],
              minSpeed: 70,
              maxSpeed: 210,
              minAngle: -Math.PI,
              maxAngle: 0,
              life: 0.65,
              size: 5,
              gravity: 220
            });
          }
        } else if (obs.type === "snowdrift" && (pippin.sliding || auroraTimer > 0)) {
          obs.smashed = true;
          score += 50 * getComboMultiplier();
          runFish += 5;
          combo += 1;
          comboTimer = 3.2;
          addAurora(10);
          pippin.happyTimer = 0.5;
          triggerShake(4, 0.14);
          window.cozyAudio.playSnowSmash();
          addFloatingText(obs.x, obs.y - 54, "SLIDE SMASH! +5 🐟", "#5ee8ff", 1.05);
          spawnParticles(obs.x, obs.y - 20, 22, {
            colors: ["#ffffff", "#d4f3ff", "#9ee4ff"],
            minSpeed: 90,
            maxSpeed: 280,
            minAngle: -Math.PI,
            maxAngle: 0,
            life: 0.6,
            size: 5.5
          });
        } else if (auroraTimer > 0) {
          obs.smashed = true;
          score += 50;
          window.cozyAudio.playSnowSmash();
          addFloatingText(obs.x, obs.y - 55, "✨ ZOOM POP! +50", "#c694ff", 1.05);
          spawnParticles(obs.x, obs.y - 24, 18, {
            colors: ["#5ef2c8", "#74c8ff", "#d494ff", "#ff96c5"],
            minSpeed: 80,
            maxSpeed: 260,
            minAngle: 0,
            maxAngle: Math.PI * 2,
            life: 0.6,
            size: 5
          });
        } else {
          hurtPippin();
          if (mode !== "playing") return;
        }
      }
    }

    // Collectibles
    const pxCenter = pippin.x;
    const pyCenter = pippin.y - (pippin.sliding ? 18 : 30);

    for (const col of collectibles) {
      if (col.collected) continue;
      // Special fish glides slightly slower so players have a fair, exciting shot at catching it!
      const moveSpd = col.type === "specialfish" ? activeSpeed * 0.84 : activeSpeed;
      col.x -= moveSpd * dt;
      col.phase += dt * 5;

      if (col.type === "specialfish" && Math.random() < 0.45) {
        spawnParticles(col.x + 12, col.y + Math.sin(col.phase) * 7, 1, {
          colors: ["#ff77d9", "#7ef9ff", "#ffe570", "#c78dff"],
          minSpeed: 15,
          maxSpeed: 55,
          minAngle: 0,
          maxAngle: Math.PI * 2,
          life: 0.4,
          size: 3.5,
          gravity: 0
        });
      }

      const isFishItem = col.type === "fish" || col.type === "goldfish" || col.type === "specialfish";
      if ((auroraTimer > 0 || pippin.magnetTimer > 0) && isFishItem) {
        const dx = pxCenter - col.x;
        const dy = pyCenter - col.y;
        const dist = Math.hypot(dx, dy);
        const pullRadius = pippin.magnetTimer > 0 ? 310 : 240;
        if (dist < pullRadius && dist > 1) {
          col.x += (dx / dist) * 640 * dt;
          col.y += (dy / dist) * 640 * dt;
        }
      }

      const dist = Math.hypot(pxCenter - col.x, pyCenter - col.y);
      if (dist < col.r + 30) {
        col.collected = true;
        if (col.type === "powerup_shield") {
          pippin.hasShield = true;
          pippin.happyTimer = 0.8;
          window.cozyAudio.playPowerup();
          addFloatingText(col.x, col.y - 22, "🛡️ ICE BUBBLE SHIELD!", "#8ef2ff", 1.18);
          spawnParticles(col.x, col.y, 20, {
            colors: ["#7ef9ff", "#ffffff", "#58bfff"],
            minSpeed: 60,
            maxSpeed: 210,
            minAngle: 0,
            maxAngle: Math.PI * 2,
            life: 0.6,
            size: 4.5,
            gravity: 80
          });
        } else if (col.type === "powerup_magnet") {
          pippin.magnetTimer = 8.5;
          pippin.happyTimer = 0.8;
          window.cozyAudio.playPowerup();
          addFloatingText(col.x, col.y - 22, "🧲 FISH MAGNET!", "#ff9eb5", 1.18);
          spawnParticles(col.x, col.y, 20, {
            colors: ["#ff7e9d", "#74c8ff", "#ffffff"],
            minSpeed: 60,
            maxSpeed: 210,
            minAngle: 0,
            maxAngle: Math.PI * 2,
            life: 0.6,
            size: 4.5,
            gravity: 80
          });
        } else if (col.type === "powerup_wings") {
          pippin.wingsTimer = 8.5;
          pippin.happyTimer = 0.8;
          window.cozyAudio.playPowerup();
          addFloatingText(col.x, col.y - 22, "🪽 SKY FLUTTER WINGS!", "#fff199", 1.18);
          spawnParticles(col.x, col.y, 20, {
            colors: ["#fff49e", "#ffffff", "#a8f7ff"],
            minSpeed: 60,
            maxSpeed: 210,
            minAngle: 0,
            maxAngle: Math.PI * 2,
            life: 0.6,
            size: 4.5,
            gravity: 80
          });
        } else if (col.type === "cocoa") {
          if (pippin.hearts < pippin.maxHearts) {
            pippin.hearts += 1;
            renderHearts();
            addFloatingText(col.x, col.y - 20, "☕ WARM HEART! +1 ❤️", "#ff9db5", 1.12);
          } else {
            score += 120;
            addFloatingText(col.x, col.y - 20, "☕ COZY COCOA! +120", "#ffd27d", 1.12);
          }
          pippin.happyTimer = 0.7;
          window.cozyAudio.playHeal();
          spawnParticles(col.x, col.y, 16, {
            colors: ["#ffd6a5", "#ffffff", "#ff9db5"],
            minSpeed: 60,
            maxSpeed: 180,
            minAngle: 0,
            maxAngle: Math.PI * 2,
            life: 0.6,
            size: 4.5,
            gravity: 100
          });
        } else if (col.type === "specialfish") {
          // SPECIAL FISH: Worth 10 Fish!
          specialCaughtCount += 1;
          combo += 2;
          comboTimer = 4.0;
          runFish += 10;
          score += 150 * getComboMultiplier();
          addAurora(35);
          pippin.happyTimer = 1.1;
          triggerShake(4.5, 0.18);
          window.cozyAudio.playSpecialFish();
          addFloatingText(col.x, col.y - 20, "💎 SPECIAL FISH! +10 🐟", "#ff9ff3", 1.3);
          spawnParticles(col.x, col.y, 28, {
            colors: ["#ff77d9", "#7ef9ff", "#ffe570", "#c78dff", "#ffffff"],
            minSpeed: 70,
            maxSpeed: 280,
            minAngle: 0,
            maxAngle: Math.PI * 2,
            life: 0.75,
            size: 5.5,
            gravity: 110
          });
        } else {
          // Blue fish = 1, Yellow fish = 5
          const isGold = col.type === "goldfish";
          const fishVal = isGold ? 5 : 1;
          combo += 1;
          comboTimer = 3.2;
          score += (isGold ? 50 : 10) * getComboMultiplier();
          runFish += fishVal;
          addAurora(isGold ? 11 : 3);
          pippin.happyTimer = isGold ? 0.6 : 0.25;
          window.cozyAudio.playFish(combo, isGold);

          addFloatingText(
            col.x,
            col.y - 16,
            isGold ? "⭐ +5 🐟" : "+1 🐟",
            isGold ? "#ffe066" : "#dff7ff",
            isGold ? 1.12 : 0.92
          );
          spawnParticles(col.x, col.y, isGold ? 18 : 8, {
            colors: isGold ? ["#ffe066", "#fff6b8", "#ff9e5e"] : ["#ffffff", "#9be7ff", "#65c8ff"],
            minSpeed: 50,
            maxSpeed: 190,
            minAngle: 0,
            maxAngle: Math.PI * 2,
            life: 0.45,
            size: isGold ? 4.8 : 3.5,
            gravity: 180
          });
        }
      }
    }

    // Check Level Victory Condition!
    if (currentLevel) {
      const wonByFish = currentLevel.goalType === "fish" && runFish >= currentLevel.goalTarget;
      const wonByTime = currentLevel.goalType === "time" && runElapsed >= currentLevel.goalTarget;
      if (wonByFish || wonByTime) {
        syncHud();
        triggerLevelWin();
        return;
      }
    }

    // Particles & Floating Texts
    for (const pt of particles) {
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vy += pt.gravity * dt;
      pt.life -= dt;
    }
    for (const ft of floatingTexts) {
      ft.y += ft.vy * dt;
      ft.life -= dt;
    }

    obstacles = obstacles.filter((o) => o.x > -140 && !o.smashed);
    collectibles = collectibles.filter((c) => c.x > -90 && !c.collected);
    platforms = platforms.filter((p) => p.x + p.w > -80);
    particles = particles.filter((pt) => pt.life > 0);
    floatingTexts = floatingTexts.filter((ft) => ft.life > 0);

    syncHud();
  }

  function updateBlink(dt) {
    pippin.blinkTimer -= dt;
    if (pippin.blinkTimer <= 0) {
      if (!pippin.blinking) {
        pippin.blinking = true;
        pippin.blinkTimer = 0.12;
      } else {
        pippin.blinking = false;
        pippin.blinkTimer = randRange(2.2, 4.4);
      }
    }
  }

  function updateScarf(dt, flowSpeed) {
    const neckX = pippin.sliding ? pippin.x + 2 : pippin.x - 4;
    const neckY = pippin.sliding ? pippin.y - 22 : pippin.y - 34;

    pippin.scarfNodes[0].x = neckX;
    pippin.scarfNodes[0].y = neckY;

    for (let i = 1; i < pippin.scarfNodes.length; i++) {
      const prev = pippin.scarfNodes[i - 1];
      const curr = pippin.scarfNodes[i];
      const flutter = Math.sin(worldTime * 15 - i * 0.9) * (2.2 + i * 0.5);
      const targetX = prev.x - clamp(flowSpeed * 0.028, 7, 13);
      const targetY = prev.y + flutter * 0.35 + pippin.vy * 0.008;
      curr.x = lerp(curr.x, targetX, clamp(dt * 24, 0, 1));
      curr.y = lerp(curr.y, targetY, clamp(dt * 18, 0, 1));
    }
  }

  function rectsOverlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  // =========================================================================
  // RENDERING
  // =========================================================================

  function getSkyBlend() {
    const auroraBoost = auroraTimer > 0 ? 0.85 : 0;
    if (currentLevel) {
      const p = SKY_PALETTES[currentLevel.paletteIndex % SKY_PALETTES.length];
      return {
        top: `rgb(${p.top.join(",")})`,
        mid: `rgb(${p.mid.join(",")})`,
        bot: `rgb(${p.bot.join(",")})`,
        starAlpha: clamp(p.starAlpha + auroraBoost * 0.45, 0, 1),
        auroraAlpha: clamp(p.auroraAlpha + auroraBoost, 0, 1)
      };
    }

    const cyclePos = (distance / 3200 + (mode === "title" ? 0.12 : 0)) % SKY_PALETTES.length;
    const i1 = Math.floor(cyclePos);
    const i2 = (i1 + 1) % SKY_PALETTES.length;
    const t = cyclePos - i1;
    const p1 = SKY_PALETTES[i1];
    const p2 = SKY_PALETTES[i2];
    return {
      top: lerpColor(p1.top, p2.top, t),
      mid: lerpColor(p1.mid, p2.mid, t),
      bot: lerpColor(p1.bot, p2.bot, t),
      starAlpha: clamp(lerp(p1.starAlpha, p2.starAlpha, t) + auroraBoost * 0.45, 0, 1),
      auroraAlpha: clamp(lerp(p1.auroraAlpha, p2.auroraAlpha, t) + auroraBoost, 0, 1)
    };
  }

  function drawSkyAndScenery() {
    const sky = getSkyBlend();
    const grad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
    grad.addColorStop(0, sky.top);
    grad.addColorStop(0.55, sky.mid);
    grad.addColorStop(1, sky.bot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, VIRTUAL_W, VIRTUAL_H);

    if (sky.starAlpha > 0.02) {
      for (const s of stars) {
        const tw = 0.45 + 0.55 * Math.sin(worldTime * s.twinkleSpeed + s.phase);
        ctx.fillStyle = `rgba(255, 253, 232, ${sky.starAlpha * tw})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (sky.auroraAlpha > 0.03) {
      ctx.save();
      ctx.globalAlpha = sky.auroraAlpha * 0.52;
      for (let band = 0; band < 3; band++) {
        const yBase = 72 + band * 34;
        const aurGrad = ctx.createLinearGradient(0, yBase - 45, 0, yBase + 65);
        if (band === 0) {
          aurGrad.addColorStop(0, "rgba(94, 242, 200, 0)");
          aurGrad.addColorStop(0.5, "rgba(94, 242, 200, 0.85)");
          aurGrad.addColorStop(1, "rgba(94, 242, 200, 0)");
        } else if (band === 1) {
          aurGrad.addColorStop(0, "rgba(130, 195, 255, 0)");
          aurGrad.addColorStop(0.5, "rgba(130, 195, 255, 0.8)");
          aurGrad.addColorStop(1, "rgba(196, 130, 255, 0)");
        } else {
          aurGrad.addColorStop(0, "rgba(255, 148, 200, 0)");
          aurGrad.addColorStop(0.5, "rgba(205, 142, 255, 0.7)");
          aurGrad.addColorStop(1, "rgba(255, 148, 200, 0)");
        }
        ctx.fillStyle = aurGrad;
        ctx.beginPath();
        ctx.moveTo(0, yBase + 60);
        for (let x = 0; x <= VIRTUAL_W; x += 40) {
          const wave = Math.sin(x * 0.008 + worldTime * (1.1 + band * 0.3) + band * 2) * 26;
          ctx.lineTo(x, yBase + wave);
        }
        ctx.lineTo(VIRTUAL_W, yBase + 75);
        ctx.lineTo(0, yBase + 75);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // Sun / Moon
    ctx.save();
    const orbX = 770;
    const orbY = 102;
    const glow = ctx.createRadialGradient(orbX, orbY, 10, orbX, orbY, 85);
    glow.addColorStop(0, "rgba(255, 252, 232, 0.92)");
    glow.addColorStop(0.45, "rgba(255, 245, 210, 0.25)");
    glow.addColorStop(1, "rgba(255, 245, 210, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(orbX, orbY, 85, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fffbe8";
    ctx.beginPath();
    ctx.arc(orbX, orbY, 27, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    for (const c of clouds) drawCloud(c.x, c.y, c.scale);

    // Distant mountains
    const farOffset = (distance * 0.06) % 480;
    ctx.fillStyle = "rgba(138, 178, 216, 0.55)";
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    for (let x = -480; x <= VIRTUAL_W + 480; x += 240) {
      const mx = x - farOffset;
      ctx.lineTo(mx + 120, 215);
      ctx.lineTo(mx + 240, GROUND_Y);
    }
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "rgba(255, 255, 255, 0.62)";
    for (let x = -480; x <= VIRTUAL_W + 480; x += 240) {
      const mx = x - farOffset;
      ctx.beginPath();
      ctx.moveTo(mx + 120, 215);
      ctx.lineTo(mx + 86, 280);
      ctx.lineTo(mx + 106, 272);
      ctx.lineTo(mx + 120, 285);
      ctx.lineTo(mx + 136, 271);
      ctx.lineTo(mx + 154, 280);
      ctx.closePath();
      ctx.fill();
    }

    // Rolling snow hills
    const midOffset = (distance * 0.14) % 480;
    ctx.fillStyle = "#d9f0ff";
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    for (let x = -480; x <= VIRTUAL_W + 480; x += 240) {
      const hx = x - midOffset;
      ctx.quadraticCurveTo(hx + 120, 320, hx + 240, GROUND_Y - 12);
    }
    ctx.lineTo(VIRTUAL_W, GROUND_Y);
    ctx.closePath();
    ctx.fill();

    for (const ig of igloos) drawIgloo(ig.x, GROUND_Y - 14, ig.scale);
    for (const p of pines) drawPineTree(p.x, GROUND_Y - 4, p.scale);

    // Foreground ground
    const snowGrad = ctx.createLinearGradient(0, GROUND_Y - 8, 0, VIRTUAL_H);
    snowGrad.addColorStop(0, "#ffffff");
    snowGrad.addColorStop(0.28, "#ecf8ff");
    snowGrad.addColorStop(1, "#cbe8fb");
    ctx.fillStyle = snowGrad;
    ctx.fillRect(0, GROUND_Y - 2, VIRTUAL_W, VIRTUAL_H - GROUND_Y + 4);

    ctx.strokeStyle = "#b7ddf7";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    ctx.lineTo(VIRTUAL_W, GROUND_Y);
    ctx.stroke();

    const groundOff = distance % 120;
    ctx.fillStyle = "rgba(182, 220, 246, 0.55)";
    for (let x = -120; x < VIRTUAL_W + 120; x += 120) {
      ctx.beginPath();
      ctx.ellipse(x - groundOff + 50, GROUND_Y + 26, 36, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x - groundOff + 96, GROUND_Y + 56, 26, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawCloud(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.arc(28, -8, 32, 0, Math.PI * 2);
    ctx.arc(62, -2, 24, 0, Math.PI * 2);
    ctx.arc(30, 10, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawPineTree(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = "#8a6852";
    ctx.fillRect(-5, -18, 10, 20);
    const tiers = [
      { y: -16, w: 28, h: 32 },
      { y: -38, w: 23, h: 28 },
      { y: -58, w: 17, h: 24 }
    ];
    for (const t of tiers) {
      ctx.fillStyle = "#5aa897";
      ctx.beginPath();
      ctx.moveTo(0, t.y - t.h);
      ctx.lineTo(-t.w, t.y);
      ctx.lineTo(t.w, t.y);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#f4fbff";
      ctx.beginPath();
      ctx.moveTo(0, t.y - t.h);
      ctx.lineTo(-t.w * 0.48, t.y - t.h * 0.45);
      ctx.lineTo(0, t.y - t.h * 0.55);
      ctx.lineTo(t.w * 0.48, t.y - t.h * 0.45);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawIgloo(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    const puffPhase = (worldTime * 0.8 + x * 0.01) % 1;
    ctx.fillStyle = `rgba(255, 255, 255, ${0.5 * (1 - puffPhase)})`;
    ctx.beginPath();
    ctx.arc(16 + puffPhase * 12, -52 - puffPhase * 34, 7 + puffPhase * 9, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#eff8ff";
    ctx.strokeStyle = "#b8dbf4";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 44, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#ffcf70";
    ctx.beginPath();
    ctx.arc(18, 0, 15, Math.PI, 0);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#d5eaf9";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(18, 0, 17, Math.PI, 0);
    ctx.stroke();
    ctx.restore();
  }

  function drawPlatforms() {
    for (const plat of platforms) {
      ctx.save();
      ctx.fillStyle = "#8fd4f8";
      ctx.beginPath();
      ctx.roundRect(plat.x, plat.y + 4, plat.w, plat.h, 11);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.roundRect(plat.x - 2, plat.y, plat.w + 4, 13, 8);
      ctx.fill();
      ctx.fillStyle = "#bce8ff";
      for (let ix = plat.x + 16; ix < plat.x + plat.w - 16; ix += 28) {
        ctx.beginPath();
        ctx.moveTo(ix - 5, plat.y + plat.h + 2);
        ctx.lineTo(ix + 5, plat.y + plat.h + 2);
        ctx.lineTo(ix, plat.y + plat.h + 12);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawObstacles() {
    for (const obs of obstacles) {
      if (obs.smashed) continue;
      if (obs.type === "snowdrift") drawSnowdrift(obs);
      else if (obs.type === "snowman") drawSnowman(obs);
      else if (obs.type === "icecrack") drawIceCrack(obs);
      else if (obs.type === "owl") drawOwl(obs);
      else if (obs.type === "seal") drawSeal(obs);
      else if (obs.type === "snowball") drawSnowball(obs);
      else if (obs.type === "polarbear") drawPolarBear(obs);
      else if (obs.type === "icicle") drawIcicle(obs);
    }
  }

  function drawIcicle(obs) {
    ctx.save();
    const wobble = !obs.falling && !obs.stuck ? Math.sin(worldTime * 42) * 3 : 0;
    ctx.translate(obs.x + wobble, obs.y);

    // Warning laser-frost beam before drop so player has fair reaction time!
    if (!obs.stuck && obs.y < GROUND_Y - 40) {
      ctx.strokeStyle = "rgba(130, 232, 255, 0.45)";
      ctx.setLineDash([6, 6]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, GROUND_Y - obs.y);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Translucent crystal icicle spear
    const grad = ctx.createLinearGradient(0, -obs.h, 0, 0);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.5, "#9ce6ff");
    grad.addColorStop(1, "#3ba9f0");
    ctx.fillStyle = grad;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-14, -obs.h);
    ctx.lineTo(14, -obs.h);
    ctx.lineTo(6, -obs.h * 0.45);
    ctx.lineTo(0, 0);
    ctx.lineTo(-6, -obs.h * 0.45);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawSnowball(obs) {
    ctx.save();
    ctx.translate(obs.x, obs.y);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.7)";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(16, -7);
    ctx.lineTo(42, -9);
    ctx.moveTo(18, 4);
    ctx.lineTo(38, 6);
    ctx.stroke();

    ctx.rotate(obs.rot);
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#8bc8f0";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(0, 0, obs.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#d5f0ff";
    ctx.beginPath();
    ctx.arc(-5, -5, 5, 0, Math.PI * 2);
    ctx.arc(6, 4, 4, 0, Math.PI * 2);
    ctx.arc(-3, 7, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawPolarBear(obs) {
    ctx.save();
    ctx.translate(obs.x, obs.y);
    const step = Math.sin(obs.walkPhase);
    const bob = Math.abs(step) * 3;

    ctx.fillStyle = "rgba(105, 148, 188, 0.34)";
    ctx.beginPath();
    ctx.ellipse(0, 3, 52, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(0, -bob);

    ctx.fillStyle = "#e1f0fa";
    ctx.strokeStyle = "#9dbdd6";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(-34 + step * 5, -24, 18, 26, 8);
    ctx.roundRect(14 - step * 5, -24, 18, 26, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.ellipse(2, -38, 44, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(46, -42, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(-24 - step * 6, -22, 19, 24, 8);
    ctx.roundRect(22 + step * 6, -22, 19, 24, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#48b2f5";
    ctx.beginPath();
    ctx.roundRect(-32, -52, 16, 28, 7);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(-34, -50, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(-26, -68, 7, 0, Math.PI * 2);
    ctx.arc(-42, -66, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#eef7fd";
    ctx.beginPath();
    ctx.ellipse(-48, -46, 11, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#223247";
    ctx.beginPath();
    ctx.ellipse(-56, -48, 4.2, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(-41, -54, 2.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#54728f";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-45, -59);
    ctx.lineTo(-37, -57);
    ctx.stroke();

    const breath = (worldTime * 1.8 + obs.x * 0.01) % 1;
    ctx.fillStyle = `rgba(220, 245, 255, ${(1 - breath) * 0.7})`;
    ctx.beginPath();
    ctx.arc(-62 - breath * 16, -45 - breath * 8, 4 + breath * 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawSnowdrift(obs) {
    ctx.save();
    ctx.translate(obs.x, obs.y);
    ctx.fillStyle = "rgba(130, 176, 214, 0.35)";
    ctx.beginPath();
    ctx.ellipse(0, 2, 36, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#f2fbff";
    ctx.strokeStyle = "#9cd2f5";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-34, 0);
    ctx.quadraticCurveTo(-24, -48, 0, -45);
    ctx.quadraticCurveTo(26, -42, 34, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#62c7ff";
    ctx.beginPath();
    ctx.moveTo(4, -22);
    ctx.lineTo(15, -31);
    ctx.lineTo(16, -18);
    ctx.closePath();
    ctx.fill();

    const sp = 0.6 + 0.4 * Math.sin(worldTime * 8);
    ctx.fillStyle = `rgba(255, 224, 102, ${sp})`;
    drawStar(ctx, -10, -28, 5, 6, 2.5);
    ctx.restore();
  }

  function drawSnowman(obs) {
    ctx.save();
    ctx.translate(obs.x, obs.y);
    ctx.rotate(Math.sin(worldTime * 4 + obs.x * 0.02) * 0.04);

    ctx.fillStyle = "rgba(120, 165, 206, 0.35)";
    ctx.beginPath();
    ctx.ellipse(0, 2, 24, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#b7daf2";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, -18, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -45, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#4cb5f5";
    ctx.beginPath();
    ctx.roundRect(-12, -35, 24, 6, 3);
    ctx.fill();

    ctx.fillStyle = "#263850";
    ctx.beginPath();
    ctx.arc(-5, -47, 2.1, 0, Math.PI * 2);
    ctx.arc(4, -47, 2.1, 0, Math.PI * 2);
    ctx.arc(0, -21, 2.2, 0, Math.PI * 2);
    ctx.arc(0, -13, 2.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ff8533";
    ctx.beginPath();
    ctx.moveTo(0, -44);
    ctx.lineTo(-11, -41);
    ctx.lineTo(0, -39);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#2c3d55";
    ctx.fillRect(-11, -60, 22, 4);
    ctx.fillRect(-7, -72, 14, 12);
    ctx.fillStyle = "#ff6b81";
    ctx.fillRect(-7, -63, 14, 3);
    ctx.restore();
  }

  function drawIceCrack(obs) {
    ctx.save();
    ctx.translate(obs.x, obs.y);
    ctx.fillStyle = "#48a6e8";
    ctx.beginPath();
    ctx.ellipse(0, 3, obs.w * 0.5, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1c67a8";
    ctx.beginPath();
    ctx.ellipse(0, 4, obs.w * 0.38, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#c9ecff";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(0, 3, obs.w * 0.5, 11, 0, 0, Math.PI * 2);
    ctx.stroke();
    const dropY = -6 - Math.abs(Math.sin(worldTime * 5 + obs.x)) * 10;
    ctx.fillStyle = "#8ce0ff";
    ctx.beginPath();
    ctx.arc(0, dropY, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawOwl(obs) {
    ctx.save();
    ctx.translate(obs.x, obs.y);
    const flap = Math.sin(obs.wingPhase) * 14;

    ctx.fillStyle = "#e8f4fc";
    ctx.strokeStyle = "#95b8d4";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(10, -2 + flap * 0.45, 22, 10, 0.35 + flap * 0.03, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.ellipse(0, 0, 24, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#dfeffa";
    ctx.beginPath();
    ctx.moveTo(-14, -12);
    ctx.lineTo(-19, -22);
    ctx.lineTo(-7, -15);
    ctx.fill();

    ctx.fillStyle = "#ffcf56";
    ctx.beginPath();
    ctx.arc(-12, -3, 6.2, 0, Math.PI * 2);
    ctx.arc(-2, -3, 6.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#1f2e42";
    ctx.beginPath();
    ctx.arc(-13, -3, 3.3, 0, Math.PI * 2);
    ctx.arc(-3, -3, 3.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(-14, -4.5, 1.3, 0, Math.PI * 2);
    ctx.arc(-4, -4.5, 1.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ff9933";
    ctx.beginPath();
    ctx.moveTo(-10, 2);
    ctx.lineTo(-5, 2);
    ctx.lineTo(-7.5, 7);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawSeal(obs) {
    ctx.save();
    ctx.translate(obs.x, obs.y);
    ctx.scale(1 + obs.squish * 0.4, 1 - obs.squish * 0.45);

    ctx.fillStyle = "rgba(116, 160, 198, 0.32)";
    ctx.beginPath();
    ctx.ellipse(0, 2, 46, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#95b2c9";
    ctx.beginPath();
    ctx.ellipse(39, -12, 13, 8, -0.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#b7cde0";
    ctx.strokeStyle = "#87a4bd";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, -18, 40, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#e3f0fa";
    ctx.beginPath();
    ctx.ellipse(2, -14, 24, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#b7cde0";
    ctx.beginPath();
    ctx.arc(-28, -26, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "rgba(255, 138, 170, 0.65)";
    ctx.beginPath();
    ctx.ellipse(-26, -21, 5, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#2b3e54";
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    if (obs.happyTimer > 0) {
      ctx.beginPath();
      ctx.arc(-33, -27, 3.5, Math.PI, 0);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(-33, -27, 3.5, 0, Math.PI);
      ctx.stroke();
      const zFloat = (worldTime * 1.4) % 1;
      ctx.fillStyle = `rgba(110, 150, 195, ${1 - zFloat})`;
      ctx.font = "bold 12px sans-serif";
      ctx.fillText("z", -38 - zFloat * 6, -45 - zFloat * 16);
    }

    ctx.fillStyle = "#2b3e54";
    ctx.beginPath();
    ctx.ellipse(-41, -24, 3.2, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#95b2c9";
    ctx.beginPath();
    ctx.ellipse(-10, -5, 10, 5, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Collectibles (Blue=1, Yellow=5, Special Rainbow=10, Cocoa)
  function drawCollectibles() {
    for (const col of collectibles) {
      if (col.collected) continue;
      const bob = Math.sin(col.phase) * (col.type === "specialfish" ? 8 : 5);
      ctx.save();
      ctx.translate(col.x, col.y + bob);

      if (col.type.startsWith("powerup_")) {
        const pulse = 1 + Math.sin(worldTime * 7) * 0.1;
        ctx.scale(pulse, pulse);
        const cfg =
          col.type === "powerup_shield"
            ? { ring: "#5ce6ff", bg: "rgba(92, 230, 255, 0.32)", icon: "🛡️" }
            : col.type === "powerup_magnet"
              ? { ring: "#ff7ba9", bg: "rgba(255, 123, 169, 0.32)", icon: "🧲" }
              : { ring: "#ffe066", bg: "rgba(255, 224, 102, 0.34)", icon: "🪽" };

        ctx.fillStyle = cfg.bg;
        ctx.beginPath();
        ctx.arc(0, 0, 28, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
        ctx.strokeStyle = cfg.ring;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.arc(0, 0, 19, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.font = "20px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(cfg.icon, 0, 1);

        ctx.fillStyle = "#ffffff";
        drawStar(ctx, 18, -16, 4, 5, 2);
      } else if (col.type === "cocoa") {
        ctx.fillStyle = "rgba(255, 200, 140, 0.32)";
        ctx.beginPath();
        ctx.arc(0, 0, 24, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-5, -14);
        ctx.quadraticCurveTo(-9, -22, -4, -27);
        ctx.moveTo(4, -14);
        ctx.quadraticCurveTo(8, -22, 3, -27);
        ctx.stroke();

        ctx.strokeStyle = "#f26a82";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(12, 1, 6, -Math.PI * 0.5, Math.PI * 0.5);
        ctx.stroke();

        ctx.fillStyle = "#ff7c94";
        ctx.beginPath();
        ctx.roundRect(-12, -10, 24, 22, 6);
        ctx.fill();

        ctx.fillStyle = "#7a4932";
        ctx.beginPath();
        ctx.ellipse(0, -10, 11, 4, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(-4, -11, 3.2, 0, Math.PI * 2);
        ctx.arc(3, -10.5, 3, 0, Math.PI * 2);
        ctx.fill();
      } else if (col.type === "specialfish") {
        // SPECIAL RAINBOW CRYSTAL FISH (Worth 10 Fish!)
        const pulse = 1 + Math.sin(worldTime * 8) * 0.1;
        ctx.scale(pulse, pulse);

        const halo = ctx.createRadialGradient(0, 0, 6, 0, 0, 34);
        halo.addColorStop(0, "rgba(255, 160, 245, 0.72)");
        halo.addColorStop(0.55, "rgba(120, 232, 255, 0.35)");
        halo.addColorStop(1, "rgba(255, 160, 245, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(0, 0, 34, 0, Math.PI * 2);
        ctx.fill();

        // Iridescent gradient body
        const grad = ctx.createLinearGradient(-18, -12, 18, 12);
        grad.addColorStop(0, "#ff6fd8");
        grad.addColorStop(0.5, "#9b7dff");
        grad.addColorStop(1, "#4ff2ff");
        ctx.fillStyle = grad;
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2.4;

        // Fancy tail fin
        ctx.beginPath();
        ctx.moveTo(13, 0);
        ctx.lineTo(25, -11);
        ctx.lineTo(21, 0);
        ctx.lineTo(25, 11);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Body
        ctx.beginPath();
        ctx.ellipse(-2, 0, 18, 12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Tiny royal crown on the Special Fish!
        ctx.fillStyle = "#ffe047";
        ctx.beginPath();
        ctx.moveTo(-8, -11);
        ctx.lineTo(-10, -19);
        ctx.lineTo(-4, -14);
        ctx.lineTo(0, -21);
        ctx.lineTo(4, -14);
        ctx.lineTo(8, -18);
        ctx.lineTo(6, -11);
        ctx.closePath();
        ctx.fill();

        // Sparkly eye + "10" shimmer
        ctx.fillStyle = "#22173a";
        ctx.beginPath();
        ctx.arc(-10, -2, 2.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(-11, -3, 1.1, 0, Math.PI * 2);
        ctx.fill();

        // Orbiting sparkles
        const ang = worldTime * 4;
        ctx.fillStyle = "#fff8b0";
        drawStar(ctx, Math.cos(ang) * 24, Math.sin(ang) * 18, 4, 5.5, 2.2);
        ctx.fillStyle = "#a3f7ff";
        drawStar(ctx, Math.cos(ang + Math.PI) * 24, Math.sin(ang + Math.PI) * 18, 4, 4.5, 1.8);
      } else {
        const isGold = col.type === "goldfish";
        ctx.fillStyle = isGold ? "rgba(255, 222, 95, 0.34)" : "rgba(130, 224, 255, 0.28)";
        ctx.beginPath();
        ctx.arc(0, 0, isGold ? 22 : 17, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isGold ? "#ffca3a" : "#67c8ff";
        ctx.strokeStyle = isGold ? "#d98b00" : "#2d89c8";
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.moveTo(10, 0);
        ctx.lineTo(19, -8);
        ctx.lineTo(17, 0);
        ctx.lineTo(19, 8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(-2, 0, isGold ? 14 : 12, isGold ? 9 : 7.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isGold ? "#fff4b8" : "#d6f3ff";
        ctx.beginPath();
        ctx.ellipse(-3, 2, 7, 3.5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#1e324a";
        ctx.beginPath();
        ctx.arc(-8, -1.5, 2.1, 0, Math.PI * 2);
        ctx.fill();

        if (isGold) {
          ctx.fillStyle = "#ffffff";
          drawStar(ctx, -14, -12, 4, 5, 2);
        }
      }
      ctx.restore();
    }
  }

  // Pippin Renderer
  function drawPippinOn(targetCtx, opts) {
    const {
      x,
      y,
      sliding = false,
      scaleX = 1,
      scaleY = 1,
      waddlePhase = 0,
      blinking = false,
      happy = false,
      bonked = false,
      invuln = false,
      aurora = false,
      hasShield = false,
      magnet = false,
      wings = false,
      hatId = save.equippedHat,
      scarfId = save.equippedScarf,
      scarfNodes = null
    } = opts;

    if (invuln && Math.floor(worldTime * 18) % 2 === 0) return;

    const scarfData = SCARVES.find((s) => s.id === scarfId);

    if (scarfData && scarfData.colors && scarfNodes && scarfNodes.length > 1) {
      targetCtx.save();
      targetCtx.lineCap = "round";
      targetCtx.lineJoin = "round";
      for (let i = 0; i < scarfNodes.length - 1; i++) {
        const a = scarfNodes[i];
        const b = scarfNodes[i + 1];
        targetCtx.strokeStyle = scarfData.colors[i % scarfData.colors.length];
        targetCtx.lineWidth = Math.max(5, 11 - i * 1.1);
        targetCtx.beginPath();
        targetCtx.moveTo(a.x, a.y);
        targetCtx.lineTo(b.x, b.y);
        targetCtx.stroke();
      }
      targetCtx.restore();
    }

    targetCtx.save();
    targetCtx.translate(x, y);

    if (aurora) {
      const auraGrad = targetCtx.createRadialGradient(0, -26, 6, 0, -26, 52);
      auraGrad.addColorStop(0, "rgba(110, 255, 224, 0.55)");
      auraGrad.addColorStop(0.55, "rgba(195, 140, 255, 0.25)");
      auraGrad.addColorStop(1, "rgba(255, 150, 200, 0)");
      targetCtx.fillStyle = auraGrad;
      targetCtx.beginPath();
      targetCtx.arc(0, -26, 52, 0, Math.PI * 2);
      targetCtx.fill();
    }

    if (magnet) {
      const r1 = 36 + ((worldTime * 45) % 28);
      targetCtx.strokeStyle = `rgba(255, 128, 178, ${1 - (r1 - 36) / 28})`;
      targetCtx.lineWidth = 2.5;
      targetCtx.beginPath();
      targetCtx.arc(0, -26, r1, 0, Math.PI * 2);
      targetCtx.stroke();
    }

    if (wings) {
      const flap = Math.sin(worldTime * 22) * 0.55;
      targetCtx.save();
      targetCtx.translate(sliding ? -12 : -18, sliding ? -24 : -34);
      targetCtx.rotate(-0.35 + flap);
      targetCtx.fillStyle = "rgba(255, 253, 232, 0.94)";
      targetCtx.strokeStyle = "#ffe066";
      targetCtx.lineWidth = 2;
      targetCtx.beginPath();
      targetCtx.ellipse(-10, -4, 17, 8, -0.3, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.stroke();
      targetCtx.restore();
    }

    targetCtx.fillStyle = "rgba(86, 134, 178, 0.28)";
    targetCtx.beginPath();
    targetCtx.ellipse(0, 2, sliding ? 32 : 23, 6, 0, 0, Math.PI * 2);
    targetCtx.fill();

    targetCtx.scale(scaleX, scaleY);

    if (sliding) {
      targetCtx.translate(0, -16);
      const kick = Math.sin(waddlePhase * 1.8) * 4;
      targetCtx.fillStyle = "#ff9a3c";
      targetCtx.beginPath();
      targetCtx.ellipse(-28, 4 + kick * 0.5, 9, 5, -0.4, 0, Math.PI * 2);
      targetCtx.fill();

      targetCtx.fillStyle = "#263b57";
      targetCtx.beginPath();
      targetCtx.ellipse(-2, -1, 29, 17, -0.06, 0, Math.PI * 2);
      targetCtx.fill();

      targetCtx.fillStyle = "#fffaf0";
      targetCtx.beginPath();
      targetCtx.ellipse(2, 4, 23, 11, -0.04, 0, Math.PI * 2);
      targetCtx.fill();

      targetCtx.fillStyle = "#1c2d45";
      targetCtx.beginPath();
      targetCtx.ellipse(-10, -4, 14, 6.5, -0.35 + Math.sin(waddlePhase) * 0.1, 0, Math.PI * 2);
      targetCtx.fill();

      targetCtx.fillStyle = "#263b57";
      targetCtx.beginPath();
      targetCtx.arc(20, -9, 15, 0, Math.PI * 2);
      targetCtx.fill();

      targetCtx.fillStyle = "#fffaf0";
      targetCtx.beginPath();
      targetCtx.arc(24, -7, 10, 0, Math.PI * 2);
      targetCtx.fill();

      if (scarfData && scarfData.colors) {
        targetCtx.fillStyle = scarfData.colors[0];
        targetCtx.beginPath();
        targetCtx.roundRect(4, -14, 12, 22, 6);
        targetCtx.fill();
      }

      targetCtx.fillStyle = "rgba(255, 130, 162, 0.65)";
      targetCtx.beginPath();
      targetCtx.ellipse(23, -3, 4.5, 2.8, 0, 0, Math.PI * 2);
      targetCtx.fill();

      targetCtx.strokeStyle = "#1b2838";
      targetCtx.lineWidth = 2.4;
      targetCtx.lineCap = "round";
      targetCtx.beginPath();
      targetCtx.arc(25, -9, 3.8, Math.PI * 1.08, Math.PI * 1.92);
      targetCtx.stroke();

      targetCtx.fillStyle = "#ff9a3c";
      targetCtx.beginPath();
      targetCtx.moveTo(32, -8);
      targetCtx.lineTo(42, -5);
      targetCtx.lineTo(32, -2);
      targetCtx.closePath();
      targetCtx.fill();

      drawHat(targetCtx, hatId, 18, -22, 0.15, true);
    } else {
      const waddleTilt = Math.sin(waddlePhase) * 0.09;
      const waddleBob = Math.abs(Math.sin(waddlePhase)) * 3.5;
      targetCtx.translate(0, -waddleBob);
      targetCtx.rotate(waddleTilt);

      const f1 = Math.sin(waddlePhase) * 6;
      const f2 = Math.sin(waddlePhase + Math.PI) * 6;
      targetCtx.fillStyle = "#ff9a3c";
      targetCtx.beginPath();
      targetCtx.ellipse(-8 + f1 * 0.4, -2 + Math.min(0, f1 * 0.5), 8.5, 4.5, 0, 0, Math.PI * 2);
      targetCtx.ellipse(10 + f2 * 0.4, -2 + Math.min(0, f2 * 0.5), 8.5, 4.5, 0, 0, Math.PI * 2);
      targetCtx.fill();

      targetCtx.fillStyle = "#263b57";
      targetCtx.beginPath();
      targetCtx.ellipse(0, -29, 23, 27, 0, 0, Math.PI * 2);
      targetCtx.fill();

      targetCtx.fillStyle = "#fffaf0";
      targetCtx.beginPath();
      targetCtx.ellipse(5, -24, 16, 20, 0.05, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.beginPath();
      targetCtx.arc(8, -42, 11, 0, Math.PI * 2);
      targetCtx.fill();

      const wingAngle = -0.35 + Math.sin(waddlePhase * 1.4) * 0.35;
      targetCtx.save();
      targetCtx.translate(-10, -29);
      targetCtx.rotate(wingAngle);
      targetCtx.fillStyle = "#1c2d45";
      targetCtx.beginPath();
      targetCtx.ellipse(-5, 6, 7.5, 14, 0.3, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.restore();

      if (scarfData && scarfData.colors) {
        targetCtx.fillStyle = scarfData.colors[0];
        targetCtx.beginPath();
        targetCtx.roundRect(-17, -37, 36, 9, 5);
        targetCtx.fill();
        if (scarfData.colors.length > 1) {
          targetCtx.fillStyle = scarfData.colors[1];
          targetCtx.fillRect(-6, -37, 6, 9);
          targetCtx.fillRect(6, -37, 6, 9);
        }
      }

      targetCtx.fillStyle = "rgba(255, 130, 162, 0.65)";
      targetCtx.beginPath();
      targetCtx.ellipse(6, -38, 4.8, 3, 0, 0, Math.PI * 2);
      targetCtx.fill();

      if (bonked) {
        targetCtx.strokeStyle = "#1b2838";
        targetCtx.lineWidth = 2.4;
        targetCtx.beginPath();
        targetCtx.moveTo(7, -47);
        targetCtx.lineTo(13, -43);
        targetCtx.lineTo(7, -39);
        targetCtx.stroke();
      } else if (happy) {
        targetCtx.strokeStyle = "#1b2838";
        targetCtx.lineWidth = 2.4;
        targetCtx.lineCap = "round";
        targetCtx.beginPath();
        targetCtx.arc(10, -43, 4, Math.PI * 1.08, Math.PI * 1.92);
        targetCtx.stroke();
      } else if (blinking) {
        targetCtx.strokeStyle = "#1b2838";
        targetCtx.lineWidth = 2.2;
        targetCtx.lineCap = "round";
        targetCtx.beginPath();
        targetCtx.moveTo(6, -43);
        targetCtx.lineTo(14, -43);
        targetCtx.stroke();
      } else {
        targetCtx.fillStyle = "#182433";
        targetCtx.beginPath();
        targetCtx.arc(10, -44, 4.2, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.fillStyle = "#ffffff";
        targetCtx.beginPath();
        targetCtx.arc(11.4, -45.5, 1.6, 0, Math.PI * 2);
        targetCtx.fill();
      }

      targetCtx.fillStyle = "#ff9a3c";
      targetCtx.beginPath();
      targetCtx.moveTo(16, -44);
      targetCtx.lineTo(27, -41);
      targetCtx.lineTo(16, -37);
      targetCtx.closePath();
      targetCtx.fill();

      drawHat(targetCtx, hatId, 1, -55, 0, false);
    }

    if (hasShield) {
      targetCtx.scale(1 / scaleX, 1 / scaleY);
      const cy = sliding ? -2 : -29;
      targetCtx.fillStyle = "rgba(125, 235, 255, 0.18)";
      targetCtx.strokeStyle = "rgba(130, 240, 255, 0.85)";
      targetCtx.lineWidth = 2.8;
      targetCtx.beginPath();
      targetCtx.arc(2, cy, 42, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.stroke();

      targetCtx.strokeStyle = "rgba(255, 255, 255, 0.8)";
      targetCtx.lineWidth = 2.5;
      targetCtx.beginPath();
      targetCtx.arc(2, cy, 36, -Math.PI * 0.82, -Math.PI * 0.55);
      targetCtx.stroke();
    }

    targetCtx.restore();
  }

  function drawHat(c, hatId, x, y, tilt, isSliding = false) {
    c.save();
    c.translate(x, y);
    c.rotate(tilt);

    if (hatId === "none") {
      c.strokeStyle = "#263b57";
      c.lineWidth = 3;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(0, 2);
      c.quadraticCurveTo(-5, -8, -10, -5);
      c.moveTo(2, 2);
      c.quadraticCurveTo(3, -9, 9, -7);
      c.stroke();
    } else if (hatId === "beanie") {
      c.fillStyle = "#f05468";
      c.beginPath();
      c.arc(0, 3, 16, Math.PI, 0);
      c.closePath();
      c.fill();
      c.fillStyle = "#fff5e6";
      c.beginPath();
      c.roundRect(-18, -1, 36, 8, 4);
      c.fill();
      c.fillStyle = "#ffffff";
      c.beginPath();
      c.arc(0, -14, 6.5, 0, Math.PI * 2);
      c.fill();
    } else if (hatId === "earmuffs") {
      c.strokeStyle = "#ff85b3";
      c.lineWidth = 4.5;
      c.beginPath();
      c.arc(0, 10, 17, Math.PI * 1.05, Math.PI * 1.95);
      c.stroke();
      c.fillStyle = "#ffb8d4";
      c.beginPath();
      c.arc(-16, 12, 7.5, 0, Math.PI * 2);
      c.arc(16, 12, 7.5, 0, Math.PI * 2);
      c.fill();
    } else if (hatId === "crown") {
      c.fillStyle = "#ffca3a";
      c.strokeStyle = "#d99200";
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(-12, 2);
      c.lineTo(-14, -12);
      c.lineTo(-5, -5);
      c.lineTo(0, -15);
      c.lineTo(5, -5);
      c.lineTo(14, -12);
      c.lineTo(12, 2);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = "#ff5c8a";
      c.beginPath();
      c.arc(0, -4, 2.6, 0, Math.PI * 2);
      c.fill();
    } else if (hatId === "duck") {
      c.fillStyle = "#ffe047";
      c.beginPath();
      c.ellipse(0, -2, 12, 7.5, 0, 0, Math.PI * 2);
      c.fill();
      c.beginPath();
      c.arc(7, -10, 7, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#ff8c24";
      c.beginPath();
      c.moveTo(13, -11);
      c.lineTo(19, -9);
      c.lineTo(13, -7);
      c.closePath();
      c.fill();
      c.fillStyle = "#1c2836";
      c.beginPath();
      c.arc(9, -11.5, 1.5, 0, Math.PI * 2);
      c.fill();
    } else if (hatId === "wizard") {
      c.fillStyle = "#5265d6";
      c.beginPath();
      c.ellipse(0, 2, 21, 5.5, 0, 0, Math.PI * 2);
      c.fill();
      c.beginPath();
      c.moveTo(-14, 1);
      c.lineTo(4, -26);
      c.lineTo(14, 1);
      c.closePath();
      c.fill();
      c.fillStyle = "#ffda55";
      c.fillRect(-12, -3, 24, 4);
      drawStar(c, 2, -12, 5, 5, 2.2);
    } else if (hatId === "ribbon") {
      // Level 1 Reward: Frosty Pink/Ice Bow!
      c.fillStyle = "#ff7eb8";
      c.strokeStyle = "#d94f90";
      c.lineWidth = 1.6;
      c.beginPath();
      c.ellipse(-10, -2, 9, 6, -0.3, 0, Math.PI * 2);
      c.ellipse(10, -2, 9, 6, 0.3, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.fillStyle = "#ffd6eb";
      c.beginPath();
      c.arc(0, -1, 4.5, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    } else if (hatId === "shades") {
      // Level 2 Reward: Cool Ice Sunglasses over Pippin's eyes!
      const sy = isSliding ? 12 : 11;
      const sx = isSliding ? 6 : 8;
      c.fillStyle = "#162438";
      c.strokeStyle = "#79e3ff";
      c.lineWidth = 2;
      c.beginPath();
      c.roundRect(sx - 9, sy - 4, 14, 9, 3);
      c.fill();
      c.stroke();
      // Cool diagonal ice glint
      c.strokeStyle = "#ffffff";
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(sx - 5, sy + 2);
      c.lineTo(sx, sy - 2);
      c.stroke();
      // Temple arm
      c.strokeStyle = "#162438";
      c.lineWidth = 2.4;
      c.beginPath();
      c.moveTo(sx - 9, sy - 1);
      c.lineTo(sx - 20, sy - 1);
      c.stroke();
    } else if (hatId === "tophat") {
      // Level 4 Reward: Dapper Penguin Top Hat!
      c.fillStyle = "#1c2638";
      c.beginPath();
      c.ellipse(0, 2, 19, 4.5, 0, 0, Math.PI * 2);
      c.fill();
      c.fillRect(-12, -21, 24, 23);
      c.fillStyle = "#56ccf2";
      c.fillRect(-12, -5, 24, 5);
    } else if (hatId === "unicorn") {
      // Level 6 Reward: Sparkling Ice Unicorn Horn + Ears!
      c.fillStyle = "#ffe6f5";
      c.beginPath();
      c.moveTo(-13, 3);
      c.lineTo(-16, -9);
      c.lineTo(-5, 0);
      c.moveTo(13, 3);
      c.lineTo(16, -9);
      c.lineTo(5, 0);
      c.fill();
      const uGrad = c.createLinearGradient(0, -24, 0, 2);
      uGrad.addColorStop(0, "#7ef9ff");
      uGrad.addColorStop(0.5, "#d494ff");
      uGrad.addColorStop(1, "#ff99cc");
      c.fillStyle = uGrad;
      c.beginPath();
      c.moveTo(-6, 1);
      c.lineTo(2, -26);
      c.lineTo(8, 1);
      c.closePath();
      c.fill();
      c.fillStyle = "#fff8b8";
      drawStar(c, 2, -26, 4, 5.5, 2);
    } else if (hatId === "cowboy") {
      // Level 8 Reward: Winter Cowboy Hat!
      c.fillStyle = "#c98b4b";
      c.strokeStyle = "#8a5624";
      c.lineWidth = 1.6;
      c.beginPath();
      c.ellipse(0, 2, 23, 5.5, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.beginPath();
      c.moveTo(-13, 1);
      c.quadraticCurveTo(-11, -16, -4, -14);
      c.quadraticCurveTo(0, -11, 4, -14);
      c.quadraticCurveTo(11, -16, 13, 1);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = "#e6485c";
      c.fillRect(-12, -3, 24, 4);
    } else if (hatId === "djphones") {
      // Level 10 Reward: Glowing DJ Frost Headphones!
      c.strokeStyle = "#6c5ce7";
      c.lineWidth = 4.5;
      c.beginPath();
      c.arc(0, 10, 18, Math.PI * 1.05, Math.PI * 1.95);
      c.stroke();
      c.fillStyle = "#00e5ff";
      c.strokeStyle = "#6c5ce7";
      c.lineWidth = 2;
      c.beginPath();
      c.roundRect(-21, 5, 9, 14, 4);
      c.roundRect(12, 5, 9, 14, 4);
      c.fill();
      c.stroke();
    } else if (hatId === "pirate") {
      // Level 12 Reward: Cute Ice Pirate Hat!
      c.fillStyle = "#222d3d";
      c.strokeStyle = "#ffd166";
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(-21, 3);
      c.quadraticCurveTo(-12, -17, 0, -14);
      c.quadraticCurveTo(12, -17, 21, 3);
      c.quadraticCurveTo(0, -1, -21, 3);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = "#ffd166";
      drawStar(c, 0, -6, 5, 4.5, 2);
    } else if (hatId === "kitty") {
      // Level 14 Reward: Fluffy Snow Kitty Ears!
      c.strokeStyle = "#ff9ec4";
      c.lineWidth = 3;
      c.beginPath();
      c.arc(0, 8, 16, Math.PI * 1.1, Math.PI * 1.9);
      c.stroke();
      c.fillStyle = "#ffffff";
      c.strokeStyle = "#cfe4f5";
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(-15, 2);
      c.lineTo(-14, -14);
      c.lineTo(-3, -2);
      c.closePath();
      c.moveTo(15, 2);
      c.lineTo(14, -14);
      c.lineTo(3, -2);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = "#ff9ec4";
      c.beginPath();
      c.moveTo(-12, 0);
      c.lineTo(-12, -9);
      c.lineTo(-6, -2);
      c.moveTo(12, 0);
      c.lineTo(12, -9);
      c.lineTo(6, -2);
      c.fill();
    } else if (hatId === "gradcap") {
      // Level 16 Reward: Smart Penguin Cap!
      c.fillStyle = "#24344d";
      c.fillRect(-10, -4, 20, 7);
      c.beginPath();
      c.moveTo(0, -14);
      c.lineTo(22, -6);
      c.lineTo(0, 1);
      c.lineTo(-22, -6);
      c.closePath();
      c.fill();
      c.strokeStyle = "#ffca3a";
      c.lineWidth = 2.2;
      c.beginPath();
      c.moveTo(0, -6);
      c.lineTo(17, -4);
      c.lineTo(19, 8);
      c.stroke();
      c.fillStyle = "#ffca3a";
      c.beginPath();
      c.arc(19, 9, 3, 0, Math.PI * 2);
      c.fill();
    } else if (hatId === "astro") {
      // Level 18 Reward: Translucent Space Astro Helmet!
      const ay = isSliding ? 10 : 12;
      c.fillStyle = "rgba(180, 240, 255, 0.24)";
      c.strokeStyle = "#e6f7ff";
      c.lineWidth = 2.8;
      c.beginPath();
      c.arc(isSliding ? 2 : 3, ay, 21, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.strokeStyle = "rgba(255, 255, 255, 0.85)";
      c.lineWidth = 2.4;
      c.beginPath();
      c.arc(isSliding ? 2 : 3, ay, 16, -Math.PI * 0.8, -Math.PI * 0.48);
      c.stroke();
    } else if (hatId === "emperor") {
      // Level 20 Grand Reward: Glittering Emperor Crown!
      c.fillStyle = "#ffca3a";
      c.strokeStyle = "#c97b00";
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(-15, 3);
      c.lineTo(-18, -14);
      c.lineTo(-8, -6);
      c.lineTo(-4, -18);
      c.lineTo(0, -9);
      c.lineTo(4, -18);
      c.lineTo(8, -6);
      c.lineTo(18, -14);
      c.lineTo(15, 3);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = "#3ec9a7";
      c.beginPath();
      c.arc(-7, -3, 2.5, 0, Math.PI * 2);
      c.arc(7, -3, 2.5, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#ff5c8a";
      c.beginPath();
      c.arc(0, -4, 3.2, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#ffffff";
      drawStar(c, 0, -21, 4, 5, 2);
    }

    c.restore();
  }

  function drawStar(c, cx, cy, spikes, outerR, innerR) {
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;
    c.beginPath();
    c.moveTo(cx, cy - outerR);
    for (let i = 0; i < spikes; i++) {
      c.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
      rot += step;
      c.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
      rot += step;
    }
    c.closePath();
    c.fill();
  }

  function drawParticlesAndPopups() {
    for (const pt of particles) {
      ctx.globalAlpha = clamp(pt.life / pt.maxLife, 0, 1);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
    for (const sf of snowflakes) {
      ctx.beginPath();
      ctx.arc(sf.x, sf.y, sf.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.save();
    ctx.textAlign = "center";
    for (const ft of floatingTexts) {
      ctx.globalAlpha = clamp(ft.life / ft.maxLife, 0, 1);
      ctx.font = `900 ${Math.round(18 * ft.scale)}px "Segoe UI", system-ui, sans-serif`;
      ctx.lineWidth = 4;
      ctx.strokeStyle = "rgba(18, 36, 62, 0.78)";
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.restore();
  }

  function renderPreviewPippin() {
    if (mode !== "wardrobe") return;
    previewCtx.clearRect(0, 0, 108, 108);
    previewCtx.fillStyle = "#ffffff";
    previewCtx.beginPath();
    previewCtx.ellipse(54, 102, 56, 16, 0, 0, Math.PI * 2);
    previewCtx.fill();

    drawPippinOn(previewCtx, {
      x: 52,
      y: 94,
      sliding: false,
      scaleX: 1.05,
      scaleY: 1.05,
      waddlePhase: pippin.waddlePhase,
      blinking: pippin.blinking,
      hatId: save.equippedHat,
      scarfId: save.equippedScarf
    });
  }

  function render() {
    ctx.save();
    if (shakeTime > 0) {
      ctx.translate((Math.random() - 0.5) * shakeMag * 2, (Math.random() - 0.5) * shakeMag * 2);
    }

    drawSkyAndScenery();
    drawPlatforms();
    drawObstacles();
    drawCollectibles();

    drawPippinOn(ctx, {
      x: pippin.x,
      y: pippin.y,
      sliding: pippin.sliding,
      scaleX: pippin.scaleX,
      scaleY: pippin.scaleY,
      waddlePhase: pippin.waddlePhase,
      blinking: pippin.blinking,
      happy: pippin.happyTimer > 0 || auroraTimer > 0,
      bonked: pippin.bonkTimer > 0,
      invuln: pippin.invulnTimer > 0,
      aurora: auroraTimer > 0,
      hasShield: pippin.hasShield,
      magnet: pippin.magnetTimer > 0,
      wings: pippin.wingsTimer > 0,
      hatId: save.equippedHat,
      scarfId: save.equippedScarf,
      scarfNodes: pippin.scarfNodes
    });

    drawParticlesAndPopups();
    ctx.restore();

    renderPreviewPippin();
  }

  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    if (mode !== "paused") update(dt);
    render();
    requestAnimationFrame(loop);
  }

  // Boot
  syncMetaBadges();
  renderHearts();
  showOnlyOverlay(titleOverlay);
  requestAnimationFrame(loop);
})();
