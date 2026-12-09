const R = Adv.rnd, P = Adv.pick, SH = Adv.shuffle;

Adv.register(42, {
  stations: [
    {
      title: 'Jerarquía de operaciones combinadas',
      intro: [
        { i: '🚦', h: 'El orden importa (y mucho)', p: 'En una operación combinada no siempre se calcula de izquierda a derecha. Respetar la <b>jerarquía de operaciones</b> garantiza que todo el mundo obtenga el mismo resultado exacto. Por ejemplo, en <b>3 + 4 × 2</b> primero multiplicamos 4 × 2 = 8 y luego sumamos 3 + 8 = <b>11</b> (¡nunca 14!).' },
        { i: '🪜', h: 'Los tres peldaños de la jerarquía', p: '1.º <b>Paréntesis</b>: calcula primero lo que está dentro de <b>( )</b>.<br>2.º <b>Multiplicaciones y divisiones</b>: de izquierda a derecha.<br>3.º <b>Sumas y restas</b>: también de izquierda a derecha, siempre al final.' },
        { i: '🔎', h: 'Mismo nivel: de izquierda a derecha', p: 'Cuando hay varias operaciones del mismo escalón seguidas (como divisiones y multiplicaciones, o sumas y restas), se resuelven <b>de izquierda a derecha</b>.<br>Ejemplo: <b>24 ÷ 4 × 2</b> = 6 × 2 = <b>12</b>, y <b>15 − 6 + 3</b> = 9 + 3 = <b>12</b>.' }
      ],
      ex: [
        { t: 'order', q: 'Ordena los tres pasos de la jerarquía de operaciones, desde lo primero que se resuelve hasta lo último.', items: ['Operaciones dentro de los paréntesis', 'Multiplicaciones y divisiones (de izquierda a derecha)', 'Sumas y restas (de izquierda a derecha)'], why: 'La jerarquía siempre sigue ese orden: primero paréntesis, después multiplicaciones y divisiones, y al final sumas y restas.' },
        { t: 'tf', q: 'En la expresión <b>8 + 5 × 2</b>, debemos calcular primero 8 + 5 porque está más a la izquierda.', a: false, why: 'La multiplicación tiene prioridad sobre la suma: primero hacemos 5 × 2 = 10 y luego 8 + 10 = 18.' },
        { t: 'tf', q: 'Cuando una operación combinada tiene paréntesis, como <b>(12 − 4) × 3</b>, primero resolvemos la resta del interior.', a: true, why: 'Los paréntesis siempre mandan: primero 12 − 4 = 8 y después 8 × 3 = 24.' },
        { t: 'choice', q: '¿Cuál es el resultado correcto de <b>20 − 12 ÷ 3</b>?', o: ['16', '2', '4', '14'], a: 0, why: 'Primero dividimos 12 ÷ 3 = 4, y después restamos 20 − 4 = 16. Si restáramos antes obtendríamos un resultado erróneo.' },
        { t: 'choice', q: 'En la expresión <b>18 ÷ 3 × 2</b>, ¿qué operación se hace primero y cuál es el resultado?', o: ['18 ÷ 3 primero, y da 12', '3 × 2 primero, y da 3', '18 × 2 primero, y da 36', 'Cualquiera, siempre da 12'], a: 0, why: 'La división y la multiplicación están en el mismo nivel de prioridad, así que operamos de izquierda a derecha: 18 ÷ 3 = 6 y 6 × 2 = 12.' },
        { t: 'match', q: 'Une cada expresión combinada con su resultado correcto.', pairs: [['(4 + 5) × 2', '18'], ['4 + 5 × 2', '14'], ['20 − 6 × 2', '8'], ['(20 − 6) × 2', '28']], why: 'Los paréntesis cambian el orden: (4+5)×2 = 9×2 = 18, pero 4+5×2 = 4+10 = 14; y 20−6×2 = 20−12 = 8, pero (20−6)×2 = 14×2 = 28.' },
        { t: 'sort', q: 'Clasifica cada expresión según el primer paso que debes resolver.', cats: ['Paréntesis primero', 'Multiplicación o división primero', 'De izquierda a derecha (sumas/restas)'], items: [{ x: '5 × (7 − 3)', c: 0 }, { x: '(18 + 6) ÷ 4', c: 0 }, { x: '9 + 6 × 3', c: 1 }, { x: '25 − 16 ÷ 4', c: 1 }, { x: '30 − 12 + 5', c: 2 }, { x: '14 + 9 − 7', c: 2 }], why: 'Si hay paréntesis se empiezan por ellos; si no, van multiplicaciones o divisiones antes que sumas/restas; y entre sumas y restas seguimos de izquierda a derecha.' },
        { t: 'tap', q: 'Caza las <b>dos operaciones combinadas mal resueltas</b> en esta pizarra.', words: ['3+4×2=11', '5+2×3=21', '(6+2)×3=24', '12−8÷2=2', '10÷2×3=15'], wrong: [1, 3], why: '5 + 2 × 3 = 5 + 6 = <b>11</b> (no 21) y 12 − 8 ÷ 2 = 12 − 4 = <b>8</b> (no 2).' },
        { t: 'num', q: 'Calcula paso a paso: <b>(15 − 7) × 3 + 6 ÷ 2</b>.', a: 27, why: 'Paréntesis: 15 − 7 = 8. Multiplicación y división: 8 × 3 = 24 y 6 ÷ 2 = 3. Suma final: 24 + 3 = <b>27</b>.' },
        { t: 'choice', q: '¿Dónde debes colocar los paréntesis en <b>2 + 4 × 5 − 3</b> para obtener exactamente <b>27</b>?', o: ['(2 + 4) × 5 − 3', '2 + 4 × (5 − 3)', '(2 + 4) × (5 − 3)', '2 + (4 × 5) − 3'], a: 0, why: 'Al agrupar (2 + 4) obtenemos 6; luego 6 × 5 = 30 y por último 30 − 3 = 27.' },
        { t: 'num', q: 'En un colegio de Huesca compran 4 cajas de 12 rotuladores y 3 estuches de 8, pero retiran 5 que están secos (<b>4 × 12 + 3 × 8 − 5</b>). ¿Cuántos rotuladores útiles quedan?', a: 67, u: 'rotuladores', why: 'Calculamos las multiplicaciones primero: 4 × 12 = 48 y 3 × 8 = 24. Después 48 + 24 − 5 = <b>67 rotuladores</b>.' },
        { t: 'tf', q: 'Las expresiones <b>36 ÷ (6 × 2)</b> y <b>36 ÷ 6 × 2</b> dan exactamente el mismo resultado.', a: false, why: 'En 36 ÷ (6 × 2) primero hacemos el paréntesis: 36 ÷ 12 = 3. En 36 ÷ 6 × 2 vamos de izquierda a derecha: 6 × 2 = 12.' },
        { t: 'gen', f: () => {
          const mode = R(0, 2);
          if (mode === 0) {
            const a = R(6, 28), b = R(2, 9), c = R(2, 9), d = R(1, Math.min(15, a + b * c - 1));
            const ans = a + b * c - d;
            return { t: 'num', q: `Calcula respetando la jerarquía: <b>${a} + ${b} × ${c} − ${d}</b>.`, a: ans, why: `Primero multiplicamos: ${b} × ${c} = ${b * c}. Después sumamos y restamos de izquierda a derecha: ${a} + ${b * c} − ${d} = <b>${ans}</b>.` };
          }
          if (mode === 1) {
            const b = R(2, 8), c = R(2, 8);
            const a = b * c + R(3, 22), d = R(2, 15);
            const ans = a - b * c + d;
            return { t: 'num', q: `Calcula respetando la jerarquía: <b>${a} − ${b} × ${c} + ${d}</b>.`, a: ans, why: `Primero la multiplicación: ${b} × ${c} = ${b * c}. Luego de izquierda a derecha: ${a} − ${b * c} + ${d} = <b>${ans}</b>.` };
          }
          const m = R(2, 9), n = R(2, 9), q = R(2, 9), k = R(2, 9), p = k * q;
          const plus = Math.random() < 0.7 || m * n <= k;
          const ans = plus ? m * n + k : m * n - k;
          const op = plus ? '+' : '−';
          return { t: 'num', q: `Calcula: <b>${m} × ${n} ${op} ${p} ÷ ${q}</b>.`, a: ans, why: `Multiplicaciones y divisiones primero: ${m} × ${n} = ${m * n} y ${p} ÷ ${q} = ${k}. Luego ${m * n} ${op} ${k} = <b>${ans}</b>.` };
        } },
        { t: 'gen', f: () => {
          const mode = R(0, 2);
          if (mode === 0) {
            const a = R(2, 12), b = R(2, 12), c = R(2, 8);
            const prod = (a + b) * c;
            const d = R(1, Math.min(18, prod - 1));
            const ans = prod - d;
            return { t: 'num', q: `Calcula: <b>(${a} + ${b}) × ${c} − ${d}</b>.`, a: ans, why: `Primero el paréntesis: ${a} + ${b} = ${a + b}. Después ${a + b} × ${c} = ${prod}. Por último ${prod} − ${d} = <b>${ans}</b>.` };
          }
          if (mode === 1) {
            const c = R(2, 9), diff = R(2, 9), b = c + diff, a = R(2, 9), d = R(2, 18);
            const ans = a * diff + d;
            return { t: 'num', q: `Calcula: <b>${a} × (${b} − ${c}) + ${d}</b>.`, a: ans, why: `Primero el paréntesis: ${b} − ${c} = ${diff}. Luego multiplicamos ${a} × ${diff} = ${a * diff} y sumamos ${d}: <b>${ans}</b>.` };
          }
          const c = R(2, 9), q = R(3, 12), sum = c * q, a = R(2, sum - 2), b = sum - a, d = R(2, 16);
          const ans = q + d;
          return { t: 'num', q: `Calcula: <b>(${a} + ${b}) ÷ ${c} + ${d}</b>.`, a: ans, why: `Primero el paréntesis: ${a} + ${b} = ${sum}. Después dividimos ${sum} ÷ ${c} = ${q} y sumamos ${d}: <b>${ans}</b>.` };
        } },
        { t: 'gen', f: () => {
          if (Math.random() < 0.65) {
            const a = R(3, 15), b = R(2, 9), c = R(2, 9);
            const ok = a + b * c;
            const pool = [(a + b) * c, a * b + c, ok + b, Math.max(1, ok - c), (a + b) * c + 1, ok + 2];
            const wrongs = [...new Set(pool.filter(x => x !== ok))];
            const opts = SH([ok, ...wrongs.slice(0, 3)]).map(String);
            return { t: 'choice', q: `¿Cuál es el resultado de <b>${a} + ${b} × ${c}</b>?`, o: opts, a: opts.indexOf(String(ok)), why: `Por la jerarquía de operaciones, multiplicamos primero: ${b} × ${c} = ${b * c}. Luego sumamos: ${a} + ${b * c} = <b>${ok}</b> (sumar antes daría ${(a + b) * c}).` };
          }
          const m = R(2, 6), n = R(2, 5), q = R(2, 8);
          const k = q * m * n;
          const ok = q * n * n;
          const pool = [q, q * n, ok + n, Math.max(1, ok - m), k + n];
          const wrongs = [...new Set(pool.filter(x => x !== ok))];
          const opts = SH([ok, ...wrongs.slice(0, 3)]).map(String);
          return { t: 'choice', q: `Calcula de izquierda a derecha: <b>${k} ÷ ${m} × ${n}</b>.`, o: opts, a: opts.indexOf(String(ok)), why: `División y multiplicación tienen el mismo nivel, así que vamos de izquierda a derecha: ${k} ÷ ${m} = ${q * n}, y ${q * n} × ${n} = <b>${ok}</b>.` };
        } }
      ]
    },
    {
      title: 'Patrones, regularidades e igualdades',
      intro: [
        { i: '🔍', h: 'Descubrir la regla del patrón', p: 'Una <b>sucesión</b> o <b>patrón</b> sigue una regla fija. Para encontrarla, observa cómo cambia cada término respecto al anterior: ¿suma o resta siempre lo mismo? ¿Multiplica? ¿Aumenta la diferencia paso a paso (+2, +4, +6…)? En patrones geométricos, cuenta qué piezas se añaden en cada figura.' },
        { i: '⚖️', h: 'La balanza equilibrada', p: 'Una <b>igualdad</b> funciona como una balanza en equilibrio: ambos lados valen exactamente lo mismo. Si <b>sumas, restas, multiplicas o divides por el mismo número</b> en los dos lados, la balanza sigue equilibrada y puedes despejar la incógnita (<b>□</b> o <i>x</i>).' },
        { i: '🧩', h: 'Despejar la incógnita paso a paso', p: 'Para hallar <b>□</b>, aplica la operación inversa en ambos lados:<br>• Si <b>□ + 7 = 19</b> → restamos 7: <b>□ = 19 − 7 = 12</b>.<br>• Si <b>4 × □ = 28</b> → dividimos entre 4: <b>□ = 28 ÷ 4 = 7</b>.<br>• Si <b>2 × □ + 3 = 15</b> → primero quitamos 3 (2 × □ = 12) y luego dividimos entre 2 (<b>□ = 6</b>).' }
      ],
      ex: [
        { t: 'num', q: 'Descubre la regla de la sucesión y escribe el número que sigue:<br><b>4, 11, 18, 25, 32, …</b>', a: 39, why: 'Cada término aumenta sumando 7 al anterior (4 + 7 = 11, 11 + 7 = 18…). Por tanto, 32 + 7 = <b>39</b>.' },
        { t: 'choice', q: 'Observa el patrón: <b>2, 6, 18, 54, …</b> ¿Cuál es su regla de formación?', o: ['Multiplicar cada término por 3', 'Sumar 4 a cada término', 'Sumar 12 a cada término', 'Multiplicar por 2 y sumar 2'], a: 0, why: '2 × 3 = 6, 6 × 3 = 18 y 18 × 3 = 54. Se multiplica siempre por 3.' },
        { t: 'tf', q: 'En la serie <b>1, 4, 9, 16, 25, …</b>, cada número es el cuadrado de su posición (1², 2², 3², 4², 5²…), así que el siguiente es <b>36</b>.', a: true, why: 'La 6.ª posición corresponde a 6² = 6 × 6 = 36 (y las diferencias van sumando los impares: +3, +5, +7, +9, +11).' },
        { t: 'num', q: 'Hacemos triángulos unidos con palillos: 1 triángulo usa 3 palillos; 2 usan 5; 3 usan 7; 4 usan 9. ¿Cuántos palillos necesitamos para <b>6 triángulos</b> unidos en fila?', a: 13, u: 'palillos', why: 'Empezamos con 3 palillos y cada triángulo nuevo añade 2 palillos más: para 5 son 11 y para 6 son <b>13 palillos</b> (2 × 6 + 1).' },
        { t: 'match', q: 'Une cada igualdad con el valor correcto de su incógnita <b>□</b>.', pairs: [['□ + 14 = 30', '□ = 16'], ['□ − 9 = 15', '□ = 24'], ['5 × □ = 45', '□ = 9'], ['□ ÷ 4 = 8', '□ = 32']], why: 'Aplicamos la operación inversa: 30 − 14 = 16; 15 + 9 = 24; 45 ÷ 5 = 9; y 8 × 4 = 32.' },
        { t: 'num', q: 'En una balanza en equilibrio hay <b>3 bolsas iguales</b> y una pesa de <b>5 kg</b> en el plato izquierdo, y <b>26 kg</b> en el derecho (<b>3 × □ + 5 = 26</b>). ¿Cuántos kg pesa cada bolsa?', a: 7, u: 'kg', why: 'Quitamos 5 kg en ambos platos: 3 × □ = 21. Dividimos entre 3: □ = 21 ÷ 3 = <b>7 kg</b>.' },
        { t: 'tf', q: 'Si en la igualdad <b>□ + 10 = 25</b> sumamos 5 al lado izquierdo y restamos 5 al lado derecho, la igualdad sigue siendo cierta.', a: false, why: 'Para mantener el equilibrio de una balanza hay que hacer exactamente la misma operación en ambos lados, no operaciones distintas.' },
        { t: 'sort', q: 'Clasifica cada sucesión según la regla que sigue.', cats: ['Suma constante', 'Multiplicación constante', 'Suma creciente (+1, +2, +3…)'], items: [{ x: '5, 11, 17, 23, 29', c: 0 }, { x: '10, 14, 18, 22, 26', c: 0 }, { x: '3, 6, 12, 24, 48', c: 1 }, { x: '1, 5, 25, 125', c: 1 }, { x: '2, 4, 7, 11, 16', c: 2 }, { x: '1, 2, 4, 7, 11', c: 2 }], why: 'La primera pareja suma +6 o +4 fijo; la segunda multiplica ×2 o ×5; la tercera suma +2, +3, +4… o +1, +2, +3…' },
        { t: 'order', q: 'Ordena los pasos para resolver la igualdad <b>3 × □ + 4 = 19</b> manteniendo el equilibrio.', items: ['Partir de la igualdad 3 × □ + 4 = 19', 'Restar 4 en ambos lados para obtener 3 × □ = 15', 'Dividir entre 3 ambos lados para obtener □ = 5', 'Comprobar el resultado: 3 × 5 + 4 = 19'], why: 'Primero aislamos el término con □ quitando el 4; luego dividimos entre 3 y al final siempre comprobamos.' },
        { t: 'choice', q: 'En una torre de cubos, el piso 1 tiene 1 cubo; el piso 2 tiene 4; el piso 3 tiene 7 y el piso 4 tiene 10. ¿Qué regla da el número de cubos del piso <i>n</i>?', o: ['3 × n − 2', '3 × n + 1', 'n + 3', '4 × n − 3'], a: 0, why: 'Probamos con n = 1: 3×1 − 2 = 1; n = 2: 3×2 − 2 = 4; n = 3: 3×3 − 2 = 7; n = 4: 3×4 − 2 = 10. ¡Encaja en todos!' },
        { t: 'tap', q: 'Caza las <b>dos igualdades falsas</b> donde el valor propuesto para □ NO equilibra la balanza.', words: ['□+8=15→□=7', '3×□=21→□=7', '2×□+1=11→□=6', '□÷5=4→□=20', '18−□=12→□=30'], wrong: [2, 4], why: 'Si □ = 6, 2 × 6 + 1 = 13 ≠ 11 (debe ser 5). Si □ = 30, 18 − 30 no da 12 (debe ser 6, pues 18 − 6 = 12).' },
        { t: 'num', q: 'Observa las igualdades visuales: <b>▲ + ▲ = 18</b> y <b>▲ + ● = 14</b>. ¿Cuánto vale <b>●</b>?', a: 5, why: 'De ▲ + ▲ = 18 deducimos que ▲ = 9. Sustituimos en la segunda: 9 + ● = 14, luego ● = 14 − 9 = <b>5</b>.' },
        { t: 'gen', f: () => {
          const mode = R(0, 3);
          if (mode === 0) {
            const a0 = R(2, 25), d = R(3, 14);
            const seq = [a0, a0 + d, a0 + 2 * d, a0 + 3 * d, a0 + 4 * d];
            const ans = a0 + 5 * d;
            return { t: 'num', q: `Encuentra la regularidad y calcula el siguiente número:<br><b>${seq.join(', ')}, …</b>`, a: ans, why: `La serie suma siempre +${d} en cada paso. Por tanto, ${seq[4]} + ${d} = <b>${ans}</b>.` };
          }
          if (mode === 1) {
            const d = R(3, 11), ans = R(2, 18);
            const seq = [ans + 5 * d, ans + 4 * d, ans + 3 * d, ans + 2 * d, ans + d];
            return { t: 'num', q: `Encuentra la regularidad y calcula el siguiente número:<br><b>${seq.join(', ')}, …</b>`, a: ans, why: `La serie resta siempre −${d} en cada paso. Así, ${seq[4]} − ${d} = <b>${ans}</b>.` };
          }
          if (mode === 2) {
            const step = P([1, 2, 3]), a0 = R(1, 15);
            const seq = [a0, a0 + step, a0 + 3 * step, a0 + 6 * step, a0 + 10 * step];
            const ans = a0 + 15 * step;
            return { t: 'num', q: `Observa cómo crece la diferencia entre términos y halla el siguiente número:<br><b>${seq.join(', ')}, …</b>`, a: ans, why: `Las diferencias van aumentando de ${step} en ${step} (+${step}, +${2 * step}, +${3 * step}, +${4 * step}). Ahora toca sumar +${5 * step}: ${seq[4]} + ${5 * step} = <b>${ans}</b>.` };
          }
          const r = P([2, 3]), a0 = R(1, 7);
          const seq = [a0, a0 * r, a0 * r * r, a0 * r * r * r];
          const ans = a0 * r * r * r * r;
          return { t: 'num', q: `Descubre el patrón multiplicativo y calcula el siguiente término:<br><b>${seq.join(', ')}, …</b>`, a: ans, why: `Cada término se obtiene multiplicando el anterior por ${r}. Luego ${seq[3]} × ${r} = <b>${ans}</b>.` };
        } },
        { t: 'gen', f: () => {
          const mode = R(0, 2);
          if (mode === 0) {
            const k = R(2, 9), x = R(2, 15), b = R(2, 20), total = k * x + b;
            return { t: 'num', q: `En una balanza en equilibrio tenemos: <b>${k} × □ + ${b} = ${total}</b>. ¿Cuánto vale la incógnita <b>□</b>?`, a: x, why: `Restamos ${b} en ambos lados: ${k} × □ = ${total - b}. Dividimos entre ${k}: □ = ${total - b} ÷ ${k} = <b>${x}</b>.` };
          }
          if (mode === 1) {
            const k = R(2, 8), x = R(3, 14), b = R(1, Math.min(18, k * x - 2)), total = k * x - b;
            return { t: 'num', q: `Resuelve la igualdad despejando <b>□</b>: <b>${k} × □ − ${b} = ${total}</b>.`, a: x, why: `Sumamos ${b} en ambos lados: ${k} × □ = ${k * x}. Dividimos entre ${k}: □ = ${k * x} ÷ ${k} = <b>${x}</b>.` };
          }
          const d = R(2, 8), q = R(3, 14), x = d * q, b = R(1, 12), total = q + b;
          return { t: 'num', q: `Calcula el valor de <b>□</b> en la igualdad: <b>□ ÷ ${d} + ${b} = ${total}</b>.`, a: x, why: `Restamos ${b} en ambos lados: □ ÷ ${d} = ${q}. Multiplicamos por ${d}: □ = ${q} × ${d} = <b>${x}</b>.` };
        } },
        { t: 'gen', f: () => {
          if (Math.random() < 0.5) {
            const a = R(3, 16);
            const b = P([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].filter(x => x !== a));
            const [s1, s2] = P([['★', '■'], ['▲', '●'], ['◆', '★']]);
            return { t: 'num', q: `Observa las dos balanzas:<br><b>${s1} + ${s1} = ${2 * a}</b> y <b>${s1} + ${s2} = ${a + b}</b>.<br>¿Cuál es el valor de <b>${s2}</b>?`, a: b, why: `De la primera balanza sacamos ${s1} = ${2 * a} ÷ 2 = ${a}. En la segunda, ${a} + ${s2} = ${a + b}, así que ${s2} = ${a + b} − ${a} = <b>${b}</b>.` };
          }
          const c1 = R(1, 6), step = R(2, 6), target = R(6, 12);
          const c2 = c1 + step, c3 = c1 + 2 * step, c4 = c1 + 3 * step;
          const ans = c1 + (target - 1) * step;
          return { t: 'num', q: `En una serie de figuras con fichas, la figura 1 tiene <b>${c1}</b>, la figura 2 tiene <b>${c2}</b>, la figura 3 tiene <b>${c3}</b> y la figura 4 tiene <b>${c4}</b>. ¿Cuántas fichas tendrá la <b>figura ${target}</b>?`, a: ans, u: 'fichas', why: `Empezamos con ${c1} y añadimos ${step} fichas por cada nueva figura: ${c1} + ${target - 1} × ${step} = <b>${ans} fichas</b>.` };
        } }
      ]
    },
    {
      title: 'Algoritmos y pensamiento computacional',
      intro: [
        { i: '🤖', h: '¿Qué es un algoritmo?', p: 'Un <b>algoritmo</b> es una lista ordenada de instrucciones claras y finitas para resolver un problema, igual que una receta de cocina o los pasos para hacer una división. Si cambias el orden o falta una instrucción, el programa puede dar un resultado equivocado.' },
        { i: '🔀', h: 'Condiciones y bucles', p: '• Una <b>condición</b> toma una decisión según se cumpla o no una regla: <i><b>Si</b> el número es par, divídelo entre 2; <b>si no</b>, súmale 1</i>.<br>• Un <b>bucle</b> (<i>repetir N veces</i>) ejecuta las mismas acciones varias veces seguidas sin escribirlas una a una.' },
        { i: '🐛', h: 'Depurar errores (debugging)', p: '<b>Depurar</b> consiste en revisar un algoritmo paso a paso para localizar y corregir un fallo lógico (un <i>bug</i>). Por ejemplo, si un robot repite 4 veces avanzar 3 pasos para dibujar un cuadrado, pero olvida girar 90° en cada esquina, solo caminará en línea recta.' }
      ],
      ex: [
        { t: 'choice', q: '¿Qué es un <b>algoritmo</b> en matemáticas y programación?', o: ['Una secuencia ordenada y clara de pasos para resolver una tarea', 'Un número que no se puede dividir entre ningún otro', 'Una pantalla que solo muestra gráficos de barras', 'Un fallo que apaga el ordenador automáticamente'], a: 0, why: 'Un algoritmo es un conjunto ordenado, preciso y finito de instrucciones para alcanzar una solución.' },
        { t: 'tf', q: 'Un bucle «Repetir 4 veces» sirve para ahorrar instrucciones cuando una misma acción debe ejecutarse cuatro veces seguidas.', a: true, why: 'Los bucles evitan repetir código idéntico y hacen los algoritmos más cortos y claros.' },
        { t: 'tf', q: 'En una condición «Si [regla] entonces A; si no, B», se ejecutan tanto A como B en cada ejecución.', a: false, why: 'Solo se sigue una de las dos ramas: A si se cumple la condición, o B si no se cumple, nunca ambas a la vez.' },
        { t: 'match', q: 'Relaciona cada concepto de pensamiento computacional con su definición.', pairs: [['Algoritmo', 'Lista ordenada de pasos para resolver un problema'], ['Bucle', 'Repetición de un bloque de instrucciones'], ['Condicional', 'Decisión del tipo «si… entonces… si no…»'], ['Depuración', 'Buscar y corregir errores en un programa']], why: 'Estos cuatro pilares forman la base del pensamiento computacional en 6.º de Primaria.' },
        { t: 'order', q: 'Ordena los pasos del algoritmo para calcular el precio final tras aplicar un descuento de 5 € a una compra de 2 artículos iguales.', items: ['Leer el precio de un artículo', 'Multiplicar ese precio por 2 para hallar el subtotal', 'Restar 5 € al subtotal para aplicar el descuento', 'Mostrar el precio final a pagar'], why: 'Primero necesitamos el dato de entrada, luego calculamos el subtotal, después aplicamos el descuento sobre ese subtotal y al final mostramos el resultado.' },
        { t: 'num', q: 'Sigue este algoritmo empezando con <b>X = 5</b>:<br>1. Multiplica X por 3.<br>2. <b>Si</b> el resultado es mayor que 10, réstale 4; <b>si no</b>, súmale 6.<br>¿Qué número sale al final?', a: 11, why: '5 × 3 = 15. Como 15 es mayor que 10, seguimos la rama «si» y restamos 4: 15 − 4 = <b>11</b>.' },
        { t: 'num', q: 'Un robot ejecuta un bucle <b>«Repetir 4 veces: avanzar 2 pasos y girar 90° a la derecha»</b> para trazar un cuadrado. ¿Cuántos pasos avanza en total?', a: 8, u: 'pasos', why: 'En cada vuelta del bucle avanza 2 pasos, y el bucle se repite 4 veces: 4 × 2 = <b>8 pasos</b>.' },
        { t: 'choice', q: 'Queremos descontar <b>5 €</b> en una tienda solo si la compra cuesta <b>30 € o más</b>. ¿Qué instrucción contiene un error (<i>bug</i>)?', o: ['Restar 5 € siempre, cueste lo que cueste la compra', 'Leer el importe total de la compra', 'Comprobar: si importe ≥ 30, restar 5 €', 'Mostrar el precio final a pagar'], a: 0, why: 'Si restamos 5 € siempre sin comprobar la condición (≥ 30 €), aplicaremos el descuento incluso en compras pequeñas.' },
        { t: 'sort', q: 'Clasifica cada instrucción según sea una secuencia simple, una condición o un bucle.', cats: ['Secuencia simple', 'Condición (si…)', 'Bucle (repetir)'], items: [{ x: 'Sumar 5 al marcador', c: 0 }, { x: 'Mostrar el resultado final', c: 0 }, { x: 'Si nota ≥ 5, decir «Aprobado»', c: 1 }, { x: 'Si llueve, abrir paraguas; si no, guardar', c: 1 }, { x: 'Repetir 6 veces: avanzar 10 cm', c: 2 }, { x: 'Mientras queden cartas, repartir una', c: 2 }], why: 'Las acciones únicas son secuencias; las decisiones con «si» son condicionales; y «repetir» o «mientras» indican bucles.' },
        { t: 'choice', q: 'Para dibujar un <b>triángulo equilátero</b>, un robot debe repetir 3 veces avanzar 50 pasos y girar el ángulo exterior (360° ÷ 3). ¿Qué instrucción va dentro de «Repetir 3 veces»?', o: ['Avanzar 50 pasos y girar 120°', 'Avanzar 50 pasos y girar 90°', 'Avanzar 50 pasos y girar 60°', 'Girar 180° sin avanzar'], a: 0, why: 'Al completar un polígono cerrado el robot da una vuelta entera de 360° entre 3 esquinas: 360° ÷ 3 = 120° en cada giro.' },
        { t: 'tap', q: 'Este algoritmo debería calcular el doble de <i>N</i> y sumarle 3, pero tiene <b>dos pasos erróneos</b>. ¡Cázalos!', words: ['Inicio:', 'Leer_N', '→', 'Dividir_N_entre_2', '→', 'Restar_3_al_resultado', '→', 'Mostrar_resultado.'], wrong: [3, 5], why: 'Para hallar el doble hay que <b>multiplicar</b> por 2 (no dividir) y después hay que <b>sumar</b> 3 (no restar).' },
        { t: 'num', q: 'Ejecuta este bucle empezando con <b>total = 2</b>:<br>«Repetir <b>3 veces</b>: multiplicar total por 2 y sumar 1».<br>¿Cuál es el valor de <b>total</b> al finalizar?', a: 23, why: 'Vuelta 1: 2×2+1 = 5. Vuelta 2: 5×2+1 = 11. Vuelta 3: 11×2+1 = <b>23</b>.' },
        { t: 'gen', f: () => {
          if (Math.random() < 0.5) {
            const n = R(3, 30), a = R(2, 6), b = R(1, 9);
            const isEven = n % 2 === 0;
            const s1 = isEven ? n / 2 : n + 1;
            const ans = s1 * a + b;
            return { t: 'num', q: `Sigue el algoritmo con entrada <b>N = ${n}</b>:<br>1. <b>Si</b> N es par, divídelo entre 2; <b>si no</b>, súmale 1.<br>2. Multiplica ese número por <b>${a}</b> y suma <b>${b}</b>.<br>¿Qué resultado sale?`, a: ans, why: `Como ${n} es ${isEven ? 'par' : 'impar'}, en el paso 1 obtenemos ${isEven ? `${n} ÷ 2 = ${s1}` : `${n} + 1 = ${s1}`}. En el paso 2: ${s1} × ${a} + ${b} = <b>${ans}</b>.` };
          }
          const th = R(10, 20), n = R(4, 28), sub = R(3, 8), add = R(4, 12), mul = R(2, 5);
          const ge = n >= th;
          const s1 = ge ? n - sub : n + add;
          const ans = s1 * mul;
          return { t: 'num', q: `Ejecuta el algoritmo para <b>N = ${n}</b>:<br>1. <b>Si</b> N ≥ ${th}, réstale ${sub}; <b>si no</b>, súmale ${add}.<br>2. Multiplica el resultado por <b>${mul}</b>.<br>¿Qué valor se obtiene?`, a: ans, why: `Como ${n} ${ge ? 'es mayor o igual que' : 'es menor que'} ${th}, en el paso 1 hacemos ${ge ? `${n} − ${sub}` : `${n} + ${add}`} = ${s1}. Luego ${s1} × ${mul} = <b>${ans}</b>.` };
        } },
        { t: 'gen', f: () => {
          if (Math.random() < 0.55) {
            const start = R(1, 9), times = R(3, 5), opAdd = R(2, 9), factor = R(2, 4);
            const afterLoop = start + times * opAdd;
            const ans = afterLoop * factor;
            return { t: 'num', q: `Comenzamos con <b>P = ${start}</b>.<br>Repetimos <b>${times} veces</b>: sumar <b>${opAdd}</b> a P.<br>Al terminar el bucle, multiplicamos P por <b>${factor}</b>. ¿Qué valor final tiene P?`, a: ans, why: `El bucle suma ${opAdd} exactamente ${times} veces (${times} × ${opAdd} = ${times * opAdd}): P pasa a valer ${start} + ${times * opAdd} = ${afterLoop}. Al final, ${afterLoop} × ${factor} = <b>${ans}</b>.` };
          }
          const k = R(3, 7), d = R(4, 15), e = R(2, 10);
          const ans = k * (d + e);
          return { t: 'num', q: `Un robot repite <b>${k} veces</b> esta secuencia:<br>• Avanzar <b>${d} cm</b>.<br>• Girar 90° y avanzar <b>${e} cm</b>.<br>¿Cuántos centímetros recorre en total?`, a: ans, u: 'cm', why: `En cada repetición avanza ${d} + ${e} = ${d + e} cm. En ${k} repeticiones recorre ${k} × ${d + e} = <b>${ans} cm</b>.` };
        } },
        { t: 'gen', f: () => {
          if (Math.random() < 0.5) {
            const n = R(2, 18), a = R(2, 12), m = R(2, 6), r = R(1, Math.min(10, (n + a) * m - 1));
            const out = (n + a) * m - r;
            return { t: 'num', q: `Una máquina aplica estos pasos a un número secreto <b>N</b>:<br>1. Suma <b>${a}</b> · 2. Multiplica por <b>${m}</b> · 3. Resta <b>${r}</b>.<br>Si al final sale <b>${out}</b>, ¿cuál era el número secreto <b>N</b>?`, a: n, why: `Vamos hacia atrás con las operaciones inversas: ${out} + ${r} = ${out + r}; ${out + r} ÷ ${m} = ${n + a}; ${n + a} − ${a} = <b>${n}</b>.` };
          }
          const th = R(9, 16), n = R(6, 24), a = R(2, 5), b = R(2, 7), k = R(2, 5);
          const ge = n >= th;
          const ok = (ge ? n - a : n + b) * k;
          const other = (ge ? n + b : n - a) * k;
          const pool = [other, ok + k, Math.max(1, ok - k), n * k, ok + 2];
          const wrongs = [...new Set(pool.filter(x => x !== ok))];
          const opts = SH([ok, ...wrongs.slice(0, 3)]).map(String);
          return { t: 'choice', q: `Para <b>N = ${n}</b>, ¿qué salida produce este algoritmo?<br>• <b>Si</b> N ≥ ${th}, calcula (N − ${a}) × ${k}<br>• <b>Si no</b>, calcula (N + ${b}) × ${k}`, o: opts, a: opts.indexOf(String(ok)), why: `Como ${n} ${ge ? '≥' : '<'} ${th}, entra por la rama «${ge ? 'Si' : 'Si no'}»: (${n} ${ge ? '− ' + a : '+ ' + b}) × ${k} = <b>${ok}</b>.` };
        } }
      ]
    }
  ]
});
