(function () {
  'use strict';

  window.ORTOGRAFIA_CATS = [
    { id: 'bv', label: 'B / V', icon: '🐝' },
    { id: 'gj', label: 'G / J', icon: '🦒' },
    { id: 'h', label: 'Uso de la H', icon: '🦉' },
    { id: 'lly', label: 'LL / Y', icon: '🔑' },
    { id: 'czsx', label: 'C / Z / S / X', icon: '🎯' },
    { id: 'mr', label: 'M antes P/B y R/RR', icon: '🥁' },
    { id: 'tildes', label: 'Tildes e Hiatos', icon: '✨' },
    { id: 'homofonos', label: 'Homófonos y Diacrítica', icon: '⚖️' },
  ];

  const RAW = [
    // =========================================================================
    // 1. B / V (27 preguntas: 9 nivel 1, 9 nivel 2, 9 nivel 3)
    // =========================================================================
    { cat: 'bv', level: 1, q: 'Se escribe con B antes de L y R, como en la palabra ________.', o: ['blanco', 'vlanco'], a: 'blanco', desc: 'Siempre se escribe B antes de las consonantes L y R (blanco, brazo).' },
    { cat: 'bv', level: 1, q: 'No ________ tirar papeles ni plásticos al suelo del patio.', o: ['debemos', 'devemos'], a: 'debemos', desc: 'El verbo deber y todas sus formas se escriben con B.' },
    { cat: 'bv', level: 1, q: 'Ayer ________ caminando por el sendero del río hasta el atardecer.', o: ['íbamos', 'ívamos'], a: 'íbamos', desc: 'El pretérito imperfecto del verbo ir (iba, íbamos, iban) se escribe con B.' },
    { cat: 'bv', level: 1, q: 'Cuando era pequeña, ________ en bicicleta todas las tardes de verano.', o: ['montaba', 'montava'], a: 'montaba', desc: 'Las terminaciones -aba, -abas, -ábamos, -aban de los verbos en -ar llevan B.' },
    { cat: 'bv', level: 1, q: 'El profesor nos pidió ________ un resumen claro del capítulo.', o: ['escribir', 'escrivir'], a: 'escribir', desc: 'Los verbos terminados en -bir se escriben con B (excepto hervir, servir y vivir).' },
    { cat: 'bv', level: 1, q: 'En ________ suelen bajar mucho las temperaturas y nevar en la sierra.', o: ['invierno', 'inbierno'], a: 'invierno', desc: 'Después de la letra N siempre se escribe V, nunca B.' },
    { cat: 'bv', level: 1, q: 'Al llegar a casa nos pusimos a ________ el paquete de libros nuevos.', o: ['abrir', 'avrir'], a: 'abrir', desc: 'Antes de R se escribe B (abrir, abrigo, brillo).' },
    { cat: 'bv', level: 1, q: 'La ________ del patio dio una sombra muy agradable durante el recreo.', o: ['nube', 'nuve'], a: 'nube', desc: 'Nube y sus derivados (nublado, nuboso) se escriben con B.' },
    { cat: 'bv', level: 1, q: 'Cada mañana ________ las plantas de la terraza antes de ir al colegio.', o: ['regábamos', 'regávamos'], a: 'regábamos', desc: 'Las formas verbales terminadas en -ábamos siempre se escriben con B.' },

    { cat: 'bv', level: 2, q: 'El agua ya está ________ en la olla para cocer la pasta.', o: ['hirviendo', 'hirbiendo'], a: 'hirviendo', desc: 'Hervir es una de las tres excepciones a la regla de -bir (hervir, servir, vivir).' },
    { cat: 'bv', level: 2, q: 'Ayer por la tarde me ________ un paquete muy esperado en la puerta.', o: ['recibí', 'reciví'], a: 'recibí', desc: 'Recibir termina en -bir y se escribe con B.' },
    { cat: 'bv', level: 2, q: 'La tela de esa manta es tan ________ que parece algodón recién cortado.', o: ['suave', 'suabe'], a: 'suave', desc: 'Los adjetivos llanos terminados en -ave, -eva, -evo, -iva, -ivo llevan V.' },
    { cat: 'bv', level: 2, q: 'Durante la excursión pudimos ________ cómo construían su nido las cigüeñas.', o: ['observar', 'ovservar'], a: 'observar', desc: 'Después del prefijo ob- se escribe S o B; observar lleva B seguida de S.' },
    { cat: 'bv', level: 2, q: 'El camarero se acercó a ________ la mesa con mucha amabilidad.', o: ['servir', 'serbir'], a: 'servir', desc: 'Servir es excepción de -bir y se escribe siempre con V.' },
    { cat: 'bv', level: 2, q: 'Quedó en ________ lugar en la carrera de atletismo del distrito.', o: ['octavo', 'octabo'], a: 'octavo', desc: 'Los adjetivos terminados en -avo, -ava (octavo, bravo) se escriben con V.' },
    { cat: 'bv', level: 2, q: 'El ciervo y la jirafa son animales ________ porque solo comen plantas.', o: ['herbívoros', 'hervíboros'], a: 'herbívoros', desc: 'Los compuestos con -ívoro/-ívora (que se alimenta de) se escriben con V final; hierba lleva B.' },
    { cat: 'bv', level: 2, q: 'Tuvieron que ________ el regalo con papel reciclado y una cinta azul.', o: ['envolver', 'enbolver'], a: 'envolver', desc: 'Después de N se escribe siempre V (envolver, envase, enviar).' },
    { cat: 'bv', level: 2, q: 'La lectura fue muy ________, pero nos enseñó muchísimas palabras nuevas.', o: ['breve', 'brebe'], a: 'breve', desc: 'Los adjetivos terminados en -eve (breve, leve, nueve) se escriben con V.' },

    { cat: 'bv', level: 3, q: 'El árbitro decidió ________ el uso de zapatillas con tacos metálicos en la pista.', o: ['prohibir', 'prohivir'], a: 'prohibir', desc: 'Prohibir termina en -bir y lleva H intercalada y B.' },
    { cat: 'bv', level: 3, q: 'Ayer ________ todo el día estudiando el mapa físico de Europa.', o: ['estuve', 'estube'], a: 'estuve', desc: 'Los pretéritos de estar, andar y tener (estuve, anduve, tuve) se escriben con V.' },
    { cat: 'bv', level: 3, q: 'El equipo asumió con ________ el cuidado del huerto escolar.', o: ['responsabilidad', 'responsavilidad'], a: 'responsabilidad', desc: 'Las palabras terminadas en -bilidad se escriben con B (excepto movilidad y civilidad).' },
    { cat: 'bv', level: 3, q: 'Gracias a su gran ________ física, completó el circuito sin cansarse.', o: ['movilidad', 'mobilidad'], a: 'movilidad', desc: 'Movilidad viene de móvil y es una de las excepciones a la terminación -bilidad.' },
    { cat: 'bv', level: 3, q: 'La policía local tuvo que ________ a los vecinos del desvío por obras.', o: ['advertir', 'adbértir'], a: 'advertir', desc: 'Después de la sílaba ad- se escribe V (advertir, adversario, adverbio).' },
    { cat: 'bv', level: 3, q: 'La esponja nueva consigue ________ mucha más agua que el trapo viejo.', o: ['absorber', 'abzorver'], a: 'absorber', desc: 'Absorber se escribe con B en las dos sílabas (abs- y -ber).' },
    { cat: 'bv', level: 3, q: 'El guía nos explicó que aquel animal era ________ porque comía carne y frutos.', o: ['omnívoro', 'omníboro'], a: 'omnívoro', desc: 'Todas las palabras terminadas en -ívoro o -ívora se escriben con V.' },
    { cat: 'bv', level: 3, q: 'El león es un depredador ________ que caza en la sabana africana.', o: ['carnívoro', 'carníboro'], a: 'carnívoro', desc: 'Carnívoro lleva V en la terminación -ívoro (como herbívoro e insectívoro).' },
    { cat: 'bv', level: 3, q: 'Durante la clase de ayer ________ un debate muy respetuoso sobre reciclaje.', o: ['tuvimos', 'tubimos'], a: 'tuvimos', desc: 'Las formas del pasado del verbo tener (tuve, tuvimos) se escriben con V.' },

    // =========================================================================
    // 2. G / J (27 preguntas: 9 nivel 1, 9 nivel 2, 9 nivel 3)
    // =========================================================================
    { cat: 'gj', level: 1, q: 'El tren hace un ________ muy largo atravesando montañas y túneles.', o: ['viaje', 'viage'], a: 'viaje', desc: 'Todas las palabras que terminan en -aje se escriben con J.' },
    { cat: 'gj', level: 1, q: 'En el taller de tecnología guardaron las ________ dentro de la caja azul.', o: ['tijeras', 'tigeras'], a: 'tijeras', desc: 'Tijeras se escribe con J.' },
    { cat: 'gj', level: 1, q: 'En la clase de ________ localizamos las principales cordilleras de España.', o: ['geografía', 'jeografía'], a: 'geografía', desc: 'Las palabras que empiezan por geo- (tierra) siempre se escriben con G.' },
    { cat: 'gj', level: 1, q: 'Dejaron la bicicleta guardada en el ________ antes de subir a casa.', o: ['garaje', 'garage'], a: 'garaje', desc: 'Las palabras terminadas en -aje (garaje, equipaje, paisaje) se escriben con J.' },
    { cat: 'gj', level: 1, q: 'El ________ de montaña se veía nevado desde la ventana del autobús.', o: ['paisaje', 'paisage'], a: 'paisaje', desc: 'Paisaje termina en -aje y siempre lleva J.' },
    { cat: 'gj', level: 1, q: 'La ________ alcanza las hojas más altas gracias a su largo cuello.', o: ['jirafa', 'girafa'], a: 'jirafa', desc: 'Jirafa se escribe con J inicial.' },
    { cat: 'gj', level: 1, q: 'El gato dio un salto muy ágil, pero casi se cae del ________ del salón.', o: ['reloj', 'relog'], a: 'reloj', desc: 'Reloj y relojero se escriben con J.' },
    { cat: 'gj', level: 1, q: 'Antes de embarcar, revisaron que todo el ________ estuviera bien cerrado.', o: ['equipaje', 'equipage'], a: 'equipaje', desc: 'Las palabras terminadas en -aje se escriben con J.' },
    { cat: 'gj', level: 1, q: 'El capitán recibió un ________ urgente con las coordenadas del puerto.', o: ['mensaje', 'mensage'], a: 'mensaje', desc: 'Mensaje termina en -aje, por lo que se escribe con J.' },

    { cat: 'gj', level: 2, q: 'Todos debemos ________ los bosques y los ríos de nuestra comarca.', o: ['proteger', 'protejer'], a: 'proteger', desc: 'Los verbos terminados en -ger y -gir se escriben con G (excepto tejer y crujir).' },
    { cat: 'gj', level: 2, q: 'Al terminar la actividad, toca ________ los materiales de dibujo.', o: ['recoger', 'recojer'], a: 'recoger', desc: 'Recoger termina en -ger y lleva G.' },
    { cat: 'gj', level: 2, q: 'La directora se encargó de ________ la obra de teatro de fin de curso.', o: ['dirigir', 'dirijir'], a: 'dirigir', desc: 'Los verbos terminados en -gir se escriben con G.' },
    { cat: 'gj', level: 2, q: 'La maestra nos pidió ________ los errores del borrador con bolígrafo verde.', o: ['corregir', 'correjir'], a: 'corregir', desc: 'Corregir termina en -gir y se escribe con G (aunque cambie a J ante A/O: corrijo).' },
    { cat: 'gj', level: 2, q: 'En el documental vimos a un ________ nadar a gran velocidad bajo el hielo.', o: ['pingüino', 'pinguino'], a: 'pingüino', desc: 'Cuando la U suena en las sílabas güe, güi, debe llevar diéresis (ü).' },
    { cat: 'gj', level: 2, q: 'Cada primavera regresa la ________ al campanario del pueblo.', o: ['cigüeña', 'cigueña'], a: 'cigüeña', desc: 'Lleva diéresis en la U (güe) para indicar que la U se pronuncia.' },
    { cat: 'gj', level: 2, q: 'Nuestra abuela nos enseñó a ________ una bufanda de lana gruesa.', o: ['tejer', 'teger'], a: 'tejer', desc: 'Tejer y crujir son las dos excepciones principales a la regla de -ger/-gir.' },
    { cat: 'gj', level: 2, q: 'Tuvieron que ________ entre dos rutas de senderismo para el sábado.', o: ['elegir', 'elejir'], a: 'elegir', desc: 'Elegir termina en -gir y se escribe con G.' },
    { cat: 'gj', level: 2, q: 'Al pisar las hojas secas del otoño se oía ________ todo el suelo del bosque.', o: ['crujir', 'crugir'], a: 'crujir', desc: 'Crujir es una de las excepciones a -ger/-gir y se escribe con J.' },

    { cat: 'gj', level: 3, q: 'El artesano ________ arregló la maquinaria del antiguo campanario.', o: ['relojero', 'relogero'], a: 'relojero', desc: 'Las palabras terminadas en -jero, -jera, -jería se escriben con J (como relojero).' },
    { cat: 'gj', level: 3, q: 'Los alumnos practicaron ________ en aguas tranquilas durante el campamento.', o: ['piragüismo', 'piraguismo'], a: 'piragüismo', desc: 'Piragüismo conserva la diéresis de piragua para que suene la U en güi.' },
    { cat: 'gj', level: 3, q: 'Visitamos un museo para admirar objetos de gran ________ histórica.', o: ['antigüedad', 'antiguedad'], a: 'antigüedad', desc: 'Antigüedad lleva diéresis en la U (güe) para pronunciarse correctamente.' },
    { cat: 'gj', level: 3, q: 'El edificio necesitaba una reparación ________ tras la fuerte tormenta.', o: ['urgente', 'urjente'], a: 'urgente', desc: 'Las palabras que contienen la secuencia -gen- suelen escribirse con G.' },
    { cat: 'gj', level: 3, q: 'El viajero ________ preguntó cómo llegar hasta la estación central.', o: ['extranjero', 'extrangero'], a: 'extranjero', desc: 'Extranjero termina en -jero y se escribe con J.' },
    { cat: 'gj', level: 3, q: 'Dejaron los paraguas mojados dentro del ________ de la entrada.', o: ['paragüero', 'paraguero'], a: 'paragüero', desc: 'Paragüero necesita diéresis en la U para que suene güe.' },
    { cat: 'gj', level: 3, q: 'La ________ estudia las rocas, los minerales y la historia de la Tierra.', o: ['geología', 'jeología'], a: 'geología', desc: 'Las palabras con el prefijo geo- (tierra) y el sufijo -logía llevan G.' },
    { cat: 'gj', level: 3, q: 'La perra sintió ________ al ver que había tirado el jarrón sin querer.', o: ['vergüenza', 'verguenza'], a: 'vergüenza', desc: 'Vergüenza lleva diéresis en la U para pronunciar el sonido güe.' },
    { cat: 'gj', level: 3, q: 'La ________ es una cualidad muy valorada para resolver acertijos complejos.', o: ['inteligencia', 'intelijencia'], a: 'inteligencia', desc: 'Las palabras terminadas en -gencia e -igente se escriben con G.' },

    // =========================================================================
    // 3. H (27 preguntas: 9 nivel 1, 9 nivel 2, 9 nivel 3)
    // =========================================================================
    { cat: 'h', level: 1, q: 'El agua se convirtió en ________ cuando bajaron las temperaturas bajo cero.', o: ['hielo', 'ielo'], a: 'hielo', desc: 'Las palabras que empiezan por los diptongos hie- y hue- siempre llevan H.' },
    { cat: 'h', level: 1, q: 'Cultivan tomates, lechugas y fresas en el ________ del colegio.', o: ['huerto', 'uerto'], a: 'huerto', desc: 'Las palabras que empiezan por hue- se escriben con H.' },
    { cat: 'h', level: 1, q: 'El perro enterró su ________ favorito en un rincón del jardín.', o: ['hueso', 'ueso'], a: 'hueso', desc: 'Hueso empieza por hue- y se escribe con H.' },
    { cat: 'h', level: 1, q: 'Vimos una fila de ________ llevando hojas hacia su nido.', o: ['hormigas', 'ormigas'], a: 'hormigas', desc: 'Las palabras que empiezan por horm- o horr- suelen llevar H.' },
    { cat: 'h', level: 1, q: 'Las vacas pastaban tranquilamente sobre la ________ fresca del prado.', o: ['hierba', 'ierba'], a: 'hierba', desc: 'Hierba empieza por hie- y se escribe con H.' },
    { cat: 'h', level: 1, q: 'Mi ________ mayor me ayudó a preparar la exposición de Ciencias.', o: ['hermano', 'ermano'], a: 'hermano', desc: 'Hermano empieza por herm-, grupo que lleva H inicial (excepto ermita y derivados).' },
    { cat: 'h', level: 1, q: 'En la clase de ________ aprendimos cómo vivían las antiguas civilizaciones.', o: ['historia', 'istoria'], a: 'historia', desc: 'Las palabras que empiezan por hist- (historia, historieta) llevan H.' },
    { cat: 'h', level: 1, q: 'Necesitamos ________, huevos y leche para preparar la masa del bizcocho.', o: ['harina', 'arina'], a: 'harina', desc: 'Harina se escribe con H inicial.' },
    { cat: 'h', level: 1, q: 'El explorador siguió una ________ en la nieve para encontrar el refugio.', o: ['huella', 'uella'], a: 'huella', desc: 'Huella empieza por el diptongo hue-, por lo que lleva H.' },

    { cat: 'h', level: 2, q: 'Esta receta lleva cebolla, calabacín y ________ rallada.', o: ['zanahoria', 'zanaoria'], a: 'zanahoria', desc: 'Zanahoria lleva H intercalada entre la A y la O.' },
    { cat: 'h', level: 2, q: 'Acomodó la ________ antes de acostarse porque tenía mucho sueño.', o: ['almohada', 'almoada'], a: 'almohada', desc: 'Almohada se escribe con H intercalada.' },
    { cat: 'h', level: 2, q: 'Desde la ventana vimos despegar el ________ rumbo a la estación espacial.', o: ['cohete', 'coete'], a: 'cohete', desc: 'Cohete lleva H intercalada entre las vocales O y E.' },
    { cat: 'h', level: 2, q: 'Debemos ________ energía apagando las luces al salir de clase.', o: ['ahorrar', 'aorrar'], a: 'ahorrar', desc: 'Ahorrar y ahorro se escriben con H intercalada.' },
    { cat: 'h', level: 2, q: 'El carpintero buscó la ________ adecuada para apretar aquel tornillo.', o: ['herramienta', 'erramienta'], a: 'herramienta', desc: 'Herramienta y hierro comparten la raíz latina ferrum y llevan H.' },
    { cat: 'h', level: 2, q: 'Por el ________ se veía salir el sol sobre las aguas del mar.', o: ['horizonte', 'orizonte'], a: 'horizonte', desc: 'Horizonte se escribe con H inicial.' },
    { cat: 'h', level: 2, q: 'El clima de la selva es muy ________ debido a las lluvias constantes.', o: ['húmedo', 'úmedo'], a: 'húmedo', desc: 'Las palabras que empiezan por hum- seguido de vocal (húmedo, humo) llevan H.' },
    { cat: 'h', level: 2, q: 'El barco fondeó en una ________ tranquila para resguardarse del viento.', o: ['bahía', 'baía'], a: 'bahía', desc: 'Bahía lleva H intercalada y tilde en la í por formar un hiato.' },
    { cat: 'h', level: 2, q: 'Mañana ________ un mural gigante entre todos los compañeros de clase.', o: ['haremos', 'aremos'], a: 'haremos', desc: 'Viene del verbo hacer (no de arar), por eso se escribe con H.' },

    { cat: 'h', level: 3, q: 'Aquel antiguo caserón llevaba muchos años ________ y cubierto de hiedra.', o: ['deshabitado', 'desabitado'], a: 'deshabitado', desc: 'Las palabras compuestas o derivadas con prefijo conservan la H de la palabra original (habitar).' },
    { cat: 'h', level: 3, q: 'El ________ eléctrico no contamina el aire de la ciudad.', o: ['vehículo', 'veículo'], a: 'vehículo', desc: 'Vehículo lleva H intercalada y tilde por ser esdrújula (ve-hí-cu-lo).' },
    { cat: 'h', level: 3, q: 'Si se rompe el castillo de arena, siempre podemos volver a ________.', o: ['rehacerlo', 'reacerlo'], a: 'rehacerlo', desc: 'Rehacer mantiene la H del verbo hacer.' },
    { cat: 'h', level: 3, q: 'Por la noche escuchamos el ulular de un ________ entre las ramas del roble.', o: ['búho', 'búo'], a: 'búho', desc: 'Búho lleva H intercalada y tilde en la ú porque rompe el diptongo (hiato).' },
    { cat: 'h', level: 3, q: 'El zorro tuvo que ________ rápidamente cuando oyó los pasos de los guardabosques.', o: ['huir', 'uir'], a: 'huir', desc: 'Las palabras que empiezan por hui- (huir, huida) llevan H inicial.' },
    { cat: 'h', level: 3, q: 'Ayer ________ todo el trabajo en equipo sin discutir ni perder tiempo.', o: ['hicimos', 'icimos'], a: 'hicimos', desc: 'Todas las formas del verbo hacer se escriben con H.' },
    { cat: 'h', level: 3, q: 'Cuando llegamos al museo todavía no ________ abierto las salas principales.', o: ['habían', 'abían'], a: 'habían', desc: 'Todas las formas del verbo haber se escriben con H (había, habían) y B.' },
    { cat: 'h', level: 3, q: 'La ________ es una cualidad maravillosa para convivir en armonía.', o: ['humildad', 'umildad'], a: 'humildad', desc: 'Humildad empieza por hum- seguido de vocal y se escribe con H.' },
    { cat: 'h', level: 3, q: 'El ladrón tuvo que ________ el nudo de la cuerda con mucho cuidado.', o: ['deshacer', 'desacer'], a: 'deshacer', desc: 'Deshacer es un verbo derivado de hacer, así que conserva la H.' },

    // =========================================================================
    // 4. LL / Y (27 preguntas: 9 nivel 1, 9 nivel 2, 9 nivel 3)
    // =========================================================================
    { cat: 'lly', level: 1, q: 'Guardó la ________ del portal dentro del bolsillo de la mochila.', o: ['llave', 'yave'], a: 'llave', desc: 'Llave se escribe con LL inicial.' },
    { cat: 'lly', level: 1, q: 'La ________ de verano refrescó los campos secos tras semanas de calor.', o: ['lluvia', 'yuvia'], a: 'lluvia', desc: 'Lluvia y llover se escriben con LL.' },
    { cat: 'lly', level: 1, q: 'Construyeron un enorme ________ de arena cerca de la orilla.', o: ['castillo', 'castiyo'], a: 'castillo', desc: 'Las palabras terminadas en -illo e -illa siempre se escriben con LL.' },
    { cat: 'lly', level: 1, q: 'En el cielo despejado brillaba una ________ más que todas las demás.', o: ['estrella', 'estreya'], a: 'estrella', desc: 'Estrella y sus derivados se escriben con LL.' },
    { cat: 'lly', level: 1, q: 'Este problema parece difícil al principio, pero en realidad es muy ________.', o: ['sencillo', 'senciyo'], a: 'sencillo', desc: 'Los diminutivos y palabras terminadas en -illo/-illa llevan LL.' },
    { cat: 'lly', level: 1, q: 'Ayer mi hermano ________ dos capítulos seguidos de su novela de aventuras.', o: ['leyó', 'lelló'], a: 'leyó', desc: 'Los verbos que no tienen LL ni Y en infinitivo (leer) usan Y en estas formas (leyó, leyeron).' },
    { cat: 'lly', level: 1, q: 'En el desayuno tomó un ________ natural con trozos de plátano.', o: ['yogur', 'llogur'], a: 'yogur', desc: 'Yogur se escribe con Y inicial.' },
    { cat: 'lly', level: 1, q: 'De repente se ________ un ruido extraño detrás de los arbustos.', o: ['oyó', 'olló'], a: 'oyó', desc: 'Del verbo oír: las formas oyó, oyeron se escriben con Y.' },
    { cat: 'lly', level: 1, q: 'Cruzaron la ________ por el paso de peatones mirando a ambos lados.', o: ['calle', 'caye'], a: 'calle', desc: 'Calle y callejón se escriben con LL.' },

    { cat: 'lly', level: 2, q: 'El equipo de ingeniería ________ un puente colgante sobre el río.', o: ['construyó', 'construlló'], a: 'construyó', desc: 'Los verbos terminados en -uir (construir) se conjugan con Y (construyó, construyeron).' },
    { cat: 'lly', level: 2, q: 'El grupo presentó un ________ sobre energías limpias en la feria científica.', o: ['proyecto', 'prollecto'], a: 'proyecto', desc: 'Las palabras que contienen la sílaba yec (proyecto, trayecto, inyectar) llevan Y.' },
    { cat: 'lly', level: 2, q: 'El ________ en autobús desde el colegio hasta el planetario duró veinte minutos.', o: ['trayecto', 'trallecto'], a: 'trayecto', desc: 'Trayecto lleva la sílaba -yec-, que siempre se escribe con Y.' },
    { cat: 'lly', level: 2, q: 'Se cayó patinando y se dio un golpe leve en la ________ derecha.', o: ['rodilla', 'rodiya'], a: 'rodilla', desc: 'Las palabras terminadas en -illa siempre llevan LL.' },
    { cat: 'lly', level: 2, q: 'Antes de comer nos tomamos un ________ con fruta fresca y tostadas.', o: ['desayuno', 'desalluno'], a: 'desayuno', desc: 'Desayuno y desayunar se escriben con Y.' },
    { cat: 'lly', level: 2, q: 'El gato empezó a ________ suavemente pidiendo su ración de comida.', o: ['maullar', 'mayar'], a: 'maullar', desc: 'Los verbos terminados en -ullar (maullar, aullar) se escriben con LL.' },
    { cat: 'lly', level: 2, q: 'El ________ general de la obra de teatro salió mejor de lo esperado.', o: ['ensayo', 'ensallo'], a: 'ensayo', desc: 'Ensayo y ensayar se escriben con Y.' },
    { cat: 'lly', level: 2, q: 'El ciervo ________ velozmente entre los pinos cuando escuchó el trueno.', o: ['huyó', 'hulló'], a: 'huyó', desc: 'Huyó viene de huir y se escribe con Y (huyó, huyeron).' },
    { cat: 'lly', level: 2, q: 'Se puso muy colorada de la ________ al recibir el premio ante todo el colegio.', o: ['mejilla', 'mejiya'], a: 'mejilla', desc: 'Mejilla termina en -illa y se escribe con LL.' },

    { cat: 'lly', level: 3, q: 'Aquella lectura ________ muchísimo en su decisión de estudiar astronomía.', o: ['influyó', 'influlló'], a: 'influyó', desc: 'Influir termina en -uir, por lo que sus formas pasadas llevan Y (influyó, influyeron).' },
    { cat: 'lly', level: 3, q: 'Los nadadores decidieron ________ de cabeza en la piscina olímpica.', o: ['zambullirse', 'zambuyirse'], a: 'zambullirse', desc: 'Los verbos terminados en -ullir (zambullir, engullir) se escriben con LL.' },
    { cat: 'lly', level: 3, q: 'Las palabras que contienen la sílaba ________, como inyección, siempre van con Y.', o: ['yec', 'llec'], a: 'yec', desc: 'Siempre se escribe Y en la sílaba -yec- (proyectar, inyectar, trayecto).' },
    { cat: 'lly', level: 3, q: 'Sintió un enorme ________ al ver su dibujo expuesto en la biblioteca municipal.', o: ['orgullo', 'orguyo'], a: 'orgullo', desc: 'Las palabras terminadas en -ullo/-ulla (orgullo, murmullo, patrulla) suelen llevar LL.' },
    { cat: 'lly', level: 3, q: 'El fontanero tuvo que ________ la grieta de la pared antes de pintarla.', o: ['sellar', 'seyar'], a: 'sellar', desc: 'Los verbos terminados en -ellar (sellar, estrellar) se escriben con LL.' },
    { cat: 'lly', level: 3, q: 'Las familias de palabras que empiezan por ________ suelen escribirse con LL.', o: ['lluv-', 'yuv-'], a: 'lluv-', desc: 'Lluvia, lluvioso, llovizna se escriben siempre con LL.' },
    { cat: 'lly', level: 3, q: 'Después de la charla, el ponente ________ una frase célebre para despedirse.', o: ['incluyó', 'inclulló'], a: 'incluyó', desc: 'Incluir termina en -uir y forma el pasado con Y (incluyó, incluyeron).' },
    { cat: 'lly', level: 3, q: 'Caminaba despacio mirando el ________ para no tropezar con las raíces.', o: ['arroyo', 'arrollo'], a: 'arroyo', desc: 'Arroyo (corriente de agua) se escribe con Y; arrollo viene de arrollar.' },
    { cat: 'lly', level: 3, q: 'El médico explicó que había que ________ la vacuna en el brazo izquierdo.', o: ['inyectar', 'inllectar'], a: 'inyectar', desc: 'Inyectar contiene la sílaba -yec- y se escribe con Y.' },

    // =========================================================================
    // 5. C / Z / S / X (27 preguntas: 9 nivel 1, 9 nivel 2, 9 nivel 3)
    // =========================================================================
    { cat: 'czsx', level: 1, q: 'El desayuno incluía tostadas, fruta fresca y ________.', o: ['nueces', 'nuezes'], a: 'nueces', desc: 'El plural de las palabras terminadas en Z cambia la Z por C antes de -es (nuez → nueces).' },
    { cat: 'czsx', level: 1, q: 'Guardó todos sus ________ de colores dentro del estuche nuevo.', o: ['lápices', 'lápizes'], a: 'lápices', desc: 'Lápiz termina en Z, así que su plural es lápices (con C y tilde).' },
    { cat: 'czsx', level: 1, q: 'En el acuario pudimos observar ________ tropicales de colores brillantes.', o: ['peces', 'pezes'], a: 'peces', desc: 'El plural de pez es peces, cambiando la Z por C.' },
    { cat: 'czsx', level: 1, q: 'Al caer la tarde se encendieron todas las ________ de la avenida.', o: ['luces', 'luzes'], a: 'luces', desc: 'Luz cambia la Z por C en el plural: luces.' },
    { cat: 'czsx', level: 1, q: 'Los alumnos cantaron una ________ tradicional en el festival de primavera.', o: ['canción', 'cansión'], a: 'canción', desc: 'Canción se escribe con C (como canción/cantor).' },
    { cat: 'czsx', level: 1, q: 'Toda la clase prestó mucha ________ durante el experimento de química.', o: ['atención', 'atensión'], a: 'atención', desc: 'Se escriben con -ción las palabras derivadas de otras acabadas en -to/-tor (atento → atención).' },
    { cat: 'czsx', level: 1, q: 'Preparamos los ________ para celebrar el carnaval en el colegio.', o: ['disfraces', 'disfrazes'], a: 'disfraces', desc: 'Disfraz termina en Z, por lo que su plural es disfraces con C.' },
    { cat: 'czsx', level: 1, q: 'Todos estaban muy ________ por haber terminado el proyecto a tiempo.', o: ['felices', 'felizes'], a: 'felices', desc: 'Feliz cambia la Z por C al formar el plural: felices.' },
    { cat: 'czsx', level: 1, q: 'En el parque natural vimos dos ________ corriendo a toda velocidad.', o: ['avestruces', 'avestruzes'], a: 'avestruces', desc: 'Avestruz termina en Z; su plural se escribe con C: avestruces.' },

    { cat: 'czsx', level: 2, q: 'Las ________ profundas del roble absorben agua del subsuelo.', o: ['raíces', 'raízes'], a: 'raíces', desc: 'Raíz → raíces: cambia Z por C y mantiene la tilde del hiato.' },
    { cat: 'czsx', level: 2, q: 'Tomaron la ________ de ir caminando en lugar de coger el autobús.', o: ['decisión', 'decición'], a: 'decisión', desc: 'Se escriben con -sión las palabras afines a otras terminadas en -so/-sor/-sivo (decisivo → decisión).' },
    { cat: 'czsx', level: 2, q: 'La ________ de matemáticas con dos cifras en el divisor nos salió perfecta.', o: ['división', 'divición'], a: 'división', desc: 'División viene de divisor (en -sor), por eso termina en -sión.' },
    { cat: 'czsx', level: 2, q: 'La guía turística tuvo que ________ el funcionamiento del reloj solar.', o: ['explicar', 'esplicar'], a: 'explicar', desc: 'Las palabras que empiezan por ex- seguido del grupo pl- (explicar, explorar) se escriben con X.' },
    { cat: 'czsx', level: 2, q: 'El jueves iremos de ________ al museo de ciencias naturales.', o: ['excursión', 'escursión'], a: 'excursión', desc: 'Excursión empieza por ex- y termina en -sión.' },
    { cat: 'czsx', level: 2, q: 'Las ________ de la obra teatral saludaron al público entre aplausos.', o: ['actrices', 'actrizes'], a: 'actrices', desc: 'Actriz termina en Z, así que su plural es actrices con C.' },
    { cat: 'czsx', level: 2, q: 'En el teatro municipal montaron un ________ lleno de luces y decorados.', o: ['escenario', 'exenario'], a: 'escenario', desc: 'Escenario empieza por es- seguido de C, sin X.' },
    { cat: 'czsx', level: 2, q: 'Los científicos quisieron ________ una cueva subterránea recién descubierta.', o: ['explorar', 'esplorar'], a: 'explorar', desc: 'Antes del grupo pl- se escribe ex- con X (explorar, explosión).' },
    { cat: 'czsx', level: 2, q: 'Vimos un documental en la ________ sobre la vida en los arrecifes.', o: ['televisión', 'televición'], a: 'televisión', desc: 'Televisión lleva S (de televisor / visión).' },

    { cat: 'czsx', level: 3, q: 'Todo el grupo acudió a la ________ de pintura en el centro cultural.', o: ['exposición', 'esposición'], a: 'exposición', desc: 'Exposición lleva ex- inicial y termina en -ción.' },
    { cat: 'czsx', level: 3, q: 'El ________ de física demostró cómo se propaga el sonido en el agua.', o: ['experimento', 'esperimento'], a: 'experimento', desc: 'Experimento empieza por ex- (junto con experiencia, experto).' },
    { cat: 'czsx', level: 3, q: 'Fue una ________ muy curiosa encontrar un fósil tan cerca de la superficie.', o: ['excepción', 'escepción'], a: 'excepción', desc: 'Excepción se escribe con X seguida de C y termina en -ción.' },
    { cat: 'czsx', level: 3, q: 'El libro incluía una ________ a todo color del sistema solar.', o: ['ilustración', 'ilustrasión'], a: 'ilustración', desc: 'De ilustrador/ilustrativo → ilustración, terminado en -ción.' },
    { cat: 'czsx', level: 3, q: 'Aquella ________ controlada de gas infló el globo en cuestión de segundos.', o: ['explosión', 'esploción'], a: 'explosión', desc: 'Explosión lleva ex- delante de pl- y termina en -sión (de explosivo).' },
    { cat: 'czsx', level: 3, q: 'Encontraron un objeto ________ enterrado junto a la muralla romana.', o: ['extraño', 'estraño'], a: 'extraño', desc: 'El prefijo extra- (fuera de) se escribe siempre con X.' },
    { cat: 'czsx', level: 3, q: 'Subimos por la ________ de caracol hasta lo más alto del faro.', o: ['escalera', 'excalera'], a: 'escalera', desc: 'Escalera se escribe con S (no con X).' },
    { cat: 'czsx', level: 3, q: 'El texto estaba tan bien explicado que facilitó la ________ de todo el grupo.', o: ['comprensión', 'comprencion'], a: 'comprensión', desc: 'Comprensión viene de comprensivo/comprensor, por lo que termina en -sión.' },
    { cat: 'czsx', level: 3, q: 'La ________ del puente antiguo requiere planos muy detallados.', o: ['reconstrucción', 'reconstrucsión'], a: 'reconstrucción', desc: 'Las palabras afines a constructor/constructivo llevan -cción (doble C).' },

    // =========================================================================
    // 6. M antes de P/B y R/RR (27 preguntas: 9 nivel 1, 9 nivel 2, 9 nivel 3)
    // =========================================================================
    { cat: 'mr', level: 1, q: 'Los agricultores sembraron trigo en los ________ cercanos al río.', o: ['campos', 'canpos'], a: 'campos', desc: 'Antes de P y B siempre se escribe M, nunca N.' },
    { cat: 'mr', level: 1, q: 'Mi ________ de pupitre me dejó un compás para trazar circunferencias.', o: ['compañero', 'conpañero'], a: 'compañero', desc: 'Antes de P siempre se escribe M (compañero, compartir).' },
    { cat: 'mr', level: 1, q: 'En ________ celebramos una fiesta sorpresa con música y juegos.', o: ['cumpleaños', 'cunpleaños'], a: 'cumpleaños', desc: 'Antes de P se escribe siempre M.' },
    { cat: 'mr', level: 1, q: 'El ________ rescató al gatito que se había subido a la rama más alta.', o: ['bombero', 'bonbero'], a: 'bombero', desc: 'Antes de B siempre se escribe M, nunca N.' },
    { cat: 'mr', level: 1, q: 'Nos sentamos a la ________ del gran nogal para merendar.', o: ['sombra', 'sonbra'], a: 'sombra', desc: 'Antes de B siempre va M (sombra, sombrero).' },
    { cat: 'mr', level: 1, q: 'Además de estudiar lengua, ________ practicamos cálculo mental.', o: ['también', 'tanbién'], a: 'también', desc: 'También lleva M antes de B y tilde por ser aguda terminada en N.' },
    { cat: 'mr', level: 1, q: 'No tuvimos ________ suficiente para terminar el puzle de mil piezas.', o: ['tiempo', 'tienpo'], a: 'tiempo', desc: 'Antes de P siempre se escribe M (tiempo, temprano).' },
    { cat: 'mr', level: 1, q: 'En la banda del colegio aprendió a tocar la ________ con mucha soltura.', o: ['trompeta', 'tronpeta'], a: 'trompeta', desc: 'Antes de P va siempre M.' },
    { cat: 'mr', level: 1, q: 'La ________ del salón era muy suave y tenía dibujos geométricos.', o: ['alfombra', 'alfonbra'], a: 'alfombra', desc: 'Antes de B siempre se escribe M.' },

    { cat: 'mr', level: 2, q: 'En primavera vamos a ________ semillas de girasol en macetas grandes.', o: ['sembrar', 'senbrar'], a: 'sembrar', desc: 'Antes de B siempre se escribe M.' },
    { cat: 'mr', level: 2, q: 'Hubo que ________ las pilas de la linterna antes de salir de acampada.', o: ['cambiar', 'canbiar'], a: 'cambiar', desc: 'Antes de B siempre se escribe M.' },
    { cat: 'mr', level: 2, q: 'El sábado tendremos que ________ la postal a nuestros primos de Bilbao.', o: ['enviar', 'emviar'], a: 'enviar', desc: 'Antes de V siempre se escribe N, nunca M.' },
    { cat: 'mr', level: 2, q: 'El equipo decidió ________ una máquina sencilla con poleas y palancas.', o: ['inventar', 'imventar'], a: 'inventar', desc: 'Antes de V siempre se escribe N (inventar, invitar).' },
    { cat: 'mr', level: 2, q: 'Es fundamental aprender a ________ con respeto dentro del aula.', o: ['convivir', 'comvivir'], a: 'convivir', desc: 'Antes de V siempre va N (convivir, conversar).' },
    { cat: 'mr', level: 2, q: 'Los niños corrieron ________ de la fuente jugando al pilla-pilla.', o: ['alrededor', 'alrrededor'], a: 'alrededor', desc: 'Después de L, N y S la R suena fuerte pero se escribe una sola R (alrededor).' },
    { cat: 'mr', level: 2, q: 'Conviene ________ las ideas principales del texto antes de resumirlo.', o: ['subrayar', 'subrrayar'], a: 'subrayar', desc: 'Después del prefijo sub- se escribe una sola R aunque suene fuerte (subrayar).' },
    { cat: 'mr', level: 2, q: 'Al ver la foto divertida no pudimos evitar ________ todos a la vez.', o: ['sonreír', 'sonrreír'], a: 'sonreír', desc: 'Después de N se escribe una sola R (sonreír, enredo).' },
    { cat: 'mr', level: 2, q: 'La nueva ________ conecta los dos pueblos evitando las curvas peligrosas.', o: ['carretera', 'caretera'], a: 'carretera', desc: 'Entre vocales, el sonido fuerte de R se escribe con doble R (RR).' },

    { cat: 'mr', level: 3, q: 'El ________ tardó menos de dos horas en llegar desde Madrid hasta Valencia.', o: ['ferrocarril', 'ferocaril'], a: 'ferrocarril', desc: 'Entre vocales el sonido fuerte se escribe siempre RR (ferro-carril).' },
    { cat: 'mr', level: 3, q: 'Leer buenos libros ayuda a ________ nuestro vocabulario cada día.', o: ['enriquecer', 'enrriquecer'], a: 'enriquecer', desc: 'Después de N solo se escribe una R aunque suene fuerte (enriquecer).' },
    { cat: 'mr', level: 3, q: 'Al principio costó ________ al nuevo horario, pero pronto cogimos el ritmo.', o: ['acostumbrarse', 'acostunbrarse'], a: 'acostumbrarse', desc: 'Antes de B siempre se escribe M.' },
    { cat: 'mr', level: 3, q: 'El hilo de la cometa se llegó a ________ entre las ramas del pino.', o: ['enredar', 'enrredar'], a: 'enredar', desc: 'Tras la letra N se escribe una sola R, nunca RR.' },
    { cat: 'mr', level: 3, q: 'Un comerciante ________ devolvió la cartera perdida a su dueño.', o: ['honrado', 'honrrado'], a: 'honrado', desc: 'Después de N siempre va una sola R (honrado).' },
    { cat: 'mr', level: 3, q: 'Nos sentamos a ________ tranquilamente sobre el libro que habíamos leído.', o: ['conversar', 'comversar'], a: 'conversar', desc: 'Antes de V siempre se escribe N (conversar, convenir).' },
    { cat: 'mr', level: 3, q: 'La serpiente empezó a ________ alrededor del tronco cálido.', o: ['enroscarse', 'enrroscarse'], a: 'enroscarse', desc: 'Después de N nunca se escribe doble R.' },
    { cat: 'mr', level: 3, q: 'Los músicos debían ________ el escenario antes de que saliera el coro.', o: ['ambientar', 'anbientar'], a: 'ambientar', desc: 'Antes de B siempre se escribe M.' },
    { cat: 'mr', level: 3, q: 'El sonido fuerte de R se escribe con RR únicamente cuando va ________.', o: ['entre vocales', 'después de N'], a: 'entre vocales', desc: 'La doble R (RR) solo se usa entre dos vocales (perro, carro).' },

    // =========================================================================
    // 7. TILDES E HIATOS (27 preguntas: 9 nivel 1, 9 nivel 2, 9 nivel 3)
    // =========================================================================
    { cat: 'tildes', level: 1, q: 'Las palabras esdrújulas ________ llevan tilde en su sílaba tónica.', o: ['siempre', 'nunca'], a: 'siempre', desc: 'Todas las palabras esdrújulas y sobresdrújulas llevan tilde siempre.' },
    { cat: 'tildes', level: 1, q: 'La palabra «música» lleva tilde porque es ________.', o: ['esdrújula', 'llana', 'aguda'], a: 'esdrújula', desc: 'Mú-si-ca tiene el golpe de voz en la antepenúltima sílaba, por eso es esdrújula.' },
    { cat: 'tildes', level: 1, q: 'La palabra «balón» lleva tilde porque es aguda y termina en ________.', o: ['N', 'S', 'consonante distinta de N o S'], a: 'N', desc: 'Las palabras agudas llevan tilde cuando terminan en N, S o vocal.' },
    { cat: 'tildes', level: 1, q: 'La palabra «árbol» lleva tilde porque es llana y no termina en N, S ni ________.', o: ['vocal', 'consonante'], a: 'vocal', desc: 'Las palabras llanas llevan tilde cuando NO terminan en N, S ni vocal.' },
    { cat: 'tildes', level: 1, q: 'En la clase de ________ preparamos un proyecto sobre los sentidos.', o: ['música', 'musica'], a: 'música', desc: 'Es esdrújula (mú-si-ca), así que lleva tilde siempre.' },
    { cat: 'tildes', level: 1, q: 'Ayer me ________ un bocadillo de queso después del partido.', o: ['comí', 'comi'], a: 'comí', desc: 'Comí es aguda terminada en vocal, por eso lleva tilde.' },
    { cat: 'tildes', level: 1, q: 'Para orientarse en el bosque utilizaron una ________ magnética.', o: ['brújula', 'brujula'], a: 'brújula', desc: 'Brújula es esdrújula (brú-ju-la) y siempre lleva tilde.' },
    { cat: 'tildes', level: 1, q: 'Un ________ amarillo se posó en la ventana durante la mañana.', o: ['pájaro', 'pajaro'], a: 'pájaro', desc: 'Pájaro es esdrújula (pá-ja-ro) y lleva tilde.' },
    { cat: 'tildes', level: 1, q: 'Dibujamos circunferencias perfectas utilizando el ________ escolar.', o: ['compás', 'compas'], a: 'compás', desc: 'Compás es aguda terminada en S, así que lleva tilde.' },

    { cat: 'tildes', level: 2, q: 'Mi madre me regaló un ________ nuevo para guardar las fotografías.', o: ['álbum', 'album'], a: 'álbum', desc: 'Álbum es llana terminada en M (distinta de N, S o vocal), por lo que lleva tilde.' },
    { cat: 'tildes', level: 2, q: 'El ________ del jardín estaba recién cortado y olía muy bien.', o: ['césped', 'cesped'], a: 'césped', desc: 'Césped es llana terminada en D, por eso lleva tilde.' },
    { cat: 'tildes', level: 2, q: 'El ________ Pacífico es el más extenso de todo el planeta Tierra.', o: ['océano', 'oceano'], a: 'océano', desc: 'O-cé-a-no es esdrújula (hiato entre E y A) y lleva tilde.' },
    { cat: 'tildes', level: 2, q: 'El ________ es un mamífero capaz de volar utilizando la ecolocalización.', o: ['murciélago', 'murcielago'], a: 'murciélago', desc: 'Mur-cié-la-go es esdrújula y lleva tilde sobre la É.' },
    { cat: 'tildes', level: 2, q: 'Para trazar la línea recta pidió prestado un ________ bien afilado.', o: ['lápiz', 'lapiz'], a: 'lápiz', desc: 'Lápiz es llana terminada en Z (distinta de N, S o vocal), así que lleva tilde.' },
    { cat: 'tildes', level: 2, q: 'En verano nos encanta tomarnos una bebida fría al bajar del ________.', o: ['autobús', 'autobus'], a: 'autobús', desc: 'Autobús es aguda terminada en S y lleva tilde.' },
    { cat: 'tildes', level: 2, q: 'Las ________ ayudan a entrenar el razonamiento lógico cada día.', o: ['matemáticas', 'matematicas'], a: 'matemáticas', desc: 'Ma-te-má-ti-cas es esdrújula y lleva tilde siempre.' },
    { cat: 'tildes', level: 2, q: 'El ejercicio resultó más ________ de lo que habíamos imaginado.', o: ['fácil', 'facil'], a: 'fácil', desc: 'Fácil es llana terminada en L, por eso lleva tilde.' },
    { cat: 'tildes', level: 2, q: 'Nos pusimos un jersey grueso porque hacía mucho ________ en la montaña.', o: ['frío', 'frio'], a: 'frío', desc: 'Frí-o forma un hiato de vocal cerrada tónica (í) + vocal abierta (o): siempre lleva tilde.' },

    { cat: 'tildes', level: 3, q: 'España es un ________ situado en el suroeste del continente europeo.', o: ['país', 'pais'], a: 'país', desc: 'Pa-ís lleva tilde en la í porque rompe el diptongo (hiato de vocal abierta + cerrada tónica).' },
    { cat: 'tildes', level: 3, q: 'Guardaron los disfraces antiguos en un ________ de madera en el desván.', o: ['baúl', 'baul'], a: 'baúl', desc: 'Ba-úl forma un hiato (a-ú) y siempre lleva tilde en la vocal cerrada tónica aunque acabe en L.' },
    { cat: 'tildes', level: 3, q: 'La ________ cuadrada de 81 es igual a 9.', o: ['raíz', 'raiz'], a: 'raíz', desc: 'Ra-íz forma hiato con vocal cerrada tónica (í) y lleva tilde.' },
    { cat: 'tildes', level: 3, q: 'Los aztecas cultivaban ________ y cacao hace muchos siglos.', o: ['maíz', 'maiz'], a: 'maíz', desc: 'Ma-íz lleva tilde en la í por ser un hiato con vocal cerrada tónica.' },
    { cat: 'tildes', level: 3, q: 'Aquel personaje tenía un ________ muy alegre y amigable con todos.', o: ['carácter', 'caracter'], a: 'carácter', desc: 'Ca-rác-ter es llana terminada en R, así que lleva tilde (en plural pasa a caracteres).' },
    { cat: 'tildes', level: 3, q: 'El escultor talló una figura brillante en un bloque de ________ blanco.', o: ['mármol', 'marmol'], a: 'mármol', desc: 'Mármol es llana terminada en L y lleva tilde.' },
    { cat: 'tildes', level: 3, q: 'El ________ se usa en pequeñas cantidades para endulzar algunos postres.', o: ['azúcar', 'azucar'], a: 'azúcar', desc: 'Azúcar es llana terminada en R, por lo que lleva tilde.' },
    { cat: 'tildes', level: 3, q: 'El ________ del volcán expulsó una espesa columna de ceniza gris.', o: ['cráter', 'crater'], a: 'cráter', desc: 'Cráter es llana terminada en R (distinta de N, S o vocal) y lleva tilde.' },
    { cat: 'tildes', level: 3, q: 'Al observar el cielo nocturno vimos pasar un satélite a gran ________.', o: ['altitud', 'altitúd'], a: 'altitud', desc: 'Altitud es aguda terminada en D (no en N, S ni vocal), por lo que NO lleva tilde.' },

    // =========================================================================
    // 8. HOMÓFONOS Y TILDE DIACRÍTICA (27 preguntas: 9 nivel 1, 9 nivel 2, 9 nivel 3)
    // =========================================================================
    { cat: 'homofonos', level: 1, q: 'Ayer ________ un examen de Ciencias Naturales muy interesante.', o: ['tuvo', 'tubo'], a: 'tuvo', desc: '«Tuvo» es del verbo tener. «Tubo» es una pieza cilíndrica hueca.' },
    { cat: 'homofonos', level: 1, q: 'Por favor, ve ________ si ya ha llegado el autobús del colegio.', o: ['a ver', 'haber'], a: 'a ver', desc: '«A ver» sirve para mirar o comprobar algo. «Haber» es un verbo.' },
    { cat: 'homofonos', level: 1, q: 'En la biblioteca ________ cientos de libros de aventuras y ciencia.', o: ['hay', 'ahí', 'ay'], a: 'hay', desc: '«Hay» es del verbo haber (existencia). «Ahí» indica lugar. «Ay» es exclamación.' },
    { cat: 'homofonos', level: 1, q: '¡________! Me he dado un golpe en el codo con la esquina de la mesa.', o: ['Ay', 'Ahí', 'Hay'], a: 'Ay', desc: '«Ay» es una interjección que expresa dolor o sorpresa.' },
    { cat: 'homofonos', level: 1, q: 'Tu estuche está ________, justo encima de la estantería azul.', o: ['ahí', 'hay', 'ay'], a: 'ahí', desc: '«Ahí» es el adverbio que señala ese lugar.' },
    { cat: 'homofonos', level: 1, q: '¡________! Qué alegría verte de nuevo después de las vacaciones.', o: ['Hola', 'Ola'], a: 'Hola', desc: '«Hola» es el saludo (con H). «Ola» es la onda de agua en el mar.' },
    { cat: 'homofonos', level: 1, q: 'Caminamos juntos ________ la entrada principal del museo.', o: ['hasta', 'asta'], a: 'hasta', desc: '«Hasta» es la preposición de límite o destino. «Asta» es un mástil o cuerno.' },
    { cat: 'homofonos', level: 1, q: '¿Qué ________ es? Creo que ya va tocando recoger la mesa.', o: ['hora', 'ora'], a: 'hora', desc: '«Hora» (con H) indica el tiempo. «Ora» viene del verbo orar.' },
    { cat: 'homofonos', level: 1, q: '¿________ siempre traes el almuerzo en esa fiambrera verde?', o: ['Tú', 'Tu'], a: 'Tú', desc: '«Tú» lleva tilde cuando es pronombre personal (se refiere a la persona). «Tu» es posesivo.' },

    { cat: 'homofonos', level: 2, q: 'Ya hemos ________ todos los ejercicios de fracciones del cuaderno.', o: ['hecho', 'echo'], a: 'hecho', desc: '«Hecho» (con H) viene de hacer. «Echo» (sin H) viene del verbo echar.' },
    { cat: 'homofonos', level: 2, q: 'Siempre ________ las cáscaras de fruta en el cubo de compostaje.', o: ['echo', 'hecho'], a: 'echo', desc: '«Echo» (sin H) es del verbo echar o depositar.' },
    { cat: 'homofonos', level: 2, q: 'El perro saltó la ________ de madera para perseguir la pelota.', o: ['valla', 'vaya'], a: 'valla', desc: '«Valla» (con LL) es un cercado. «Vaya» (con Y) es del verbo ir.' },
    { cat: 'homofonos', level: 2, q: 'Espero que te ________ muy bien en la competición de natación.', o: ['vaya', 'valla'], a: 'vaya', desc: '«Vaya» (con Y) es una forma del verbo ir.' },
    { cat: 'homofonos', level: 2, q: 'El vaso se ________ de la bandeja, pero por suerte no se rompió.', o: ['cayó', 'calló'], a: 'cayó', desc: '«Cayó» (con Y) viene del verbo caer. «Calló» (con LL) viene de callar.' },
    { cat: 'homofonos', level: 2, q: 'Toda la sala se ________ en cuanto empezó a sonar el violín.', o: ['calló', 'cayó'], a: 'calló', desc: '«Calló» (con LL) significa guardar silencio, del verbo callar.' },
    { cat: 'homofonos', level: 2, q: '________ es el compañero que mejor explica los problemas de geometría.', o: ['Él', 'El'], a: 'Él', desc: '«Él» lleva tilde cuando es pronombre personal; «el» sin tilde es artículo.' },
    { cat: 'homofonos', level: 2, q: 'A ________ me gusta muchísimo leer novelas de misterio antes de dormir.', o: ['mí', 'mi'], a: 'mí', desc: '«Mí» lleva tilde cuando es pronombre personal. «Mi» sin tilde es posesivo o nota musical.' },
    { cat: 'homofonos', level: 2, q: 'Todavía no ________ si mañana llevaremos chubasquero a la excursión.', o: ['sé', 'se'], a: 'sé', desc: '«Sé» lleva tilde cuando viene del verbo saber o ser.' },

    { cat: 'homofonos', level: 3, q: '¿________ el cielo se ve de color azul durante las horas de sol?', o: ['Por qué', 'Porque'], a: 'Por qué', desc: '«Por qué» (separado y con tilde) se usa para hacer preguntas. «Porque» responde.' },
    { cat: 'homofonos', level: 3, q: 'Llevamos linternas ________ íbamos a explorar una cueva muy oscura.', o: ['porque', 'por qué'], a: 'porque', desc: '«Porque» (junto y sin tilde) introduce una explicación o causa.' },
    { cat: 'homofonos', level: 3, q: 'No fue un meteorito, ________ un satélite iluminado por el sol.', o: ['sino', 'si no'], a: 'sino', desc: '«Sino» (junto) contrapone dos ideas. «Si no» (separado) expresa condición negativa.' },
    { cat: 'homofonos', level: 3, q: 'Saldremos al jardín a jugar ________ empieza a llover antes de las cinco.', o: ['si no', 'sino'], a: 'si no', desc: '«Si no» (separado) equivale a «en caso de que no».' },
    { cat: 'homofonos', level: 3, q: 'Cuanto ________ practiques la lectura comprensiva, más rápido entenderás el texto.', o: ['más', 'mas'], a: 'más', desc: '«Más» con tilde indica cantidad o suma. «Mas» sin tilde equivale a «pero».' },
    { cat: 'homofonos', level: 3, q: 'En aquel lugar ________ un paisaje de montañas nevadas impresionante.', o: ['había', 'abía'], a: 'había', desc: 'Había es del verbo haber (siempre con H y B).' },
    { cat: 'homofonos', level: 3, q: 'El artista decidió ________ el queso antes de meter la pizza al horno.', o: ['rallar', 'rayar'], a: 'rallar', desc: '«Rallar» (con LL) es desmenuzar con el rallador. «Rayar» (con Y) es hacer rayas.' },
    { cat: 'homofonos', level: 3, q: 'El paisaje desde el mirador era tan ________ que hicimos varias fotos.', o: ['bello', 'vello'], a: 'bello', desc: '«Bello» (con B) significa hermoso. «Vello» (con V) es pelo corto y suave.' },
    { cat: 'homofonos', level: 3, q: 'Por favor, cuando ________ su permiso el monitor, comenzamos el recorrido.', o: ['dé', 'de'], a: 'dé', desc: '«Dé» lleva tilde cuando es del verbo dar; «de» sin tilde es preposición.' },
  ];

  window.ORTOGRAFIA_DB = RAW.map((item, idx) => ({
    id: `ort_${idx + 1}`,
    ...item,
  }));
})();
