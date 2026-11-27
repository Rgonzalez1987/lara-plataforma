(function () {
  'use strict';

  let svgUid = 0;

  /**
   * Moneda "Bachicha": base estilo Bitcoin dorada inclinada,
   * con una "B" formada por una salchicha brillante y las dos barras verticales.
   */
  function bachichaSvg(size) {
    const sz = size || 20;
    const id = ++svgUid;
    return `<svg viewBox="0 0 64 64" width="${sz}" height="${sz}" style="display:inline-block;vertical-align:middle;flex-shrink:0;" aria-hidden="true">
      <defs>
        <radialGradient id="bachGold_${id}" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="45%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#b45309"/>
        </radialGradient>
        <linearGradient id="bachSaus_${id}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#d97706"/>
          <stop offset="55%" stop-color="#9a3412"/>
          <stop offset="100%" stop-color="#6c2308"/>
        </linearGradient>
      </defs>
      <!-- Disco moneda dorado estilo Bitcoin -->
      <circle cx="32" cy="32" r="30" fill="url(#bachGold_${id})" stroke="#fde047" stroke-width="2.5"/>
      <circle cx="32" cy="32" r="24.5" fill="none" stroke="#92400e" stroke-width="1.6" stroke-opacity="0.45"/>
      <!-- Destello diagonal -->
      <path d="M16 14 Q26 7 40 10" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.55"/>

      <!-- Símbolo ₿ inclinado hecho con salchicha -->
      <g transform="rotate(11 32 32)">
        <!-- Dos barras verticales arriba y abajo (estilo Bitcoin) -->
        <rect x="26.5" y="10.5" width="3.6" height="6.2" rx="1.6" fill="#7c2d12"/>
        <rect x="33.5" y="10.5" width="3.6" height="6.2" rx="1.6" fill="#7c2d12"/>
        <rect x="26.5" y="47.3" width="3.6" height="6.2" rx="1.6" fill="#7c2d12"/>
        <rect x="33.5" y="47.3" width="3.6" height="6.2" rx="1.6" fill="#7c2d12"/>

        <!-- Panza superior de la B-salchicha -->
        <path d="M23 20.5 C39 17.5, 45 21, 44.5 26.2 C44 31.2, 36.5 32.5, 23 31.8 Z"
              fill="url(#bachSaus_${id})" stroke="#451a03" stroke-width="1.4" stroke-linejoin="round"/>
        <ellipse cx="32.5" cy="26.1" rx="5.2" ry="2.7" fill="#fbbf24"/>

        <!-- Panza inferior de la B-salchicha -->
        <path d="M23 32 C39 30.8, 46.5 33.5, 46 39.2 C45.5 44.8, 37.5 46.8, 23 44.2 Z"
              fill="url(#bachSaus_${id})" stroke="#451a03" stroke-width="1.4" stroke-linejoin="round"/>
        <ellipse cx="33.2" cy="38.6" rx="5.8" ry="3" fill="#fbbf24"/>

        <!-- Cuerpo vertical de la salchicha (tallo izquierdo de la B) -->
        <rect x="20" y="15.5" width="8.5" height="33" rx="4.25" fill="url(#bachSaus_${id})" stroke="#451a03" stroke-width="1.4"/>
        <!-- Nudo de salchicha arriba y abajo -->
        <circle cx="24.2" cy="15.5" r="2.2" fill="#b45309" stroke="#451a03" stroke-width="1"/>
        <circle cx="24.2" cy="48.5" r="2.2" fill="#b45309" stroke="#451a03" stroke-width="1"/>

        <!-- Brillos de salchicha recién hecha -->
        <path d="M22.5 19.5 L22.5 43.5" stroke="#fed7aa" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/>
        <path d="M31 20.8 Q38.5 20.2 41 23" fill="none" stroke="#fed7aa" stroke-width="1.5" stroke-linecap="round" opacity="0.65"/>
        <path d="M31.5 33.2 Q39.5 33 42.2 36" fill="none" stroke="#fed7aa" stroke-width="1.5" stroke-linecap="round" opacity="0.65"/>
      </g>
    </svg>`;
  }

  const SLOTS = [
    { id: 'coat', icon: '🎨', label: 'Pelaje' },
    { id: 'hat', icon: '🎩', label: 'Cabeza' },
    { id: 'glasses', icon: '🕶️', label: 'Ojos' },
    { id: 'outfit', icon: '🧣', label: 'Cuello y Capa' },
    { id: 'aura', icon: '✨', label: 'Aura' },
  ];

  const DEFAULT_EQUIPPED = {
    coat: 'coat_classic',
    hat: 'hat_none',
    glasses: 'glasses_none',
    outfit: 'outfit_collar',
    aura: 'aura_none',
  };

  const ITEMS = [
    // --- PELAJE (6) ---
    { id: 'coat_classic', slot: 'coat', name: 'Salchicha Clásico', price: 0, isDefault: true, coat: '#853816', dark: '#451a03', tan: '#f59e0b', glow: '#fb923c' },
    { id: 'coat_golden', slot: 'coat', name: 'Dorado Miel', price: 25, coat: '#d97706', dark: '#92400e', tan: '#fde68a', glow: '#fbbf24' },
    { id: 'coat_choco', slot: 'coat', name: 'Chocolate Negro', price: 30, coat: '#3f2212', dark: '#1c0d06', tan: '#b45309', glow: '#f59e0b' },
    { id: 'coat_polar', slot: 'coat', name: 'Nieve Polar', price: 45, coat: '#e2e8f0', dark: '#94a3b8', tan: '#ffffff', glow: '#38bdf8' },
    { id: 'coat_caramel', slot: 'coat', name: 'Tigre Caramelo', price: 55, coat: '#ea580c', dark: '#7c2d12', tan: '#fed7aa', glow: '#fb923c', stripes: true },
    { id: 'coat_galaxy', slot: 'coat', name: 'Pelaje Galaxia', price: 0, achievement: { type: 'level', target: 5, label: 'Alcanza el Nivel 5' }, coat: '#4c1d95', dark: '#2e1065', tan: '#c4b5fd', glow: '#a855f7', stars: true },

    // --- CABEZA (8) ---
    { id: 'hat_none', slot: 'hat', name: 'Sin gorro', price: 0, isDefault: true },
    { id: 'hat_cap', slot: 'hat', name: 'Gorra Urbana', price: 25 },
    { id: 'hat_bow', slot: 'hat', name: 'Lazo Estelar', price: 30 },
    { id: 'hat_beret', slot: 'hat', name: 'Boina Artista', price: 40 },
    { id: 'hat_headphones', slot: 'hat', name: 'Cascos Gamer', price: 55 },
    { id: 'hat_wizard', slot: 'hat', name: 'Gorro de Mago', price: 70 },
    { id: 'hat_astronaut', slot: 'hat', name: 'Casco Espacial', price: 0, achievement: { type: 'missions', target: 5, label: 'Completa 5 misiones de Aventura' } },
    { id: 'hat_crown', slot: 'hat', name: 'Corona Real', price: 0, achievement: { type: 'streak', target: 7, label: 'Logra una racha de 7 días' } },

    // --- OJOS (6) ---
    { id: 'glasses_none', slot: 'glasses', name: 'Sin gafas', price: 0, isDefault: true },
    { id: 'glasses_nerd', slot: 'glasses', name: 'Gafas Sabia', price: 20 },
    { id: 'glasses_cool', slot: 'glasses', name: 'Gafas de Sol', price: 35 },
    { id: 'glasses_star', slot: 'glasses', name: 'Gafas Estrella', price: 50 },
    { id: 'glasses_visor', slot: 'glasses', name: 'Visor Futurista', price: 65 },
    { id: 'glasses_monocle', slot: 'glasses', name: 'Monóculo Detective', price: 0, achievement: { type: 'arcade', target: 10, label: 'Juega 10 partidas en Aprendo Jugando' } },

    // --- CUELLO Y CAPA (6) ---
    { id: 'outfit_collar', slot: 'outfit', name: 'Collar Clásico', price: 0, isDefault: true },
    { id: 'outfit_bowtie', slot: 'outfit', name: 'Pajarita de Gala', price: 25 },
    { id: 'outfit_scarf', slot: 'outfit', name: 'Bufanda Rayada', price: 40 },
    { id: 'outfit_backpack', slot: 'outfit', name: 'Mochila Exploradora', price: 55 },
    { id: 'outfit_cape', slot: 'outfit', name: 'Capa Superhéroe', price: 75 },
    { id: 'outfit_medal', slot: 'outfit', name: 'Medalla de Honor', price: 0, achievement: { type: 'xp', target: 500, label: 'Consigue 500 XP acumulados' } },

    // --- AURA (6) ---
    { id: 'aura_none', slot: 'aura', name: 'Sin aura', price: 0, isDefault: true },
    { id: 'aura_stars', slot: 'aura', name: 'Lluvia de Estrellas', price: 30 },
    { id: 'aura_hearts', slot: 'aura', name: 'Aura Corazones', price: 35 },
    { id: 'aura_bolts', slot: 'aura', name: 'Rayos Eléctricos', price: 50 },
    { id: 'aura_rainbow', slot: 'aura', name: 'Arcoíris Mágico', price: 65 },
    { id: 'aura_galaxy', slot: 'aura', name: 'Órbita Cósmica', price: 0, achievement: { type: 'chest', target: 1, label: 'Abre 1 Cofre Diario de misiones' } },
  ];

  function getItem(id) {
    return ITEMS.find((it) => it.id === id) || null;
  }

  function getAchievementContext() {
    const app = window.app;
    const curr = (app && app.curr) || {};
    const cloud = (app && app.cloudUser) || {};
    const adv = curr.adv || {};
    let missionsDone = 0;
    if (window.Adv && Array.isArray(window.Adv.meta)) {
      missionsDone = window.Adv.meta.filter((m) => {
        const pm = adv[m.id];
        return pm && pm.s && pm.s[0] && pm.s[1] && pm.s[2] && pm.b;
      }).length;
    }
    const hist = Array.isArray(curr.history) ? curr.history : [];
    const arcadeSessions = hist.filter((h) => h && h.type).length;
    const dailyChests = (curr.advMeta && curr.advMeta.lumi && Number(curr.advMeta.lumi.chestsOpened)) ||
      (curr.advMeta && curr.advMeta.quests && curr.advMeta.quests.chest ? 1 : 0);

    return {
      xp: Number(cloud.xp ?? curr.xp ?? 0),
      level: Number(cloud.level ?? curr.lvl ?? 1),
      streak: Number(cloud.streak_count ?? curr.streak ?? 0),
      missionsDone,
      arcadeSessions,
      dailyChests,
    };
  }

  function evalAchievement(item, ctx) {
    if (!item || !item.achievement) return { unlocked: false, cur: 0, max: 1, label: '' };
    const c = ctx || getAchievementContext();
    const a = item.achievement;
    let cur = 0;
    if (a.type === 'level') cur = c.level;
    else if (a.type === 'missions') cur = c.missionsDone;
    else if (a.type === 'streak') cur = c.streak;
    else if (a.type === 'arcade') cur = c.arcadeSessions;
    else if (a.type === 'xp') cur = c.xp;
    else if (a.type === 'chest') cur = c.dailyChests;
    return {
      unlocked: cur >= a.target,
      cur: Math.min(cur, a.target),
      max: a.target,
      label: a.label,
    };
  }

  function getUserLumiState() {
    const app = window.app;
    const curr = app && app.curr;
    const meta = (curr && curr.advMeta) || {};
    if (!meta.lumi || typeof meta.lumi !== 'object') {
      meta.lumi = {
        equipped: { ...DEFAULT_EQUIPPED },
        owned: ITEMS.filter((i) => i.isDefault).map((i) => i.id),
        chestsOpened: 0,
      };
      if (curr) curr.advMeta = meta;
    }
    const lumi = meta.lumi;
    lumi.equipped = { ...DEFAULT_EQUIPPED, ...(lumi.equipped || {}) };
    if (!Array.isArray(lumi.owned)) lumi.owned = [];
    const ownedSet = new Set(lumi.owned);
    ITEMS.forEach((it) => {
      if (it.isDefault) ownedSet.add(it.id);
    });
    lumi.owned = Array.from(ownedSet);
    return lumi;
  }

  function isItemUnlocked(item, lumiState, ctx) {
    if (!item) return false;
    if (item.isDefault) return true;
    const owned = (lumiState && Array.isArray(lumiState.owned)) ? lumiState.owned : [];
    if (owned.includes(item.id)) return true;
    if (item.achievement) return evalAchievement(item, ctx).unlocked;
    return false;
  }

  function renderAura(auraId) {
    if (auraId === 'aura_stars') {
      return `
        <g opacity="0.9">
          <text x="10" y="34" font-size="11">⭐</text>
          <text x="98" y="32" font-size="11">✨</text>
          <text x="8" y="88" font-size="10">✨</text>
          <text x="101" y="92" font-size="11">⭐</text>
        </g>`;
    }
    if (auraId === 'aura_hearts') {
      return `
        <g opacity="0.9">
          <text x="11" y="34" font-size="11">💖</text>
          <text x="97" y="30" font-size="10">💗</text>
          <text x="10" y="90" font-size="10">💓</text>
          <text x="98" y="90" font-size="11">💖</text>
        </g>`;
    }
    if (auraId === 'aura_bolts') {
      return `
        <g opacity="0.95">
          <path d="M18 26 L12 37 L17 37 L13 47 L23 34 L18 34 Z" fill="#fbbf24"/>
          <path d="M104 26 L98 37 L103 37 L99 47 L109 34 L104 34 Z" fill="#38bdf8"/>
          <circle cx="60" cy="64" r="50" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="4 6" opacity="0.5"/>
        </g>`;
    }
    if (auraId === 'aura_rainbow') {
      return `
        <g opacity="0.65">
          <path d="M14 78 A46 46 0 0 1 106 78" fill="none" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M18 78 A42 42 0 0 1 102 78" fill="none" stroke="#fbbf24" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M22 78 A38 38 0 0 1 98 78" fill="none" stroke="#10b981" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M26 78 A34 34 0 0 1 94 78" fill="none" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
        </g>`;
    }
    if (auraId === 'aura_galaxy') {
      return `
        <g opacity="0.85">
          <ellipse cx="60" cy="66" rx="53" ry="18" transform="rotate(-18 60 66)" fill="none" stroke="#c084fc" stroke-width="2" stroke-dasharray="6 4"/>
          <circle cx="14" cy="48" r="2.5" fill="#fde047"/>
          <circle cx="106" cy="54" r="3" fill="#38bdf8"/>
          <circle cx="26" cy="96" r="2" fill="#f472b6"/>
          <circle cx="96" cy="24" r="2.2" fill="#fde047"/>
        </g>`;
    }
    return '';
  }

  function renderBackOutfit(outfitId) {
    if (outfitId === 'outfit_cape') {
      return `
        <path class="lumi-cape" d="M62 60 Q32 54 10 74 Q22 86 48 80 Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.4"/>
        <path d="M60 62 Q34 60 16 74" fill="none" stroke="#fbbf24" stroke-width="1.5" opacity="0.75"/>`;
    }
    if (outfitId === 'outfit_backpack') {
      return `
        <rect x="33" y="45" width="22" height="19" rx="6" fill="#0ea5e9" stroke="#0369a1" stroke-width="1.5"/>
        <rect x="36" y="48" width="16" height="6" rx="3" fill="#38bdf8"/>
        <circle cx="44" cy="59" r="2" fill="#fde047"/>`;
    }
    return '';
  }

  function renderNeckOutfit(outfitId) {
    if (outfitId === 'outfit_collar') {
      return `
        <path d="M58 60 Q72 68 82 62" stroke="#ec4899" stroke-width="5.5" fill="none" stroke-linecap="round"/>
        <circle cx="71" cy="69" r="4" fill="#fbbf24" stroke="#92400e" stroke-width="1"/>`;
    }
    if (outfitId === 'outfit_bowtie') {
      return `
        <path d="M59 61 Q72 68 82 62" stroke="#1e293b" stroke-width="4" fill="none" stroke-linecap="round"/>
        <polygon points="71,67 62,62 62,72" fill="#f43f5e" stroke="#881337" stroke-width="1"/>
        <polygon points="71,67 80,62 80,72" fill="#f43f5e" stroke="#881337" stroke-width="1"/>
        <circle cx="71" cy="67" r="2.6" fill="#fda4af"/>`;
    }
    if (outfitId === 'outfit_scarf') {
      return `
        <path d="M56 59 Q72 69 86 60" stroke="#06b6d4" stroke-width="7" fill="none" stroke-linecap="round"/>
        <path d="M59 59 Q72 69 83 61" stroke="#fde047" stroke-width="2" fill="none" stroke-dasharray="4 5"/>
        <path d="M74 64 L78 82 L85 80 L81 63 Z" fill="#06b6d4" stroke="#0e7490" stroke-width="1"/>
        <path d="M76 72 L83 71" stroke="#fde047" stroke-width="2"/>`;
    }
    if (outfitId === 'outfit_medal') {
      return `
        <path d="M58 60 Q72 69 82 62" stroke="#2563eb" stroke-width="5" fill="none" stroke-linecap="round"/>
        <circle cx="71" cy="71" r="5.5" fill="#fbbf24" stroke="#92400e" stroke-width="1.2"/>
        <text x="67.5" y="74" font-size="7" font-weight="900" fill="#78350f">★</text>`;
    }
    if (outfitId === 'outfit_cape' || outfitId === 'outfit_backpack') {
      return `
        <path d="M58 60 Q72 68 82 62" stroke="${outfitId === 'outfit_cape' ? '#dc2626' : '#0284c7'}" stroke-width="5" fill="none" stroke-linecap="round"/>
        <circle cx="71" cy="68" r="3.4" fill="#fbbf24"/>`;
    }
    return '';
  }

  function renderGlasses(glassesId) {
    if (glassesId === 'glasses_cool') {
      return `
        <g>
          <rect x="65" y="38" width="14" height="9.5" rx="3" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.3"/>
          <rect x="82" y="38" width="14" height="9.5" rx="3" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.3"/>
          <line x1="79" y1="42" x2="82" y2="42" stroke="#e2e8f0" stroke-width="1.5"/>
          <line x1="57" y1="42" x2="65" y2="41.5" stroke="#e2e8f0" stroke-width="1.4"/>
          <line x1="68" y1="40.5" x2="73" y2="44.5" stroke="#ffffff" stroke-width="1.2" opacity="0.6"/>
          <line x1="85" y1="40.5" x2="90" y2="44.5" stroke="#ffffff" stroke-width="1.2" opacity="0.6"/>
        </g>`;
    }
    if (glassesId === 'glasses_nerd') {
      return `
        <g>
          <circle cx="72.5" cy="43" r="6.8" fill="rgba(56,189,248,0.16)" stroke="#1e293b" stroke-width="2"/>
          <circle cx="88.5" cy="43" r="6.8" fill="rgba(56,189,248,0.16)" stroke="#1e293b" stroke-width="2"/>
          <line x1="79.3" y1="42.5" x2="81.7" y2="42.5" stroke="#1e293b" stroke-width="2"/>
          <line x1="57" y1="42" x2="65.7" y2="42.5" stroke="#1e293b" stroke-width="1.7"/>
        </g>`;
    }
    if (glassesId === 'glasses_star') {
      return `
        <g>
          <polygon points="72,35 74,40 79,40 75,43 76.5,48 72,45 67.5,48 69,43 65,40 70,40" fill="#ec4899" stroke="#fbcfe8" stroke-width="1.1"/>
          <polygon points="88,35 90,40 95,40 91,43 92.5,48 88,45 83.5,48 85,43 81,40 86,40" fill="#ec4899" stroke="#fbcfe8" stroke-width="1.1"/>
          <line x1="78" y1="41.5" x2="82" y2="41.5" stroke="#fbcfe8" stroke-width="1.5"/>
        </g>`;
    }
    if (glassesId === 'glasses_visor') {
      return `
        <g>
          <rect x="65" y="37.5" width="32" height="10.5" rx="5" fill="rgba(6,182,212,0.55)" stroke="#22d3ee" stroke-width="1.6"/>
          <line x1="69" y1="41" x2="92" y2="41" stroke="#ffffff" stroke-width="1.4" opacity="0.7" stroke-linecap="round"/>
          <line x1="56" y1="42" x2="65" y2="42" stroke="#22d3ee" stroke-width="1.8"/>
        </g>`;
    }
    if (glassesId === 'glasses_monocle') {
      return `
        <g>
          <circle cx="88.5" cy="43" r="6.8" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="2"/>
          <path d="M94 47 Q96 58 89 65" fill="none" stroke="#fbbf24" stroke-width="1.3" stroke-dasharray="2 2"/>
        </g>`;
    }
    return '';
  }

  function renderHat(hatId) {
    if (hatId === 'hat_cap') {
      return `
        <g>
          <path d="M58 29 Q78 13 97 29 Z" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.5"/>
          <path d="M77 27 Q98 25 108 32 Q95 33 77 29 Z" fill="#1d4ed8"/>
          <circle cx="77" cy="18.5" r="2.2" fill="#fbbf24"/>
        </g>`;
    }
    if (hatId === 'hat_bow') {
      return `
        <g transform="rotate(-12 72 24)">
          <ellipse cx="64" cy="24" rx="8" ry="5" fill="#ec4899" stroke="#9d174d" stroke-width="1.2"/>
          <ellipse cx="80" cy="24" rx="8" ry="5" fill="#ec4899" stroke="#9d174d" stroke-width="1.2"/>
          <circle cx="72" cy="24" r="3.5" fill="#fbcfe8"/>
        </g>`;
    }
    if (hatId === 'hat_beret') {
      return `
        <g>
          <ellipse cx="76" cy="23" rx="18" ry="8" transform="rotate(-12 76 23)" fill="#e11d48" stroke="#881337" stroke-width="1.5"/>
          <path d="M72 15 Q74 11 77 14" stroke="#881337" stroke-width="2" fill="none" stroke-linecap="round"/>
        </g>`;
    }
    if (hatId === 'hat_headphones') {
      return `
        <g>
          <path d="M57 42 C56 19, 98 19, 98 40" fill="none" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M57 42 C56 19, 98 19, 98 40" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
          <rect x="52" y="37" width="8" height="14" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/>
          <rect x="94" y="36" width="7" height="13" rx="3.5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/>
        </g>`;
    }
    if (hatId === 'hat_wizard') {
      return `
        <g>
          <ellipse cx="78" cy="27" rx="22" ry="5" fill="#4c1d95" stroke="#c084fc" stroke-width="1.3"/>
          <path d="M63 26 L77 3 L91 26 Z" fill="#5b21b6" stroke="#c084fc" stroke-width="1.3"/>
          <path d="M64 24 Q78 27 90 24" stroke="#fbbf24" stroke-width="2.5" fill="none"/>
          <text x="73" y="18" font-size="8" fill="#fde047">★</text>
        </g>`;
    }
    if (hatId === 'hat_astronaut') {
      return `
        <g>
          <circle cx="80" cy="45" r="27" fill="rgba(186,230,253,0.18)" stroke="#e2e8f0" stroke-width="2.6"/>
          <path d="M62 29 Q72 22 86 23" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>
          <rect x="56" y="61" width="38" height="5.5" rx="2.7" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>
        </g>`;
    }
    if (hatId === 'hat_crown') {
      return `
        <g>
          <polygon points="63,25 65,11 72,18 78,8 84,18 91,11 93,25" fill="#fbbf24" stroke="#b45309" stroke-width="1.4" stroke-linejoin="round"/>
          <circle cx="78" cy="19" r="2.2" fill="#ef4444"/>
          <circle cx="69" cy="20" r="1.6" fill="#38bdf8"/>
          <circle cx="87" cy="20" r="1.6" fill="#10b981"/>
        </g>`;
    }
    return '';
  }

  function renderLumiSvg(mood, size, overrideEquipped) {
    const sz = size || 74;
    const id = ++svgUid;
    const isHappy = mood === 'happy' || mood === 'fire';
    const isSad = mood === 'sad';
    const isFire = mood === 'fire';

    const state = getUserLumiState();
    const eq = { ...DEFAULT_EQUIPPED, ...(state.equipped || {}), ...(overrideEquipped || {}) };

    const coatItem = getItem(eq.coat) || ITEMS[0];
    const coatCol = isFire ? '#b45309' : coatItem.coat;
    const darkCol = coatItem.dark;
    const tanCol = isFire ? '#fde68a' : coatItem.tan;
    const glowCol = isFire ? '#f59e0b' : (isSad ? '#6366f1' : coatItem.glow);

    return `
    <svg class="adv-lumi-svg mood-${mood || 'idle'}" viewBox="0 0 120 120" width="${sz}" height="${sz}" aria-hidden="true">
      <defs>
        <radialGradient id="lumiGlow_${id}" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stop-color="${glowCol}" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="${glowCol}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="60" cy="64" r="54" fill="url(#lumiGlow_${id})"/>
      ${renderAura(eq.aura)}
      ${isFire ? `<path class="lumi-flame" d="M76 4 C86 16, 98 20, 93 34 C90 42, 62 42, 59 34 C54 20, 66 16, 76 4 Z" fill="#fbbf24" opacity="0.85"/>` : ''}
      <ellipse cx="58" cy="105" rx="38" ry="6.5" fill="rgba(0,0,0,0.35)"/>
      <g class="lumi-body">
        ${renderBackOutfit(eq.outfit)}
        <!-- Colita alegre -->
        <path class="lumi-tail" d="M22 68 Q6 52 13 40" stroke="${coatCol}" stroke-width="7" fill="none" stroke-linecap="round"/>
        <!-- Patitas traseras -->
        <ellipse cx="29" cy="94" rx="6.5" ry="5" fill="${darkCol}"/>
        <ellipse cx="30" cy="96" rx="5.5" ry="3.5" fill="${tanCol}"/>
        <!-- Cuerpo salchicha gordito -->
        <rect x="18" y="56" width="64" height="36" rx="18" fill="${coatCol}"/>
        ${coatItem.stripes ? `
          <path d="M28 57 Q31 66 27 74 M39 57 Q42 66 38 74 M50 57 Q53 66 49 74" stroke="${darkCol}" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.55"/>
        ` : ''}
        ${coatItem.stars ? `
          <circle cx="30" cy="67" r="1.4" fill="#fde047"/><circle cx="44" cy="63" r="1.1" fill="#ffffff"/><circle cx="53" cy="70" r="1.3" fill="#38bdf8"/>
        ` : ''}
        <!-- Barriguita redonda -->
        <ellipse cx="48" cy="84" rx="22" ry="9.5" fill="${tanCol}" opacity="0.92"/>
        <!-- Patitas delanteras -->
        <ellipse cx="64" cy="94" rx="6.5" ry="5" fill="${coatCol}"/>
        <ellipse cx="65" cy="96" rx="5.5" ry="3.5" fill="${tanCol}"/>
        <ellipse cx="77" cy="94" rx="6.5" ry="5" fill="${coatCol}"/>
        <ellipse cx="78" cy="96" rx="5.5" ry="3.5" fill="${tanCol}"/>
        <!-- Collar / Cuello -->
        ${renderNeckOutfit(eq.outfit)}
        <!-- Oreja trasera -->
        <path class="lumi-wing-l" d="M62 34 C50 40, 48 64, 58 68 C65 70, 69 56, 67 40 Z" fill="${darkCol}"/>
        <!-- Cabeza gordita -->
        <circle cx="78" cy="45" r="22" fill="${coatCol}"/>
        ${coatItem.stars ? `<circle cx="68" cy="30" r="1.2" fill="#fde047"/><circle cx="88" cy="29" r="1.1" fill="#ffffff"/>` : ''}
        <!-- Hocico salchicha -->
        <ellipse cx="94" cy="51" rx="13.5" ry="10" fill="${tanCol}"/>
        <ellipse cx="93" cy="54" rx="11" ry="7" fill="${tanCol}"/>
        <!-- Manchas de cejas -->
        <ellipse cx="72" cy="34" rx="4.5" ry="2.6" fill="${tanCol}" transform="rotate(-12 72 34)"/>
        <ellipse cx="89" cy="34" rx="4" ry="2.4" fill="${tanCol}" transform="rotate(10 89 34)"/>
        <!-- Ojos expresivos -->
        ${isHappy ? `
          <path d="M68 43 Q73 36 78 43" stroke="#1c1917" stroke-width="3.2" fill="none" stroke-linecap="round"/>
          <path d="M84 43 Q89 36 94 43" stroke="#1c1917" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        ` : isSad ? `
          <circle cx="73" cy="43" r="4.2" fill="#1c1917"/>
          <circle cx="88" cy="43" r="4.2" fill="#1c1917"/>
          <circle cx="71.8" cy="41.5" r="1.5" fill="#ffffff"/>
          <circle cx="86.8" cy="41.5" r="1.5" fill="#ffffff"/>
          <path d="M66 36 L77 39" stroke="#1c1917" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M94 36 L83 39" stroke="#1c1917" stroke-width="2.4" stroke-linecap="round"/>
        ` : `
          <g class="lumi-pupils">
            <circle cx="73" cy="43" r="4.5" fill="#1c1917"/>
            <circle cx="88" cy="43" r="4.5" fill="#1c1917"/>
            <circle cx="71.5" cy="41.2" r="1.7" fill="#ffffff"/>
            <circle cx="86.5" cy="41.2" r="1.7" fill="#ffffff"/>
          </g>
        `}
        <!-- Naricita brillante -->
        <ellipse cx="104" cy="48" rx="4.8" ry="3.6" fill="#1c1917"/>
        <circle cx="102.5" cy="46.8" r="1.3" fill="#ffffff" opacity="0.8"/>
        <!-- Boca y lengüita -->
        ${isHappy ? `
          <path d="M90 55 Q95 60 100 55" stroke="#451a03" stroke-width="2" fill="none" stroke-linecap="round"/>
          <path d="M93 57 Q96 65 99 57 Z" fill="#fb7185"/>
        ` : isSad ? `
          <path d="M90 58 Q95 54 100 58" stroke="#451a03" stroke-width="2" fill="none" stroke-linecap="round"/>
        ` : `
          <path d="M91 55 Q95 58 99 55" stroke="#451a03" stroke-width="2" fill="none" stroke-linecap="round"/>
        `}
        <!-- Mofletes -->
        <ellipse cx="69" cy="50" rx="4" ry="2.4" fill="#f472b6" opacity="${isHappy ? 0.75 : 0.4}"/>
        <!-- Oreja delantera caída -->
        <path class="lumi-wing-r" d="M65 36 C54 44, 52 68, 63 72 C71 74, 74 56, 71 40 Z" fill="${darkCol}"/>
        <!-- Gafas -->
        ${renderGlasses(eq.glasses)}
        <!-- Gorro / Casco -->
        ${renderHat(eq.hat)}
      </g>
      ${isHappy ? `<text x="14" y="26" font-size="16" class="lumi-star">✨</text><text x="98" y="24" font-size="15" class="lumi-star">⭐</text>` : ''}
    </svg>`;
  }

  window.LumiCatalog = {
    SLOTS,
    DEFAULT_EQUIPPED,
    ITEMS,
    getItem,
    getAchievementContext,
    evalAchievement,
    getUserLumiState,
    isItemUnlocked,
    bachichaSvg,
    renderLumiSvg,
  };
})();
