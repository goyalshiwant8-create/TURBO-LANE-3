(() => {
  "use strict";

  // ---------------------------------------------------------------------------
  // Configurations: 3 Progressive Difficulty Modes & 5 Themes
  // ---------------------------------------------------------------------------
  const MODES = {
    easy: {
      id: "easy",
      label: "Easy",
      badgeClass: "",
      baseSpeed: 420,
      maxSpeed: 680,
      accelPerSec: 11,
      overdriveRatio: 0.42,
      spawnInterval: 0.92,
      minSpawnInterval: 0.42,
      spawnRampPerSec: 0.012,
      doubleSpawnChance: 0.38,
      laneChangeChance: 0.14,
      scoreMult: 1,
    },
    hard: {
      id: "hard",
      label: "Hard",
      badgeClass: "hard",
      baseSpeed: 580,
      maxSpeed: 920,
      accelPerSec: 16,
      overdriveRatio: 0.46,
      spawnInterval: 0.68,
      minSpawnInterval: 0.28,
      spawnRampPerSec: 0.016,
      doubleSpawnChance: 0.62,
      laneChangeChance: 0.34,
      scoreMult: 1.6,
    },
    extreme: {
      id: "extreme",
      label: "Extreme Hard",
      badgeClass: "extreme",
      baseSpeed: 760,
      maxSpeed: 1240,
      accelPerSec: 22,
      overdriveRatio: 0.5,
      spawnInterval: 0.48,
      minSpawnInterval: 0.2,
      spawnRampPerSec: 0.02,
      doubleSpawnChance: 0.8,
      laneChangeChance: 0.5,
      scoreMult: 2.5,
    },
  };

  const ROADS = {
    neon: {
      id: "neon",
      label: "Cyberpunk Neon",
      skyTop: "#090418",
      skyHorizon: "#3b0764",
      sky: 0x1a0b3b,
      fog: 0x160b2e,
      fogNear: 48,
      fogFar: 155,
      ground: 0x0f172a,
      shoulder: 0x1e1b4b,
      asphalt: 0x0b1020,
      asphaltRoughness: 0.2,
      asphaltMetalness: 0.58,
      edgeLine: 0x00e5ff,
      laneDash: 0xff3d71,
      ambientColor: 0x93c5fd,
      ambientIntensity: 0.8,
      sunColor: 0xf472b6,
      sunIntensity: 0.95,
      propType: "neonPole",
      nightMode: true,
      fxClass: "fx-rain",
    },
    desert: {
      id: "desert",
      label: "Desert Rally",
      skyTop: "#7c2d12",
      skyHorizon: "#fdba74",
      sky: 0xfdba74,
      fog: 0xf5b982,
      fogNear: 46,
      fogFar: 150,
      ground: 0xb45309,
      shoulder: 0x92400e,
      asphalt: 0x3b2f26,
      asphaltRoughness: 0.92,
      asphaltMetalness: 0.05,
      edgeLine: 0xfbbf24,
      laneDash: 0xfef3c7,
      ambientColor: 0xffedd5,
      ambientIntensity: 0.85,
      sunColor: 0xfef08a,
      sunIntensity: 1.4,
      propType: "cactus",
      nightMode: false,
      fxClass: "fx-dust",
    },
    coastal: {
      id: "coastal",
      label: "Coastal Karting",
      skyTop: "#4c1d95",
      skyHorizon: "#fb7185",
      sky: 0xfda4af,
      fog: 0xfecdd3,
      fogNear: 55,
      fogFar: 165,
      ground: 0x22c55e,
      shoulder: 0xfde68a,
      asphalt: 0x334155,
      asphaltRoughness: 0.72,
      asphaltMetalness: 0.14,
      edgeLine: 0xfef08a,
      laneDash: 0xffffff,
      ambientColor: 0xfff1f2,
      ambientIntensity: 0.9,
      sunColor: 0xfde047,
      sunIntensity: 1.38,
      propType: "palm",
      nightMode: false,
      fxClass: "",
    },
    touge: {
      id: "touge",
      label: "Mountain Touge",
      skyTop: "#020617",
      skyHorizon: "#1e293b",
      sky: 0x0f172a,
      fog: 0x0b1120,
      fogNear: 26,
      fogFar: 105,
      ground: 0x0f1f18,
      shoulder: 0x1e293b,
      asphalt: 0x181c24,
      asphaltRoughness: 0.55,
      asphaltMetalness: 0.22,
      edgeLine: 0xfef08a,
      laneDash: 0xf8fafc,
      ambientColor: 0x64748b,
      ambientIntensity: 0.62,
      sunColor: 0xe2e8f0,
      sunIntensity: 0.72,
      propType: "pine",
      nightMode: true,
      fxClass: "fx-touge",
    },
    retro: {
      id: "retro",
      label: "Retro Highway",
      skyTop: "#1e1b4b",
      skyHorizon: "#ec4899",
      sky: 0xa855f7,
      fog: 0x31105e,
      fogNear: 52,
      fogFar: 160,
      ground: 0x120624,
      shoulder: 0x3b0764,
      asphalt: 0x090414,
      asphaltRoughness: 0.68,
      asphaltMetalness: 0.25,
      edgeLine: 0x00e5ff,
      laneDash: 0xfde047,
      ambientColor: 0xf0abfc,
      ambientIntensity: 0.82,
      sunColor: 0xfb7185,
      sunIntensity: 1.1,
      propType: "retroPylon",
      nightMode: true,
      fxClass: "fx-retro",
    },
  };

  const VEHICLE_TYPES = [
    { kind: "hypercar", w: 2.02, len: 4.3, h: 1.02, speedFactor: 0.45, colors: [0xb91c1c, 0x1d4ed8, 0xe5e7eb, 0x18181b, 0x94a3b8] },
    { kind: "gt", w: 1.98, len: 4.2, h: 1.05, speedFactor: 0.45, colors: [0xc2410c, 0x1e3a8a, 0x374151, 0xd4d4d8] },
    { kind: "spider", w: 1.96, len: 4.1, h: 0.98, speedFactor: 0.45, colors: [0xc29b48, 0x15803d, 0x991b1b, 0x0f766e] },
    { kind: "prototype", w: 2.06, len: 4.4, h: 0.96, speedFactor: 0.45, colors: [0x334155, 0xf8fafc, 0x7c2d12, 0x1e293b] },
    { kind: "apex", w: 2.0, len: 4.25, h: 1.0, speedFactor: 0.45, colors: [0x4b5563, 0x0369a1, 0x854d0e, 0xe2e8f0] },
  ];

  // 3D 6-Lane Highway Dimensions
  const LANE_COUNT = 6;
  const LANE_WIDTH = 3.2;
  const LANE_CENTERS = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((m) => m * LANE_WIDTH);
  const ALL_LANES = [0, 1, 2, 3, 4, 5];
  const ROAD_WIDTH = LANE_WIDTH * LANE_COUNT + 0.8;
  const SPEED_TO_3D = 0.085;
  const SPAWN_Z = -135;
  const DESPAWN_Z = 18;

  // ---------------------------------------------------------------------------
  // DOM Elements
  // ---------------------------------------------------------------------------
  const canvas = document.getElementById("game-canvas");

  const hud = document.getElementById("hud");
  const hudScore = document.getElementById("hud-score");
  const hudSpeed = document.getElementById("hud-speed");
  const hudBest = document.getElementById("hud-best");
  const hudCoins = document.getElementById("hud-coins");
  const hudFriendStat = document.getElementById("hud-friend-stat");
  const hudFriendScore = document.getElementById("hud-friend-score");
  const hudModeBadge = document.getElementById("hud-mode-badge");
  const hudProgressFill = document.getElementById("hud-progress-fill");
  const btnSound = document.getElementById("btn-sound");
  const btnPause = document.getElementById("btn-pause");
  const calloutEl = document.getElementById("callout");
  const countdownEl = document.getElementById("countdown");
  const extremeVignette = document.getElementById("extreme-vignette");
  const themeFxOverlay = document.getElementById("theme-fx-overlay");
  const mpRadarEl = document.getElementById("mp-radar");
  const mpLeaderboardEl = document.getElementById("mp-leaderboard");

  const touchControls = document.getElementById("touch-controls");
  const touchLeft = document.getElementById("touch-left");
  const touchRight = document.getElementById("touch-right");
  const touchBoost = document.getElementById("touch-boost");
  const touchBrake = document.getElementById("touch-brake");
  const desktopBrakeBtn = document.getElementById("desktop-brake-btn");

  const screenMenu = document.getElementById("screen-menu");
  const screenPause = document.getElementById("screen-pause");
  const screenGameover = document.getElementById("screen-gameover");

  const modeOptionBtns = document.querySelectorAll("#mode-options .option-card");
  const roadOptionBtns = document.querySelectorAll("#road-options .option-card");
  const paintDotBtns = document.querySelectorAll("#car-color-options .paint-dot");
  const menuModeLabel = document.getElementById("menu-mode-label");
  const menuBestScore = document.getElementById("menu-best-score");
  const menuSoundBtn = document.getElementById("menu-sound-btn");

  const overScore = document.getElementById("over-score");
  const overBest = document.getElementById("over-best");
  const overDistance = document.getElementById("over-distance");
  const overNearmiss = document.getElementById("over-nearmiss");
  const overNewBest = document.getElementById("over-new-best");
  const overMpResult = document.getElementById("over-mp-result");

  // ---------------------------------------------------------------------------
  // Web Audio Synthesizer (SFX + Dynamic Arcade Music)
  // ---------------------------------------------------------------------------
  class SoundFX {
    constructor() {
      this.enabled = true;
      this.ctx = null;
      this.musicTimer = null;
      this.musicStep = 0;
      this.musicPlaying = false;
      this.musicBpm = 122;
    }

    ensureContext() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    startMusic(modeId) {
      this.stopMusic();
      if (!this.enabled) return;
      const ac = this.ensureContext();
      if (!ac) return;

      const bpmMap = { easy: 118, hard: 132, extreme: 148 };
      this.musicBpm = bpmMap[modeId] || 122;
      this.musicStep = 0;
      this.musicPlaying = true;

      const stepMs = (60 / this.musicBpm / 4) * 1000;
      const bassPattern = [55, 55, 65.41, 55, 73.42, 73.42, 82.41, 65.41];
      const leadPattern = [
        440, 0, 523.25, 659.25,
        587.33, 0, 523.25, 440,
        392, 0, 440, 523.25,
        659.25, 587.33, 523.25, 392,
      ];

      const tick = () => {
        if (!this.musicPlaying || !this.enabled || !this.ctx) return;
        const now = this.ctx.currentTime;
        const step = this.musicStep % 16;

        if (step % 4 === 0) {
          const kick = this.ctx.createOscillator();
          const kGain = this.ctx.createGain();
          kick.type = "sine";
          kick.frequency.setValueAtTime(135, now);
          kick.frequency.exponentialRampToValueAtTime(42, now + 0.11);
          kGain.gain.setValueAtTime(0.16, now);
          kGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
          kick.connect(kGain).connect(this.ctx.destination);
          kick.start(now);
          kick.stop(now + 0.13);
        }

        if (step % 4 === 2) {
          const hat = this.ctx.createOscillator();
          const hGain = this.ctx.createGain();
          hat.type = "square";
          hat.frequency.setValueAtTime(6400, now);
          hGain.gain.setValueAtTime(0.018, now);
          hGain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
          hat.connect(hGain).connect(this.ctx.destination);
          hat.start(now);
          hat.stop(now + 0.04);
        }

        if (step % 2 === 0) {
          const bassFreq = bassPattern[(step / 2) % bassPattern.length];
          const bass = this.ctx.createOscillator();
          const bFilter = this.ctx.createBiquadFilter();
          const bGain = this.ctx.createGain();
          bass.type = "sawtooth";
          bass.frequency.setValueAtTime(bassFreq, now);
          bFilter.type = "lowpass";
          bFilter.frequency.setValueAtTime(420, now);
          bGain.gain.setValueAtTime(0.065, now);
          bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
          bass.connect(bFilter).connect(bGain).connect(this.ctx.destination);
          bass.start(now);
          bass.stop(now + 0.15);
        }

        const leadFreq = leadPattern[step];
        if (leadFreq > 0) {
          const lead = this.ctx.createOscillator();
          const lGain = this.ctx.createGain();
          lead.type = "triangle";
          lead.frequency.setValueAtTime(leadFreq, now);
          lGain.gain.setValueAtTime(0.045, now);
          lGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
          lead.connect(lGain).connect(this.ctx.destination);
          lead.start(now);
          lead.stop(now + 0.12);
        }

        this.musicStep += 1;
      };

      tick();
      this.musicTimer = setInterval(tick, stepMs);
    }

    stopMusic() {
      this.musicPlaying = false;
      if (this.musicTimer !== null) {
        clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
    }

    playSteer() {
      const ac = this.ensureContext();
      if (!ac) return;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(240, ac.currentTime);
      osc.frequency.exponentialRampToValueAtTime(360, ac.currentTime + 0.06);
      gain.gain.setValueAtTime(0.08, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.07);
      osc.connect(gain).connect(ac.destination);
      osc.start();
      osc.stop(ac.currentTime + 0.075);
    }

    playNearMiss() {
      const ac = this.ensureContext();
      if (!ac) return;
      const now = ac.currentTime;
      [520, 780].forEach((freq, i) => {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + i * 0.05);
        gain.gain.setValueAtTime(0.09, now + i * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.05 + 0.14);
        osc.connect(gain).connect(ac.destination);
        osc.start(now + i * 0.05);
        osc.stop(now + i * 0.05 + 0.15);
      });
    }

    playCoin() {
      const ac = this.ensureContext();
      if (!ac) return;
      const now = ac.currentTime;
      [880, 1174.66].forEach((freq, i) => {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + i * 0.045);
        gain.gain.setValueAtTime(0.11, now + i * 0.045);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.045 + 0.14);
        osc.connect(gain).connect(ac.destination);
        osc.start(now + i * 0.045);
        osc.stop(now + i * 0.045 + 0.15);
      });
    }

    playLevelUp() {
      const ac = this.ensureContext();
      if (!ac) return;
      const now = ac.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + i * 0.07);
        gain.gain.setValueAtTime(0.11, now + i * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.22);
        osc.connect(gain).connect(ac.destination);
        osc.start(now + i * 0.07);
        osc.stop(now + i * 0.07 + 0.23);
      });
    }

    playCountdown(isGo) {
      const ac = this.ensureContext();
      if (!ac) return;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = isGo ? "sawtooth" : "sine";
      osc.frequency.setValueAtTime(isGo ? 880 : 440, now);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (isGo ? 0.25 : 0.14));
      osc.connect(gain).connect(ac.destination);
      osc.start(now);
      osc.stop(now + (isGo ? 0.26 : 0.15));
    }

    playCrash() {
      const ac = this.ensureContext();
      if (!ac) return;
      const now = ac.currentTime;
      const bufferSize = ac.sampleRate * 0.45;
      const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ac.sampleRate * 0.14));
      }
      const noise = ac.createBufferSource();
      noise.buffer = buffer;

      const filter = ac.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(900, now);
      filter.frequency.exponentialRampToValueAtTime(110, now + 0.4);

      const gain = ac.createGain();
      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

      noise.connect(filter).connect(gain).connect(ac.destination);
      noise.start(now);
    }
  }

  const sfx = new SoundFX();

  // ---------------------------------------------------------------------------
  // Three.js 3D Scene Setup (Mobile GPU Optimized)
  // ---------------------------------------------------------------------------
  const IS_MOBILE =
    /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "") || window.innerWidth <= 820;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !IS_MOBILE,
    powerPreference: "high-performance",
    stencil: false,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, IS_MOBILE ? 1.15 : 1.75));
  renderer.shadowMap.enabled = !IS_MOBILE;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputEncoding = THREE.sRGBEncoding;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.5, 220);

  const hemiLight = new THREE.HemisphereLight(0xa5f3fc, 0x0f172a, 0.75);
  scene.add(hemiLight);

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);

  const sunLight = new THREE.DirectionalLight(0xffffff, 1.0);
  sunLight.position.set(16, 28, 12);
  sunLight.castShadow = !IS_MOBILE;
  sunLight.shadow.mapSize.width = 512;
  sunLight.shadow.mapSize.height = 512;
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 110;
  const d = 28;
  sunLight.shadow.camera.left = -d;
  sunLight.shadow.camera.right = d;
  sunLight.shadow.camera.top = d;
  sunLight.shadow.camera.bottom = -d;
  scene.add(sunLight);

  // Procedural Real-World Textures (Terrain, Asphalt with Tire Tracks, Sky Dome)
  function createTerrainTexture() {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const g = c.getContext("2d");
    g.fillStyle = "#dcdcdc";
    g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 1200; i++) {
      const v = 165 + Math.floor(Math.random() * 75);
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(Math.random() * 128, Math.random() * 128, 3, 3);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(22, 24);
    return tex;
  }

  const terrainTex = createTerrainTexture();
  const groundMat = new THREE.MeshStandardMaterial({ color: 0x1e242b, map: terrainTex, roughness: 0.96, metalness: 0.02 });
  const groundMesh = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), groundMat);
  groundMesh.rotation.x = -Math.PI / 2;
  groundMesh.position.set(0, -0.04, -75);
  groundMesh.receiveShadow = true;
  scene.add(groundMesh);

  // Retro 1990s Synthwave Grid & Coastal Ocean Plane
  const retroGrid = new THREE.GridHelper(240, 48, 0x00e5ff, 0xec4899);
  retroGrid.position.set(0, -0.01, -75);
  retroGrid.visible = false;
  scene.add(retroGrid);

  const coastalOceanMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.22,
    roughness: 0.18,
    metalness: 0.65,
  });
  const coastalOcean = new THREE.Mesh(new THREE.PlaneGeometry(110, 240), coastalOceanMat);
  coastalOcean.rotation.x = -Math.PI / 2;
  coastalOcean.position.set(ROAD_WIDTH / 2 + 58, -0.015, -75);
  coastalOcean.visible = false;
  scene.add(coastalOcean);

  const shoulderMat = new THREE.MeshStandardMaterial({ color: 0x262b33, map: terrainTex, roughness: 0.92, metalness: 0.04 });
  const shoulderMesh = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_WIDTH + 3.2, 240), shoulderMat);
  shoulderMesh.rotation.x = -Math.PI / 2;
  shoulderMesh.position.set(0, -0.02, -75);
  shoulderMesh.receiveShadow = true;
  scene.add(shoulderMesh);

  // Procedural Asphalt Grain Texture with Subtle Tire Tracks (repeated 2x across 6 lanes)
  function createAsphaltTexture() {
    const texCanvas = document.createElement("canvas");
    texCanvas.width = 256;
    texCanvas.height = 256;
    const tctx = texCanvas.getContext("2d");
    tctx.fillStyle = "#e0e0e0";
    tctx.fillRect(0, 0, 256, 256);
    // Subtle dark tire-wear lanes across 3 segments (repeated twice for 6 lanes)
    tctx.fillStyle = "rgba(0, 0, 0, 0.14)";
    [42, 128, 214].forEach((cx) => {
      tctx.fillRect(cx - 18, 0, 10, 256);
      tctx.fillRect(cx + 8, 0, 10, 256);
    });
    for (let i = 0; i < 2400; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const v = 175 + Math.floor(Math.random() * 65);
      tctx.fillStyle = `rgb(${v},${v},${v})`;
      tctx.fillRect(x, y, 2, 2);
    }
    const tex = new THREE.CanvasTexture(texCanvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 22);
    return tex;
  }

  const asphaltTex = createAsphaltTexture();
  const asphaltMat = new THREE.MeshStandardMaterial({
    color: 0x171d33,
    map: asphaltTex,
    roughness: 0.85,
    metalness: 0.1,
  });
  const asphaltMesh = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_WIDTH, 240), asphaltMat);
  asphaltMesh.rotation.x = -Math.PI / 2;
  asphaltMesh.position.set(0, 0, -75);
  asphaltMesh.receiveShadow = true;
  scene.add(asphaltMesh);

  const edgeLineMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
  const leftEdge = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 240), edgeLineMat);
  leftEdge.position.set(-ROAD_WIDTH / 2 + 0.15, 0.02, -75);
  const rightEdge = leftEdge.clone();
  rightEdge.position.x = ROAD_WIDTH / 2 - 0.15;
  scene.add(leftEdge, rightEdge);

  // 3D Highway Guardrails
  const railMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.6, roughness: 0.35 });
  const railL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 240), railMat);
  railL.position.set(-ROAD_WIDTH / 2 - 1.15, 0.55, -75);
  const railR = railL.clone();
  railR.position.x = ROAD_WIDTH / 2 + 1.15;
  scene.add(railL, railR);

  // Scrolling 6-Lane Dashes (5 inner dividers)
  const laneDashMat = new THREE.MeshBasicMaterial({ color: 0xff3d71 });
  const dashGeo = new THREE.BoxGeometry(0.16, 0.03, 3.6);
  const laneDashes = [];
  const LANE_DIVIDER_XS = [-2, -1, 0, 1, 2].map((m) => m * LANE_WIDTH);
  const DASH_STEP = 8.5;
  const DASH_COUNT = 26;
  for (let i = 0; i < DASH_COUNT; i++) {
    const z = 20 - i * DASH_STEP;
    for (const dx of LANE_DIVIDER_XS) {
      const d = new THREE.Mesh(dashGeo, laneDashMat);
      d.position.set(dx, 0.02, z);
      scene.add(d);
      laneDashes.push(d);
    }
  }

  // ---------------------------------------------------------------------------
  // 3D Vehicle Builder & Shared Geometry / Object Pool (Zero GC Churn)
  // ---------------------------------------------------------------------------
  const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.28, IS_MOBILE ? 10 : 14);
  wheelGeo.rotateZ(Math.PI / 2);
  const rimGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.3, IS_MOBILE ? 8 : 10);
  rimGeo.rotateZ(Math.PI / 2);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.8 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0b1220, metalness: 0.75, roughness: 0.12 });
  const headlightMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const carbonMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.4, roughness: 0.45 });
  const exhaustMatShared = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9, roughness: 0.2 });
  const whiteStripeMatShared = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const dropShadowGeo = new THREE.PlaneGeometry(2.15, 4.4);
  const dropShadowMat = new THREE.MeshBasicMaterial({
    color: 0x050814,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
  });

  const vehicleGeoCache = new Map();
  function getVehicleGeos(key, spec) {
    let g = vehicleGeoCache.get(key);
    if (g) return g;
    const chassisH = spec.h * 0.48;
    const cabinH = spec.h * 0.42;
    const pipeGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.22, 8);
    pipeGeo.rotateX(Math.PI / 2);
    g = {
      chassisH,
      cabinH,
      chassis: new THREE.BoxGeometry(spec.w, chassisH, spec.len * 0.88),
      nose: new THREE.BoxGeometry(spec.w * 0.92, chassisH * 0.68, spec.len * 0.24),
      splitter: new THREE.BoxGeometry(spec.w * 1.02, 0.07, 0.38),
      skirt: new THREE.BoxGeometry(0.1, 0.12, spec.len * 0.62),
      intake: new THREE.BoxGeometry(0.08, chassisH * 0.55, 0.55),
      cabin: new THREE.BoxGeometry(spec.w * 0.68, cabinH, spec.len * 0.44),
      roof: new THREE.BoxGeometry(spec.w * 0.6, 0.07, spec.len * 0.32),
      wing: new THREE.BoxGeometry(spec.w * 0.96, 0.08, 0.36),
      strut: new THREE.BoxGeometry(0.07, 0.34, 0.16),
      pipe: pipeGeo,
      stripe: new THREE.BoxGeometry(0.12, 0.03, spec.len * 0.9),
      headlight: new THREE.BoxGeometry(0.35, 0.16, 0.08),
      taillight: new THREE.BoxGeometry(0.38, 0.16, 0.08),
    };
    vehicleGeoCache.set(key, g);
    return g;
  }

  function createVehicleMesh(kind, color, isPlayer) {
    const group = new THREE.Group();
    const spec = isPlayer
      ? { w: 2.04, len: 4.35, h: 1.0 }
      : VEHICLE_TYPES.find((v) => v.kind === kind) || VEHICLE_TYPES[0];
    const geo = getVehicleGeos(isPlayer ? "player" : spec.kind, spec);
    const { chassisH, cabinH } = geo;

    const bodyMat = new THREE.MeshStandardMaterial({
      color,
      metalness: 0.58,
      roughness: 0.18,
    });

    if (IS_MOBILE) {
      const ds = new THREE.Mesh(dropShadowGeo, dropShadowMat);
      ds.rotation.x = -Math.PI / 2;
      ds.position.set(0, 0.015, 0);
      group.add(ds);
    }

    // Low-slung Supercar Main Body
    const chassis = new THREE.Mesh(geo.chassis, bodyMat);
    chassis.position.set(0, 0.32 + chassisH / 2, 0.08);
    chassis.castShadow = !IS_MOBILE;
    chassis.receiveShadow = !IS_MOBILE;
    group.add(chassis);

    // Wedge Front Nose & Carbon-Fiber Splitter
    const nose = new THREE.Mesh(geo.nose, bodyMat);
    nose.position.set(0, 0.32 + chassisH * 0.34, -spec.len * 0.42);
    nose.rotation.x = 0.12;
    nose.castShadow = !IS_MOBILE;
    group.add(nose);

    const splitter = new THREE.Mesh(geo.splitter, carbonMat);
    splitter.position.set(0, 0.26, -spec.len * 0.51);
    group.add(splitter);

    // Carbon Side Skirts & Side Air Intakes
    [-1, 1].forEach((side) => {
      const skirt = new THREE.Mesh(geo.skirt, carbonMat);
      skirt.position.set(side * (spec.w * 0.5 + 0.02), 0.29, 0.05);
      group.add(skirt);

      const intake = new THREE.Mesh(geo.intake, carbonMat);
      intake.position.set(side * (spec.w * 0.49), 0.34 + chassisH * 0.5, 0.45);
      group.add(intake);
    });

    // Sleek Teardrop Supercar Cockpit Canopy
    const cabin = new THREE.Mesh(geo.cabin, glassMat);
    cabin.position.set(0, 0.32 + chassisH + cabinH / 2 - 0.03, 0.12);
    cabin.castShadow = !IS_MOBILE;
    group.add(cabin);

    const roof = new THREE.Mesh(geo.roof, bodyMat);
    roof.position.set(0, 0.32 + chassisH + cabinH - 0.02, 0.2);
    group.add(roof);

    // Aggressive GT Carbon-Fiber Rear Wing + Twin Struts
    const wing = new THREE.Mesh(geo.wing, carbonMat);
    wing.position.set(0, 0.32 + chassisH + 0.34, spec.len / 2 - 0.18);
    wing.castShadow = !IS_MOBILE;
    group.add(wing);

    [-0.42, 0.42].forEach((sx) => {
      const strut = new THREE.Mesh(geo.strut, carbonMat);
      strut.position.set(sx, 0.32 + chassisH + 0.17, spec.len / 2 - 0.2);
      group.add(strut);
    });

    // Twin Rear Exhausts
    [-0.36, 0.36].forEach((ex) => {
      const pipe = new THREE.Mesh(geo.pipe, exhaustMatShared);
      pipe.position.set(ex, 0.34, spec.len / 2 + 0.04);
      group.add(pipe);
    });

    if (isPlayer) {
      // Twin Racing Stripes
      [-0.18, 0.18].forEach((sx) => {
        const stripe = new THREE.Mesh(geo.stripe, whiteStripeMatShared);
        stripe.position.set(sx, 0.32 + chassisH + 0.02, 0.02);
        group.add(stripe);
      });
    }

    // 4 Wheels
    const wheels = [];
    const wheelOffsets = [
      [-spec.w / 2 + 0.06, 0.36, -spec.len * 0.3],
      [spec.w / 2 - 0.06, 0.36, -spec.len * 0.3],
      [-spec.w / 2 + 0.06, 0.36, spec.len * 0.3],
      [spec.w / 2 - 0.06, 0.36, spec.len * 0.3],
    ];
    wheelOffsets.forEach(([wx, wy, wz]) => {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      const rim = new THREE.Mesh(rimGeo, rimMat);
      w.add(rim);
      w.position.set(wx, wy, wz);
      w.castShadow = !IS_MOBILE;
      group.add(w);
      wheels.push(w);
    });

    // Headlights (front = -Z)
    const hlL = new THREE.Mesh(geo.headlight, headlightMat);
    hlL.position.set(-spec.w * 0.32, 0.36 + chassisH * 0.5, -spec.len / 2 - 0.02);
    const hlR = new THREE.Mesh(geo.headlight, headlightMat);
    hlR.position.set(spec.w * 0.32, 0.36 + chassisH * 0.5, -spec.len / 2 - 0.02);
    group.add(hlL, hlR);

    // Taillights (rear = +Z)
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xff2a55 });
    const tlL = new THREE.Mesh(geo.taillight, tailMat);
    tlL.position.set(-spec.w * 0.32, 0.36 + chassisH * 0.5, spec.len / 2 + 0.02);
    const tlR = new THREE.Mesh(geo.taillight, tailMat);
    tlR.position.set(spec.w * 0.32, 0.36 + chassisH * 0.5, spec.len / 2 + 0.02);
    group.add(tlL, tlR);

    if (isPlayer) {
      // Headlight beam cone for Neon Night
      const beamMat = new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        transparent: true,
        opacity: 0.18,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const beamGeo = new THREE.ConeGeometry(2.6, 12, 16, 1, true);
      beamGeo.rotateX(Math.PI / 2);
      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.position.set(0, 0.45, -spec.len / 2 - 6);
      beam.visible = false;
      group.add(beam);

      // Nitro flames
      const flameGeo = new THREE.ConeGeometry(0.22, 1.3, 8);
      flameGeo.rotateX(Math.PI / 2);
      const flameMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
      const flameL = new THREE.Mesh(flameGeo, flameMat);
      flameL.position.set(-0.4, 0.42, spec.len / 2 + 0.65);
      const flameR = flameL.clone();
      flameR.position.x = 0.4;
      flameL.visible = false;
      flameR.visible = false;
      group.add(flameL, flameR);

      group.userData = { bodyMat, wheels, tailMat, tlL, tlR, beam, flameL, flameR };
    } else {
      group.userData = { bodyMat, wheels, tailMat, tlL, tlR };
    }

    return group;
  }

  const bodyPaintDefault = 0x1d4ed8;
  // 5 Distinct Selectable Supercars for 5-Player Online Multiplayer
  const MP_CAR_FLEET = [
    { id: 0, name: "Sapphire", kind: "hypercar", color: 0x1d4ed8, css: "#3b82f6" },
    { id: 1, name: "Rosso Red", kind: "gt", color: 0xb91c1c, css: "#ef4444" },
    { id: 2, name: "Emerald", kind: "spider", color: 0x15803d, css: "#22c55e" },
    { id: 3, name: "Solar Gold", kind: "prototype", color: 0xd97706, css: "#fbbf24" },
    { id: 4, name: "Violet", kind: "apex", color: 0x7c3aed, css: "#a855f7" },
  ];

  // Player 3D Mesh & Remote Multiplayer Fleet Meshes (up to 4 remote friends)
  const playerMesh = createVehicleMesh("sports", bodyPaintDefault, true);
  scene.add(playerMesh);

  const mpMeshes = new Map();

  function createNameSprite(labelText, cssColor) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 64;
    const ctx = c.getContext("2d");
    ctx.clearRect(0, 0, c.width, c.height);

    ctx.fillStyle = "rgba(8, 13, 28, 0.86)";
    ctx.strokeStyle = cssColor || "#00e5ff";
    ctx.lineWidth = 4;
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(12, 8, 232, 48, 14);
    } else {
      ctx.rect(12, 8, 232, 48);
    }
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 26px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(labelText || "RACER").slice(0, 12), 128, 33);

    const tex = new THREE.CanvasTexture(c);
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sprite = new THREE.Sprite(mat);
    sprite.position.set(0, 2.08, 0);
    sprite.scale.set(3.2, 0.8, 1);
    return sprite;
  }

  function getOrCreateMpMesh(playerInfo) {
    const carIdx = Math.max(0, Math.min(MP_CAR_FLEET.length - 1, playerInfo.carIdx || 0));
    const carSpec = MP_CAR_FLEET[carIdx];
    let mesh = mpMeshes.get(playerInfo.id);
    if (!mesh) {
      mesh = createVehicleMesh("sports", carSpec.color, true);
      const labelSprite = createNameSprite(playerInfo.name, carSpec.css);
      mesh.add(labelSprite);
      mesh.userData.labelSprite = labelSprite;
      mesh.userData.labelKey = `${carIdx}|${playerInfo.name}`;
      mesh.visible = false;
      scene.add(mesh);
      mpMeshes.set(playerInfo.id, mesh);
    } else {
      if (mesh.userData && mesh.userData.bodyMat) {
        mesh.userData.bodyMat.color.setHex(carSpec.color);
      }
      const nextKey = `${carIdx}|${playerInfo.name}`;
      if (mesh.userData.labelKey !== nextKey) {
        if (mesh.userData.labelSprite) {
          mesh.remove(mesh.userData.labelSprite);
          if (mesh.userData.labelSprite.material && mesh.userData.labelSprite.material.map) {
            mesh.userData.labelSprite.material.map.dispose();
          }
        }
        const labelSprite = createNameSprite(playerInfo.name, carSpec.css);
        mesh.add(labelSprite);
        mesh.userData.labelSprite = labelSprite;
        mesh.userData.labelKey = nextKey;
      }
    }
    return mesh;
  }

  function hideAllMpMeshes() {
    mpMeshes.forEach((mesh) => {
      mesh.visible = false;
    });
  }

  // 3D Checkered Finish Line Arch (visible near 1000m in Multiplayer)
  const finishArch = new THREE.Group();
  const pillarMat = new THREE.MeshLambertMaterial({ color: 0xf8fafc });
  const pillarL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 5.2, 0.45), pillarMat);
  pillarL.position.set(-ROAD_WIDTH / 2 - 0.3, 2.6, 0);
  const pillarR = pillarL.clone();
  pillarR.position.x = ROAD_WIDTH / 2 + 0.3;
  finishArch.add(pillarL, pillarR);
  for (let c = 0; c < 20; c++) {
    const sqColor = c % 2 === 0 ? 0xffffff : 0x0f172a;
    const sq = new THREE.Mesh(
      new THREE.BoxGeometry((ROAD_WIDTH + 0.8) / 20, 0.9, 0.35),
      new THREE.MeshBasicMaterial({ color: sqColor })
    );
    sq.position.set(-ROAD_WIDTH / 2 - 0.4 + ((c + 0.5) * (ROAD_WIDTH + 0.8)) / 20, 4.9, 0);
    finishArch.add(sq);

    const floorSq = new THREE.Mesh(
      new THREE.PlaneGeometry(ROAD_WIDTH / 20, 1.4),
      new THREE.MeshBasicMaterial({ color: sqColor })
    );
    floorSq.rotation.x = -Math.PI / 2;
    floorSq.position.set(-ROAD_WIDTH / 2 + ((c + 0.5) * ROAD_WIDTH) / 20, 0.03, 0);
    finishArch.add(floorSq);
  }
  finishArch.visible = false;
  scene.add(finishArch);

  // ---------------------------------------------------------------------------
  // Roadside 3D Props Pool
  // ---------------------------------------------------------------------------
  const propGroup = new THREE.Group();
  scene.add(propGroup);
  let propItems = [];

  function buildRoadProps(propType) {
    while (propGroup.children.length > 0) {
      propGroup.remove(propGroup.children[0]);
    }
    propItems = [];

    const count = 18;
    const spacing = 11;
    for (let i = 0; i < count; i++) {
      const z = 16 - i * spacing;
      [-1, 1].forEach((side) => {
        const x = side * (ROAD_WIDTH / 2 + 2.6 + (i % 2) * 0.6);
        const obj = new THREE.Group();
        if (propType === "neonPole") {
          const pole = new THREE.Mesh(
            new THREE.CylinderGeometry(0.1, 0.12, 4.2, 8),
            new THREE.MeshLambertMaterial({ color: 0x1e293b })
          );
          pole.position.y = 2.1;
          const lamp = new THREE.Mesh(
            new THREE.SphereGeometry(0.28, 10, 10),
            new THREE.MeshBasicMaterial({ color: side < 0 ? 0x00e5ff : 0xff3d71 })
          );
          lamp.position.y = 4.2;
          obj.add(pole, lamp);
        } else if (propType === "palm") {
          const trunk = new THREE.Mesh(
            new THREE.CylinderGeometry(0.18, 0.28, 4.2, 8),
            new THREE.MeshLambertMaterial({ color: 0x92400e })
          );
          trunk.position.y = 2.1;
          const frondMat = new THREE.MeshLambertMaterial({ color: 0x16a34a });
          for (let f = 0; f < 4; f++) {
            const frond = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.14, 0.55), frondMat);
            frond.position.y = 4.25;
            frond.rotation.y = (f * Math.PI) / 2 + 0.35;
            frond.rotation.z = 0.22;
            obj.add(frond);
          }
          obj.add(trunk);
        } else if (propType === "pine") {
          const trunk = new THREE.Mesh(
            new THREE.CylinderGeometry(0.2, 0.28, 1.6, 8),
            new THREE.MeshLambertMaterial({ color: 0x451a03 })
          );
          trunk.position.y = 0.8;
          const leaves = new THREE.Mesh(
            new THREE.ConeGeometry(1.35, 3.6, 8),
            new THREE.MeshLambertMaterial({ color: 0x064e3b })
          );
          leaves.position.y = 3.1;
          obj.add(trunk, leaves);
        } else if (propType === "retroPylon") {
          const arch = new THREE.Mesh(
            new THREE.BoxGeometry(0.24, 4.4, 0.24),
            new THREE.MeshBasicMaterial({ color: side < 0 ? 0x00e5ff : 0xec4899 })
          );
          arch.position.y = 2.2;
          const cap = new THREE.Mesh(
            new THREE.BoxGeometry(0.8, 0.22, 0.28),
            new THREE.MeshBasicMaterial({ color: 0xfde047 })
          );
          cap.position.y = 4.4;
          obj.add(arch, cap);
        } else {
          const cactusMat = new THREE.MeshLambertMaterial({ color: 0x15803d });
          const body = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 2.8, 8), cactusMat);
          body.position.y = 1.4;
          const armL = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.24, 0.24), cactusMat);
          armL.position.set(-0.35, 1.7, 0);
          const armR = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.24, 0.24), cactusMat);
          armR.position.set(0.35, 2.0, 0);
          obj.add(body, armL, armR);
        }
        obj.position.set(x, 0, z);
        propGroup.add(obj);
        propItems.push(obj);
      });
    }
  }

  const skylineGroup = new THREE.Group();
  scene.add(skylineGroup);

  // Real-Life World Landmarks: Buildings, Train Bridges + Moving Train, Airport + Jet, Nature & Clouds
  const worldGroup = new THREE.Group();
  scene.add(worldGroup);
  let worldLoopers = [];
  let skyClouds = [];
  let movingTrain = null;
  let airportRadar = null;
  let skyPlane = null;

  function createBuildingTexture(nightMode) {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 256;
    const g = c.getContext("2d");
    g.fillStyle = nightMode ? "#182032" : "#9aa4b2";
    g.fillRect(0, 0, 128, 256);
    for (let y = 10; y < 246; y += 18) {
      for (let x = 8; x < 118; x += 18) {
        if (nightMode) {
          const lit = Math.random() > 0.35;
          g.fillStyle = lit ? (Math.random() > 0.2 ? "#fde68a" : "#e0f2fe") : "#0f172a";
        } else {
          g.fillStyle = Math.random() > 0.25 ? "#1e293b" : "#334155";
        }
        g.fillRect(x, y, 12, 11);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  const buildingDayTex = createBuildingTexture(false);
  const buildingNightTex = createBuildingTexture(true);

  function createBuildingMesh(nightMode, desertMode, idx) {
    const bGroup = new THREE.Group();
    const w = 4.5 + (idx % 3) * 1.4;
    const d = 4.5 + ((idx + 1) % 3) * 1.4;
    const h = 8 + ((idx * 5) % 15);
    const palette = nightMode
      ? [0x94a3b8, 0x64748b, 0xcbd5e1]
      : desertMode
      ? [0xd6b892, 0xc29b6c, 0xb8966a]
      : [0xdbe3ec, 0xcbd5e1, 0xb8c4d4, 0xe5e7eb];
    const wallMat = new THREE.MeshStandardMaterial({
      color: palette[idx % palette.length],
      map: nightMode ? buildingNightTex : buildingDayTex,
      roughness: 0.55,
      metalness: 0.25,
    });
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
    body.position.y = h / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    bGroup.add(body);

    // Rooftop detail
    const roofBox = new THREE.Mesh(
      new THREE.BoxGeometry(w * 0.4, 0.9, d * 0.4),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8 })
    );
    roofBox.position.y = h + 0.45;
    bGroup.add(roofBox);
    return bGroup;
  }

  function createNatureCluster(roadId, idx) {
    const nGroup = new THREE.Group();
    if (roadId === "desert") {
      // Desert boulders & scrub
      const rockMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.9 });
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4 + (idx % 2) * 0.6, 0), rockMat);
      rock.position.y = 0.8;
      rock.scale.y = 0.7;
      nGroup.add(rock);
    } else {
      // Lush oak tree + bush
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.28, 1.8, 7),
        new THREE.MeshLambertMaterial({ color: 0x78350f })
      );
      trunk.position.y = 0.9;
      const canopyColor = roadId === "neon" ? 0x065f46 : idx % 2 === 0 ? 0x16a34a : 0x15803d;
      const canopy = new THREE.Mesh(
        new THREE.DodecahedronGeometry(1.5, 1),
        new THREE.MeshLambertMaterial({ color: canopyColor })
      );
      canopy.position.y = 2.6;
      canopy.castShadow = true;
      const bush = new THREE.Mesh(
        new THREE.SphereGeometry(0.8, 8, 8),
        new THREE.MeshLambertMaterial({ color: 0x22c55e })
      );
      bush.position.set(1.2, 0.5, 0.6);
      nGroup.add(trunk, canopy, bush);
    }
    return nGroup;
  }

  function createTrainBridge(nightMode) {
    const br = new THREE.Group();
    const concreteMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.85 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.35 });

    // Support pillars outside 6-lane highway
    [-ROAD_WIDTH / 2 - 2.2, ROAD_WIDTH / 2 + 2.2].forEach((px) => {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.1, 7.2, 1.8), concreteMat);
      pillar.position.set(px, 3.6, 0);
      pillar.castShadow = true;
      br.add(pillar);
    });

    // Overhead bridge deck (high above 6-lane highway so cars pass cleanly underneath)
    const deck = new THREE.Mesh(new THREE.BoxGeometry(60, 0.75, 3.4), concreteMat);
    deck.position.set(0, 7.2, 0);
    deck.castShadow = true;
    br.add(deck);

    // Steel side trusses + OHE (Overhead Electric) Catenary Masts & Wire
    [-1.5, 1.5].forEach((rz) => {
      const truss = new THREE.Mesh(new THREE.BoxGeometry(60, 0.5, 0.18), steelMat);
      truss.position.set(0, 8.1, rz);
      br.add(truss);
    });
    for (let mx = -24; mx <= 24; mx += 12) {
      const mast = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.0, 0.16), steelMat);
      mast.position.set(mx, 9.0, -1.55);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 1.7), steelMat);
      arm.position.set(mx, 10.2, -0.75);
      br.add(mast, arm);
    }
    const oheWire = new THREE.Mesh(
      new THREE.BoxGeometry(60, 0.04, 0.04),
      new THREE.MeshBasicMaterial({ color: 0x94a3b8 })
    );
    oheWire.position.set(0, 10.05, 0);
    br.add(oheWire);

    // Animated 3D Indian Railways Express Train (WAP-7 Loco + Blue ICF Coaches)
    const train = new THREE.Group();
    const wapWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.35, roughness: 0.3 });
    const wapRedMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.35, roughness: 0.35 });
    const icfBlueMat = new THREE.MeshStandardMaterial({ color: 0x1e40af, metalness: 0.35, roughness: 0.35 });
    const icfStripeMat = new THREE.MeshStandardMaterial({ color: 0x60a5fa, roughness: 0.4 });
    const creamMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.45 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.65 });
    const winMat = new THREE.MeshBasicMaterial({ color: nightMode ? 0xfef08a : 0x0f172a });

    // WAP-7 Electric Locomotive
    const loco = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.55, 1.62), wapWhiteMat);
    loco.position.set(0, 0.82, 0);
    const locoStripe = new THREE.Mesh(new THREE.BoxGeometry(4.64, 0.36, 1.66), wapRedMat);
    locoStripe.position.set(0, 0.72, 0);
    const locoRoof = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.14, 1.5), roofMat);
    locoRoof.position.set(0, 1.65, 0);
    const locoCabWin = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.45, 1.25), winMat);
    locoCabWin.position.set(2.28, 1.15, 0);
    const locoHeadlight = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xfef08a })
    );
    locoHeadlight.position.set(2.34, 0.68, 0);

    // Raised Pantograph on WAP-7 Roof
    const pantoArm1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.75, 0.08), steelMat);
    pantoArm1.position.set(-0.6, 2.0, 0);
    pantoArm1.rotation.z = -0.45;
    const pantoArm2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.75, 0.08), steelMat);
    pantoArm2.position.set(-0.35, 2.0, 0);
    pantoArm2.rotation.z = 0.45;
    const pantoTop = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 0.9), steelMat);
    pantoTop.position.set(-0.48, 2.38, 0);
    train.add(loco, locoStripe, locoRoof, locoCabWin, locoHeadlight, pantoArm1, pantoArm2, pantoTop);

    // 4 Iconic Indian Railways Blue Express Coaches
    for (let c = 1; c <= 4; c++) {
      const cx = -c * 4.9;
      const carriage = new THREE.Mesh(new THREE.BoxGeometry(4.5, 1.45, 1.54), icfBlueMat);
      carriage.position.set(cx, 0.78, 0);
      const band = new THREE.Mesh(new THREE.BoxGeometry(4.52, 0.55, 1.56), icfStripeMat);
      band.position.set(cx, 0.94, 0);
      const creamLine = new THREE.Mesh(new THREE.BoxGeometry(4.54, 0.12, 1.57), creamMat);
      creamLine.position.set(cx, 0.56, 0);
      const cRoof = new THREE.Mesh(new THREE.BoxGeometry(4.45, 0.14, 1.44), roofMat);
      cRoof.position.set(cx, 1.56, 0);
      train.add(carriage, band, creamLine, cRoof);

      // Individual Passenger Windows along the coach
      for (let wx = -1.5; wx <= 1.5; wx += 0.6) {
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.34, 1.6), winMat);
        win.position.set(cx + wx, 0.96, 0);
        train.add(win);
      }
    }
    train.position.set(-24, 7.6, 0);
    br.add(train);
    movingTrain = train;

    return br;
  }

  function createAirportLandmark(nightMode) {
    const ap = new THREE.Group();
    // Runway strip parallel to the highway
    const runway = new THREE.Mesh(
      new THREE.PlaneGeometry(7.5, 42),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9 })
    );
    runway.rotation.x = -Math.PI / 2;
    runway.position.set(0, 0.02, 0);
    ap.add(runway);

    // Runway center markings & edge lights
    for (let i = -16; i <= 16; i += 4) {
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 2.0), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(0, 0.03, i);
      ap.add(dash);

      [-3.5, 3.5].forEach((lx) => {
        const bulb = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 6, 6),
          new THREE.MeshBasicMaterial({ color: nightMode ? 0x38bdf8 : 0xfbbf24 })
        );
        bulb.position.set(lx, 0.12, i);
        ap.add(bulb);
      });
    }

    // Airport Terminal Building
    const terminal = new THREE.Mesh(
      new THREE.BoxGeometry(5.5, 3.4, 14),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.3 })
    );
    terminal.position.set(-7.5, 1.7, 0);
    terminal.castShadow = true;
    const termGlass = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 1.6, 13.4),
      new THREE.MeshStandardMaterial({ color: 0x0ea5e9, metalness: 0.8, roughness: 0.1 })
    );
    termGlass.position.set(-7.5, 1.8, 0);
    ap.add(terminal, termGlass);

    // Air Traffic Control Tower + Rotating Radar
    const towerShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.9, 1.2, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 })
    );
    towerShaft.position.set(-7.5, 5, -10);
    const towerCab = new THREE.Mesh(
      new THREE.CylinderGeometry(2.1, 1.5, 2.0, 10),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.7, roughness: 0.15 })
    );
    towerCab.position.set(-7.5, 10.6, -10);
    const radar = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.4, 0.3),
      new THREE.MeshBasicMaterial({ color: 0x00e5ff })
    );
    radar.position.set(-7.5, 12.1, -10);
    ap.add(towerShaft, towerCab, radar);
    airportRadar = radar;

    return ap;
  }

  function createAirplane() {
    const plane = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.4, roughness: 0.25 });
    const accentMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.5, roughness: 0.3 });

    const fuselage = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.35, 5.2, 10), bodyMat);
    fuselage.rotation.x = Math.PI / 2;
    const wings = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.1, 1.3), bodyMat);
    wings.position.set(0, 0, -0.2);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.2, 0.9), accentMat);
    tail.position.set(0, 0.6, 2.1);
    const hStab = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.08, 0.65), accentMat);
    hStab.position.set(0, 0.1, 2.2);

    const navL = new THREE.Mesh(new THREE.SphereGeometry(0.14, 6, 6), new THREE.MeshBasicMaterial({ color: 0xff2a55 }));
    navL.position.set(-3.2, 0, -0.2);
    const navR = new THREE.Mesh(new THREE.SphereGeometry(0.14, 6, 6), new THREE.MeshBasicMaterial({ color: 0x22c55e }));
    navR.position.set(3.2, 0, -0.2);

    plane.add(fuselage, wings, tail, hStab, navL, navR);
    plane.scale.set(1.3, 1.3, 1.3);
    return plane;
  }

  function createHighwayGantry() {
    const g = new THREE.Group();
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.35 });
    [-ROAD_WIDTH / 2 - 1.4, ROAD_WIDTH / 2 + 1.4].forEach((px) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.35, 6.6, 0.35), steelMat);
      post.position.set(px, 3.3, 0);
      g.add(post);
    });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(ROAD_WIDTH + 3.6, 0.38, 0.38), steelMat);
    beam.position.set(0, 6.4, 0);
    g.add(beam);

    // Green Highway Directional Boards across 6-lane span
    const boardMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.5 });
    const borderMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    [-4.8, 4.8].forEach((bx) => {
      const board = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.6, 0.14), boardMat);
      board.position.set(bx, 6.4, 0.14);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.18, 0.16), borderMat);
      stripe.position.set(bx, 6.75, 0.16);
      g.add(board, stripe);
    });
    return g;
  }

  let trainDir = 1;
  let planeDir = 1;
  let sceneryDistanceAcc = 0;

  function buildRealWorldScenery(roadId) {
    while (worldGroup.children.length > 0) {
      worldGroup.remove(worldGroup.children[0]);
    }
    worldLoopers = [];
    skyClouds = [];
    movingTrain = null;
    airportRadar = null;
    skyPlane = null;
    trainDir = 1;
    planeDir = 1;
    sceneryDistanceAcc = 0;

    const nightMode = roadId === "neon" || roadId === "touge" || roadId === "retro";
    const desertMode = roadId === "desert";

    // Roadside Buildings + Nature Clusters outside 6-lane highway
    for (let i = 0; i < 12; i++) {
      const z = 12 - i * 16;
      [-1, 1].forEach((side, sIdx) => {
        // Keep right side open ocean in Coastal Karting & keep Mountain Touge pure wilderness
        if (roadId !== "touge" && !(roadId === "coastal" && side === 1)) {
          const bldg = createBuildingMesh(nightMode, desertMode, i + sIdx);
          bldg.position.set(side * (ROAD_WIDTH / 2 + 8.5 + (i % 2) * 3.5), 0, z);
          worldGroup.add(bldg);
          worldLoopers.push({ obj: bldg, span: 12 * 16, kind: "building", side });
        }

        const nat = createNatureCluster(roadId, i + sIdx);
        nat.position.set(side * (ROAD_WIDTH / 2 + 3.8 + (i % 3) * 1.4), 0, z - 8);
        worldGroup.add(nat);
        worldLoopers.push({ obj: nat, span: 12 * 16, kind: "nature", side });
      });
    }

    // Overhead Train Bridge + Moving Indian Express Train
    const bridge = createTrainBridge(nightMode);
    bridge.position.set(0, 0, -95);
    worldGroup.add(bridge);
    worldLoopers.push({ obj: bridge, span: 215, kind: "bridge" });

    // Overhead Highway Sign Gantry
    const gantry = createHighwayGantry();
    gantry.position.set(0, 0, -52);
    worldGroup.add(gantry);
    worldLoopers.push({ obj: gantry, span: 155, kind: "gantry" });

    // Roadside Airport Terminal + Runway + Control Tower
    const airport = createAirportLandmark(nightMode);
    airport.position.set(-(ROAD_WIDTH / 2 + 18), 0, -145);
    worldGroup.add(airport);
    worldLoopers.push({ obj: airport, span: 235, kind: "airport" });

    // Flying Passenger Jet in the Sky
    skyPlane = createAirplane();
    skyPlane.position.set(-40, 20, -65);
    skyPlane.rotation.y = -Math.PI / 3;
    worldGroup.add(skyPlane);

    // 3D Fluffy Sky Clouds
    const cloudMat = new THREE.MeshLambertMaterial({
      color: nightMode ? 0x1e293b : desertMode ? 0xfde68a : 0xffffff,
      transparent: true,
      opacity: nightMode ? 0.45 : 0.85,
      fog: false,
    });
    for (let c = 0; c < 8; c++) {
      const cl = new THREE.Group();
      for (let p = 0; p < 3; p++) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(2.2 - p * 0.35, 8, 8), cloudMat);
        puff.position.set((p - 1) * 1.8, (p % 2) * 0.6, 0);
        puff.scale.set(1.4, 0.7, 1.0);
        cl.add(puff);
      }
      cl.position.set(-45 + c * 14, 22 + (c % 3) * 3, -80 - (c % 4) * 18);
      worldGroup.add(cl);
      skyClouds.push({ mesh: cl, speed: 1.0 + (c % 3) * 0.65 });
    }
  }

  function updateWorldScenery(speed3D, dt) {
    sceneryDistanceAcc += speed3D * dt;
    // Alternate between City Zone and Open Countryside Zone every ~260 units
    const inOpenCountryside = Math.floor(sceneryDistanceAcc / 260) % 2 === 1;

    for (const item of worldLoopers) {
      item.obj.position.z += speed3D * dt;
      if (item.obj.position.z > 28) {
        item.obj.position.z -= item.span;

        if (item.kind === "building") {
          // Hide buildings during open countryside stretches; vary height/width/offset in city zones
          item.obj.visible = !inOpenCountryside || Math.random() < 0.25;
          item.obj.scale.set(0.8 + Math.random() * 0.55, 0.65 + Math.random() * 0.9, 0.8 + Math.random() * 0.55);
          item.obj.position.x = item.side * (ROAD_WIDTH / 2 + 8.0 + Math.random() * 6.5);
        } else if (item.kind === "nature") {
          item.obj.rotation.y = Math.random() * Math.PI * 2;
          const s = 0.75 + Math.random() * 0.65;
          item.obj.scale.set(s, s, s);
          item.obj.position.x = item.side * (ROAD_WIDTH / 2 + 3.2 + Math.random() * 4.5);
        } else if (item.kind === "bridge" && movingTrain) {
          // Alternate Indian Express Train direction & start position on each bridge crossing
          trainDir = Math.random() < 0.5 ? 1 : -1;
          movingTrain.rotation.y = trainDir === 1 ? 0 : Math.PI;
          movingTrain.position.x = trainDir === 1 ? -32 : 32;
        } else if (item.kind === "airport") {
          const apSide = Math.random() < 0.5 ? -1 : 1;
          item.obj.position.x = apSide * (ROAD_WIDTH / 2 + 18);
          item.obj.rotation.y = apSide === -1 ? 0 : Math.PI;
        }
      }
    }

    if (movingTrain) {
      movingTrain.position.x += 14 * trainDir * dt;
      if (trainDir === 1 && movingTrain.position.x > 34) movingTrain.position.x = -26;
      if (trainDir === -1 && movingTrain.position.x < -34) movingTrain.position.x = 26;
    }
    if (airportRadar) {
      airportRadar.rotation.y += 2.6 * dt;
    }
    if (skyPlane) {
      skyPlane.position.x += 13 * planeDir * dt;
      skyPlane.position.z -= 3.5 * dt;
      if (Math.abs(skyPlane.position.x) > 58) {
        planeDir = Math.random() < 0.5 ? 1 : -1;
        skyPlane.position.set(-55 * planeDir, 18 + Math.random() * 7, -50 - Math.random() * 35);
        skyPlane.rotation.y = planeDir === 1 ? -Math.PI / 3 : Math.PI / 3;
      }
    }
    for (const cl of skyClouds) {
      cl.mesh.position.x += cl.speed * dt;
      if (cl.mesh.position.x > 65) cl.mesh.position.x = -65;
    }
  }

  function createSkyTexture(topColor, horizonColor) {
    const c = document.createElement("canvas");
    c.width = 4;
    c.height = 256;
    const g = c.getContext("2d");
    const grad = g.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, topColor);
    grad.addColorStop(0.65, horizonColor);
    grad.addColorStop(1, horizonColor);
    g.fillStyle = grad;
    g.fillRect(0, 0, 4, 256);
    return new THREE.CanvasTexture(c);
  }

  function createSunGlowTexture(isNight) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const g = c.getContext("2d");
    const grad = g.createRadialGradient(128, 128, 6, 128, 128, 124);
    grad.addColorStop(0, isNight ? "rgba(226,232,240,0.95)" : "rgba(255,252,235,0.98)");
    grad.addColorStop(0.2, isNight ? "rgba(148,163,184,0.35)" : "rgba(254,240,138,0.45)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }

  function buildSkyline(roadId) {
    while (skylineGroup.children.length > 0) {
      skylineGroup.remove(skylineGroup.children[0]);
    }
    const count = 16;
    for (let i = 0; i < count; i++) {
      const x = -85 + i * 11.5 + (Math.random() - 0.5) * 3;
      if (Math.abs(x) < 12) continue;
      if (roadId === "neon" || roadId === "retro") {
        const h = 14 + Math.random() * 24;
        const b = new THREE.Mesh(
          new THREE.BoxGeometry(6 + Math.random() * 3, h, 6),
          new THREE.MeshStandardMaterial({
            color: roadId === "retro" ? 0x3b0764 : 0x334155,
            map: buildingNightTex,
            fog: false,
          })
        );
        b.position.set(x, h / 2 - 2, -162 - Math.random() * 12);
        skylineGroup.add(b);
      } else if (roadId === "coastal") {
        const hill = new THREE.Mesh(
          new THREE.SphereGeometry(14 + Math.random() * 6, 10, 8),
          new THREE.MeshLambertMaterial({ color: 0x16a34a, fog: false })
        );
        hill.scale.set(1.3, 0.7, 0.8);
        hill.position.set(x < 0 ? x : Math.min(x, -16), 1, -158 - Math.random() * 10);
        skylineGroup.add(hill);
      } else if (roadId === "touge") {
        const peakH = 18 + Math.random() * 16;
        const peak = new THREE.Mesh(
          new THREE.ConeGeometry(9 + Math.random() * 4, peakH, 6),
          new THREE.MeshLambertMaterial({ color: 0x0f172a, fog: false })
        );
        peak.position.set(x, peakH / 2 - 2, -152 - Math.random() * 12);
        skylineGroup.add(peak);
      } else {
        const mesaH = 10 + Math.random() * 12;
        const mesa = new THREE.Mesh(
          new THREE.CylinderGeometry(5 + Math.random() * 3, 9 + Math.random() * 4, mesaH, 7),
          new THREE.MeshLambertMaterial({ color: 0x9a3412, fog: false })
        );
        mesa.position.set(x, mesaH / 2 - 1, -158 - Math.random() * 10);
        skylineGroup.add(mesa);
      }
    }
  }

  function applyThemeOverlay(roadId, isActive) {
    if (!themeFxOverlay) return;
    const road = ROADS[roadId] || ROADS.neon;
    themeFxOverlay.className = "theme-fx-overlay";
    if (!isActive || !road.fxClass) {
      themeFxOverlay.classList.add("hidden");
    } else {
      themeFxOverlay.classList.add(road.fxClass);
    }
  }

  function applyRoadTheme(roadId) {
    const road = ROADS[roadId] || ROADS.neon;
    selectedRoad = road.id;
    scene.background = createSkyTexture(road.skyTop, road.skyHorizon);
    scene.fog = new THREE.Fog(road.fog, road.fogNear || 50, road.fogFar || 155);
    groundMat.color.setHex(road.ground);
    shoulderMat.color.setHex(road.shoulder);
    asphaltMat.color.setHex(road.asphalt);
    asphaltMat.roughness = road.asphaltRoughness ?? 0.85;
    asphaltMat.metalness = road.asphaltMetalness ?? 0.1;
    asphaltMat.needsUpdate = true;
    edgeLineMat.color.setHex(road.edgeLine);
    laneDashMat.color.setHex(road.laneDash);

    retroGrid.visible = road.id === "retro";
    coastalOcean.visible = road.id === "coastal";

    hemiLight.color.setHex(road.sky);
    hemiLight.groundColor.setHex(road.ground);
    ambientLight.color.setHex(road.ambientColor);
    ambientLight.intensity = road.ambientIntensity;
    sunLight.color.setHex(road.sunColor);
    sunLight.intensity = road.sunIntensity;

    if (playerMesh.userData.beam) {
      playerMesh.userData.beam.visible = road.nightMode;
      playerMesh.userData.beam.material.opacity = road.id === "touge" ? 0.3 : 0.18;
      playerMesh.userData.beam.scale.set(
        road.id === "touge" ? 1.25 : 1.0,
        road.id === "touge" ? 1.35 : 1.0,
        road.id === "touge" ? 1.45 : 1.0
      );
    }
    weatherDrops.forEach((wd) => {
      wd.mesh.visible = road.id === "neon" || road.id === "desert";
    });
    weatherMat.color.setHex(road.id === "desert" ? 0xfdba74 : 0x7dd3fc);
    weatherMat.opacity = road.id === "desert" ? 0.35 : 0.45;
    applyThemeOverlay(road.id, state === "playing");

    horizonMat.map = createSunGlowTexture(road.nightMode);
    horizonMat.needsUpdate = true;
    horizonDisc.position.set(road.nightMode ? -24 : 26, road.nightMode ? 32 : 28, -172);
    buildRoadProps(road.propType);
    buildSkyline(road.id);
    buildRealWorldScenery(road.id);
  }

  // Atmospheric Sun / Moon Soft Halo
  const horizonMat = new THREE.MeshBasicMaterial({
    map: createSunGlowTexture(true),
    transparent: true,
    depthWrite: false,
    fog: false,
  });
  const horizonDisc = new THREE.Mesh(new THREE.PlaneGeometry(34, 34), horizonMat);
  horizonDisc.position.set(26, 28, -172);
  scene.add(horizonDisc);

  // 3D Aerodynamic Wind Waves (Over-Car Slipstream + Wingtip Vortex Trails + Highway Air Gusts)
  const carWindWaves = [];
  const windWaveMat = new THREE.LineBasicMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.35,
  });

  const waveSpecs = [
    { baseX: 0, baseY: 1.18, zStart: -2.6, zEnd: 3.6, arch: 0.45, amp: 0.06, phaseOffset: 0 },
    { baseX: -0.82, baseY: 0.85, zStart: -2.5, zEnd: 3.9, arch: 0.25, amp: 0.08, phaseOffset: 1.4 },
    { baseX: 0.82, baseY: 0.85, zStart: -2.5, zEnd: 3.9, arch: 0.25, amp: 0.08, phaseOffset: 2.8 },
    { baseX: -1.06, baseY: 1.05, zStart: 1.6, zEnd: 5.4, arch: 0, amp: 0.12, phaseOffset: 0.7 },
    { baseX: 1.06, baseY: 1.05, zStart: 1.6, zEnd: 5.4, arch: 0, amp: 0.12, phaseOffset: 3.9 },
  ];

  waveSpecs.forEach((ws) => {
    const segs = 16;
    const pts = new Float32Array((segs + 1) * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pts, 3));
    const line = new THREE.Line(geo, windWaveMat);
    playerMesh.add(line);
    carWindWaves.push({ line, geo, segs, ...ws });
  });

  function updateCarWindWaves(timeSec, currentSpeed, isBoosting, isBraking) {
    const speedNorm = Math.max(0, Math.min(1, (currentSpeed - 350) / 550));
    const targetOpacity = isBraking ? 0.08 : isBoosting ? 0.88 : 0.18 + speedNorm * 0.55;
    windWaveMat.opacity += (targetOpacity - windWaveMat.opacity) * 0.18;
    const waveFreq = 12 + speedNorm * 16 + (isBoosting ? 8 : 0);

    for (const w of carWindWaves) {
      const pos = w.geo.attributes.position.array;
      for (let i = 0; i <= w.segs; i++) {
        const t = i / w.segs;
        const z = w.zStart + (w.zEnd - w.zStart) * t;
        const archY = w.arch * Math.sin(t * Math.PI);
        const rippleY = Math.sin(z * 1.9 - timeSec * waveFreq + w.phaseOffset) * w.amp * (0.4 + speedNorm);
        const rippleX = Math.cos(z * 1.6 - timeSec * waveFreq + w.phaseOffset) * (w.amp * 0.7) * (0.3 + speedNorm);
        pos[i * 3] = w.baseX + rippleX;
        pos[i * 3 + 1] = w.baseY + archY + rippleY;
        pos[i * 3 + 2] = z;
      }
      w.geo.attributes.position.needsUpdate = true;
    }
  }

  // Highway Wind-Wave Gusts around the car
  const speedStreaks = [];
  const streakGeo = new THREE.BoxGeometry(0.035, 0.035, 4.2);
  const streakMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.16 });
  for (let i = 0; i < 24; i++) {
    const s = new THREE.Mesh(streakGeo, streakMat);
    const side = i % 2 === 0 ? -1 : 1;
    s.position.set(side * (2.6 + Math.random() * (ROAD_WIDTH / 2 + 1.5)), 0.7 + Math.random() * 3.8, 10 - Math.random() * 90);
    scene.add(s);
    speedStreaks.push({ mesh: s, phase: Math.random() * Math.PI * 2, baseX: s.position.x, baseY: s.position.y });
  }

  // Weather FX Pool (Cyberpunk Rain Streaks / Desert Canyon Dust Motes)
  const weatherDrops = [];
  const weatherGeo = new THREE.BoxGeometry(0.04, 0.75, 0.04);
  const weatherMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.42 });
  const weatherCount = IS_MOBILE ? 20 : 48;
  for (let i = 0; i < weatherCount; i++) {
    const m = new THREE.Mesh(weatherGeo, weatherMat);
    m.position.set((Math.random() - 0.5) * 28, 1 + Math.random() * 14, 6 - Math.random() * 48);
    m.visible = false;
    scene.add(m);
    weatherDrops.push({ mesh: m, spd: 16 + Math.random() * 10 });
  }

  // Reusable Object Pools (Traffic Cars, Coins, Ramps/Pads, Sparks) -> 0 GC Stutter
  const trafficMeshPool = new Map();
  function acquireTrafficMesh(kind, color) {
    let bucket = trafficMeshPool.get(kind);
    if (bucket && bucket.length > 0) {
      const mesh = bucket.pop();
      if (mesh.userData && mesh.userData.bodyMat) {
        mesh.userData.bodyMat.color.setHex(color);
      }
      if (mesh.userData && mesh.userData.tailMat) {
        mesh.userData.tailMat.color.setHex(0xff2a55);
        mesh.userData.tlL.scale.set(1, 1, 1);
        mesh.userData.tlR.scale.set(1, 1, 1);
      }
      mesh.visible = true;
      return mesh;
    }
    const mesh = createVehicleMesh(kind, color, false);
    scene.add(mesh);
    return mesh;
  }

  function releaseTrafficMesh(car) {
    if (!car || !car.mesh) return;
    car.mesh.visible = false;
    let bucket = trafficMeshPool.get(car.kind);
    if (!bucket) {
      bucket = [];
      trafficMeshPool.set(car.kind, bucket);
    }
    bucket.push(car.mesh);
  }

  // 3D Collectible Metallic Gold Coin Geometry & Pool
  const coinGeo = new THREE.CylinderGeometry(0.6, 0.6, 0.14, IS_MOBILE ? 14 : 20);
  coinGeo.rotateX(Math.PI / 2);
  const coinMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.9, roughness: 0.16 });
  const coinPool = [];
  function acquireCoinMesh() {
    if (coinPool.length > 0) {
      const m = coinPool.pop();
      m.visible = true;
      return m;
    }
    const m = new THREE.Mesh(coinGeo, coinMat);
    scene.add(m);
    return m;
  }
  function releaseCoinMesh(mesh) {
    if (!mesh) return;
    mesh.visible = false;
    coinPool.push(mesh);
  }

  // ---------------------------------------------------------------------------
  // Game State
  // ---------------------------------------------------------------------------
  let selectedMode = "easy";
  let selectedRoad = "neon";
  let state = "menu"; // menu | playing | paused | crashing | gameover

  let player = {
    lane: 1,
    x: 0,
    w: 1.95,
    len: 4.2,
    tilt: 0,
    boosting: false,
    braking: false,
    jumpY: 0,
    jumpVy: 0,
    driftBoostTimer: 0,
    padBoostTimer: 0,
    driftSteerCount: 0,
    driftWindowTimer: 0,
  };

  let speed = 0;
  let score = 0;
  let distanceMeters = 0;
  let nearMisses = 0;
  let elapsedTime = 0;
  let spawnTimer = 0;
  let crashTimer = 0;
  let shakeTime = 0;

  let traffic = [];
  let coins = [];
  let trackFeatures = [];
  let particles = [];
  let coinTimer = 0;
  let featureTimer = 2.6;
  let coinsCollected = 0;
  let coinCombo = 0;
  let comboTimer = 0;
  let nearMissChain = 0;
  let nearMissChainTimer = 0;
  let level = 1;
  let nextLevelDist = 500;
  let lastFrameTime = 0;

  const MP_FINISH_METERS = 10000;
  const MP_MAX_SECONDS = 240; // 4:00 max multiplayer match length
  const MP_MAX_PLAYERS = 5;
  const MP_GRID_LAYOUT = [
    { lane: 2, zOffset: 0 },
    { lane: 1, zOffset: 0 },
    { lane: 3, zOffset: 0 },
    { lane: 0, zOffset: 0 },
    { lane: 4, zOffset: 0 },
  ];

  // Online Multiplayer (Up to 5 Players via shared MQTT over WebSockets room channel)
  const mp = {
    active: false,
    raceActive: false,
    raceElapsed: 0,
    isHost: false,
    maxPlayers: 5,
    client: null,
    connected: false,
    roomCode: "",
    myId: `p_${Date.now().toString(36).slice(-4)}${Math.random().toString(36).slice(2, 7)}`,
    myName: "",
    myCarIdx: 0,
    players: new Map(),
    syncTimer: 0,
    joinRetryTimer: null,
    joinTimeoutTimer: null,
    rematchRequesters: new Set(),
    resultReason: "",
  };

  function getMyDefaultName(slot = 0) {
    const typed = mp.myName.trim();
    if (typed) return typed.slice(0, 12);
    return slot === 0 ? "Host (P1)" : `Player ${slot + 1}`;
  }

  function serializeMpRoster() {
    return Array.from(mp.players.values())
      .sort((a, b) => a.slot - b.slot)
      .map((p) => ({
        id: p.id,
        name: p.name,
        slot: p.slot,
        carIdx: p.carIdx,
        isHost: p.isHost,
        alive: p.alive !== false,
        finished: Boolean(p.finished),
        coins: p.coins || 0,
        score: p.score || 0,
        dist: p.dist || 0,
      }));
  }

  function getMpStandings() {
    return Array.from(mp.players.values()).sort((a, b) => {
      const aOk = a.alive || a.finished ? 1 : 0;
      const bOk = b.alive || b.finished ? 1 : 0;
      if (aOk !== bOk) return bOk - aOk;
      if ((b.coins || 0) !== (a.coins || 0)) return (b.coins || 0) - (a.coins || 0);
      if (Math.floor(b.score || 0) !== Math.floor(a.score || 0)) {
        return Math.floor(b.score || 0) - Math.floor(a.score || 0);
      }
      if ((b.dist || 0) !== (a.dist || 0)) return (b.dist || 0) - (a.dist || 0);
      return a.slot - b.slot;
    });
  }

  let lastMpLbKey = "";
  let mpRadarInitialized = false;
  const mpRadarDotMap = new Map();

  function renderMpLeaderboard() {
    if (!mpLeaderboardEl || !mp.active) return;
    const me = mp.players.get(mp.myId);
    if (me) {
      me.coins = coinsCollected;
      me.score = Math.floor(score);
      me.dist = distanceMeters;
      me.lane = player.lane;
      me.x = player.x;
    }
    const list = getMpStandings();
    const lbKey = list
      .map((p) => `${p.id}:${p.carIdx}:${p.name}:${p.coins || 0}:${p.alive ? 1 : 0}:${p.finished ? 1 : 0}`)
      .join("|");

    if (lbKey !== lastMpLbKey) {
      lastMpLbKey = lbKey;
      mpLeaderboardEl.innerHTML = "";
      list.forEach((p, idx) => {
        const car = MP_CAR_FLEET[p.carIdx] || MP_CAR_FLEET[0];
        const row = document.createElement("div");
        row.className = `mp-lb-row${p.id === mp.myId ? " me" : ""}${!p.alive && !p.finished ? " crashed" : ""}`;

        const nameWrap = document.createElement("span");
        nameWrap.className = "mp-lb-name";
        const dot = document.createElement("span");
        dot.className = "mp-roster-dot";
        dot.style.background = car.css;
        nameWrap.appendChild(dot);
        nameWrap.appendChild(document.createTextNode(`${idx + 1}. ${p.name}`));

        const stat = document.createElement("span");
        const statusIcon = p.finished ? "🏁" : !p.alive ? "💥" : "";
        stat.textContent = `🪙${p.coins || 0}${statusIcon}`;

        row.appendChild(nameWrap);
        row.appendChild(stat);
        mpLeaderboardEl.appendChild(row);
      });

      const topRival = list.find((p) => p.id !== mp.myId);
      if (topRival) {
        hudFriendScore.textContent = `🪙 ${topRival.coins || 0}${!topRival.alive && !topRival.finished ? " 💥" : topRival.finished ? " 🏁" : ""}`;
      } else {
        hudFriendScore.textContent = `🪙 ${coinsCollected}`;
      }
    }
    renderMpRadar();
  }

  function renderMpRadar() {
    if (!mpRadarEl || !mp.active) return;
    if (!mpRadarInitialized) {
      mpRadarInitialized = true;
      mpRadarEl.innerHTML = "";
      const lanesWrap = document.createElement("div");
      lanesWrap.className = "mp-radar-lanes";
      for (let i = 0; i < LANE_COUNT; i++) {
        const col = document.createElement("div");
        col.className = "mp-radar-lane";
        lanesWrap.appendChild(col);
      }
      mpRadarEl.appendChild(lanesWrap);
    }

    mpRadarDotMap.forEach((dotEl, pid) => {
      const p = mp.players.get(pid);
      if (!p || (!p.alive && !p.finished)) {
        dotEl.style.display = "none";
      }
    });

    mp.players.forEach((p) => {
      if (!p.alive && !p.finished) return;
      const car = MP_CAR_FLEET[p.carIdx] || MP_CAR_FLEET[0];
      let dot = mpRadarDotMap.get(p.id);
      if (!dot) {
        dot = document.createElement("span");
        mpRadarEl.appendChild(dot);
        mpRadarDotMap.set(p.id, dot);
      }
      dot.style.display = "";
      dot.className = `mp-radar-dot${p.id === mp.myId ? " me" : ""}`;
      dot.style.background = car.css;
      const xVal = p.id === mp.myId ? player.x : p.x;
      const normX = ((xVal + ROAD_WIDTH / 2) / ROAD_WIDTH) * 100;
      const dDiff = p.id === mp.myId ? 0 : (p.dist || 0) - distanceMeters;
      const pctY = Math.max(12, Math.min(88, 62 - (dDiff / 60) * 44));
      dot.style.left = `${Math.max(8, Math.min(92, normX))}%`;
      dot.style.top = `${pctY}%`;
    });
  }

  function sendMp(payload) {
    if (!mp.client || !mp.client.connected || !mp.roomCode) return;
    try {
      mp.client.publish(
        `turbolane3/room/${mp.roomCode}/all`,
        JSON.stringify({ ...payload, senderId: mp.myId })
      );
    } catch {
      // Ignore transient publish errors
    }
  }

  // ---------------------------------------------------------------------------
  // Storage Helpers
  // ---------------------------------------------------------------------------
  function getBestScore(modeId) {
    try {
      return Number(localStorage.getItem(`turboLane3_best_${modeId}`)) || 0;
    } catch {
      return 0;
    }
  }

  function saveBestScore(modeId, val) {
    try {
      localStorage.setItem(`turboLane3_best_${modeId}`, String(val));
    } catch {
      // Ignore storage errors
    }
  }

  // ---------------------------------------------------------------------------
  // Responsive Resize
  // ---------------------------------------------------------------------------
  function resizeRenderer() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, IS_MOBILE ? 1.15 : 1.75));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Slightly wider FOV on narrow portrait mobile screens so the 6-lane highway stays clear
    camera.fov = w < 520 ? 78 : 66;
    camera.updateProjectionMatrix();
  }

  function getLaneCenterX(laneIndex) {
    return LANE_CENTERS[laneIndex];
  }

  // ---------------------------------------------------------------------------
  // Menu & UI Sync
  // ---------------------------------------------------------------------------
  function updateMenuUI() {
    modeOptionBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === selectedMode);
    });
    roadOptionBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.road === selectedRoad);
    });
    menuModeLabel.textContent = MODES[selectedMode].label;
    menuBestScore.textContent = getBestScore(selectedMode).toLocaleString();
    menuSoundBtn.textContent = sfx.enabled ? "🔊 Sound: ON" : "🔇 Sound: OFF";
    btnSound.textContent = sfx.enabled ? "🔊" : "🔇";
  }

  function showCallout(text) {
    calloutEl.textContent = text;
    calloutEl.classList.remove("hidden");
    calloutEl.style.animation = "none";
    void calloutEl.offsetWidth;
    calloutEl.style.animation = "";
    clearTimeout(showCallout._tid);
    showCallout._tid = setTimeout(() => calloutEl.classList.add("hidden"), 700);
  }

  const sparkGeoShared = new THREE.BoxGeometry(0.18, 0.18, 0.18);
  const sparkMatCache = new Map();
  const particlePool = [];
  function getSparkMaterial(hex) {
    let mat = sparkMatCache.get(hex);
    if (!mat) {
      mat = new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: 1 });
      sparkMatCache.set(hex, mat);
    }
    return mat;
  }

  const featureGeos = {
    ramp: new THREE.BoxGeometry(2.5, 0.45, 3.6),
    rampStripe: new THREE.BoxGeometry(2.2, 0.08, 0.7),
    pad: new THREE.BoxGeometry(2.5, 0.08, 3.4),
    padInner: new THREE.BoxGeometry(1.7, 0.1, 2.2),
  };
  const featureMats = {
    ramp: new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.45, roughness: 0.4 }),
    rampStripe: new THREE.MeshBasicMaterial({ color: 0xfef08a }),
    pad: new THREE.MeshBasicMaterial({ color: 0x00e5ff }),
    padInner: new THREE.MeshBasicMaterial({ color: 0xfde047 }),
  };
  const featurePool = { ramp: [], pad: [] };

  function releaseFeatureMesh(f) {
    if (!f || !f.mesh) return;
    f.mesh.visible = false;
    (featurePool[f.kind] || featurePool.pad).push(f.mesh);
  }

  function releaseParticleMesh(p) {
    if (!p || !p.mesh) return;
    p.mesh.visible = false;
    particlePool.push(p.mesh);
  }

  function clearTrafficAndParticles() {
    for (const car of traffic) releaseTrafficMesh(car);
    for (const coin of coins) releaseCoinMesh(coin.mesh);
    for (const f of trackFeatures) releaseFeatureMesh(f);
    for (const p of particles) releaseParticleMesh(p);
    traffic = [];
    coins = [];
    trackFeatures = [];
    particles = [];
    lastMpLbKey = "";
  }

  function spawnSparkBurst(x, y, z, colorList, count = 10) {
    const actualCount = IS_MOBILE ? Math.min(6, count) : count;
    for (let k = 0; k < actualCount; k++) {
      const hex = colorList[Math.floor(Math.random() * colorList.length)];
      const mat = getSparkMaterial(hex);
      let m = particlePool.pop();
      if (!m) {
        m = new THREE.Mesh(sparkGeoShared, mat);
        scene.add(m);
      } else {
        m.material = mat;
        m.scale.set(1, 1, 1);
        m.visible = true;
      }
      m.position.set(x, y, z);
      const ang = Math.random() * Math.PI * 2;
      particles.push({
        mesh: m,
        vx: Math.cos(ang) * (3 + Math.random() * 5),
        vy: 2 + Math.random() * 5,
        vz: Math.sin(ang) * (3 + Math.random() * 5),
        life: 0.35 + Math.random() * 0.2,
        maxLife: 0.55,
      });
    }
  }

  function spawnTrackFeature(kind, laneIdx) {
    const x = getLaneCenterX(laneIdx);
    const bucket = featurePool[kind] || featurePool.pad;
    let group = bucket.pop();
    if (!group) {
      group = new THREE.Group();
      if (kind === "ramp") {
        const ramp = new THREE.Mesh(featureGeos.ramp, featureMats.ramp);
        ramp.rotation.x = 0.22;
        ramp.position.y = 0.36;
        const stripe = new THREE.Mesh(featureGeos.rampStripe, featureMats.rampStripe);
        stripe.position.set(0, 0.65, 0.4);
        stripe.rotation.x = 0.22;
        group.add(ramp, stripe);
      } else {
        const pad = new THREE.Mesh(featureGeos.pad, featureMats.pad);
        pad.position.y = 0.04;
        const inner = new THREE.Mesh(featureGeos.padInner, featureMats.padInner);
        inner.position.y = 0.06;
        group.add(pad, inner);
      }
      scene.add(group);
    } else {
      group.visible = true;
    }
    group.position.set(x, 0, SPAWN_Z);
    trackFeatures.push({ mesh: group, kind, lane: laneIdx, x, z: SPAWN_Z, hit: false });
  }

  // ---------------------------------------------------------------------------
  // Game Lifecycle
  // ---------------------------------------------------------------------------
  function runCountdown() {
    if (!countdownEl) return;
    clearTimeout(runCountdown._t1);
    clearTimeout(runCountdown._t2);
    clearTimeout(runCountdown._t3);
    clearTimeout(runCountdown._t4);
    const showStep = (txt, isGo) => {
      countdownEl.textContent = txt;
      countdownEl.classList.toggle("go", Boolean(isGo));
      countdownEl.classList.remove("hidden");
      countdownEl.style.animation = "none";
      void countdownEl.offsetWidth;
      countdownEl.style.animation = "";
      sfx.playCountdown(Boolean(isGo));
    };
    showStep("3", false);
    runCountdown._t1 = setTimeout(() => showStep("2", false), 420);
    runCountdown._t2 = setTimeout(() => showStep("1", false), 840);
    runCountdown._t3 = setTimeout(() => showStep("GO!", true), 1260);
    runCountdown._t4 = setTimeout(() => countdownEl.classList.add("hidden"), 1750);
  }

  function startGame(isMultiplayer = false) {
    sfx.ensureContext();
    mp.active = Boolean(isMultiplayer);
    const mode = MODES[selectedMode];

    clearTrafficAndParticles();
    applyRoadTheme(selectedRoad);
    finishArch.visible = false;
    hudProgressFill.style.width = "0%";

    state = "playing";

    if (mp.active) {
      mp.raceActive = true;
      mp.raceElapsed = 0;
      mp.rematchRequesters.clear();
      mp.resultReason = "";
      mp.syncTimer = 0;

      if (!mp.players.has(mp.myId)) {
        mp.players.set(mp.myId, {
          id: mp.myId,
          name: getMyDefaultName(0),
          slot: 0,
          carIdx: mp.myCarIdx,
          isHost: mp.isHost,
          alive: true,
          finished: false,
          coins: 0,
          score: 0,
          dist: 0,
        });
      }

      mp.players.forEach((p) => {
        const g = MP_GRID_LAYOUT[p.slot % MP_GRID_LAYOUT.length];
        p.alive = true;
        p.finished = false;
        p.coins = 0;
        p.score = 0;
        p.dist = 0;
        p.targetDist = 0;
        p.lane = g.lane;
        p.x = getLaneCenterX(g.lane);
        p.targetX = p.x;
        p.tilt = 0;
        p.braking = false;
        p.boosting = false;
      });

      const me = mp.players.get(mp.myId);
      const myGrid = MP_GRID_LAYOUT[(me ? me.slot : 0) % MP_GRID_LAYOUT.length];
      player.lane = myGrid.lane;
      player.x = getLaneCenterX(player.lane);
      player.tilt = 0;
      player.boosting = false;
      player.braking = false;
      playerMesh.position.set(player.x, 0, 0);
      playerMesh.rotation.set(0, 0, 0);

      const myCarSpec = MP_CAR_FLEET[(me ? me.carIdx : mp.myCarIdx) % MP_CAR_FLEET.length];
      if (playerMesh.userData && playerMesh.userData.bodyMat) {
        playerMesh.userData.bodyMat.color.setHex(myCarSpec.color);
      }

      hideAllMpMeshes();
      mp.players.forEach((p) => {
        if (p.id === mp.myId) return;
        const pGrid = MP_GRID_LAYOUT[p.slot % MP_GRID_LAYOUT.length];
        const m = getOrCreateMpMesh(p);
        m.visible = true;
        m.position.set(p.x, 0, pGrid.zOffset - myGrid.zOffset);
        m.rotation.set(0, 0, 0);
      });

      hudFriendStat.classList.remove("hidden");
      hudFriendScore.textContent = "🪙 0";
      if (mpRadarEl) mpRadarEl.classList.remove("hidden");
      if (mpLeaderboardEl) mpLeaderboardEl.classList.remove("hidden");
    } else {
      mp.raceActive = false;
      player.lane = 2;
      player.x = getLaneCenterX(player.lane);
      player.tilt = 0;
      player.boosting = false;
      player.braking = false;
      playerMesh.position.set(player.x, 0, 0);
      playerMesh.rotation.set(0, 0, 0);

      const activeDot = document.querySelector("#car-color-options .paint-dot.active");
      if (activeDot && playerMesh.userData && playerMesh.userData.bodyMat) {
        playerMesh.userData.bodyMat.color.setHex(Number(activeDot.dataset.color));
      }

      hideAllMpMeshes();
      hudFriendStat.classList.add("hidden");
      if (mpRadarEl) mpRadarEl.classList.add("hidden");
      if (mpLeaderboardEl) mpLeaderboardEl.classList.add("hidden");
    }

    speed = mode.baseSpeed;
    score = 0;
    distanceMeters = 0;
    nearMisses = 0;
    elapsedTime = 0;
    spawnTimer = 0.45;
    coinTimer = 0.7;
    featureTimer = 2.4;
    coinsCollected = 0;
    coinCombo = 0;
    comboTimer = 0;
    nearMissChain = 0;
    nearMissChainTimer = 0;
    player.jumpY = 0;
    player.jumpVy = 0;
    player.driftBoostTimer = 0;
    player.padBoostTimer = 0;
    player.driftSteerCount = 0;
    player.driftWindowTimer = 0;
    hudCoins.textContent = "🪙 0";
    level = 1;
    nextLevelDist = 500;
    crashTimer = 0;
    shakeTime = 0;
    applyThemeOverlay(selectedRoad, true);

    hudModeBadge.textContent = mode.label.toUpperCase();
    hudModeBadge.className = `badge ${mode.badgeClass}`.trim();
    hudBest.textContent = getBestScore(selectedMode).toLocaleString();
    if (mp.active) renderMpLeaderboard();

    screenMenu.classList.add("hidden");
    screenPause.classList.add("hidden");
    screenGameover.classList.add("hidden");
    if (screenMulti) screenMulti.classList.add("hidden");
    hud.classList.remove("hidden");
    touchControls.classList.remove("hidden");
    const isExtreme = selectedMode === "extreme";
    touchBrake.classList.toggle("hidden", !isExtreme);
    desktopBrakeBtn.classList.toggle("hidden", !isExtreme);
    if (extremeVignette) extremeVignette.classList.toggle("hidden", !isExtreme);
    sfx.startMusic(selectedMode);
    runCountdown();
  }

  function pauseGame() {
    if (state !== "playing") return;
    state = "paused";
    sfx.stopMusic();
    screenPause.classList.remove("hidden");
  }

  function resumeGame() {
    if (state !== "paused") return;
    state = "playing";
    screenPause.classList.add("hidden");
    sfx.startMusic(selectedMode);
    lastFrameTime = performance.now();
  }

  function goToMenu() {
    state = "menu";
    mp.active = false;
    mp.raceActive = false;
    hideAllMpMeshes();
    hudFriendStat.classList.add("hidden");
    if (mpRadarEl) mpRadarEl.classList.add("hidden");
    if (mpLeaderboardEl) mpLeaderboardEl.classList.add("hidden");
    sfx.stopMusic();
    hud.classList.add("hidden");
    touchControls.classList.add("hidden");
    touchBrake.classList.add("hidden");
    desktopBrakeBtn.classList.add("hidden");
    if (extremeVignette) extremeVignette.classList.add("hidden");
    applyThemeOverlay(selectedRoad, false);
    screenPause.classList.add("hidden");
    screenGameover.classList.add("hidden");
    screenMenu.classList.remove("hidden");
    updateMenuUI();
  }

  function getAliveMpPlayers() {
    return Array.from(mp.players.values()).filter((p) => p.alive);
  }

  function checkMpEndCondition() {
    if (!mp.active || !mp.raceActive) return false;
    const total = mp.players.size;
    const aliveList = getAliveMpPlayers();
    if (total >= 2 && aliveList.length <= 1) {
      mp.raceActive = false;
      const winner = aliveList[0] || getMpStandings()[0];
      const reason = winner && winner.id === mp.myId ? "last_survivor_win" : "last_survivor_over";
      if (state === "playing") {
        mp.resultReason = reason;
        sfx.stopMusic();
        if (winner && winner.id === mp.myId) sfx.playLevelUp();
        finishGameOver();
      } else if (state === "gameover") {
        refreshMpGameOverView();
      }
      return true;
    }
    return false;
  }

  function triggerCrash(hitCar) {
    state = "crashing";
    crashTimer = 0.65;
    shakeTime = 0.48;
    player.boosting = false;
    player.braking = false;
    sfx.stopMusic();
    sfx.playCrash();
    if (mp.active) {
      const me = mp.players.get(mp.myId);
      if (me) {
        me.alive = false;
        me.score = Math.floor(score);
        me.coins = coinsCollected;
        me.dist = distanceMeters;
      }
      mp.resultReason = "crashed";
      sendMp({
        type: "crash",
        score: Math.floor(score),
        coins: coinsCollected,
        dist: distanceMeters,
      });
      renderMpLeaderboard();
      const aliveCount = getAliveMpPlayers().length;
      if (mp.players.size >= 2 && aliveCount <= 1) {
        mp.raceActive = false;
      }
    }

    const cx = (player.x + hitCar.x) / 2;
    const cz = hitCar.z / 2;
    const sparkColors = [0xff3d71, 0xfbbf24, 0xf97316, 0xffffff];
    spawnSparkBurst(cx, 0.8, cz, sparkColors, IS_MOBILE ? 12 : 24);
  }

  function refreshMpGameOverView() {
    if (!mp.active) return;
    const overTag = screenGameover.querySelector(".crash-tag");
    const overTitle = screenGameover.querySelector("h2");
    const overSub = screenGameover.querySelector(".subtitle");

    const me = mp.players.get(mp.myId);
    if (me) {
      me.coins = coinsCollected;
      me.score = Math.floor(score);
      me.dist = distanceMeters;
    }

    const standings = getMpStandings();
    const myRank = standings.findIndex((p) => p.id === mp.myId) + 1;
    const aliveOthers = standings.filter((p) => p.id !== mp.myId && p.alive).length;
    const winner = standings[0];

    if (me && !me.alive && mp.raceActive && aliveOthers >= 1) {
      overTag.textContent = "CRASHED!";
      overTitle.textContent = `RACE IN PROGRESS (#${myRank}/${standings.length})`;
      overSub.textContent = `${aliveOthers} friend${aliveOthers > 1 ? "s" : ""} still racing live...`;
    } else if (mp.resultReason === "distance_or_time" || !mp.raceActive) {
      const iWon = winner && winner.id === mp.myId;
      overTag.textContent = iWon ? "🏆 VICTORY!" : `🏁 #${myRank} PLACE`;
      overTitle.textContent = iWon ? "YOU WIN!" : `${winner ? winner.name.toUpperCase() : "FRIEND"} WINS!`;
      overSub.textContent = `Final Standings (${standings.length} Racers)`;
    } else {
      overTag.textContent = "CRASHED!";
      overTitle.textContent = "RACE FAILED";
      overSub.textContent = "You hit another vehicle.";
    }

    overMpResult.innerHTML = "";
    const listEl = document.createElement("div");
    listEl.className = "mp-standings-list";
    const medals = ["🥇", "🥈", "🥉", "4️⃣", "5️⃣"];
    standings.forEach((p, idx) => {
      const car = MP_CAR_FLEET[p.carIdx] || MP_CAR_FLEET[0];
      const row = document.createElement("div");
      row.className = `mp-standing-row${p.id === mp.myId ? " me" : ""}`;

      const left = document.createElement("span");
      left.className = "mp-lb-name";
      const dot = document.createElement("span");
      dot.className = "mp-roster-dot";
      dot.style.background = car.css;
      left.appendChild(dot);
      const label = document.createTextNode(
        `${medals[idx] || `${idx + 1}.`} ${p.name}${p.id === mp.myId ? " (YOU)" : ""} • ${car.name}`
      );
      left.appendChild(label);

      const right = document.createElement("span");
      const status = p.finished ? " 🏁" : !p.alive ? " 💥" : " 🏎️";
      right.textContent = `🪙 ${p.coins || 0}${status}`;

      row.appendChild(left);
      row.appendChild(right);
      listEl.appendChild(row);
    });
    overMpResult.appendChild(listEl);
    overMpResult.classList.remove("hidden");
  }

  function finishGameOver() {
    state = "gameover";
    touchControls.classList.add("hidden");
    desktopBrakeBtn.classList.add("hidden");
    if (extremeVignette) extremeVignette.classList.add("hidden");

    const finalScore = Math.floor(score);
    const prevBest = getBestScore(selectedMode);
    const isNewBest = finalScore > prevBest;
    const best = isNewBest ? finalScore : prevBest;
    if (isNewBest) saveBestScore(selectedMode, best);

    overScore.textContent = finalScore.toLocaleString();
    overBest.textContent = best.toLocaleString();
    overDistance.textContent = `${Math.floor(distanceMeters)} m`;
    overNearmiss.textContent = String(nearMisses);
    overNewBest.classList.toggle("hidden", !isNewBest);

    const overTag = screenGameover.querySelector(".crash-tag");
    const overTitle = screenGameover.querySelector("h2");
    const overSub = screenGameover.querySelector(".subtitle");

    if (mp.active) {
      refreshMpGameOverView();
    } else {
      overTag.textContent = "CRASHED!";
      overTitle.textContent = "RACE FAILED";
      overSub.textContent = "You hit another vehicle.";
      overMpResult.classList.add("hidden");
    }

    screenGameover.classList.remove("hidden");
  }

  // ---------------------------------------------------------------------------
  // Steering & Controls
  // ---------------------------------------------------------------------------
  function steer(dir) {
    if (state !== "playing") return;
    const nextLane = Math.max(0, Math.min(LANE_COUNT - 1, player.lane + dir));
    if (nextLane !== player.lane) {
      player.lane = nextLane;
      player.tilt = -dir * (selectedRoad === "desert" ? 0.22 : 0.16);
      sfx.playSteer();

      // Theme-specific steering mechanics
      if (selectedRoad === "neon" || selectedRoad === "touge") {
        player.driftSteerCount = player.driftWindowTimer > 0 ? player.driftSteerCount + 1 : 1;
        player.driftWindowTimer = 1.25;
        if (player.driftSteerCount >= 2) {
          player.driftSteerCount = 0;
          if (selectedRoad === "neon") {
            player.driftBoostTimer = 1.35;
            score += Math.round(75 * MODES[selectedMode].scoreMult);
            spawnSparkBurst(player.x, 0.35, 1.4, [0x00e5ff, 0xff3d71, 0xffffff], 10);
            showCallout("⚡ DRIFT BOOST!");
          } else if (speed > 200) {
            score += Math.round(85 * MODES[selectedMode].scoreMult);
            spawnSparkBurst(player.x, 0.3, 1.5, [0xfef08a, 0x38bdf8], 8);
            showCallout("🏔️ TOUGE DRIFT +85!");
          }
        }
      } else if (selectedRoad === "desert") {
        spawnSparkBurst(player.x, 0.2, 1.5, [0xfdba74, 0xd97706], 6);
      }
    } else if (selectedRoad === "touge" && (player.lane === 0 || player.lane === LANE_COUNT - 1)) {
      // Midnight Mountain Touge: Guardrail Scrape Sparks along outer steel barriers
      const railX = player.lane === 0 ? -ROAD_WIDTH / 2 - 0.5 : ROAD_WIDTH / 2 + 0.5;
      spawnSparkBurst(railX, 0.55, 0.4, [0xfef08a, 0xf97316, 0xffffff], 14);
      score += Math.round(60 * MODES[selectedMode].scoreMult);
      shakeTime = 0.12;
      showCallout("⚡ RAIL SCRAPE +60!");
    }
  }

  function setBoost(active) {
    if (state !== "playing") {
      player.boosting = false;
      return;
    }
    player.boosting = active;
    touchBoost.classList.toggle("pressed", active);
  }

  function setBrake(active) {
    if (state !== "playing" || selectedMode !== "extreme") {
      player.braking = false;
      return;
    }
    player.braking = active;
    touchBrake.classList.toggle("pressed", active);
    desktopBrakeBtn.classList.toggle("pressed", active);
  }

  window.addEventListener("keydown", (e) => {
    const tag = e.target && e.target.tagName;
    const feedbackOpen = screenFeedback && !screenFeedback.classList.contains("hidden");
    const multiOpen = screenMulti && !screenMulti.classList.contains("hidden");
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || feedbackOpen || multiOpen) {
      if (e.key === "Escape" && feedbackOpen) closeFeedback();
      if (e.key === "Escape" && multiOpen) closeMultiLobby();
      return;
    }

    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
      e.preventDefault();
      steer(-1);
    } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
      e.preventDefault();
      steer(1);
    } else if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
      e.preventDefault();
      setBoost(true);
    } else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
      e.preventDefault();
      setBrake(true);
    } else if (e.key === "p" || e.key === "P" || e.key === "Escape") {
      if (state === "playing") pauseGame();
      else if (state === "paused") resumeGame();
    } else if (e.key === "Enter" || e.key === " ") {
      if (state === "menu") startGame();
      else if (state === "gameover") startGame();
    }
  });

  window.addEventListener("keyup", (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
      setBoost(false);
    } else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
      setBrake(false);
    }
  });

  const bindTap = (el, fn) => {
    el.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      fn();
    });
  };
  bindTap(touchLeft, () => steer(-1));
  bindTap(touchRight, () => steer(1));

  touchBoost.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    setBoost(true);
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach((evt) => {
    touchBoost.addEventListener(evt, () => setBoost(false));
  });

  [touchBrake, desktopBrakeBtn].forEach((btn) => {
    btn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      setBrake(true);
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach((evt) => {
      btn.addEventListener(evt, () => setBrake(false));
    });
  });

  // Swipe gestures on canvas
  let swipeStartX = null;
  let swipeStartY = null;
  canvas.addEventListener("pointerdown", (e) => {
    if (state !== "playing") return;
    swipeStartX = e.clientX;
    swipeStartY = e.clientY;
  });
  canvas.addEventListener("pointermove", (e) => {
    if (state !== "playing" || swipeStartX === null) return;
    const dx = e.clientX - swipeStartX;
    const dy = e.clientY - swipeStartY;
    if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy)) {
      steer(dx > 0 ? 1 : -1);
      swipeStartX = null;
      swipeStartY = null;
    }
  });
  canvas.addEventListener("pointerup", () => {
    swipeStartX = null;
    swipeStartY = null;
  });

  // UI Buttons
  modeOptionBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedMode = btn.dataset.mode;
      updateMenuUI();
    });
  });

  roadOptionBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedRoad = btn.dataset.road;
      applyRoadTheme(selectedRoad);
      updateMenuUI();
    });
  });

  paintDotBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const hex = Number(btn.dataset.color);
      paintDotBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (playerMesh.userData && playerMesh.userData.bodyMat) {
        playerMesh.userData.bodyMat.color.setHex(hex);
      }
    });
  });

  const toggleSound = () => {
    sfx.enabled = !sfx.enabled;
    if (!sfx.enabled) {
      sfx.stopMusic();
    } else if (state === "playing") {
      sfx.startMusic(selectedMode);
    }
    updateMenuUI();
  };

  menuSoundBtn.addEventListener("click", toggleSound);
  btnSound.addEventListener("click", toggleSound);
  btnPause.addEventListener("click", pauseGame);
  document.getElementById("btn-start").addEventListener("click", () => startGame(false));
  document.getElementById("btn-resume").addEventListener("click", resumeGame);
  document.getElementById("btn-restart-pause").addEventListener("click", () => startGame(mp.active));
  document.getElementById("btn-menu-pause").addEventListener("click", goToMenu);
  document.getElementById("btn-retry").addEventListener("click", () => {
    if (mp.active && mp.isHost) {
      sendMp({
        type: "start",
        mode: selectedMode,
        road: selectedRoad,
        maxPlayers: mp.maxPlayers,
        players: serializeMpRoster(),
      });
      startGame(true);
    } else if (mp.active && !mp.isHost) {
      sendMp({ type: "rematch_request", name: getMyDefaultName() });
      const info = document.createElement("div");
      info.textContent = "⏳ Rematch requested! Waiting for Host...";
      overMpResult.prepend(info);
    } else {
      startGame(false);
    }
  });
  document.getElementById("btn-menu-over").addEventListener("click", goToMenu);

  // ---------------------------------------------------------------------------
  // Online Multiplayer Lobby (Up to 5 Friends via Shared MQTT WSS Room)
  // ---------------------------------------------------------------------------
  const screenMulti = document.getElementById("screen-multi");
  const mpHostIdle = document.getElementById("mp-host-idle");
  const mpHostActive = document.getElementById("mp-host-active");
  const mpRoomCodeEl = document.getElementById("mp-room-code");
  const mpJoinInput = document.getElementById("mp-join-input");
  const mpNameInput = document.getElementById("mp-name-input");
  const mpCarPickerEl = document.getElementById("mp-car-picker");
  const mpRosterCard = document.getElementById("mp-roster-card");
  const mpRosterListEl = document.getElementById("mp-roster-list");
  const mpPlayerCountEl = document.getElementById("mp-player-count");
  const mpPlayerMaxEl = document.getElementById("mp-player-max");
  const mpSizeButtons = document.querySelectorAll("#mp-size-picker .mp-size-btn");
  const mpStatusEl = document.getElementById("mp-status");
  const btnMpCreate = document.getElementById("btn-mp-create");
  const btnMpCopyLink = document.getElementById("btn-mp-copy-link");
  const btnMpJoin = document.getElementById("btn-mp-join");
  const btnMpStart = document.getElementById("btn-mp-start");

  const WSS_BROKERS = [
    "wss://broker.emqx.io:8084/mqtt",
    "wss://broker.hivemq.com:8884/mqtt",
  ];

  function setMpStatus(msg) {
    mpStatusEl.textContent = msg;
    mpStatusEl.classList.remove("hidden");
  }

  function getTakenCarOwner(carIdx) {
    for (const p of mp.players.values()) {
      if (p.id !== mp.myId && p.carIdx === carIdx) return p;
    }
    return null;
  }

  function findNextFreeCarIdx(preferred = 0) {
    if (!getTakenCarOwner(preferred)) return preferred;
    for (let i = 0; i < MP_CAR_FLEET.length; i++) {
      if (!getTakenCarOwner(i)) return i;
    }
    return preferred % MP_CAR_FLEET.length;
  }

  function syncMpSizeButtons() {
    mpSizeButtons.forEach((btn) => {
      const val = Number(btn.dataset.count);
      btn.classList.toggle("active", val === mp.maxPlayers);
    });
    if (mpPlayerMaxEl) mpPlayerMaxEl.textContent = String(mp.maxPlayers);
  }

  function findNextFreeSlot() {
    const used = new Set(Array.from(mp.players.values()).map((p) => p.slot));
    for (let s = 0; s < mp.maxPlayers; s++) {
      if (!used.has(s)) return s;
    }
    return -1;
  }

  function renderMpCarPicker() {
    if (!mpCarPickerEl) return;
    mpCarPickerEl.innerHTML = "";
    MP_CAR_FLEET.forEach((car) => {
      const takenBy = getTakenCarOwner(car.id);
      const isMine = mp.myCarIdx === car.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `mp-car-btn${isMine ? " active" : ""}${takenBy ? " taken" : ""}`;

      const swatch = document.createElement("span");
      swatch.className = "mp-car-swatch";
      swatch.style.background = car.css;

      const label = document.createElement("span");
      label.textContent = takenBy ? `${car.name} (${takenBy.name.slice(0, 5)})` : car.name;

      btn.appendChild(swatch);
      btn.appendChild(label);
      btn.addEventListener("click", () => selectMpCar(car.id));
      mpCarPickerEl.appendChild(btn);
    });
  }

  function renderMpRoster() {
    if (!mpRosterCard || !mpRosterListEl || !mpPlayerCountEl) return;
    const list = Array.from(mp.players.values()).sort((a, b) => a.slot - b.slot);
    mpRosterCard.classList.toggle("hidden", list.length === 0);
    mpPlayerCountEl.textContent = String(list.length);
    syncMpSizeButtons();
    mpRosterListEl.innerHTML = "";

    list.forEach((p) => {
      const car = MP_CAR_FLEET[p.carIdx] || MP_CAR_FLEET[0];
      const row = document.createElement("div");
      row.className = "mp-roster-item";

      const left = document.createElement("div");
      left.className = "mp-roster-left";
      const dot = document.createElement("span");
      dot.className = "mp-roster-dot";
      dot.style.background = car.css;
      const tags = [];
      if (p.isHost) tags.push("HOST");
      if (p.id === mp.myId) tags.push("YOU");
      const nameSpan = document.createElement("span");
      nameSpan.textContent = `${p.name}${tags.length ? ` (${tags.join(", ")})` : ""}`;
      left.appendChild(dot);
      left.appendChild(nameSpan);

      const right = document.createElement("span");
      right.className = "mp-roster-car";
      right.textContent = car.name;

      row.appendChild(left);
      row.appendChild(right);
      mpRosterListEl.appendChild(row);
    });

    if (mp.isHost) {
      btnMpStart.classList.toggle("hidden", list.length < 2);
      const isRoomFull = list.length >= mp.maxPlayers;
      btnMpStart.textContent = isRoomFull
        ? `START RACE (${list.length}/${mp.maxPlayers} READY!)`
        : `START RACE (${list.length}/${mp.maxPlayers} PLAYERS)`;
    } else {
      btnMpStart.classList.add("hidden");
    }
    renderMpCarPicker();
  }

  function selectMpCar(carIdx) {
    const owner = getTakenCarOwner(carIdx);
    if (owner) {
      setMpStatus(`⚠️ ${MP_CAR_FLEET[carIdx].name} is already picked by ${owner.name}! Choose another car.`);
      return;
    }
    mp.myCarIdx = carIdx;
    if (playerMesh.userData && playerMesh.userData.bodyMat) {
      playerMesh.userData.bodyMat.color.setHex(MP_CAR_FLEET[carIdx].color);
    }
    const me = mp.players.get(mp.myId);
    if (me) me.carIdx = carIdx;

    if (mp.roomCode && mp.client && mp.client.connected) {
      if (mp.isHost) {
        sendMp({
          type: "roster",
          mode: selectedMode,
          road: selectedRoad,
          maxPlayers: mp.maxPlayers,
          players: serializeMpRoster(),
        });
      } else {
        sendMp({ type: "pick_car", carIdx, name: getMyDefaultName(me ? me.slot : 1) });
      }
    }
    renderMpRoster();
  }

  function openMultiLobby() {
    screenMenu.classList.add("hidden");
    screenMulti.classList.remove("hidden");
    syncMpSizeButtons();
    renderMpCarPicker();
    renderMpRoster();
  }

  function closeMultiLobby() {
    screenMulti.classList.add("hidden");
    screenMenu.classList.remove("hidden");
  }

  function clearMpTimers() {
    if (mp.joinRetryTimer) {
      clearInterval(mp.joinRetryTimer);
      mp.joinRetryTimer = null;
    }
    if (mp.joinTimeoutTimer) {
      clearTimeout(mp.joinTimeoutTimer);
      mp.joinTimeoutTimer = null;
    }
  }

  function cleanupMpClient() {
    clearMpTimers();
    mp.connected = false;
    if (mp.client) {
      try {
        mp.client.end(true);
      } catch {
        // Ignore cleanup errors
      }
      mp.client = null;
    }
  }

  function spawnSyncedTraffic(items) {
    items.forEach((item) => {
      const template = VEHICLE_TYPES.find((v) => v.kind === item.kind) || VEHICLE_TYPES[0];
      const mesh = acquireTrafficMesh(template.kind, item.color);
      const x = getLaneCenterX(item.lane);
      mesh.position.set(x, 0, SPAWN_Z);
      traffic.push({
        mesh,
        kind: template.kind,
        lane: item.lane,
        targetLane: item.lane,
        x,
        z: SPAWN_Z,
        w: template.w,
        len: template.len,
        speedFactor: template.speedFactor,
        canLaneChange: false,
        changedLane: false,
        nearMissed: false,
      });
    });
  }

  function spawnSyncedCoin(laneIdx) {
    const mesh = acquireCoinMesh();
    const x = getLaneCenterX(laneIdx);
    mesh.position.set(x, 1.05, SPAWN_Z);
    coins.push({ mesh, x, z: SPAWN_Z });
  }

  function applyRosterFromHost(playersList) {
    if (!Array.isArray(playersList)) return;
    const prevMap = mp.players;
    const nextMap = new Map();
    playersList.forEach((item) => {
      const prev = prevMap.get(item.id) || {};
      const g = MP_GRID_LAYOUT[(item.slot || 0) % MP_GRID_LAYOUT.length];
      nextMap.set(item.id, {
        ...prev,
        id: item.id,
        name: item.name || `Player ${(item.slot || 0) + 1}`,
        slot: item.slot || 0,
        carIdx: typeof item.carIdx === "number" ? item.carIdx : (item.slot || 0) % MP_CAR_FLEET.length,
        isHost: Boolean(item.isHost),
        alive: item.alive !== false,
        finished: Boolean(item.finished),
        coins: typeof item.coins === "number" ? item.coins : prev.coins || 0,
        score: typeof item.score === "number" ? item.score : prev.score || 0,
        dist: typeof item.dist === "number" ? item.dist : prev.dist || 0,
        targetDist: prev.targetDist ?? (item.dist || 0),
        lane: prev.lane ?? g.lane,
        x: prev.x ?? getLaneCenterX(g.lane),
        targetX: prev.targetX ?? getLaneCenterX(g.lane),
        tilt: prev.tilt || 0,
        braking: Boolean(prev.braking),
        boosting: Boolean(prev.boosting),
      });
    });
    mp.players = nextMap;
    const me = mp.players.get(mp.myId);
    if (me) {
      mp.myCarIdx = me.carIdx;
      mp.connected = true;
      clearMpTimers();
      setMpStatus(`✅ Connected (${mp.players.size}/${mp.maxPlayers} racers)! Waiting for Host to start...`);
    }
    renderMpRoster();
  }

  function broadcastHostRoster() {
    sendMp({
      type: "roster",
      mode: selectedMode,
      road: selectedRoad,
      maxPlayers: mp.maxPlayers,
      players: serializeMpRoster(),
    });
    renderMpRoster();
  }

  function handleMpMessage(data) {
    if (!data || !data.type || data.senderId === mp.myId) return;

    if (data.type === "hello" && mp.isHost) {
      const existing = mp.players.get(data.senderId);
      if (existing) {
        if (data.name) existing.name = String(data.name).slice(0, 12);
        mp.connected = true;
        broadcastHostRoster();
        return;
      }
      if (mp.players.size >= mp.maxPlayers) {
        sendMp({ type: "room_full", targetId: data.senderId, maxPlayers: mp.maxPlayers });
        return;
      }
      const slot = findNextFreeSlot();
      if (slot < 0) {
        sendMp({ type: "room_full", targetId: data.senderId, maxPlayers: mp.maxPlayers });
        return;
      }
      const preferred = typeof data.preferredCar === "number" ? data.preferredCar : slot;
      const carIdx = findNextFreeCarIdx(preferred);
      const rawName = String(data.name || "").trim();
      const playerName = rawName ? rawName.slice(0, 12) : `Player ${slot + 1}`;
      mp.players.set(data.senderId, {
        id: data.senderId,
        name: playerName,
        slot,
        carIdx,
        isHost: false,
        alive: true,
        finished: false,
        coins: 0,
        score: 0,
        dist: 0,
      });
      mp.connected = true;
      const roomFull = mp.players.size >= mp.maxPlayers;
      setMpStatus(
        roomFull
          ? `✅ All ${mp.players.size}/${mp.maxPlayers} racers joined! Click START RACE.`
          : `✅ ${mp.players.size}/${mp.maxPlayers} racers joined! Waiting for more or click START RACE.`
      );
      broadcastHostRoster();
    } else if (data.type === "room_full" && data.targetId === mp.myId) {
      clearMpTimers();
      const limit = data.maxPlayers || mp.maxPlayers;
      setMpStatus(`⚠️ Room is full (${limit}/${limit} players). Ask a friend to create a new room.`);
    } else if (data.type === "roster" && !mp.isHost) {
      if (data.mode) selectedMode = data.mode;
      if (data.road) selectedRoad = data.road;
      if (typeof data.maxPlayers === "number") {
        mp.maxPlayers = Math.max(2, Math.min(MP_MAX_PLAYERS, data.maxPlayers));
      }
      applyRosterFromHost(data.players);
    } else if (data.type === "pick_car" && mp.isHost) {
      const p = mp.players.get(data.senderId);
      if (!p) return;
      const reqCar = Math.max(0, Math.min(MP_CAR_FLEET.length - 1, Number(data.carIdx) || 0));
      const inUse = Array.from(mp.players.values()).some((o) => o.id !== p.id && o.carIdx === reqCar);
      if (!inUse) p.carIdx = reqCar;
      if (data.name) p.name = String(data.name).slice(0, 12);
      broadcastHostRoster();
    } else if (data.type === "update_name" && mp.isHost) {
      const p = mp.players.get(data.senderId);
      if (!p) return;
      if (data.name) p.name = String(data.name).slice(0, 12);
      broadcastHostRoster();
    } else if (data.type === "start") {
      selectedMode = data.mode || selectedMode;
      selectedRoad = data.road || selectedRoad;
      if (typeof data.maxPlayers === "number") {
        mp.maxPlayers = Math.max(2, Math.min(MP_MAX_PLAYERS, data.maxPlayers));
      }
      if (Array.isArray(data.players)) applyRosterFromHost(data.players);
      updateMenuUI();
      startGame(true);
    } else if (data.type === "spawn" && !mp.isHost) {
      if (state === "playing") spawnSyncedTraffic(data.items || []);
    } else if (data.type === "coin" && !mp.isHost) {
      if (state === "playing") spawnSyncedCoin(data.lane);
    } else if (data.type === "feature" && !mp.isHost) {
      if (state === "playing") spawnTrackFeature(data.kind, data.lane);
    } else if (data.type === "clock" && !mp.isHost) {
      if (state === "playing" && typeof data.clock === "number" && Math.abs(elapsedTime - data.clock) > 0.45) {
        elapsedTime = data.clock;
      }
    } else if (data.type === "state") {
      let p = mp.players.get(data.senderId);
      if (!p) {
        if (!mp.active || mp.players.size >= mp.maxPlayers) return;
        const slot = typeof data.s === "number" ? data.s : findNextFreeSlot();
        if (slot < 0) return;
        p = {
          id: data.senderId,
          name: data.n || `Player ${slot + 1}`,
          slot,
          carIdx: typeof data.c === "number" ? data.c : slot % MP_CAR_FLEET.length,
          isHost: slot === 0,
          alive: data.alive !== false,
          finished: false,
          coins: 0,
          score: 0,
          dist: 0,
          targetDist: 0,
          lane: typeof data.lane === "number" ? data.lane : 0,
          x: typeof data.x === "number" ? data.x : 0,
          targetX: typeof data.x === "number" ? data.x : 0,
          tilt: 0,
        };
        mp.players.set(data.senderId, p);
      } else {
        if (data.n) p.name = String(data.n).slice(0, 12);
        if (typeof data.c === "number") p.carIdx = data.c;
      }
      if (typeof data.lane === "number") p.lane = data.lane;
      p.targetX = typeof data.x === "number" ? data.x : getLaneCenterX(p.lane || 0);
      if (typeof data.dist === "number") p.targetDist = data.dist;
      p.tilt = data.tilt || 0;
      p.score = data.score || 0;
      if (typeof data.coins === "number") p.coins = data.coins;
      p.braking = Boolean(data.braking);
      p.boosting = Boolean(data.boosting);
      p.alive = data.alive !== false;
      if (!mp.isHost && typeof data.clock === "number" && state === "playing" && Math.abs(elapsedTime - data.clock) > 0.4) {
        elapsedTime = data.clock;
      }
      if (state === "playing") renderMpLeaderboard();
      if (state === "gameover") refreshMpGameOverView();
    } else if (data.type === "crash") {
      const p = mp.players.get(data.senderId);
      if (!p) return;
      p.alive = false;
      p.score = data.score || p.score;
      if (typeof data.coins === "number") p.coins = data.coins;
      if (typeof data.dist === "number") p.dist = data.dist;
      const m = mpMeshes.get(p.id);
      if (m) m.visible = false;
      renderMpLeaderboard();
      showCallout(`💥 ${p.name} CRASHED!`);
      checkMpEndCondition();
    } else if (data.type === "finish") {
      const p = mp.players.get(data.senderId);
      if (p) {
        p.finished = true;
        p.score = data.score || p.score;
        if (typeof data.coins === "number") p.coins = data.coins;
        if (typeof data.dist === "number") p.dist = data.dist;
      }
      mp.raceActive = false;
      mp.resultReason = "distance_or_time";
      renderMpLeaderboard();
      if (state === "playing") {
        const standings = getMpStandings();
        const iWon = standings[0] && standings[0].id === mp.myId;
        sfx.stopMusic();
        if (iWon) sfx.playLevelUp();
        finishGameOver();
      } else if (state === "gameover") {
        refreshMpGameOverView();
      }
    } else if (data.type === "rematch_request" && mp.isHost) {
      mp.rematchRequesters.add(data.name || "Friend");
      const names = Array.from(mp.rematchRequesters).join(", ");
      const note = document.createElement("div");
      note.textContent = `🔄 Rematch requested by ${names}! Click RACE AGAIN.`;
      overMpResult.prepend(note);
    }
  }

  function connectWssRoom(brokerIdx = 0) {
    if (typeof mqtt === "undefined") {
      setMpStatus("⏳ Loading multiplayer, retrying...");
      setTimeout(() => connectWssRoom(brokerIdx), 700);
      return;
    }

    cleanupMpClient();
    const url = WSS_BROKERS[brokerIdx] || WSS_BROKERS[0];
    const client = mqtt.connect(url, {
      clientId: `tl3_${mp.myId}_${Math.random().toString(36).slice(2, 6)}`,
      connectTimeout: 9000,
      reconnectPeriod: 2000,
      clean: true,
    });
    mp.client = client;

    client.on("connect", () => {
      client.subscribe(`turbolane3/room/${mp.roomCode}/all`, (err) => {
        if (err) {
          setMpStatus("⚠️ Could not subscribe to room. Try again.");
          return;
        }
        if (mp.isHost) {
          const friendsNeeded = Math.max(1, mp.maxPlayers - 1);
          setMpStatus(`⏳ Room ${mp.roomCode} ready! Share code with ${friendsNeeded} friend${friendsNeeded > 1 ? "s" : ""} (1/${mp.maxPlayers} connected)...`);
        } else {
          setMpStatus(`⏳ Joining room ${mp.roomCode}... (make sure Host keeps tab open)`);
          const helloPayload = () => ({
            type: "hello",
            name: mp.myName.trim(),
            preferredCar: mp.myCarIdx,
          });
          sendMp(helloPayload());
          if (!mp.joinRetryTimer) {
            mp.joinRetryTimer = setInterval(() => {
              if (!mp.connected) sendMp(helloPayload());
            }, 1200);
          }
          if (!mp.joinTimeoutTimer) {
            mp.joinTimeoutTimer = setTimeout(() => {
              if (!mp.connected) {
                clearMpTimers();
                setMpStatus(`⚠️ Host did not reply for room ${mp.roomCode}. Make sure Host stays on the game tab!`);
              }
            }, 35000);
          }
        }
      });
    });

    client.on("message", (_topic, payload) => {
      try {
        handleMpMessage(JSON.parse(payload.toString()));
      } catch {
        // Ignore malformed packets
      }
    });

    client.on("error", () => {
      if (!mp.connected && brokerIdx + 1 < WSS_BROKERS.length) {
        connectWssRoom(brokerIdx + 1);
      } else if (!mp.connected) {
        setMpStatus("⚠️ Network error connecting to room. Please try again.");
      }
    });
  }

  function createRoom() {
    const code = Math.random().toString(36).substring(2, 7).toUpperCase();
    mp.roomCode = code;
    mp.isHost = true;
    mp.players.clear();
    mp.players.set(mp.myId, {
      id: mp.myId,
      name: getMyDefaultName(0),
      slot: 0,
      carIdx: mp.myCarIdx,
      isHost: true,
      alive: true,
      finished: false,
      coins: 0,
      score: 0,
      dist: 0,
    });
    mpHostIdle.classList.add("hidden");
    mpHostActive.classList.remove("hidden");
    btnMpStart.classList.add("hidden");
    mpRoomCodeEl.textContent = code;
    setMpStatus(`⏳ Creating ${mp.maxPlayers}-player room...`);
    renderMpRoster();
    connectWssRoom(0);
  }

  function extractRoomCode(raw) {
    const val = String(raw || "").trim();
    if (!val) return "";
    const match = val.match(/[?&]room=([A-Za-z0-9_-]+)/i);
    if (match) return match[1].toUpperCase();
    return val.replace(/\s+/g, "").toUpperCase();
  }

  function joinRoom(rawCode) {
    const code = extractRoomCode(rawCode || mpJoinInput.value);
    if (!code) {
      setMpStatus("⚠️ Please enter the Room Code.");
      return;
    }
    mpJoinInput.value = code;
    mp.roomCode = code;
    mp.isHost = false;
    mp.players.clear();
    renderMpRoster();
    setMpStatus(`⏳ Joining room ${code}...`);
    connectWssRoom(0);
  }

  if (mpNameInput) {
    mpNameInput.addEventListener("input", () => {
      mp.myName = mpNameInput.value;
      const me = mp.players.get(mp.myId);
      if (me) {
        me.name = getMyDefaultName(me.slot);
        renderMpRoster();
        if (mp.roomCode && mp.client && mp.client.connected) {
          if (mp.isHost) broadcastHostRoster();
          else sendMp({ type: "update_name", name: me.name });
        }
      }
    });
  }

  mpSizeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const count = Math.max(2, Math.min(MP_MAX_PLAYERS, Number(btn.dataset.count) || 5));
      if (mp.roomCode && !mp.isHost) {
        setMpStatus("⚠️ Only the Host can change the player limit.");
        return;
      }
      if (mp.roomCode && mp.isHost && count < mp.players.size) {
        setMpStatus(`⚠️ ${mp.players.size} players are already in the room! Pick ${mp.players.size} or more.`);
        return;
      }
      mp.maxPlayers = count;
      syncMpSizeButtons();
      renderMpRoster();
      if (mp.roomCode && mp.isHost) {
        broadcastHostRoster();
        setMpStatus(
          mp.players.size >= mp.maxPlayers
            ? `✅ All ${mp.players.size}/${mp.maxPlayers} racers joined! Click START RACE.`
            : `⏳ Room ${mp.roomCode} updated to ${mp.maxPlayers} players (${mp.players.size}/${mp.maxPlayers} connected)...`
        );
      }
    });
  });

  document.getElementById("btn-multiplayer").addEventListener("click", openMultiLobby);
  document.getElementById("btn-mp-close").addEventListener("click", closeMultiLobby);
  btnMpCreate.addEventListener("click", createRoom);
  btnMpJoin.addEventListener("click", () => joinRoom());
  mpJoinInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      joinRoom();
    }
  });
  btnMpStart.addEventListener("click", () => {
    if (!mp.isHost || mp.players.size < 2) return;
    sendMp({
      type: "start",
      mode: selectedMode,
      road: selectedRoad,
      maxPlayers: mp.maxPlayers,
      players: serializeMpRoster(),
    });
    startGame(true);
  });
  btnMpCopyLink.addEventListener("click", async () => {
    if (!mp.roomCode) return;
    const url = `${window.location.origin}${window.location.pathname}?room=${mp.roomCode}`;
    try {
      await navigator.clipboard.writeText(url);
      btnMpCopyLink.textContent = "✓ INVITE LINK COPIED!";
    } catch {
      btnMpCopyLink.textContent = url;
    }
    setTimeout(() => {
      btnMpCopyLink.textContent = "🔗 COPY INVITE LINK";
    }, 2200);
  });

  // ---------------------------------------------------------------------------
  // Bug Report / Feedback Form
  // ---------------------------------------------------------------------------
  const screenFeedback = document.getElementById("screen-feedback");
  const feedbackForm = document.getElementById("feedback-form");
  const fbCategory = document.getElementById("fb-category");
  const fbMode = document.getElementById("fb-mode");
  const fbRoad = document.getElementById("fb-road");
  const fbContact = document.getElementById("fb-contact");
  const fbMessage = document.getElementById("fb-message");
  const fbStatus = document.getElementById("fb-status");
  const btnFbCopy = document.getElementById("btn-fb-copy");
  const btnFbView = document.getElementById("btn-fb-view");
  const fbSavedWrap = document.getElementById("fb-saved-wrap");
  const fbSavedList = document.getElementById("fb-saved-list");
  const btnFbClear = document.getElementById("btn-fb-clear");
  const btnFbSubmit = document.getElementById("btn-fb-submit");

  let feedbackReturnScreen = screenMenu;
  let lastSavedReportText = "";

  function loadFeedbackList() {
    try {
      return JSON.parse(localStorage.getItem("turboLane3_feedback") || "[]");
    } catch {
      return [];
    }
  }

  function renderSavedFeedback() {
    const list = loadFeedbackList();
    btnFbView.textContent = `📂 View Saved Reports (${list.length})`;
    fbSavedList.innerHTML = "";
    if (list.length === 0) {
      const empty = document.createElement("div");
      empty.className = "fb-saved-item";
      empty.textContent = "No reports saved yet.";
      fbSavedList.appendChild(empty);
      return;
    }
    list.forEach((item) => {
      const card = document.createElement("div");
      card.className = "fb-saved-item";
      const meta = document.createElement("div");
      meta.className = "fb-saved-meta";
      const dateStr = item.timestamp ? new Date(item.timestamp).toLocaleString() : "";
      meta.textContent = `${item.category.toUpperCase()} • ${item.mode} • ${item.road} • ${dateStr}`;
      const msg = document.createElement("div");
      msg.className = "fb-saved-msg";
      msg.textContent = `${item.contact}: ${item.message}`;
      card.append(meta, msg);
      fbSavedList.appendChild(card);
    });
  }

  function openFeedback(returnToEl) {
    feedbackReturnScreen = returnToEl;
    returnToEl.classList.add("hidden");
    fbMode.value = MODES[selectedMode].label;
    fbRoad.value = ROADS[selectedRoad].label;
    fbStatus.classList.add("hidden");
    btnFbCopy.classList.add("hidden");
    fbSavedWrap.classList.add("hidden");
    renderSavedFeedback();
    screenFeedback.classList.remove("hidden");
  }

  function closeFeedback() {
    screenFeedback.classList.add("hidden");
    feedbackReturnScreen.classList.remove("hidden");
  }

  document.getElementById("btn-feedback-menu").addEventListener("click", () => openFeedback(screenMenu));
  document.getElementById("btn-feedback-over").addEventListener("click", () => openFeedback(screenGameover));
  document.getElementById("btn-feedback-close").addEventListener("click", closeFeedback);

  feedbackForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const message = fbMessage.value.trim();
    if (!message) return;

    const entry = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      category: fbCategory.value,
      mode: fbMode.value,
      road: fbRoad.value,
      contact: fbContact.value.trim() || "Anonymous",
      message,
      viewport: `${window.innerWidth}x${window.innerHeight}`,
    };

    try {
      const existing = JSON.parse(localStorage.getItem("turboLane3_feedback") || "[]");
      existing.unshift(entry);
      localStorage.setItem("turboLane3_feedback", JSON.stringify(existing.slice(0, 25)));
    } catch {
      // Ignore storage errors
    }

    lastSavedReportText =
      `[Turbo Lane 3 - ${entry.category.toUpperCase()}]\n` +
      `Mode: ${entry.mode} | Road: ${entry.road} | Viewport: ${entry.viewport}\n` +
      `From: ${entry.contact}\n` +
      `Message: ${entry.message}`;

    let emailed = false;
    btnFbSubmit.disabled = true;
    btnFbSubmit.textContent = "SENDING...";
    try {
      const cfgRes = await fetch("/api/config");
      const cfg = cfgRes.ok ? await cfgRes.json() : {};
      if (cfg.accessKey) {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: cfg.accessKey,
            subject: `[Turbo Lane 3] ${entry.category.toUpperCase()} (${entry.mode} - ${entry.road})`,
            from_name: entry.contact,
            category: entry.category,
            mode: entry.mode,
            road: entry.road,
            viewport: entry.viewport,
            message: entry.message,
          }),
        });
        const data = await res.json();
        emailed = Boolean(res.ok && data.success);
      }
    } catch {
      emailed = false;
    } finally {
      btnFbSubmit.disabled = false;
      btnFbSubmit.textContent = "SUBMIT FEEDBACK";
    }

    fbMessage.value = "";
    fbStatus.textContent = emailed
      ? "✅ Thank you! Your feedback was sent to our inbox."
      : "✅ Saved locally! (Email delivery activates automatically on Vercel.)";
    fbStatus.classList.remove("hidden");
    btnFbCopy.classList.remove("hidden");
    renderSavedFeedback();
  });

  btnFbView.addEventListener("click", () => {
    fbSavedWrap.classList.toggle("hidden");
    renderSavedFeedback();
  });

  btnFbClear.addEventListener("click", () => {
    try {
      localStorage.removeItem("turboLane3_feedback");
    } catch {
      // Ignore storage errors
    }
    renderSavedFeedback();
  });

  btnFbCopy.addEventListener("click", async () => {
    if (!lastSavedReportText) return;
    try {
      await navigator.clipboard.writeText(lastSavedReportText);
      btnFbCopy.textContent = "✓ COPIED TO CLIPBOARD";
    } catch {
      btnFbCopy.textContent = "✓ REPORT READY";
    }
    setTimeout(() => {
      btnFbCopy.textContent = "📋 COPY REPORT";
    }, 2000);
  });

  window.addEventListener("resize", resizeRenderer);

  // ---------------------------------------------------------------------------
  // Traffic Spawner (3D Z-space with guaranteed minimum overtake gap)
  // ---------------------------------------------------------------------------
  function spawnTraffic() {
    const mode = MODES[selectedMode];
    const lanes = ALL_LANES;
    const minSameLaneGap = 28;
    const minOvertakeGap = 26;

    const clearLanes = lanes.filter((laneIdx) => {
      return !traffic.some((c) => (c.lane === laneIdx || c.targetLane === laneIdx) && c.z < SPAWN_Z + minSameLaneGap);
    });
    if (clearLanes.length === 0) return;

    const occupiedInWindow = lanes.filter((l) =>
      traffic.some((c) => (c.lane === l || c.targetLane === l) && c.z < SPAWN_Z + minOvertakeGap)
    );
    if (occupiedInWindow.length >= LANE_COUNT - 2) return;

    // Always leave at least 2 open overtake lanes across the 6-lane highway
    const safeLanes = clearLanes.filter((candidateLane) => {
      const wouldBeOccupied = new Set(occupiedInWindow);
      wouldBeOccupied.add(candidateLane);
      return wouldBeOccupied.size <= LANE_COUNT - 2;
    });
    if (safeLanes.length === 0) return;

    const firstLane = safeLanes[Math.floor(Math.random() * safeLanes.length)];
    const chosen = [firstLane];

    const maxExtra = Math.min(3, LANE_COUNT - 2 - occupiedInWindow.length - 1);
    const waveChance = Math.min(0.95, mode.doubleSpawnChance + elapsedTime * 0.004);
    for (let extra = 0; extra < maxExtra; extra++) {
      if (Math.random() < waveChance) {
        const remaining = safeLanes.filter((l) => !chosen.includes(l));
        if (remaining.length > 0) {
          chosen.push(remaining[Math.floor(Math.random() * remaining.length)]);
        }
      }
    }

    const spawnedItems = [];
    chosen.forEach((laneIdx) => {
      const template = VEHICLE_TYPES[Math.floor(Math.random() * VEHICLE_TYPES.length)];
      const color = template.colors[Math.floor(Math.random() * template.colors.length)];
      const mesh = acquireTrafficMesh(template.kind, color);
      const x = getLaneCenterX(laneIdx);
      mesh.position.set(x, 0, SPAWN_Z);

      const themeLaneBonus = selectedRoad === "neon" ? 0.25 : 0;
      traffic.push({
        mesh,
        kind: template.kind,
        lane: laneIdx,
        targetLane: laneIdx,
        x,
        z: SPAWN_Z,
        w: template.w,
        len: template.len,
        speedFactor: template.speedFactor,
        canLaneChange: Math.random() < Math.min(0.85, mode.laneChangeChance + themeLaneBonus),
        changedLane: false,
        nearMissed: false,
      });
      spawnedItems.push({ lane: laneIdx, kind: template.kind, color });
    });

    if (mp.active && mp.isHost && spawnedItems.length > 0) {
      sendMp({ type: "spawn", items: spawnedItems });
    }
  }

  // ---------------------------------------------------------------------------
  // Update Loop
  // ---------------------------------------------------------------------------
  function tickMpHostDirector(dt) {
    if (!mp.active || !mp.isHost || !mp.raceActive) return;
    const mode = MODES[selectedMode];
    mp.raceElapsed += dt;
    mp.syncTimer += dt;
    if (mp.syncTimer >= 0.4) {
      mp.syncTimer = 0;
      sendMp({ type: "clock", clock: mp.raceElapsed });
    }
    coinTimer -= dt;
    if (coinTimer <= 0) {
      coinTimer = 0.72 + Math.random() * 0.45;
      const laneIdx = Math.floor(Math.random() * LANE_COUNT);
      sendMp({ type: "coin", lane: laneIdx });
    }
    spawnTimer -= dt;
    if (spawnTimer <= 0) {
      const lanes = ALL_LANES;
      const first = lanes[Math.floor(Math.random() * LANE_COUNT)];
      const chosen = [first];
      if (Math.random() < mode.doubleSpawnChance) {
        const rest = lanes.filter((l) => !chosen.includes(l));
        chosen.push(rest[Math.floor(Math.random() * rest.length)]);
      }
      if (Math.random() < mode.doubleSpawnChance * 0.75) {
        const rest = lanes.filter((l) => !chosen.includes(l));
        chosen.push(rest[Math.floor(Math.random() * rest.length)]);
      }
      const items = chosen.map((laneIdx) => {
        const template = VEHICLE_TYPES[Math.floor(Math.random() * VEHICLE_TYPES.length)];
        const color = template.colors[Math.floor(Math.random() * template.colors.length)];
        return { lane: laneIdx, kind: template.kind, color };
      });
      sendMp({ type: "spawn", items });
      const dynamicInterval = Math.max(
        mode.minSpawnInterval,
        mode.spawnInterval - mp.raceElapsed * mode.spawnRampPerSec
      );
      spawnTimer = dynamicInterval * (0.82 + Math.random() * 0.36);
    }
    if (mp.raceElapsed >= MP_MAX_SECONDS) {
      mp.raceActive = false;
      mp.resultReason = "distance_or_time";
      sendMp({ type: "finish", score: Math.floor(score), coins: coinsCollected, dist: distanceMeters });
      refreshMpGameOverView();
    }
  }

  function update(dt) {
    const mode = MODES[selectedMode];

    if (shakeTime > 0) {
      shakeTime = Math.max(0, shakeTime - dt);
    }

    // Update 3D particles (pooled, scale fade instead of mutating shared material)
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vy -= 22 * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y = Math.max(0.15, p.mesh.position.y + p.vy * dt);
      p.mesh.position.z += p.vz * dt;
      p.mesh.rotation.x += 6 * dt;
      p.mesh.rotation.y += 6 * dt;
      p.life -= dt;
      const s = Math.max(0.05, p.life / p.maxLife);
      p.mesh.scale.set(s, s, s);
      if (p.life <= 0) {
        releaseParticleMesh(p);
        particles.splice(i, 1);
      }
    }

    if (state === "crashing") {
      tickMpHostDirector(dt);
      crashTimer -= dt;
      if (crashTimer <= 0) {
        finishGameOver();
      }
      return;
    }

    if (state === "gameover") {
      tickMpHostDirector(dt);
      return;
    }

    // Update weather drops (Cyberpunk Neon Rain / Desert Canyon Dust)
    if (selectedRoad === "neon" || selectedRoad === "desert") {
      const isDesert = selectedRoad === "desert";
      for (const wd of weatherDrops) {
        wd.mesh.position.y -= (isDesert ? 1.5 : wd.spd) * dt;
        wd.mesh.position.x += (isDesert ? 4.5 : -1.5) * dt;
        wd.mesh.position.z += (state === "playing" ? 28 : 14) * dt;
        if (wd.mesh.position.y < 0.2 || wd.mesh.position.z > 10) {
          wd.mesh.position.set((Math.random() - 0.5) * 28, isDesert ? 1.5 + Math.random() * 5 : 10 + Math.random() * 6, 4 - Math.random() * 44);
        }
      }
    }

    // Live 3D Attract-Mode Demo Race on Menu
    if (state === "menu") {
      const demoSpeed3D = 26;
      const demoTime = performance.now() * 0.001;
      for (const dash of laneDashes) {
        dash.position.z += demoSpeed3D * dt;
        if (dash.position.z > 20) dash.position.z -= DASH_COUNT * DASH_STEP;
      }
      for (const prop of propItems) {
        prop.position.z += demoSpeed3D * dt;
        if (prop.position.z > 22) prop.position.z -= 18 * 11;
      }
      asphaltTex.offset.y = (asphaltTex.offset.y + demoSpeed3D * dt * 0.1) % 1;
      terrainTex.offset.y = (terrainTex.offset.y + demoSpeed3D * dt * 0.1) % 1;
      updateWorldScenery(demoSpeed3D, dt);
      for (const s of speedStreaks) {
        s.mesh.position.z += demoSpeed3D * 1.55 * dt;
        s.mesh.position.y = s.baseY + Math.sin(demoTime * 6 + s.phase) * 0.16;
        if (s.mesh.position.z > 16) s.mesh.position.z -= 95;
      }
      updateCarWindWaves(demoTime, 460, false, false);

      // Spawn & move demo traffic
      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        spawnTraffic();
        spawnTimer = 0.95;
      }
      for (let i = traffic.length - 1; i >= 0; i--) {
        const car = traffic[i];
        car.z += demoSpeed3D * 0.74 * dt;
        car.mesh.position.set(car.x, 0, car.z);
        if (car.mesh.userData && car.mesh.userData.wheels) {
          for (const w of car.mesh.userData.wheels) w.rotation.x -= demoSpeed3D * 0.45 * dt;
        }
        if (car.z > DESPAWN_Z) {
          releaseTrafficMesh(car);
          traffic.splice(i, 1);
        }
      }

      // AI auto-dodge for demo player car across 6 lanes
      const blockedAhead = traffic.some(
        (c) => c.targetLane === player.lane && c.z > -38 && c.z < 5
      );
      if (blockedAhead) {
        const demoCandidates = [
          player.lane - 1,
          player.lane + 1,
          ...ALL_LANES,
        ].filter((l, idx, arr) => l >= 0 && l < LANE_COUNT && arr.indexOf(l) === idx);
        const safeDemoLane = demoCandidates.find(
          (l) => !traffic.some((c) => c.targetLane === l && c.z > -40 && c.z < 6)
        );
        if (safeDemoLane !== undefined && safeDemoLane !== player.lane) {
          player.tilt = safeDemoLane > player.lane ? -0.14 : 0.14;
          player.lane = safeDemoLane;
        }
      }

      const targetX = getLaneCenterX(player.lane);
      player.x += (targetX - player.x) * Math.min(1, dt * 10);
      player.tilt += (0 - player.tilt) * Math.min(1, dt * 8);
      playerMesh.position.set(player.x, Math.sin(demoTime * 22) * 0.02, 0);
      playerMesh.rotation.set(0, player.tilt * 0.4, player.tilt);
      if (playerMesh.userData && playerMesh.userData.wheels) {
        for (const w of playerMesh.userData.wheels) w.rotation.x -= demoSpeed3D * dt * 1.5;
      }

      camera.position.set(player.x * 0.55 + Math.sin(demoTime * 0.6) * 0.8, 5.4, 10.6);
      camera.lookAt(player.x * 0.72, 1.0, -18);
      return;
    }

    if (state !== "playing") return;

    elapsedTime += dt;
    if (player.driftWindowTimer > 0) player.driftWindowTimer = Math.max(0, player.driftWindowTimer - dt);
    if (player.driftBoostTimer > 0) player.driftBoostTimer = Math.max(0, player.driftBoostTimer - dt);
    if (player.padBoostTimer > 0) player.padBoostTimer = Math.max(0, player.padBoostTimer - dt);
    if (nearMissChainTimer > 0) {
      nearMissChainTimer = Math.max(0, nearMissChainTimer - dt);
      if (nearMissChainTimer <= 0) nearMissChain = 0;
    }

    // Continuous progressive speed acceleration (never hits a hard ceiling)
    const themeAccelMult = selectedRoad === "retro" ? 1.18 : 1;
    const rawTarget = mode.baseSpeed + elapsedTime * mode.accelPerSec * themeAccelMult;
    const softKnee = mode.maxSpeed * (selectedRoad === "retro" ? 1.08 : 1);
    const baseTarget =
      rawTarget <= softKnee
        ? rawTarget
        : softKnee + (rawTarget - softKnee) * (mode.overdriveRatio || 0.45);
    const hasThemeBoost = player.driftBoostTimer > 0 || player.padBoostTimer > 0;
    if (player.braking) {
      const brakeDecel = 380; // Gradually brings car from ~200 km/h to 0 km/h over ~1.9s
      speed = Math.max(0, speed - brakeDecel * dt);
    } else {
      const boostFactor = player.boosting && hasThemeBoost ? 1.42 : player.boosting || hasThemeBoost ? 1.32 : 1;
      const activeSpeed = baseTarget * boostFactor;
      const accelLerp = speed < baseTarget * 0.8 ? 3.2 : 5.5;
      speed += (activeSpeed - speed) * Math.min(1, dt * accelLerp);
    }
    const speed3D = speed * SPEED_TO_3D;

    // Smooth player lane interpolation, jump ramp physics, suspension bounce & 3D tilt
    const targetX = getLaneCenterX(player.lane);
    const steerResponsiveness = selectedRoad === "coastal" ? 20 : selectedRoad === "desert" ? 13 : 15;
    player.x += (targetX - player.x) * Math.min(1, dt * steerResponsiveness);
    player.tilt += (0 - player.tilt) * Math.min(1, dt * 10);
    playerMesh.position.x = player.x;
    if (player.jumpY > 0 || player.jumpVy > 0) {
      player.jumpVy -= 26 * dt;
      player.jumpY += player.jumpVy * dt;
      if (player.jumpY <= 0) {
        player.jumpY = 0;
        player.jumpVy = 0;
        if (selectedRoad === "desert") {
          spawnSparkBurst(player.x, 0.25, 1.0, [0xfdba74, 0xd97706], 8);
        }
      }
    }
    const bounceMult = selectedRoad === "desert" ? 2.4 : 1;
    const bounceAmp = Math.min(1, speed / 140) * 0.025 * bounceMult;
    playerMesh.position.y = player.jumpY + Math.sin(elapsedTime * (selectedRoad === "desert" ? 34 : 28)) * bounceAmp;
    playerMesh.rotation.z = player.tilt;
    playerMesh.rotation.y = player.tilt * 0.45;
    const targetPitch = player.jumpY > 0.1 ? Math.max(-0.2, Math.min(0.24, player.jumpVy * 0.02)) : player.boosting || hasThemeBoost ? 0.04 : player.braking ? -0.05 : 0;
    playerMesh.rotation.x += (targetPitch - playerMesh.rotation.x) * Math.min(1, dt * 10);

    // Spin player wheels & animate brake lights / nitro flames
    const ud = playerMesh.userData;
    if (ud && ud.wheels) {
      for (const w of ud.wheels) w.rotation.x -= speed3D * dt * 1.6;
    }
    if (ud && ud.tailMat) {
      ud.tailMat.color.setHex(player.braking ? 0xff1744 : 0xff2a55);
      const scale = player.braking ? 1.45 : 1;
      ud.tlL.scale.set(scale, scale, 1);
      ud.tlR.scale.set(scale, scale, 1);
      const showFlames = (player.boosting || hasThemeBoost) && !player.braking;
      ud.flameL.visible = showFlames;
      ud.flameR.visible = showFlames;
      if (showFlames) {
        const fScale = 0.85 + Math.random() * 0.45;
        ud.flameL.scale.set(1, 1, fScale);
        ud.flameR.scale.set(1, 1, fScale);
      }
    }

    // Dynamic 3D chase camera (Extreme Hard adds wider hyper-FOV, banking roll & speed rumble)
    const isExtreme = selectedMode === "extreme";
    const baseFov = (window.innerWidth < 520 ? 78 : 66) + (isExtreme ? 5 : 0);
    const targetFov = player.boosting ? baseFov + (isExtreme ? 10 : 7) : player.braking ? baseFov - 5 : baseFov;
    if (Math.abs(targetFov - camera.fov) > 0.05) {
      camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 8);
      camera.updateProjectionMatrix();
    }

    const extremeRumble = isExtreme && speed > 620 ? Math.min(0.06, ((speed - 620) / 500) * 0.05) : 0;
    const shakeX = (shakeTime > 0 ? (Math.random() - 0.5) * shakeTime * 1.4 : 0) + (Math.random() - 0.5) * extremeRumble;
    const shakeY = (shakeTime > 0 ? (Math.random() - 0.5) * shakeTime * 1.4 : 0) + (Math.random() - 0.5) * extremeRumble;
    camera.position.set(player.x * 0.62 + shakeX, 5.7 + shakeY, isExtreme ? 11.4 : 12.2);
    camera.lookAt(player.x * 0.78, 1.0, -18);
    if (isExtreme) {
      camera.rotation.z += -player.tilt * 0.22;
    }

    // Scroll 3D asphalt texture, terrain texture, lane dashes, roadside props & speed streaks
    asphaltTex.offset.y = (asphaltTex.offset.y + speed3D * dt * 0.1) % 1;
    terrainTex.offset.y = (terrainTex.offset.y + speed3D * dt * 0.1) % 1;
    for (const dash of laneDashes) {
      dash.position.z += speed3D * dt;
      if (dash.position.z > 20) dash.position.z -= DASH_COUNT * DASH_STEP;
    }
    for (const prop of propItems) {
      prop.position.z += speed3D * dt;
      if (prop.position.z > 22) prop.position.z -= 18 * 11;
    }
    updateWorldScenery(speed3D, isExtreme ? dt * 1.45 : dt);
    windWaveMat.color.setHex(isExtreme ? (player.boosting ? 0xff6b93 : 0x38bdf8) : 0xe0f2fe);
    updateCarWindWaves(elapsedTime, speed, player.boosting, player.braking);
    if (isExtreme && extremeVignette) {
      const dangerNear = traffic.some((c) => c.targetLane === player.lane && c.z > -22 && c.z < 2);
      extremeVignette.classList.toggle("danger", dangerNear);
      extremeVignette.style.opacity = speed > 100 ? "" : "0.15";
    }
    const speedRatio = Math.max(0, Math.min(1, (speed - 350) / 550));
    const streakSpeed = speed3D * (player.boosting ? 2.4 : 1.5 + speedRatio * 0.6);
    streakMat.opacity = player.braking ? 0.06 : player.boosting ? 0.45 : 0.14 + speedRatio * 0.24;
    for (const s of speedStreaks) {
      s.mesh.position.z += streakSpeed * dt;
      s.mesh.position.y = s.baseY + Math.sin(elapsedTime * 8 + s.phase) * 0.22;
      s.mesh.scale.z = 0.8 + speedRatio * 0.9 + (player.boosting ? 0.6 : 0);
      if (s.mesh.position.z > 16) s.mesh.position.z -= 95;
    }

    // Score, Distance & 500m Level-Up Milestones
    const boostMult = player.boosting ? 1.5 : 1;
    if (speed > 10) {
      score += dt * 28 * mode.scoreMult * boostMult;
    }
    distanceMeters += (speed * dt) / 16;

    if (mp.active) {
      if (mp.isHost) mp.raceElapsed = elapsedTime;
      const timeLeft = Math.max(0, Math.ceil(MP_MAX_SECONDS - elapsedTime));
      const mins = Math.floor(timeLeft / 60);
      const secs = String(timeLeft % 60).padStart(2, "0");
      hudModeBadge.textContent = `${Math.floor(distanceMeters)}/${MP_FINISH_METERS}m • ${mins}:${secs}`;

      const pct = Math.min(100, (distanceMeters / MP_FINISH_METERS) * 100);
      hudProgressFill.style.width = `${pct}%`;
      const metersLeft = MP_FINISH_METERS - distanceMeters;
      if (metersLeft <= 130 && metersLeft > -15) {
        finishArch.visible = true;
        finishArch.position.z = -metersLeft * 1.1;
      } else {
        finishArch.visible = false;
      }

      if (distanceMeters >= MP_FINISH_METERS || elapsedTime >= MP_MAX_SECONDS) {
        const me = mp.players.get(mp.myId);
        if (me) {
          me.finished = true;
          me.coins = coinsCollected;
          me.score = Math.floor(score);
          me.dist = distanceMeters;
        }
        mp.raceActive = false;
        mp.resultReason = "distance_or_time";
        sendMp({ type: "finish", score: Math.floor(score), coins: coinsCollected, dist: distanceMeters });
        const standings = getMpStandings();
        const iWon = standings[0] && standings[0].id === mp.myId;
        sfx.stopMusic();
        if (iWon) sfx.playLevelUp();
        finishGameOver();
        return;
      }
    } else {
      const stagePct = ((distanceMeters % 500) / 500) * 100;
      hudProgressFill.style.width = `${stagePct}%`;
    }
    if (distanceMeters >= nextLevelDist) {
      level += 1;
      nextLevelDist += 500;
      sfx.playLevelUp();
      if (selectedRoad === "coastal") {
        const lapNum = Math.min(3, level - 1);
        score += Math.round(250 * mode.scoreMult);
        showCallout(lapNum <= 3 ? `🏁 GP LAP ${lapNum}/3 CHECKPOINT +250!` : `🏆 GRAND PRIX BONUS +250!`);
      } else {
        showCallout(`🏁 LEVEL ${level} — HYPER DRIVE!`);
      }
    }

    // Theme Track Features (Desert Jump Ramps & Coastal Turbo Boost Pads)
    if ((selectedRoad === "desert" || selectedRoad === "coastal") && (!mp.active || mp.isHost)) {
      featureTimer -= dt;
      if (featureTimer <= 0) {
        featureTimer = selectedRoad === "desert" ? 2.6 + Math.random() * 1.4 : 2.1 + Math.random() * 1.2;
        const openFeatLanes = ALL_LANES.filter(
          (l) => !traffic.some((c) => (c.lane === l || c.targetLane === l) && c.z < SPAWN_Z + 18)
        );
        if (openFeatLanes.length > 0) {
          const laneIdx = openFeatLanes[Math.floor(Math.random() * openFeatLanes.length)];
          const featKind = selectedRoad === "desert" ? "ramp" : "pad";
          spawnTrackFeature(featKind, laneIdx);
          if (mp.active && mp.isHost) {
            sendMp({ type: "feature", kind: featKind, lane: laneIdx });
          }
        }
      }
    }
    for (let i = trackFeatures.length - 1; i >= 0; i--) {
      const f = trackFeatures[i];
      f.z += speed3D * dt;
      f.mesh.position.z = f.z;
      if (!f.hit && Math.abs(player.x - f.x) < 1.7 && Math.abs(f.z) < 2.2) {
        f.hit = true;
        if (f.kind === "ramp") {
          player.jumpVy = 11.5;
          player.jumpY = Math.max(player.jumpY, 0.25);
          score += Math.round(150 * mode.scoreMult);
          sfx.playLevelUp();
          spawnSparkBurst(player.x, 0.5, 0, [0xf97316, 0xfef08a], 10);
          showCallout("🚀 AIR JUMP +150!");
        } else {
          player.padBoostTimer = 1.6;
          score += Math.round(100 * mode.scoreMult);
          sfx.playCoin();
          spawnSparkBurst(player.x, 0.4, 0, [0x00e5ff, 0xfde047], 10);
          showCallout("⚡ TURBO PAD +100!");
        }
      }
      if (f.z > DESPAWN_Z) {
        releaseFeatureMesh(f);
        trackFeatures.splice(i, 1);
      }
    }

    // Collectible 3D Turbo Coins
    if (comboTimer > 0) {
      comboTimer -= dt;
      if (comboTimer <= 0) coinCombo = 0;
    }
    if (!mp.active || mp.isHost) {
      coinTimer -= dt;
      if (coinTimer <= 0) {
        coinTimer = mp.active ? 0.72 + Math.random() * 0.45 : 1.1 + Math.random() * 0.75;
        const openCoinLanes = ALL_LANES.filter(
          (l) => !traffic.some((c) => (c.lane === l || c.targetLane === l) && c.z < SPAWN_Z + 18)
        );
        if (openCoinLanes.length > 0) {
          const laneIdx = openCoinLanes[Math.floor(Math.random() * openCoinLanes.length)];
          spawnSyncedCoin(laneIdx);
          if (mp.active && mp.isHost) {
            sendMp({ type: "coin", lane: laneIdx });
          }
        }
      }
    }
    for (let i = coins.length - 1; i >= 0; i--) {
      const coin = coins[i];
      coin.z += speed3D * 0.86 * dt;
      coin.mesh.position.z = coin.z;
      coin.mesh.position.y = 1.05 + Math.sin(elapsedTime * 5 + coin.z * 0.2) * 0.18;
      coin.mesh.rotation.y += 4.5 * dt;

      if (Math.abs(player.x - coin.x) < 1.45 && Math.abs(coin.z) < 2.6) {
        coinsCollected += 1;
        hudCoins.textContent = `🪙 ${coinsCollected}`;
        coinCombo = Math.min(5, coinCombo + 1);
        comboTimer = 3.5;
        const pts = Math.round(75 * coinCombo * mode.scoreMult);
        score += pts;
        sfx.playCoin();
        showCallout(coinCombo > 1 ? `+${pts} COIN x${coinCombo}!` : `+${pts} COIN!`);
        spawnSparkBurst(coin.x, 1.0, 0, [0xfef08a, 0xfbbf24], 8);
        releaseCoinMesh(coin.mesh);
        coins.splice(i, 1);
        continue;
      }
      if (coin.z > DESPAWN_Z) {
        releaseCoinMesh(coin.mesh);
        coins.splice(i, 1);
      }
    }

    // Spawning (In multiplayer, only Host spawns & broadcasts traffic for all friends)
    if ((mp.active && mp.isHost && mp.raceActive) || (!mp.active && speed > 80)) {
      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        spawnTraffic();
        const retroDensity = selectedRoad === "retro" ? 0.78 : 1;
        const dynamicInterval = Math.max(
          mode.minSpawnInterval * retroDensity,
          (mode.spawnInterval - elapsedTime * mode.spawnRampPerSec) * retroDensity
        );
        spawnTimer = dynamicInterval * (0.82 + Math.random() * 0.36);
      }
    }

    // Multiplayer live 5-player fleet & lane sync
    if (mp.active) {
      mp.syncTimer += dt;
      if (mp.syncTimer >= 0.05) {
        mp.syncTimer = 0;
        const me = mp.players.get(mp.myId);
        if (me) {
          me.lane = player.lane;
          me.x = player.x;
          me.dist = distanceMeters;
          me.coins = coinsCollected;
          me.score = Math.floor(score);
        }
        sendMp({
          type: "state",
          n: me ? me.name : undefined,
          s: me ? me.slot : undefined,
          c: me ? me.carIdx : undefined,
          lane: player.lane,
          x: player.x,
          tilt: player.tilt,
          dist: distanceMeters,
          score: Math.floor(score),
          coins: coinsCollected,
          braking: player.braking,
          boosting: player.boosting,
          alive: true,
          clock: mp.isHost ? elapsedTime : undefined,
        });
        renderMpLeaderboard();
      }

      const me = mp.players.get(mp.myId);
      const myGrid = MP_GRID_LAYOUT[(me ? me.slot : 0) % MP_GRID_LAYOUT.length];
      mp.players.forEach((p) => {
        if (p.id === mp.myId) return;
        const rMesh = getOrCreateMpMesh(p);
        if (!p.alive && !p.finished) {
          rMesh.visible = false;
          return;
        }
        p.x += (p.targetX - p.x) * Math.min(1, dt * 16);
        p.dist += ((p.targetDist ?? p.dist) - p.dist) * Math.min(1, dt * 12);
        const pGrid = MP_GRID_LAYOUT[(p.slot || 0) % MP_GRID_LAYOUT.length];
        const relZ = (distanceMeters - p.dist) * 1.1 + (pGrid.zOffset - myGrid.zOffset);
        if (relZ > 10.5 || relZ < -160) {
          rMesh.visible = false;
          return;
        }
        rMesh.visible = true;
        rMesh.position.set(p.x, Math.sin(elapsedTime * 28 + p.slot) * 0.025, relZ);
        rMesh.rotation.set(0, p.tilt * 0.45, p.tilt);
        if (rMesh.userData) {
          if (rMesh.userData.wheels) {
            for (const w of rMesh.userData.wheels) w.rotation.x -= speed3D * dt * 1.6;
          }
          if (rMesh.userData.tailMat) {
            rMesh.userData.tailMat.emissiveIntensity = p.braking ? 3.2 : 1.0;
          }
          if (rMesh.userData.flameL && rMesh.userData.flameR) {
            const showFlame = Boolean(p.boosting);
            rMesh.userData.flameL.visible = showFlame;
            rMesh.userData.flameR.visible = showFlame;
          }
        }
      });
    }

    // Traffic update, overtaking gaps & 3D collision check
    const minFollowGap = 12;
    const minLaneChangeGap = 25;
    const minOvertakeCorridor = 24;
    const trafficCruising3D = baseTarget * SPEED_TO_3D * 0.26;

    for (let i = traffic.length - 1; i >= 0; i--) {
      const car = traffic[i];
      const inMyLane = car.targetLane === player.lane;
      const safeRearDist = (player.len + car.len) * 0.5 + 2.6;
      const isBehindInMyLane = inMyLane && car.z > 0;
      const isAheadNearInMyLane = inMyLane && car.z <= 0 && car.z > -32;

      // Nearby car ahead OR car behind in player's lane applies brakes when player slows/brakes
      const shouldBrake =
        (player.braking && isAheadNearInMyLane) ||
        (isBehindInMyLane && (player.braking || speed3D < trafficCruising3D) && car.z < safeRearDist + 14);
      car.braking = shouldBrake;

      let relSpeed3D = speed3D - trafficCruising3D;
      if (player.braking && isAheadNearInMyLane) {
        // Prevent creeping into the car ahead while braking hard
        relSpeed3D = car.z > -10 ? 0 : speed3D * 0.25;
      } else if (isBehindInMyLane && relSpeed3D < 0) {
        // Car behind in player's lane brakes safely instead of rear-ending player
        relSpeed3D = car.z <= safeRearDist ? 0 : Math.max(relSpeed3D * 0.45, -(car.z - safeRearDist) * 3.5);
      }

      // Maintain following distance behind slower cars ahead in the same lane
      for (const ahead of traffic) {
        if (ahead === car || ahead.targetLane !== car.targetLane || ahead.z <= car.z) continue;
        const requiredDist = (car.len + ahead.len) * 0.5 + minFollowGap;
        if (ahead.z - car.z < requiredDist) {
          const aheadRel = ahead.braking ? 0 : speed3D - trafficCruising3D;
          relSpeed3D = Math.min(relSpeed3D, aheadRel);
        }
      }

      car.z += relSpeed3D * dt;
      if (isBehindInMyLane && relSpeed3D <= 0 && car.z < safeRearDist && car.z > (player.len + car.len) * 0.43) {
        car.z = safeRearDist;
      }

      // Occasional lane change in Hard / Extreme Hard (only while moving)
      if (speed > 80 && car.canLaneChange && !car.changedLane && car.z > -95 && car.z < -45) {
        car.changedLane = true;
        const candidates = [car.lane - 1, car.lane + 1].filter((l) => l >= 0 && l < LANE_COUNT);
        const safeTarget = candidates.find((targetL) => {
          const targetClear = !traffic.some(
            (other) => other !== car && other.targetLane === targetL && Math.abs(other.z - car.z) < minLaneChangeGap
          );
          if (!targetClear) return false;
          const otherLanes = ALL_LANES.filter((l) => l !== car.lane && l !== targetL);
          return otherLanes.some(
            (openL) =>
              !traffic.some(
                (other) => other !== car && other.targetLane === openL && Math.abs(other.z - car.z) < minOvertakeCorridor
              )
          );
        });
        if (safeTarget !== undefined) {
          car.targetLane = safeTarget;
        }
      }

      const carTargetX = getLaneCenterX(car.targetLane);
      car.x += (carTargetX - car.x) * Math.min(1, dt * 8);
      if (Math.abs(carTargetX - car.x) < 0.2) car.lane = car.targetLane;

      car.mesh.position.set(car.x, 0, car.z);
      if (car.mesh.userData) {
        const cud = car.mesh.userData;
        if (cud.wheels) {
          const wheelSpin = car.braking ? speed3D * 0.45 : trafficCruising3D * 1.45;
          for (const w of cud.wheels) w.rotation.x -= wheelSpin * dt;
        }
        if (cud.tailMat) {
          cud.tailMat.color.setHex(car.braking ? 0xff1744 : 0xff2a55);
          const tScale = car.braking ? 1.45 : 1;
          cud.tlL.scale.set(tScale, tScale, 1);
          cud.tlR.scale.set(tScale, tScale, 1);
        }
      }

      // Collision check (jumping high over cars on a Desert Rally ramp avoids crash!)
      if (
        player.jumpY < 0.9 &&
        Math.abs(player.x - car.x) < (player.w + car.w) * 0.42 &&
        Math.abs(car.z) < (player.len + car.len) * 0.42
      ) {
        triggerCrash(car);
        return;
      }

      // Near-miss bonus (Retro Highway stacks up to x5 near-miss score multiplier!)
      if (!car.nearMissed && car.z > 2.2 && car.z < 5.5 && Math.abs(car.x - player.x) < LANE_WIDTH * 1.15) {
        car.nearMissed = true;
        nearMisses += 1;
        let nmMult = 1;
        if (selectedRoad === "retro") {
          nearMissChain = Math.min(5, nearMissChain + 1);
          nearMissChainTimer = 4.0;
          nmMult = nearMissChain;
        }
        const pts = Math.round(50 * mode.scoreMult * nmMult);
        score += pts;
        sfx.playNearMiss();
        showCallout(nmMult > 1 ? `+${pts} NEAR MISS x${nmMult}!` : `+${pts} NEAR MISS!`);
      }

      if (car.z > DESPAWN_Z || car.z < SPAWN_Z - 25) {
        releaseTrafficMesh(car);
        traffic.splice(i, 1);
      }
    }

    hudScore.textContent = Math.floor(score).toLocaleString();
    hudSpeed.textContent = `${Math.round(speed * 0.28)} km/h`;
  }

  function loop(now) {
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000 || 0);
    lastFrameTime = now;
    update(dt);
    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  }

  // ---------------------------------------------------------------------------
  // Init & Splash Loading Sequence
  // ---------------------------------------------------------------------------
  resizeRenderer();
  applyRoadTheme(selectedRoad);
  updateMenuUI();
  lastFrameTime = performance.now();
  requestAnimationFrame(loop);

  const screenLoading = document.getElementById("screen-loading");
  const loadingBarFill = document.getElementById("loading-bar-fill");
  const loadingText = document.getElementById("loading-text");
  if (screenLoading && loadingBarFill) {
    setTimeout(() => {
      loadingBarFill.style.width = "45%";
      if (loadingText) loadingText.textContent = "Building 3D Highway...";
    }, 80);
    setTimeout(() => {
      loadingBarFill.style.width = "100%";
      if (loadingText) loadingText.textContent = "Ready to Race!";
    }, 420);
    setTimeout(() => {
      screenLoading.classList.add("fade-out");
      setTimeout(() => screenLoading.classList.add("hidden"), 480);
    }, 750);
  }

  // Auto-open & join if opened via ?room=CODE invite link
  const roomParam = new URLSearchParams(window.location.search).get("room");
  if (roomParam) {
    mpJoinInput.value = roomParam.toUpperCase();
    openMultiLobby();
    setTimeout(() => joinRoom(roomParam), 600);
  }
})();
