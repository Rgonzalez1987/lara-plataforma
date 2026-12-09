const R = Adv.rnd, P = Adv.pick, SH = Adv.shuffle, FM = Adv.fmt;
const rd = (n, d = 2) => Math.round(n * Math.pow(10, d)) / Math.pow(10, d);
const fmtSp = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');

const BASES = [
  [3, 'triangular', 'Triángulo'],
  [4, 'cuadrangular', 'Cuadrilátero'],
  [5, 'pentagonal', 'Pentágono'],
  [6, 'hexagonal', 'Hexágono'],
  [7, 'heptagonal', 'Heptágono'],
  [8, 'octogonal', 'Octógono'],
  [9, 'eneagonal', 'Eneágono'],
  [10, 'decagonal', 'Decágono'],
  [12, 'dodecagonal', 'Dodecágono']
];

Adv.register(43, {
  stations: [
    {
      title: 'Poliedros, prismas, pirámides y Euler',
      intro: [
        { i: '🧊', h: 'Poliedros: prismas y pirámides', p: 'Un <b>poliedro</b> es un cuerpo 3D con todas sus <b>caras planas</b> (polígonos). Sus elementos son <b>caras</b>, <b>aristas</b> (bordes) y <b>vértices</b> (esquinas).<br>• <b>Prismas</b>: tienen <b>2 bases</b> iguales paralelas y caras laterales paralelogramos (rectángulos si el prisma es recto).<br>• <b>Pirámides</b>: tienen <b>1 base</b> y caras laterales triangulares unidas en la <b>cúspide</b>.' },
        { i: '💎', h: 'Los cinco poliedros regulares', p: 'Sus caras son polígonos regulares iguales y en cada vértice concurre el mismo número de caras. Solo existen cinco:<br>• <b>Tetraedro</b> (4 triángulos) · <b>Cubo o hexaedro</b> (6 cuadrados) · <b>Octaedro</b> (8 triángulos) · <b>Dodecaedro</b> (12 pentágonos) · <b>Icosaedro</b> (20 triángulos).' },
        { i: '🧮', h: 'La relación de Euler: C + V = A + 2', p: 'En todo poliedro convexo se cumple siempre:<br><b>Caras (C) + Vértices (V) = Aristas (A) + 2</b>.<br>Ejemplo con el cubo: <b>6 + 8 = 12 + 2</b> (14 = 14).<br>En un prisma de base de <i>n</i> lados: C = n + 2, V = 2n, A = 3n. En una pirámide: C = n + 1, V = n + 1, A = 2n.' }
      ],
      ex: [
        { t: 'choice', q: '¿Qué diferencia principal hay entre un prisma y una pirámide?', o: ['El prisma: 2 bases y caras laterales paralelogramos; la pirámide: 1 base y caras laterales triangulares', 'El prisma solo tiene caras triangulares y la pirámide cuadradas', 'El prisma no tiene vértices y la pirámide tiene solo uno', 'La pirámide tiene dos bases paralelas y el prisma solo una'], a: 0, why: 'Todo prisma une dos bases iguales paralelas mediante paralelogramos; toda pirámide parte de una sola base y cierra sus caras triangulares en la cúspide.' },
        { t: 'tf', q: 'Un poliedro es un cuerpo geométrico limitado únicamente por caras planas (polígonos).', a: true, why: 'La palabra poliedro significa «muchas caras»: todas sus superficies son planas, sin partes curvas.' },
        { t: 'tf', q: 'Las caras laterales de una pirámide recta tienen forma de rectángulo.', a: false, why: 'Las caras laterales de cualquier pirámide son <b>triángulos</b> que convergen en la cúspide; los rectángulos son propios de los prismas rectos.' },
        { t: 'match', q: 'Une cada poliedro regular con la forma y el número de sus caras.', pairs: [['Tetraedro', '4 triángulos equiláteros'], ['Hexaedro (cubo)', '6 cuadrados'], ['Dodecaedro', '12 pentágonos regulares'], ['Icosaedro', '20 triángulos equiláteros']], why: 'Los cinco poliedros regulares son tetraedro (4), cubo (6), octaedro (8), dodecaedro (12) e icosaedro (20).' },
        { t: 'order', q: 'Ordena los cinco poliedros regulares de <b>menor a mayor número de caras</b>.', items: ['Tetraedro (4 caras)', 'Hexaedro o cubo (6 caras)', 'Octaedro (8 caras)', 'Dodecaedro (12 caras)', 'Icosaedro (20 caras)'], why: 'Sus nombres griegos indican el número de caras: tetra (4), hexa (6), octo (8), dodeca (12) e icosa (20).' },
        { t: 'sort', q: 'Clasifica cada característica según corresponda a prismas o a pirámides.', cats: ['Propios de prismas', 'Propios de pirámides'], items: [{ x: 'Dos bases iguales y paralelas', c: 0 }, { x: 'Caras laterales rectangulares (en cuerpos rectos)', c: 0 }, { x: 'Cubo y caja rectangular (ortoedro)', c: 0 }, { x: 'Una única base poligonal', c: 1 }, { x: 'Caras laterales triangulares', c: 1 }, { x: 'Todas las aristas laterales llegan a una cúspide', c: 1 }], why: 'Los prismas tienen 2 bases y caras laterales rectangulares/paralelogramos; las pirámides tienen 1 base y triángulos hacia la cúspide.' },
        { t: 'num', q: '¿Cuántas <b>aristas</b> tiene en total un <b>prisma pentagonal</b> (con base de 5 lados)?', a: 15, u: 'aristas', why: 'Tiene 5 aristas en la base inferior, 5 en la superior y 5 verticales que las unen: 3 × 5 = <b>15 aristas</b>.' },
        { t: 'num', q: '¿Cuántos <b>vértices</b> tiene una <b>pirámide hexagonal</b> (con base de 6 lados)?', a: 7, u: 'vértices', why: 'Tiene 6 vértices en el hexágono de la base más 1 vértice superior (la cúspide): 6 + 1 = <b>7 vértices</b>.' },
        { t: 'choice', q: 'Según la relación de Euler (<b>C + V = A + 2</b>), si un poliedro tiene <b>8 caras</b> y <b>6 vértices</b>, ¿cuántas aristas tiene?', o: ['12 aristas', '14 aristas', '16 aristas', '10 aristas'], a: 0, why: 'Aplicamos C + V = A + 2: 8 + 6 = A + 2 → 14 = A + 2 → A = <b>12 aristas</b> (es un octaedro).' },
        { t: 'tap', q: 'Caza las <b>dos palabras equivocadas</b> en esta ficha sobre el cubo y el octaedro.', words: ['El', 'cubo', 'tiene', '6', 'caras', 'triangulares', 'y', '12', 'aristas;', 'el', 'octaedro', 'tiene', '8', 'caras', 'y', '10', 'vértices.'], wrong: [5, 15], why: 'Las 6 caras del cubo son <b>cuadradas</b> (no triangulares) y el octaedro tiene <b>6</b> vértices (8 + 6 = 12 + 2), no 10.' },
        { t: 'tf', q: 'Un dodecaedro regular está formado por 12 caras con forma de triángulo equilátero.', a: false, why: 'El dodecaedro regular tiene 12 caras, pero son <b>pentágonos regulares</b>; el de 20 triángulos es el icosaedro.' },
        { t: 'choice', q: '¿Cuál de estos cuerpos es a la vez un prisma cuadrangular y un poliedro regular?', o: ['El cubo (hexaedro)', 'El tetraedro', 'El octaedro', 'La pirámide cuadrangular'], a: 0, why: 'El cubo tiene 6 cuadrados iguales: es un prisma cuadrangular regular y uno de los cinco poliedros regulares.' },
        { t: 'gen', f: () => {
          const [n, adj] = P(BASES);
          const isPrisma = Math.random() < 0.5;
          const ask = P(['caras', 'vértices', 'aristas']);
          const qWord = ask === 'vértices' ? 'Cuántos' : 'Cuántas';
          let ans, why;
          if (isPrisma) {
            if (ask === 'caras') { ans = n + 2; why = `Un prisma ${adj} tiene 2 bases y ${n} caras laterales: ${n} + 2 = <b>${ans} caras</b>.`; }
            else if (ask === 'vértices') { ans = 2 * n; why = `Tiene ${n} vértices en una base y ${n} en la otra: 2 × ${n} = <b>${ans} vértices</b>.`; }
            else { ans = 3 * n; why = `Tiene ${n} aristas en cada base y ${n} aristas laterales: 3 × ${n} = <b>${ans} aristas</b>.`; }
            return { t: 'num', q: `¿${qWord} <b>${ask}</b> tiene un <b>prisma ${adj}</b> (base de ${n} lados)?`, a: ans, u: ask, why };
          }
          if (ask === 'caras') { ans = n + 1; why = `Una pirámide ${adj} tiene 1 base y ${n} caras laterales triangulares: ${n} + 1 = <b>${ans} caras</b>.`; }
          else if (ask === 'vértices') { ans = n + 1; why = `Tiene ${n} vértices en la base más la cúspide: ${n} + 1 = <b>${ans} vértices</b>.`; }
          else { ans = 2 * n; why = `Tiene ${n} aristas en la base y ${n} aristas laterales hasta la cúspide: 2 × ${n} = <b>${ans} aristas</b>.`; }
          return { t: 'num', q: `¿${qWord} <b>${ask}</b> tiene una <b>pirámide ${adj}</b> (base de ${n} lados)?`, a: ans, u: ask, why };
        } },
        { t: 'gen', f: () => {
          const n = R(3, 18);
          const isPrisma = Math.random() < 0.5;
          const C = isPrisma ? n + 2 : n + 1;
          const V = isPrisma ? 2 * n : n + 1;
          const A = isPrisma ? 3 * n : 2 * n;
          const hide = P(['A', 'V', 'C']);
          if (hide === 'A') {
            return { t: 'num', q: `Un poliedro convexo tiene <b>${C} caras</b> y <b>${V} vértices</b>. Usa la relación de Euler (C + V = A + 2) para hallar cuántas <b>aristas</b> tiene.`, a: A, u: 'aristas', why: `Como C + V = A + 2, sustituimos: ${C} + ${V} = A + 2 → ${C + V} = A + 2 → A = <b>${A} aristas</b>.` };
          }
          if (hide === 'V') {
            return { t: 'num', q: `Un poliedro convexo tiene <b>${C} caras</b> y <b>${A} aristas</b>. Aplicando Euler (C + V = A + 2), ¿cuántos <b>vértices</b> tiene?`, a: V, u: 'vértices', why: `C + V = A + 2 → ${C} + V = ${A} + 2 = ${A + 2}. Por tanto, V = ${A + 2} − ${C} = <b>${V} vértices</b>.` };
          }
          return { t: 'num', q: `Un poliedro convexo tiene <b>${V} vértices</b> y <b>${A} aristas</b>. Aplicando Euler (C + V = A + 2), ¿cuántas <b>caras</b> tiene?`, a: C, u: 'caras', why: `C + V = A + 2 → C + ${V} = ${A} + 2 = ${A + 2}. Por tanto, C = ${A + 2} − ${V} = <b>${C} caras</b>.` };
        } },
        { t: 'gen', f: () => {
          const poolBases = BASES.slice(0, 8);
          const [n, , name] = P(poolBases);
          const isPrisma = Math.random() < 0.5;
          const prop = P(['caras', 'vértices', 'aristas']);
          let val;
          if (isPrisma) val = prop === 'caras' ? n + 2 : (prop === 'vértices' ? 2 * n : 3 * n);
          else val = prop === 'aristas' ? 2 * n : n + 1;
          const wrongs = SH(poolBases.filter(b => b[0] !== n).map(b => b[2])).slice(0, 3);
          const opts = SH([name, ...wrongs]);
          const rule = isPrisma
            ? (prop === 'caras' ? `C = n + 2 → n = ${val} − 2 = ${n}` : prop === 'vértices' ? `V = 2n → n = ${val} ÷ 2 = ${n}` : `A = 3n → n = ${val} ÷ 3 = ${n}`)
            : (prop === 'aristas' ? `A = 2n → n = ${val} ÷ 2 = ${n}` : `En una pirámide C = V = n + 1 → n = ${val} − 1 = ${n}`);
          return { t: 'choice', q: `Un${isPrisma ? ' prisma' : 'a pirámide'} tiene exactamente <b>${val} ${prop}</b>. ¿Qué polígono forma su base?`, o: opts, a: opts.indexOf(name), why: `${rule} lados, que corresponde a un <b>${name}</b>.` };
        } }
      ]
    },
    {
      title: 'Cuerpos redondos: cilindro, cono y esfera',
      intro: [
        { i: '🥫', h: 'Cuerpos redondos y superficies curvas', p: 'Los <b>cuerpos redondos</b> tienen al menos una superficie curva. Son tres:<br>• <b>Cilindro</b>: 2 bases circulares iguales y paralelas + 1 superficie lateral curva.<br>• <b>Cono</b>: 1 base circular + 1 superficie lateral curva que termina en un <b>vértice o cúspide</b>.<br>• <b>Esfera</b>: toda su superficie es curva (sin bases, ni aristas, ni vértices).' },
        { i: '📐', h: 'Elementos clave de los cuerpos redondos', p: '• En el cilindro y el cono distinguimos el <b>radio (r)</b> de la base, el <b>eje</b> y la <b>altura (h)</b>.<br>• En el cono, el segmento inclinado que une la cúspide con el borde de la base es la <b>generatriz (g)</b>.<br>• En la esfera, todos los puntos de su superficie están a la misma distancia (el <b>radio</b>) del <b>centro</b>.' },
        { i: '🌀', h: 'Cuerpos de revolución (al girar)', p: 'Se llaman así porque nacen al hacer <b>girar una figura plana</b> 360° alrededor de un eje:<br>• Un <b>rectángulo</b> girando sobre uno de sus lados genera un <b>cilindro</b>.<br>• Un <b>triángulo rectángulo</b> girando sobre un cateto genera un <b>cono</b>.<br>• Un <b>semicírculo</b> girando sobre su diámetro genera una <b>esfera</b>.' }
      ],
      ex: [
        { t: 'choice', q: '¿Qué caracteriza a un <b>cuerpo redondo</b> frente a un poliedro?', o: ['Tiene al menos una superficie curva', 'Todas sus caras son polígonos regulares', 'Siempre tiene dos bases cuadradas', 'Nunca puede rodar sobre una mesa'], a: 0, why: 'Mientras los poliedros solo tienen caras planas, los cuerpos redondos (cilindro, cono y esfera) poseen al menos una superficie curva.' },
        { t: 'match', q: 'Une cada cuerpo redondo con la figura plana que lo genera al girar 360° alrededor de un eje.', pairs: [['Cilindro', 'Rectángulo que gira sobre un lado'], ['Cono', 'Triángulo rectángulo que gira sobre un cateto'], ['Esfera', 'Semicírculo que gira sobre su diámetro']], why: 'Al girar alrededor del eje, el rectángulo traza dos bases iguales (cilindro), el triángulo acaba en punta (cono) y el semicírculo cierra una bola (esfera).' },
        { t: 'tf', q: 'Un cilindro tiene dos bases circulares iguales y paralelas, además de una superficie lateral curva.', a: true, why: 'Igual que un bote de conservas o un tambor: dos círculos planos paralelos unidos por una superficie curva.' },
        { t: 'tf', q: 'Un cono tiene dos bases circulares y una cúspide en el centro.', a: false, why: 'El cono solo tiene <b>una base circular</b>; en el extremo opuesto termina en un punto llamado vértice o cúspide.' },
        { t: 'sort', q: 'Clasifica cada elemento u objeto según pertenezca al cilindro, al cono o a la esfera.', cats: ['Cilindro', 'Cono', 'Esfera'], items: [{ x: 'Lata de refresco', c: 0 }, { x: 'Dos bases circulares paralelas', c: 0 }, { x: 'Cucurucho de helado', c: 1 }, { x: 'Una base circular y una cúspide', c: 1 }, { x: 'Balón de baloncesto', c: 2 }, { x: 'Sin caras planas ni bases', c: 2 }], why: 'El cilindro tiene 2 bases, el cono tiene 1 base y cúspide, y la esfera es totalmente curva.' },
        { t: 'choice', q: 'En un <b>cono</b>, ¿cómo se llama el segmento inclinado que une la cúspide con un punto de la circunferencia de la base?', o: ['Generatriz', 'Diámetro', 'Altura', 'Apotema'], a: 0, why: 'Se llama <b>generatriz</b> porque al girar ese segmento (la hipotenusa del triángulo rectángulo) va generando la superficie curva del cono.' },
        { t: 'choice', q: 'Si hacemos girar un <b>semicírculo de 6 cm de radio</b> alrededor de su diámetro, ¿qué cuerpo obtenemos y cuánto mide su diámetro?', o: ['Una esfera de 12 cm de diámetro', 'Un cilindro de 6 cm de diámetro', 'Un cono de 12 cm de diámetro', 'Una esfera de 6 cm de diámetro'], a: 0, why: 'El semicírculo al girar 360° genera una esfera cuyo radio es 6 cm, así que su diámetro mide 2 × 6 = <b>12 cm</b>.' },
        { t: 'tf', q: 'Todos los puntos de la superficie de una esfera están a la misma distancia de su centro, llamada radio.', a: true, why: 'Esa es exactamente la definición geométrica de la esfera en tres dimensiones.' },
        { t: 'tap', q: 'En esta explicación sobre cuerpos de revolución hay <b>dos palabras equivocadas</b>. ¡Cázalas!', words: ['Al', 'girar', 'un', 'triángulo', 'rectángulo', 'obtenemos', 'un', 'cilindro,', 'y', 'al', 'girar', 'un', 'semicírculo', 'obtenemos', 'un', 'cubo.'], wrong: [7, 15], why: 'Al girar un triángulo rectángulo obtenemos un <b>cono</b> (no un cilindro), y al girar un semicírculo obtenemos una <b>esfera</b> (no un cubo).' },
        { t: 'order', q: 'Ordena estos cuerpos redondos de <b>menor a mayor número de bases circulares</b>.', items: ['Esfera (0 bases)', 'Cono (1 base)', 'Cilindro (2 bases)'], why: 'La esfera no tiene ninguna base plana, el cono tiene 1 base circular y el cilindro tiene 2.' },
        { t: 'num', q: 'Una carpa cilíndrica tiene una base circular de <b>10 metros de diámetro</b>. ¿Cuántos metros mide el <b>radio</b> de su base?', a: 5, u: 'm', why: 'El radio es siempre la mitad del diámetro: 10 ÷ 2 = <b>5 m</b>.' },
        { t: 'choice', q: 'Si cortamos una esfera exactamente por su centro mediante un plano, ¿qué figura plana se forma en el corte?', o: ['Un círculo máximo con el mismo radio que la esfera', 'Un rectángulo alargado', 'Un triángulo isósceles', 'Un cuadrado'], a: 0, why: 'Cualquier corte plano de una esfera produce un círculo; si pasa por el centro, es un círculo máximo (como el ecuador terrestre).' },
        { t: 'gen', f: () => {
          const r = R(2, 20), h = R(4, 25);
          const isRect = Math.random() < 0.5;
          const fig = isRect ? 'rectángulo' : 'triángulo rectángulo';
          const body = isRect ? 'cilindro' : 'cono';
          const mode = R(0, 2);
          if (mode === 0) {
            return { t: 'num', q: `Un <b>${fig}</b> de <b>${r} cm</b> de base y <b>${h} cm</b> de altura gira 360° sobre su altura. ¿Cuánto mide el <b>diámetro</b> de la base del <b>${body}</b> formado?`, a: 2 * r, u: 'cm', why: `La base de ${r} cm actúa como radio del ${body}. El diámetro es el doble del radio: 2 × ${r} = <b>${2 * r} cm</b>.` };
          }
          if (mode === 1) {
            const len = rd(2 * 3.14 * r);
            return { t: 'num', q: `Un <b>${fig}</b> de <b>${r} cm</b> de base y <b>${h} cm</b> de altura gira sobre su altura formando un <b>${body}</b>. Calcula la <b>longitud de la circunferencia de su base</b> (π = 3,14).`, a: len, u: 'cm', why: `El radio de la base es ${r} cm. Longitud = 2 · π · r = 2 · 3,14 · ${r} = <b>${FM(len)} cm</b>.` };
          }
          const area = rd(3.14 * r * r);
          return { t: 'num', q: `Un <b>${fig}</b> de <b>${r} cm</b> de base y <b>${h} cm</b> de altura gira sobre su altura generando un <b>${body}</b>. ¿Cuál es el <b>área de su base circular</b> (π = 3,14)?`, a: area, u: 'cm²', why: `El radio de la base mide ${r} cm. Área del círculo = π · r² = 3,14 · ${r}² = <b>${FM(area)} cm²</b>.` };
        } },
        { t: 'gen', f: () => {
          const c = R(2, 12), k = R(2, 12), e = R(1, 8);
          if (Math.random() < 0.6) {
            const ans = 2 * c + k;
            return { t: 'num', q: `Para una maqueta escolar usamos <b>${c} cilindros</b>, <b>${k} conos</b> y <b>${e} esferas</b>. ¿Cuántas <b>bases circulares planas</b> suman entre todas las piezas?`, a: ans, u: 'bases', why: `Cada cilindro aporta 2 bases (${2 * c}), cada cono aporta 1 (${k}) y la esfera 0: ${2 * c} + ${k} + 0 = <b>${ans} bases</b>.` };
          }
          const ans = c + k + e;
          return { t: 'num', q: `En una caja hay <b>${c} cilindros</b>, <b>${k} conos</b> y <b>${e} esferas</b>. ¿Cuántas <b>superficies curvas</b> suman en total (1 cada cilindro, cono o esfera)?`, a: ans, u: 'superficies', why: `Cada cilindro, cada cono y cada esfera tiene 1 superficie curva: ${c} + ${k} + ${e} = <b>${ans} superficies</b>.` };
        } },
        { t: 'gen', f: () => {
          const r = R(2, 12);
          const h = P([4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18].filter(x => x !== r && x !== 2 * r));
          const kind = R(0, 2);
          if (kind === 0) {
            const ok = `Cilindro de radio ${r} cm y altura ${h} cm`;
            const opts = SH([ok, `Cono de radio ${r} cm y altura ${h} cm`, `Cilindro de diámetro ${r} cm y altura ${h} cm`, `Esfera de radio ${r} cm`]);
            return { t: 'choice', q: `Hacemos girar un <b>rectángulo de ${r} cm de base y ${h} cm de altura</b> 360° alrededor de su lado de ${h} cm. ¿Qué cuerpo se forma?`, o: opts, a: opts.indexOf(ok), why: `Un rectángulo girando sobre un lado genera un <b>cilindro</b> cuya altura es ese lado (${h} cm) y cuyo radio es el otro lado (${r} cm).` };
          }
          if (kind === 1) {
            const ok = `Cono de radio ${r} cm y altura ${h} cm`;
            const opts = SH([ok, `Cilindro de radio ${r} cm y altura ${h} cm`, `Cono de diámetro ${r} cm y altura ${h} cm`, `Esfera de diámetro ${2 * r} cm`]);
            return { t: 'choice', q: `Hacemos girar un <b>triángulo rectángulo de ${r} cm de base y ${h} cm de altura</b> 360° sobre su cateto vertical de ${h} cm. ¿Qué cuerpo se genera?`, o: opts, a: opts.indexOf(ok), why: `Un triángulo rectángulo girando sobre un cateto genera un <b>cono</b> de altura igual a ese cateto (${h} cm) y radio igual al otro cateto (${r} cm).` };
          }
          const ok = `Esfera de ${2 * r} cm de diámetro`;
          const opts = SH([ok, `Esfera de ${r} cm de diámetro`, `Cilindro de ${2 * r} cm de diámetro`, `Cono de ${r} cm de radio`]);
          return { t: 'choice', q: `Hacemos girar un <b>semicírculo de ${r} cm de radio</b> 360° alrededor de su diámetro. ¿Qué cuerpo se forma?`, o: opts, a: opts.indexOf(ok), why: `Un semicírculo al girar sobre su diámetro genera una <b>esfera</b> del mismo radio (${r} cm), es decir, de <b>${2 * r} cm de diámetro</b>.` };
        } }
      ]
    },
    {
      title: 'Desarrollos, vistas, volumen y capacidad',
      intro: [
        { i: '📦', h: 'Desarrollos planos de cuerpos 3D', p: 'El <b>desarrollo plano</b> es la figura que queda al abrir y extender todas las caras de un cuerpo:<br>• <b>Cubo</b>: 6 cuadrados unidos (hay 11 plantillas posibles).<br>• <b>Cilindro</b>: 1 rectángulo lateral + 2 círculos colocados en lados opuestos.<br>• <b>Cono</b>: 1 sector circular + 1 círculo.' },
        { i: '👀', h: 'Las tres vistas: alzado, planta y perfil', p: 'Para dibujar un cuerpo 3D desde tres ángulos usamos:<br>• <b>Alzado</b>: vista de frente.<br>• <b>Planta</b>: vista desde arriba.<br>• <b>Perfil</b>: vista desde un lateral (izquierdo o derecho).' },
        { i: '💧', h: 'Volumen de recipientes y capacidad', p: 'En piscinas, cajas o depósitos rectangulares (ortoedros): <b>Volumen = largo × ancho × alto</b> (y en el cubo, <b>arista<sup>3</sup></b>).<br>Para pasar a capacidad recuerda:<br>• <b>1 dm<sup>3</sup> = 1 litro (L)</b><br>• <b>1 m<sup>3</sup> = 1 000 litros (L)</b><br>• <b>1 cm<sup>3</sup> = 1 mililitro (mL)</b>.' }
      ],
      ex: [
        { t: 'choice', q: '¿Qué piezas planas forman el <b>desarrollo plano de un cilindro</b>?', o: ['Un rectángulo y dos círculos iguales en lados opuestos', 'Un triángulo y dos círculos', 'Cuatro rectángulos y dos cuadrados', 'Un sector circular y un círculo'], a: 0, why: 'Al desenrollar la superficie lateral curva de un cilindro obtenemos un rectángulo, y sus dos bases son dos círculos situados en bordes opuestos.' },
        { t: 'match', q: 'Une cada cuerpo geométrico con su desarrollo plano.', pairs: [['Cubo', '6 cuadrados iguales unidos'], ['Prisma triangular', '3 rectángulos y 2 triángulos'], ['Pirámide cuadrangular', '1 cuadrado y 4 triángulos'], ['Cono', '1 círculo y 1 sector circular']], why: 'Cada desarrollo contiene exactamente las caras que forman la superficie del cuerpo al plegarlo.' },
        { t: 'tf', q: 'Si dibujamos los dos círculos de un cilindro pegados al mismo lado largo del rectángulo, al doblarlo se cierra correctamente.', a: false, why: 'Si ambos círculos quedan en el mismo borde se superponen en un extremo y dejan el otro extremo abierto. Deben ir en lados opuestos.' },
        { t: 'sort', q: 'Clasifica cada desarrollo plano según corresponda a un prisma, a una pirámide o a un cuerpo redondo.', cats: ['Prisma', 'Pirámide', 'Cuerpo redondo'], items: [{ x: '2 pentágonos y 5 rectángulos', c: 0 }, { x: '2 hexágonos y 6 rectángulos', c: 0 }, { x: '1 pentágono y 5 triángulos', c: 1 }, { x: '1 hexágono y 6 triángulos', c: 1 }, { x: '1 rectángulo y 2 círculos', c: 2 }, { x: '1 sector circular y 1 círculo', c: 2 }], why: 'Los prismas tienen 2 bases iguales y rectángulos; las pirámides tienen 1 base y triángulos; los cuerpos redondos incluyen círculos o sectores.' },
        { t: 'match', q: 'Relaciona cada vista de un objeto 3D con su dirección de observación.', pairs: [['Alzado', 'Vista de frente'], ['Planta', 'Vista desde arriba'], ['Perfil', 'Vista desde un lateral']], why: 'Son las tres vistas principales en dibujo técnico para describir cualquier pieza 3D.' },
        { t: 'choice', q: 'Observamos un <b>cilindro</b> apoyado de pie sobre una mesa. ¿Qué vemos en su <b>planta</b> (desde arriba) y en su <b>alzado</b> (de frente)?', o: ['Planta: un círculo; alzado: un rectángulo', 'Planta: un rectángulo; alzado: un círculo', 'Planta: un triángulo; alzado: un círculo', 'Planta: un círculo; alzado: un triángulo'], a: 0, why: 'Mirando desde arriba vemos la base circular (círculo), y mirando de frente en proyección vemos la silueta rectangular del cilindro.' },
        { t: 'choice', q: 'Apoyamos un <b>cono</b> sobre su base circular encima de una mesa. ¿Cómo son su <b>planta</b> (desde arriba) y su <b>alzado</b> (de frente)?', o: ['Planta: un círculo con un punto central; alzado: un triángulo', 'Planta: un triángulo; alzado: un círculo', 'Planta: un cuadrado; alzado: un rectángulo', 'Planta: un rectángulo; alzado: un triángulo'], a: 0, why: 'Desde arriba vemos el círculo de la base y la cúspide en el centro; de frente vemos un triángulo isósceles.' },
        { t: 'tf', q: 'Una pecera cúbica de <b>10 cm (1 dm) de arista</b> tiene un volumen de 1\u202f000 cm³ y una capacidad exacta de 1 litro.', a: true, why: '10 × 10 × 10 = 1\u202f000 cm³ = 1 dm³, y 1 dm³ equivale exactamente a 1 litro.' },
        { t: 'tap', q: 'Caza los <b>dos errores</b> en esta nota sobre desarrollos planos y vistas.', words: ['El', 'desarrollo', 'de', 'un', 'cubo', 'tiene', '8', 'cuadrados,', 'y', 'la', 'vista', 'de', 'una', 'pieza', 'desde', 'arriba', 'se', 'llama', 'alzado.'], wrong: [6, 18], why: 'Un cubo tiene <b>6</b> caras cuadradas (no 8), y la vista desde arriba se llama <b>planta</b> (el alzado es la vista de frente).' },
        { t: 'order', q: 'Ordena los pasos para calcular cuántos litros de agua caben en una piscina rectangular medida en metros.', items: ['Multiplicar largo × ancho × profundidad para hallar el volumen en m³', 'Multiplicar los metros cúbicos por 1\u202f000 para pasar a dm³', 'Expresar el resultado en litros, pues 1 dm³ = 1 L'], why: 'Primero obtenemos el volumen en m³, lo convertimos a dm³ multiplicando por 1\u202f000 y ya tenemos directamente los litros.' },
        { t: 'num', q: 'Una piscina rectangular de un polideportivo de Zaragoza mide <b>10 m de largo</b>, <b>5 m de ancho</b> y <b>2 m de profundidad</b>. ¿Cuántos <b>litros</b> de agua hacen falta para llenarla?', a: 100000, u: 'L', why: 'Volumen = 10 × 5 × 2 = 100 m³. Como 1 m³ = 1\u202f000 L, caben 100 × 1\u202f000 = <b>100\u202f000 L</b>.' },
        { t: 'num', q: 'Un acuario rectangular mide <b>40 cm de largo</b>, <b>25 cm de ancho</b> y <b>30 cm de alto</b>. ¿Cuántos <b>litros</b> de agua caben en él?', a: 30, u: 'L', why: 'Volumen = 40 × 25 × 30 = 30\u202f000 cm³. Dividimos entre 1\u202f000 para pasar a dm³ (litros): 30\u202f000 ÷ 1\u202f000 = <b>30 L</b>.' },
        { t: 'gen', f: () => {
          const mode = R(0, 2);
          if (mode === 0) {
            const l = R(3, 12), w = R(2, 8), h = R(1, 3);
            const vol = l * w * h;
            const liters = vol * 1000;
            const item = P(['Una piscina rectangular', 'Un aljibe rectangular', 'Un depósito de riego']);
            return { t: 'num', q: `${item} mide <b>${l} m de largo</b>, <b>${w} m de ancho</b> y <b>${h} m de profundidad</b>. ¿Cuántos <b>litros</b> de agua caben?`, a: liters, u: 'L', why: `Volumen = ${l} × ${w} × ${h} = ${vol} m³. Como 1 m³ = 1\u202f000 L, la capacidad es ${vol} × 1\u202f000 = <b>${fmtSp(liters)} L</b>.` };
          }
          if (mode === 1) {
            const l = R(3, 12), w = R(2, 9), h = R(2, 8);
            const vol = l * w * h;
            return { t: 'num', q: `Un bidón rectangular mide <b>${l} dm</b> de largo, <b>${w} dm</b> de ancho y <b>${h} dm</b> de alto. ¿Cuántos <b>litros</b> caben en él?`, a: vol, u: 'L', why: `Volumen = ${l} × ${w} × ${h} = ${vol} dm³. Como 1 dm³ = 1 L, caben exactamente <b>${vol} L</b>.` };
          }
          const l = P([20, 25, 30, 40, 50, 60, 80]), w = P([20, 40, 50]), h = P([20, 30, 40, 50, 60]);
          const cm3 = l * w * h;
          const liters = rd(cm3 / 1000, 2);
          return { t: 'num', q: `Un recipiente rectangular mide <b>${l} cm × ${w} cm × ${h} cm</b>. ¿Cuántos <b>litros</b> de agua contiene lleno hasta arriba?`, a: liters, u: 'L', why: `Volumen = ${l} × ${w} × ${h} = ${fmtSp(cm3)} cm³. Dividimos entre 1\u202f000 para pasar a dm³ (litros): ${fmtSp(cm3)} ÷ 1\u202f000 = <b>${FM(liters)} L</b>.` };
        } },
        { t: 'gen', f: () => {
          if (Math.random() < 0.5) {
            const l = R(4, 12), w = R(3, 8), h = P([1, 1.5, 2, 2.5, 3]);
            const m3 = rd(l * w * h);
            const liters = Math.round(m3 * 1000);
            return { t: 'num', q: `Una piscina de <b>${l} m de largo</b> y <b>${w} m de ancho</b> tiene una capacidad de <b>${fmtSp(liters)} litros</b>. ¿Cuál es su <b>profundidad</b> en metros?`, a: h, u: 'm', why: `Pasamos los litros a m³: ${fmtSp(liters)} ÷ 1\u202f000 = ${FM(m3)} m³. Como el área de la base es ${l} × ${w} = ${l * w} m², la profundidad mide ${FM(m3)} ÷ ${l * w} = <b>${FM(h)} m</b>.` };
          }
          const l = R(4, 10), w = R(3, 8), h = R(2, 6);
          const vol = l * w * h;
          const divs = [];
          for (let d = 4; d <= Math.min(30, vol - 1); d++) if (vol % d === 0) divs.push(d);
          const rate = divs.length ? P(divs) : l;
          const mins = vol / rate;
          return { t: 'num', q: `Queremos llenar un depósito de <b>${l} dm × ${w} dm × ${h} dm</b> con un grifo que arroja <b>${rate} litros por minuto</b>. ¿Cuántos <b>minutos</b> tardará en llenarse?`, a: mins, u: 'min', why: `Capacidad = ${l} × ${w} × ${h} = ${vol} dm³ = ${vol} L. Dividimos entre ${rate} L/min: ${vol} ÷ ${rate} = <b>${mins} minutos</b>.` };
        } },
        { t: 'gen', f: () => {
          const [l, w, h] = SH([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
          const pPlanta = l * w, pAlzado = l * h, pPerfil = w * h, pVol = l * w * h;
          const ask = P(['planta', 'alzado', 'perfil', 'volumen']);
          let ok, questionEnd, formula;
          if (ask === 'planta') { ok = pPlanta; questionEnd = '¿Cuántos <b>cuadrados de 1 cm de lado</b> se ven en su vista de <b>planta</b> (desde arriba)?'; formula = `largo × fondo = ${l} × ${w} = ${ok} cuadrados de 1 cm de lado`; }
          else if (ask === 'alzado') { ok = pAlzado; questionEnd = '¿Cuántos <b>cuadrados de 1 cm de lado</b> se ven en su vista de <b>alzado</b> (de frente)?'; formula = `largo × alto = ${l} × ${h} = ${ok} cuadrados de 1 cm de lado`; }
          else if (ask === 'perfil') { ok = pPerfil; questionEnd = '¿Cuántos <b>cuadrados de 1 cm de lado</b> se ven en su vista de <b>perfil</b> (lateral)?'; formula = `fondo × alto = ${w} × ${h} = ${ok} cuadrados de 1 cm de lado`; }
          else { ok = pVol; questionEnd = '¿Cuántos <b>cubitos</b> forman en total todo el bloque?'; formula = `${l} × ${w} × ${h} = ${ok} cubitos`; }
          const opts = SH([pPlanta, pAlzado, pPerfil, pVol]).map(String);
          return { t: 'choice', q: `Construimos un bloque compacto con cubitos de 1 cm de arista que mide <b>${l} cubitos de largo</b>, <b>${w} de fondo</b> y <b>${h} de alto</b>. ${questionEnd}`, o: opts, a: opts.indexOf(String(ok)), why: `Calculamos ${formula}.` };
        } }
      ]
    }
  ]
});
