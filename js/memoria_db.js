(function () {
  'use strict';

  const MODES = [
    {
      id: 'classic',
      icon: '🎨',
      title: 'Clásico Visual',
      sub: '6 barajas de iconos (Espacio, Animales, Naturaleza...)',
      smart: false,
    },
    {
      id: 'math',
      icon: '🧮',
      title: 'Cálculo ↔ Resultado',
      sub: 'Operaciones y cuadrados de 6.º (infinito)',
      smart: true,
    },
    {
      id: 'english',
      icon: '🇬🇧',
      title: 'Inglés ↔ Español',
      sub: 'Vocabulario clave de 6.º de Primaria',
      smart: true,
    },
    {
      id: 'capitals',
      icon: '🌍',
      title: 'País ↔ Capital',
      sub: 'Geografía de Europa y el mundo',
      smart: true,
    },
    {
      id: 'synonyms',
      icon: '🗣️',
      title: 'Sinónimos',
      sub: 'Empareja palabras con igual significado',
      smart: true,
    },
    {
      id: 'science',
      icon: '🔬',
      title: 'Ciencia 6.º',
      sub: 'Naturaleza, cuerpo humano y espacio',
      smart: true,
    },
  ];

  const CLASSIC_DECKS = [
    {
      name: 'Espacio y Ciencia',
      items: ['🪐', '🚀', '🛸', '🌍', '🌙', '☄️', '🌟', '🔭', '🧬', '🔬', '🧪', '🧲', '⚛️', '🛰️', '👩‍🚀', '🌞', '🌌', '🔋', '💡', '🧭'],
    },
    {
      name: 'Animales del Mundo',
      items: ['🦁', '🐯', '🦊', '🐼', '🐨', '🦒', '🦓', '🦘', '🐬', '🐙', '🦉', '🦅', '🦋', '🐢', '🦕', '🦖', '🐘', '🐧', '🐝', '🦜'],
    },
    {
      name: 'Naturaleza y Clima',
      items: ['🌋', '🏔️', '🏝️', '🌲', '🌵', '🌻', '🍄', '🍁', '🌊', '🌈', '⚡', '❄️', '🌪️', '☀️', '🌧️', '🪨', '🌾', '🌺', '🍀', '🌿'],
    },
    {
      name: 'Deportes y Música',
      items: ['⚽', '🏀', '🎾', '🏐', '🏓', '🏸', '🏊', '🚴', '🤸', '🏆', '🥇', '🎸', '🎹', '🥁', '🎺', '🎻', '🎧', '🎤', '🎷', '🎯'],
    },
    {
      name: 'Comida Saludable',
      items: ['🍎', '🍐', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🥝', '🥑', '🥦', '🥕', '🌽', '🍅', '🧀', '🥚', '🥖', '🥨', '🍯', '🥜'],
    },
    {
      name: 'Viajes y Aventuras',
      items: ['🚂', '⛵', '✈️', '🚁', '🚲', '🗺️', '🎒', '⛺', '🏰', '🗽', '🗼', '🎡', '🎢', '📸', '🔑', '💎', '📜', '🕰️', '🎁', '🎈'],
    },
  ];

  const SMART_PAIRS = {
    english: [
      ['Bridge', 'Puente'],
      ['Library', 'Biblioteca'],
      ['Weather', 'Tiempo'],
      ['Mountain', 'Montaña'],
      ['River', 'Río'],
      ['Forest', 'Bosque'],
      ['Island', 'Isla'],
      ['Desert', 'Desierto'],
      ['Cloud', 'Nube'],
      ['Thunder', 'Trueno'],
      ['Rainbow', 'Arcoíris'],
      ['Earthquake', 'Terremoto'],
      ['Journey', 'Viaje'],
      ['Luggage', 'Equipaje'],
      ['Passport', 'Pasaporte'],
      ['Ticket', 'Billete'],
      ['Subway', 'Metro'],
      ['Bicycle', 'Bicicleta'],
      ['Helmet', 'Casco'],
      ['Backpack', 'Mochila'],
      ['Notebook', 'Cuaderno'],
      ['Dictionary', 'Diccionario'],
      ['Scissors', 'Tijeras'],
      ['Compass', 'Brújula'],
      ['Experiment', 'Experimento'],
      ['Scientist', 'Científico'],
      ['Planet', 'Planeta'],
      ['Star', 'Estrella'],
      ['Moon', 'Luna'],
      ['Sun', 'Sol'],
      ['Kitchen', 'Cocina'],
      ['Bedroom', 'Dormitorio'],
      ['Window', 'Ventana'],
      ['Mirror', 'Espejo'],
      ['Pillow', 'Almohada'],
      ['Blanket', 'Manta'],
      ['Breakfast', 'Desayuno'],
      ['Dinner', 'Cena'],
      ['Strawberry', 'Fresa'],
      ['Pineapple', 'Piña'],
      ['Carrot', 'Zanahoria'],
      ['Cheese', 'Queso'],
      ['Bread', 'Pan'],
      ['Honey', 'Miel'],
      ['Owl', 'Búho'],
      ['Dolphin', 'Delfín'],
      ['Whale', 'Ballena'],
      ['Butterfly', 'Mariposa'],
      ['Squirrel', 'Ardilla'],
      ['Turtle', 'Tortuga'],
      ['Brave', 'Valiente'],
      ['Clever', 'Listo'],
      ['Kind', 'Amable'],
      ['Quiet', 'Silencioso'],
      ['Strong', 'Fuerte'],
      ['Heavy', 'Pesado'],
      ['Narrow', 'Estrecho'],
      ['Ancient', 'Antiguo'],
      ['Remember', 'Recordar'],
      ['Discover', 'Descubrir'],
      ['Improve', 'Mejorar'],
      ['Share', 'Compartir'],
      ['Protect', 'Proteger'],
      ['Build', 'Construir'],
      ['Explain', 'Explicar'],
      ['Listen', 'Escuchar'],
      ['Choose', 'Elegir'],
      ['Win', 'Ganar'],
      ['Spring', 'Primavera'],
      ['Autumn', 'Otoño'],
    ],
    capitals: [
      ['🇪🇸 España', 'Madrid'],
      ['🇫🇷 Francia', 'París'],
      ['🇵🇹 Portugal', 'Lisboa'],
      ['🇮🇹 Italia', 'Roma'],
      ['🇩🇪 Alemania', 'Berlín'],
      ['🇬🇧 Reino Unido', 'Londres'],
      ['🇮🇪 Irlanda', 'Dublín'],
      ['🇧🇪 Bélgica', 'Bruselas'],
      ['🇳🇱 Países Bajos', 'Ámsterdam'],
      ['🇨🇭 Suiza', 'Berna'],
      ['🇦🇹 Austria', 'Viena'],
      ['🇵🇱 Polonia', 'Varsovia'],
      ['🇬🇷 Grecia', 'Atenas'],
      ['🇸🇪 Suecia', 'Estocolmo'],
      ['🇳🇴 Noruega', 'Oslo'],
      ['🇫🇮 Finlandia', 'Helsinki'],
      ['🇩🇰 Dinamarca', 'Copenhague'],
      ['🇮🇸 Islandia', 'Reikiavik'],
      ['🇨🇿 Chequia', 'Praga'],
      ['🇭🇺 Hungría', 'Budapest'],
      ['🇷🇴 Rumanía', 'Bucarest'],
      ['🇺🇦 Ucrania', 'Kiev'],
      ['🇺🇸 EE. UU.', 'Washington D. C.'],
      ['🇨🇦 Canadá', 'Ottawa'],
      ['🇲🇽 México', 'Ciudad de México'],
      ['🇦🇷 Argentina', 'Buenos Aires'],
      ['🇧🇷 Brasil', 'Brasilia'],
      ['🇨🇱 Chile', 'Santiago'],
      ['🇨🇴 Colombia', 'Bogotá'],
      ['🇵🇪 Perú', 'Lima'],
      ['🇪🇨 Ecuador', 'Quito'],
      ['🇺🇾 Uruguay', 'Montevideo'],
      ['🇨🇺 Cuba', 'La Habana'],
      ['🇯🇵 Japón', 'Tokio'],
      ['🇨🇳 China', 'Pekín'],
      ['🇰🇷 Corea del Sur', 'Seúl'],
      ['🇮🇳 India', 'Nueva Delhi'],
      ['🇹🇭 Tailandia', 'Bangkok'],
      ['🇦🇺 Australia', 'Camberra'],
      ['🇳🇿 Nueva Zelanda', 'Wellington'],
      ['🇪🇬 Egipto', 'El Cairo'],
      ['🇲🇦 Marruecos', 'Rabat'],
      ['🇰🇪 Kenia', 'Nairobi'],
      ['🇿🇦 Sudáfrica', 'Pretoria'],
      ['🇹🇷 Turquía', 'Ankara'],
      ['🇷🇺 Rusia', 'Moscú'],
      ['🇻🇳 Vietnam', 'Hanói'],
      ['🇮🇩 Indonesia', 'Yakarta'],
      ['🇭🇷 Croacia', 'Zagreb'],
      ['🇧🇬 Bulgaria', 'Sofía'],
    ],
    synonyms: [
      ['Veloz', 'Rápido'],
      ['Valiente', 'Audaz'],
      ['Tenaz', 'Constante'],
      ['Astuto', 'Hábil'],
      ['Prudente', 'Cauteloso'],
      ['Efímero', 'Pasajero'],
      ['Persuadir', 'Convencer'],
      ['Omitir', 'Excluir'],
      ['Halagar', 'Elogiar'],
      ['Escaso', 'Insuficiente'],
      ['Nítido', 'Claro'],
      ['Arduo', 'Difícil'],
      ['Colaborar', 'Cooperar'],
      ['Ocultar', 'Esconder'],
      ['Fatiga', 'Cansancio'],
      ['Habitar', 'Residir'],
      ['Relatar', 'Narrar'],
      ['Imprescindible', 'Necesario'],
      ['Benévolo', 'Bondadoso'],
      ['Altruista', 'Solidario'],
      ['Elocuente', 'Expresivo'],
      ['Culminar', 'Completar'],
      ['Comenzar', 'Empezar'],
      ['Alegre', 'Contento'],
      ['Enorme', 'Gigante'],
      ['Hermoso', 'Bonito'],
      ['Andar', 'Caminar'],
      ['Sencillo', 'Fácil'],
      ['Observar', 'Mirar'],
      ['Contestar', 'Responder'],
      ['Antiguo', 'Viejo'],
      ['Mitigar', 'Aliviar'],
      ['Precisión', 'Exactitud'],
      ['Prever', 'Anticipar'],
      ['Proveer', 'Suministrar'],
      ['Extinguir', 'Apagar'],
      ['Resguardar', 'Proteger'],
      ['Organizar', 'Ordenar'],
      ['Perseverar', 'Insistir'],
      ['Asequible', 'Moderado'],
      ['Versátil', 'Adaptable'],
      ['Abundante', 'Copioso'],
      ['Rígido', 'Duro'],
      ['Árido', 'Seco'],
      ['Fértil', 'Fecundo'],
      ['Hostil', 'Enemigo'],
      ['Conciso', 'Breve'],
      ['Auténtico', 'Genuino'],
      ['Brillante', 'Luminoso'],
      ['Asombro', 'Sorpresa'],
    ],
    science: [
      ['H₂O', 'Agua'],
      ['O₂', 'Oxígeno'],
      ['CO₂', 'Dióxido carbono'],
      ['Marte', 'Planeta rojo'],
      ['Júpiter', 'Planeta más grande'],
      ['Saturno', 'Planeta con anillos'],
      ['Sol', 'Estrella central'],
      ['Luna', 'Satélite terrestre'],
      ['Fémur', 'Hueso más largo'],
      ['Corazón', 'Bombea sangre'],
      ['Pulmones', 'Intercambio O₂/CO₂'],
      ['Cerebro', 'Sistema nervioso'],
      ['Estómago', 'Digestión química'],
      ['Fotosíntesis', 'Luz → alimento'],
      ['Clorofila', 'Pigmento verde'],
      ['Anfibio', 'Rana / tritón'],
      ['Mamífero', 'Delfín / murciélago'],
      ['Herbívoro', 'Come plantas'],
      ['Omnivoro', 'Dieta variada'],
      ['Termómetro', 'Mide temperatura'],
      ['Pluviómetro', 'Mide lluvia'],
      ['Anemómetro', 'Mide el viento'],
      ['Barómetro', 'Presión atmosférica'],
      ['Brújula', 'Señala el norte'],
      ['Imán', 'Atrae el hierro'],
      ['100 °C', 'Ebullición del agua'],
      ['0 °C', 'Congelación agua'],
      ['Rotación', 'Día y noche (24h)'],
      ['Traslación', 'Estaciones (365d)'],
      ['Ecosistema', 'Seres vivos + medio'],
      ['Acueducto', 'Obra romana agua'],
      ['Nilo', 'Río de Egipto'],
      ['Amazonas', 'Río más caudaloso'],
      ['Everest', 'Pico más alto'],
      ['Meridiano 0°', 'Greenwich'],
      ['Ecuador', 'Paralelo 0°'],
      ['Renovable', 'Energía solar'],
      ['No renovable', 'Carbón / petróleo'],
      ['Célula', 'Unidad de la vida'],
      ['Neurona', 'Célula nerviosa'],
      ['Glóbulo rojo', 'Transporta O₂'],
      ['Evaporación', 'Líquido → gas'],
      ['Condensación', 'Gas → líquido'],
      ['Fusión', 'Sólido → líquido'],
      ['Polinización', 'Transporte de polen'],
    ],
  };

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function generateMathPairs(pairCount) {
    const usedResults = new Set();
    const usedExprs = new Set();
    const pairs = [];
    let guard = 0;

    while (pairs.length < pairCount && guard < 400) {
      guard++;
      const kind = pairs.length % 4;
      let expr = '';
      let res = 0;

      if (kind === 0) {
        // Multiplicación 6.º (ej. 7 × 8, 12 × 6)
        const a = Math.floor(Math.random() * 11) + 3; // 3..13
        const b = Math.floor(Math.random() * 9) + 3;  // 3..11
        res = a * b;
        expr = `${a} × ${b}`;
      } else if (kind === 1) {
        // División exacta
        const divisor = Math.floor(Math.random() * 8) + 3; // 3..10
        const quotient = Math.floor(Math.random() * 12) + 4; // 4..15
        res = quotient;
        expr = `${divisor * quotient} ÷ ${divisor}`;
      } else if (kind === 2) {
        // Cuadrados o sumas/restas mentales rápidas
        if (Math.random() < 0.5) {
          const n = Math.floor(Math.random() * 9) + 4; // 4..12
          res = n * n;
          expr = `${n}²`;
        } else {
          const a = (Math.floor(Math.random() * 8) + 2) * 10 + Math.floor(Math.random() * 9);
          const b = Math.floor(Math.random() * 25) + 11;
          res = a + b;
          expr = `${a} + ${b}`;
        }
      } else {
        // Porcentajes sencillos (50%, 25%, 10%)
        const pctPick = Math.floor(Math.random() * 3);
        if (pctPick === 0) {
          const base = (Math.floor(Math.random() * 18) + 4) * 2;
          res = base / 2;
          expr = `50% de ${base}`;
        } else if (pctPick === 1) {
          const base = (Math.floor(Math.random() * 14) + 2) * 4;
          res = base / 4;
          expr = `25% de ${base}`;
        } else {
          const base = (Math.floor(Math.random() * 15) + 2) * 10;
          res = base / 10;
          expr = `10% de ${base}`;
        }
      }

      if (!usedResults.has(res) && !usedExprs.has(expr)) {
        usedResults.add(res);
        usedExprs.add(expr);
        pairs.push([expr, String(res)]);
      }
    }

    return pairs;
  }

  function buildDeck(modeId, pairCount) {
    const mode = MODES.find((m) => m.id === modeId) || MODES[0];
    const count = Math.max(4, Math.min(10, Number(pairCount) || 8));

    if (mode.id === 'classic') {
      const deck = CLASSIC_DECKS[Math.floor(Math.random() * CLASSIC_DECKS.length)];
      const chosen = shuffle(deck.items).slice(0, count);
      const cards = [];
      chosen.forEach((emoji, idx) => {
        const pid = `classic_${idx}`;
        cards.push({ pairId: pid, text: emoji, side: 'a', isText: false });
        cards.push({ pairId: pid, text: emoji, side: 'a', isText: false });
      });
      return {
        modeId: mode.id,
        modeTitle: `${mode.icon} ${deck.name}`,
        smart: false,
        pairs: chosen.length,
        cards: shuffle(cards),
      };
    }

    let rawPairs;
    if (mode.id === 'math') {
      rawPairs = generateMathPairs(count);
    } else {
      const pool = SMART_PAIRS[mode.id] || SMART_PAIRS.english;
      const shuffled = shuffle(pool);
      const seenA = new Set();
      const seenB = new Set();
      rawPairs = [];
      for (const pair of shuffled) {
        if (rawPairs.length >= count) break;
        if (!seenA.has(pair[0]) && !seenB.has(pair[1])) {
          seenA.add(pair[0]);
          seenB.add(pair[1]);
          rawPairs.push(pair);
        }
      }
    }

    const cards = [];
    rawPairs.forEach((pair, idx) => {
      const pid = `${mode.id}_${idx}`;
      cards.push({ pairId: pid, text: pair[0], side: 'a', isText: true });
      cards.push({ pairId: pid, text: pair[1], side: 'b', isText: true });
    });

    return {
      modeId: mode.id,
      modeTitle: `${mode.icon} ${mode.title}`,
      smart: true,
      pairs: rawPairs.length,
      cards: shuffle(cards),
    };
  }

  window.MEMORIA_DB = {
    MODES,
    CLASSIC_DECKS,
    SMART_PAIRS,
    buildDeck,
  };
})();
