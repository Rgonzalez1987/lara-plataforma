Adv.register(41, {
  stations: [
    {
      title: 'Sinónimos, antónimos, polisemia y homonimia',
      intro: [
        {
          i: '🔄',
          h: 'Sinónimos y antónimos',
          p: '• <b>Sinónimos</b>: palabras con significado igual o muy parecido. Los <b>totales</b> coinciden en cualquier frase (<i>empezar / comenzar</i>); los <b>contextuales</b> solo encajan en ciertos usos (<i>pesado</i> = «denso» o «aburrido»).<br>• <b>Antónimos</b>: significados opuestos. Pueden ser <b>léxicos</b>, con raíces distintas (<i>alegre / triste</i>), o formados <b>con prefijos</b> como <i>in-, im-, i-, des-, a-, anti-</i> (<i>justo / injusto</i>, <i>hacer / deshacer</i>).'
        },
        {
          i: '📚',
          h: 'Palabras monosémicas y polisémicas',
          p: '• <b>Monosémicas</b>: tienen un <b>único significado</b> exacto, como muchos términos científicos o técnicos (<i>termómetro, fotosíntesis, oxígeno</i>).<br>• <b>Polisémicas</b>: una misma palabra, con un solo origen, posee <b>varios significados relacionados</b> entre sí. En el diccionario aparecen en una única entrada con acepciones numeradas (<i>hoja</i> de árbol, de papel o de cuchillo; <i>sierra</i> herramienta o cordillera).'
        },
        {
          i: '⚖️',
          h: 'Homonimia: homófonas y homógrafas',
          p: 'Las palabras <b>homónimas</b> se pronuncian igual, pero tienen significados y orígenes distintos.<br>• <b>Homófonas</b>: suenan igual, pero <b>se escriben distinto</b> (<i>vaca / baca</i>, <i>hola / ola</i>, <i>echo / hecho</i>, <i>tubo / tuvo</i>).<br>• <b>Homógrafas</b>: suenan y <b>se escriben exactamente igual</b> (<i>vino</i> bebida y <i>vino</i> de <i>venir</i>; <i>llama</i> animal y <i>llama</i> de fuego; <i>sal</i> de cocina y <i>sal</i> de <i>salir</i>).'
        }
      ],
      ex: [
        {
          t: 'choice',
          q: 'En la oración <i>«El día se nos hizo muy <b>pesado</b> esperando en el andén»</i>, ¿qué sinónimo contextual sustituye mejor a «pesado»?',
          o: ['aburrido o largo', 'macizo o de plomo', 'ligero o breve'],
          a: 0,
          why: '«Pesado» cambia de sentido según el contexto: en esta frase equivale a «largo o aburrido». «Macizo» solo valdría si habláramos del peso físico de un objeto.'
        },
        {
          t: 'tf',
          q: '«Empezar» y «comenzar» son sinónimos totales porque expresan el mismo significado y pueden intercambiarse en casi cualquier oración.',
          a: true,
          why: 'En expresiones como «empezar la lectura / comenzar la lectura» o «empieza a llover / comienza a llover», ambos verbos son intercambiables.'
        },
        {
          t: 'choice',
          q: '¿Cuál de estas parejas está formada por antónimos <b>léxicos</b> (con raíces distintas y sin prefijo de negación)?',
          o: ['encender / apagar', 'ordenado / desordenado', 'posible / imposible', 'típico / atípico'],
          a: 0,
          why: '«Encender» y «apagar» tienen raíces distintas: son antónimos léxicos. Los demás forman el opuesto añadiendo los prefijos «des-», «im-» y «a-».'
        },
        {
          t: 'match',
          q: 'Une cada palabra con su antónimo correspondiente.',
          pairs: [
            ['alegre', 'triste'],
            ['justo', 'injusto'],
            ['colgar', 'descolgar'],
            ['simétrico', 'asimétrico']
          ],
          why: '«Alegre / triste» son antónimos léxicos; «injusto», «descolgar» y «asimétrico» se forman con los prefijos «in-», «des-» y «a-».'
        },
        {
          t: 'sort',
          q: 'Clasifica estas palabras según sean monosémicas (un solo significado) o polisémicas (varios significados relacionados).',
          cats: ['Monosémica', 'Polisémica'],
          items: [
            { x: 'termómetro', c: 0 },
            { x: 'fotosíntesis', c: 0 },
            { x: 'oxígeno', c: 0 },
            { x: 'hoja', c: 1 },
            { x: 'sierra', c: 1 },
            { x: 'estrella', c: 1 }
          ],
          why: '«Termómetro», «fotosíntesis» y «oxígeno» nombran un único concepto técnico. «Hoja», «sierra» y «estrella» reúnen varias acepciones emparentadas.'
        },
        {
          t: 'tf',
          q: 'Las palabras homófonas, como «vaca» y «baca» o «hola» y «ola», se escriben exactamente igual, pero suenan diferente al pronunciarlas.',
          a: false,
          why: 'Es justo al revés: las homófonas (homo = igual, fono = sonido) se pronuncian exactamente igual, pero se escriben con letras distintas.'
        },
        {
          t: 'choice',
          q: 'Elige la pareja correcta: <i>«El fontanero ___ que sustituir el ___ roto antes de abrir la llave de paso»</i>.',
          o: ['tuvo / tubo', 'tubo / tuvo', 'tubo / tubo', 'tuvo / tuvo'],
          a: 0,
          why: '«Tuvo» con v es del verbo «tener» («tuvo que sustituir»); «tubo» con b nombra la pieza hueca y cilíndrica por donde circula el agua.'
        },
        {
          t: 'tap',
          q: 'En este texto hay tres palabras homófonas mal escritas según su significado. ¡Cázalas!',
          words: ['¡Ola!', 'Cuando', 'subimos', 'las', 'maletas', 'a', 'la', 'vaca', 'del', 'coche,', 'el', 'trabajo', 'estuvo', 'echo', 'en', 'un', 'momento.'],
          wrong: [0, 7, 13],
          why: 'El saludo se escribe <b>¡Hola!</b> (con h), el portaequipajes sobre el techo es la <b>baca</b> (con b) y el participio de «hacer» es <b>hecho</b> (con h).'
        },
        {
          t: 'choice',
          q: 'En la oración <i>«Mi tío <b>vino</b> de visita y trajo un <b>vino</b> tinto de Aragón»</i>, ¿qué relación hay entre las dos palabras destacadas?',
          o: [
            'Son homógrafas: se escriben y pronuncian igual, pero tienen distinto origen y significado',
            'Son sinónimas totales porque pueden sustituirse entre sí',
            'Son antónimas léxicas porque expresan ideas contrarias'
          ],
          a: 0,
          why: 'El primer «vino» es del verbo «venir» y el segundo es la bebida de uva. Coinciden en escritura y sonido, pero son palabras diferentes: son homógrafas.'
        },
        {
          t: 'choice',
          q: '¿Cuál de estas parejas está formada por palabras <b>homófonas</b> (suenan igual, pero se escriben con letras distintas)?',
          o: [
            'vaca (animal) / baca (portaequipajes)',
            'vino (bebida) / vino (del verbo venir)',
            'llama (animal) / llama (de fuego)',
            'sal (condimento) / sal (del verbo salir)'
          ],
          a: 0,
          why: '«Vaca» (con v) y «baca» (con b) suenan igual, pero cambian de letra: son homófonas. Las otras tres parejas son homógrafas, pues se escriben igual, pero tienen distinto origen y significado.'
        },
        {
          t: 'order',
          q: 'Ordena de menor a mayor temperatura esta serie graduada entre antónimos.',
          items: ['helado', 'frío', 'tibio', 'caliente', 'ardiendo'],
          why: 'Los antónimos graduales admiten términos intermedios entre los extremos, desde la temperatura más baja («helado») hasta la más alta («ardiendo»).'
        },
        {
          t: 'num',
          q: 'Lee esta nota y cuenta cuántas palabras homófonas están <b>mal escritas</b> según el contexto:<br><i>«Nos sentamos sobre la hierva del parque asta el atardecer para contemplar un bello paisaje y ver botar la pelota»</i>.',
          a: 2,
          u: 'errores',
          why: 'Hay 2 errores: <b>hierva</b> (la planta es «hierba», con b; «hierva» es del verbo «hervir») y <b>asta</b> (la preposición es «hasta», con h; «asta» es el mástil o un cuerno). «Bello» (hermoso) y «botar» (dar botes) están bien.'
        }
      ]
    },
    {
      title: 'Sentido literal, figurado y fraseología',
      intro: [
        {
          i: '🔍',
          h: 'Sentido literal y sentido figurado',
          p: '• <b>Sentido literal</b>: es el significado propio y exacto de las palabras, el primero del diccionario (<i>«El viento apagó la vela»</i>).<br>• <b>Sentido figurado</b>: usamos una palabra o expresión con un sentido nuevo basado en una semejanza o exageración expresiva (<i>«La noticia me dejó helado»</i> = muy sorprendido; <i>«Es un lince»</i> = es muy listo).'
        },
        {
          i: '💬',
          h: 'Frases hechas, locuciones y refranes',
          p: '• <b>Frases hechas</b>: expresiones fijas de sentido figurado que no significan la suma literal de sus palabras (<i>tomar el pelo, tirar la toalla</i>).<br>• <b>Locuciones</b>: grupos fijos de palabras que funcionan juntos como una sola categoría (<i>a menudo, de repente, echar de menos</i>).<br>• <b>Refranes</b>: dichos populares breves que enseñan un consejo práctico (<i>«Más vale maña que fuerza»</i>).'
        },
        {
          i: '🕊️',
          h: 'Los eufemismos',
          p: 'Un <b>eufemismo</b> es una palabra o expresión suave y respetuosa que sustituye a otra que resulta dura, malsonante o incómoda.<br>Ejemplos cotidianos: decir <i>«fallecer»</i> o <i>«pasar a mejor vida»</i> en lugar de «morir», <i>«persona mayor»</i> en vez de «viejo», <i>«desempleo»</i> en lugar de «paro» o <i>«dar a luz»</i> en lugar de «parir».'
        }
      ],
      ex: [
        {
          t: 'choice',
          q: '¿En qué oración la palabra <b>corazón</b> está empleada en <b>sentido literal</b>?',
          o: [
            'El médico escuchó los latidos de su corazón con el fonendoscopio.',
            'Mi abuela tiene un corazón de oro y ayuda siempre al vecindario.',
            'Llegamos al corazón del bosque justo antes del atardecer.'
          ],
          a: 0,
          why: 'Solo la oración del médico y los latidos habla del órgano físico que late en el pecho (sentido literal). «Corazón de oro» (bondad) y «corazón del bosque» (centro) son usos figurados.'
        },
        {
          t: 'sort',
          q: 'Clasifica cada oración según predomine en ella el sentido literal o el sentido figurado.',
          cats: ['Sentido literal', 'Sentido figurado'],
          items: [
            { x: 'El gato durmió al sol toda la tarde', c: 0 },
            { x: 'Compramos dos barras de pan en la tahona', c: 0 },
            { x: 'La planta necesita agua y luz para vivir', c: 0 },
            { x: 'Ese acertijo fue pan comido para mí', c: 1 },
            { x: 'Me moría de vergüenza al salir al escenario', c: 1 },
            { x: 'Sus palabras eran música para nuestros oídos', c: 1 }
          ],
          why: 'Dormir al sol, comprar pan y cuidar una planta describen hechos reales literales. «Pan comido», «morirse de vergüenza» y «música para los oídos» son expresiones figuradas.'
        },
        {
          t: 'tf',
          q: 'En una frase hecha, como «tomar el pelo» o «estar en las nubes», su significado real se obtiene sumando el sentido literal de cada palabra.',
          a: false,
          why: 'Las frases hechas tienen un significado global figurado y fijo: «tomar el pelo» significa bromear o burlarse, no agarrar el cabello a nadie.'
        },
        {
          t: 'match',
          q: 'Une cada frase hecha con su significado.',
          pairs: [
            ['Meter la pata', 'Equivocarse o decir algo inoportuno'],
            ['Costar un ojo de la cara', 'Tener un precio muy elevado'],
            ['Tirar la toalla', 'Rendirse o darse por vencido'],
            ['Hablar por los codos', 'Hablar muchísimo sin parar']
          ],
          why: 'Todas estas frases hechas expresan de manera gráfica y figurada situaciones cotidianas: cometer un error, ser muy caro, rendirse o hablar sin freno.'
        },
        {
          t: 'choice',
          q: 'En la oración <i>«Íbamos al parque <b>a menudo</b> y <b>de repente</b> empezó a llover»</i>, ¿qué son las expresiones destacadas?',
          o: [
            'Locuciones adverbiales: grupos fijos de palabras que equivalen a un adverbio',
            'Refranes populares con moraleja final',
            'Eufemismos para evitar palabras tabú'
          ],
          a: 0,
          why: '«A menudo» (frecuentemente) y «de repente» (súbitamente) son locuciones adverbiales: se usan en bloque como si fueran un único adverbio.'
        },
        {
          t: 'choice',
          q: '¿Qué enseñanza transmite el refrán popular español <i>«Más vale maña que fuerza»</i>?',
          o: [
            'Que con ingenio y habilidad se resuelven los problemas mejor que solo con fuerza bruta',
            'Que conviene evitar cualquier trabajo manual o deportivo',
            'Que la persona más fuerte siempre lleva la razón'
          ],
          a: 0,
          why: '«Maña» significa destreza o ingenio; el refrán aconseja pensar la mejor técnica antes que empeñarse en empujar o forzar.'
        },
        {
          t: 'match',
          q: 'Une la primera parte de cada refrán popular español con su final.',
          pairs: [
            ['A quien madruga', 'Dios le ayuda.'],
            ['En boca cerrada', 'no entran moscas.'],
            ['Quien mucho abarca', 'poco aprieta.'],
            ['No hay mal', 'que por bien no venga.']
          ],
          why: 'Los refranes españoles resumen consejos tradicionales en frases breves que se recuerdan fácilmente gracias al ritmo y a la rima.'
        },
        {
          t: 'order',
          q: 'Ordena los fragmentos para formar correctamente este refrán popular español.',
          items: ['Más vale', 'pájaro en mano', 'que ciento', 'volando.'],
          why: '«Más vale pájaro en mano que ciento volando» aconseja valorar y asegurar lo que ya se posee antes que arriesgarlo por promesas inciertas.'
        },
        {
          t: 'tap',
          q: 'En este texto se han colado DOS palabras equivocadas dentro de un refrán y una frase hecha. ¡Cázalas!',
          words: ['Como', 'dice', 'el', 'refrán,', '«a', 'caballo', 'regalado', 'no', 'le', 'mires', 'el', 'pelo»,', 'así', 'que', 'agradeció', 'el', 'regalo', 'sin', 'buscar', 'tres', 'orejas', 'al', 'gato.'],
          wrong: [11, 20],
          why: 'Las expresiones tradicionales dicen «a caballo regalado no le mires el <b>diente</b>» y «buscar tres <b>pies</b> al gato» (complicar lo sencillo).'
        },
        {
          t: 'choice',
          q: 'En un informativo leemos: <i>«El municipio amplía las ayudas a las <b>personas sin hogar</b> y a quienes buscan empleo»</i>. ¿Qué es «personas sin hogar»?',
          o: [
            'Un eufemismo: una expresión respetuosa para referirse con tacto a una realidad dura',
            'Un refrán popular rimado',
            'Una palabra monosémica de origen científico'
          ],
          a: 0,
          why: 'Un eufemismo sustituye términos que pueden sonar bruscos o despectivos por expresiones más cuidadas, claras y respetuosas.'
        },
        {
          t: 'tf',
          q: 'Expresiones como «fallecer» o «pasar a mejor vida» (en lugar de «morir») y «tercera edad» (en lugar de «vejez») son eufemismos.',
          a: true,
          why: 'Los eufemismos suavizan realidades delicadas como la muerte, la enfermedad o la edad avanzada mediante términos más amables o formales.'
        },
        {
          t: 'num',
          q: 'Lee estas cuatro frases y cuenta cuántas contienen una <b>frase hecha en sentido figurado</b>:<br><i>1) Lucía se quedó de piedra del susto.<br>2) Marcos estuvo en las nubes toda la clase.<br>3) Paula llevó agua fría en su cantimplora.<br>4) Jorge tiró la toalla antes de acabar.</i>',
          a: 3,
          u: 'frases',
          why: 'Tres frases (1, 2 y 4) usan expresiones figuradas: «quedarse de piedra», «estar en las nubes» y «tirar la toalla». La 3 es completamente literal.'
        }
      ]
    },
    {
      title: 'Comunicación oral, registros y fuentes',
      intro: [
        {
          i: '📡',
          h: 'Los 6 elementos de la comunicación',
          p: 'En todo acto comunicativo intervienen seis elementos:<br>• <b>Emisor</b>: quien envía el mensaje.<br>• <b>Receptor</b>: quien lo recibe e interpreta.<br>• <b>Mensaje</b>: la información transmitida.<br>• <b>Canal</b>: el medio físico por el que viaja (aire, papel, pantalla).<br>• <b>Código</b>: el sistema de signos compartido (castellano, gestos, señales).<br>• <b>Contexto</b>: la situación, el lugar y el momento en que ocurre.'
        },
        {
          i: '🎩',
          h: 'Registros comunicativos y cortesía',
          p: 'Adaptamos nuestra forma de hablar según la situación:<br>• <b>Registro formal</b>: vocabulario cuidado, trato de <i>usted</i> si procede y frases ordenadas (en exposiciones orales, cartas formales o entrevistas).<br>• <b>Registro coloquial</b>: tono cercano, expresivo y espontáneo (con amigas y familia).<br>• <b>Cortesía lingüística</b>: fórmulas amables (<i>por favor, gracias, disculpe, ¿podría…?</i>) y respeto del turno de palabra.'
        },
        {
          i: '🔎',
          h: 'Lectura crítica: noticia contrastada o bulo',
          p: 'Antes de creer o compartir una noticia, comprueba su fiabilidad:<br>• <b>Noticia contrastada</b>: lleva fecha y firma, cita <b>fuentes verificables</b> (organismos, especialistas), separa hechos de opiniones y usa un titular preciso.<br>• <b>Bulo o desinformación</b>: emplea titulares exagerados para asustar o enfadar, oculta fuentes reales, pide reenviar con urgencia y suele contener datos falsos.'
        }
      ],
      ex: [
        {
          t: 'num',
          q: '¿Cuántos elementos básicos intervienen en todo acto de comunicación (desde quien envía el mensaje hasta la situación en que se produce)?',
          a: 6,
          u: 'elementos',
          why: 'Los seis elementos de la comunicación son emisor, receptor, mensaje, canal, código y contexto (situación comunicativa).'
        },
        {
          t: 'match',
          q: 'En la situación <i>«La directora del colegio envía un correo electrónico en castellano a las familias con el horario del festival»</i>, une cada elemento.',
          pairs: [
            ['La directora del colegio', 'Emisor'],
            ['Las familias del alumnado', 'Receptor'],
            ['El horario del festival', 'Mensaje'],
            ['El correo electrónico', 'Canal'],
            ['La lengua castellana', 'Código']
          ],
          why: 'El emisor produce el mensaje, el receptor lo recibe, el canal es el medio físico o digital y el código es el idioma compartido.'
        },
        {
          t: 'choice',
          q: 'Si mientras ponemos la mesa un amigo señala la jarra y dice <i>«¡Pásame eso!»</i>, ¿qué elemento nos permite entender qué es «eso»?',
          o: ['El contexto o situación comunicativa', 'El código morse', 'El registro formal'],
          a: 0,
          why: 'El contexto (el lugar, el momento y lo que ocurre alrededor) completa el significado de palabras como «eso» o «aquí» sin necesidad de nombrar la jarra.'
        },
        {
          t: 'tf',
          q: 'El código de un acto comunicativo no es siempre una lengua oral o escrita: también puede ser la lengua de signos, el braille o las señales de tráfico.',
          a: true,
          why: 'Cualquier sistema de signos compartido entre emisor y receptor para comprenderse (verbal o no verbal) funciona como código.'
        },
        {
          t: 'sort',
          q: 'Clasifica cada enunciado según pertenezca al registro formal o al registro coloquial.',
          cats: ['Registro formal', 'Registro coloquial'],
          items: [
            { x: 'Estimada Sra. directora: Le escribo para solicitar…', c: 0 },
            { x: 'Agradezco de antemano su amable colaboración.', c: 0 },
            { x: 'Mediante este comunicado informamos del horario.', c: 0 },
            { x: '¡Oye, qué pasada de excursión hicimos ayer!', c: 1 },
            { x: '¿Me prestas el boli, porfa, que me lo dejé?', c: 1 },
            { x: '¡Venga, date vida, que llegamos tarde al patio!', c: 1 }
          ],
          why: 'El registro formal cuida el tratamiento («usted», «Estimada») y la precisión; el coloquial usa expresiones cercanas como «qué pasada» o «porfa».'
        },
        {
          t: 'choice',
          q: 'Necesitas pedir ayuda en la biblioteca pública para localizar un atlas. ¿Qué intervención aplica mejor la <b>cortesía lingüística</b>?',
          o: [
            '«Buenos días, disculpe, ¿podría ayudarme a encontrar un atlas de Europa, por favor?»',
            '«¡Eh, tú! Tráeme ahora mismo un atlas»',
            '«Quiero ese atlas ya porque tengo mucha prisa»'
          ],
          a: 0,
          why: 'Saludar, disculparse con tacto, usar el condicional de cortesía («¿podría…?») y decir «por favor» favorecen una comunicación respetuosa y eficaz.'
        },
        {
          t: 'tf',
          q: 'En un debate escolar en clase, interrumpir a quien está hablando y alzar la voz muestra seguridad y forma parte de la cortesía lingüística.',
          a: false,
          why: 'La cortesía lingüística en la comunicación oral exige escuchar con atención, respetar el turno de palabra y responder con argumentos sin gritar.'
        },
        {
          t: 'tap',
          q: 'En esta carta formal dirigida a la alcaldesa se han colado DOS palabras coloquiales impropias del registro. ¡Cázalas!',
          words: ['Estimada', 'alcaldesa:', 'Le', 'escribimos', 'para', 'solicitar', 'un', 'paso', 'de', 'peatones', 'porque', 'mola', 'mucho', 'cruzar', 'seguros', 'y', 'no', 'flipar', 'con', 'los', 'coches.', 'Atentamente,', '6.º', 'A.'],
          wrong: [11, 17],
          why: 'En una carta formal a una autoridad resultan inadecuados los coloquialismos «mola» y «flipar»; conviene sustituir «mola mucho» por «resulta fundamental» y «flipar» por «correr peligro».'
        },
        {
          t: 'sort',
          q: 'Clasifica estos indicios según correspondan a una noticia contrastada o a un bulo (desinformación).',
          cats: ['Noticia contrastada', 'Bulo o desinformación'],
          items: [
            { x: 'Cita fuentes oficiales o especialistas identificables', c: 0 },
            { x: 'Indica fecha, firma y medio responsable', c: 0 },
            { x: 'Titular sereno que coincide con el contenido', c: 0 },
            { x: 'Titular en mayúsculas: «¡PROHIBIDO SALIR MAÑANA!»', c: 1 },
            { x: 'Pide «¡Reenvía ya antes de que lo borren!»', c: 1 },
            { x: 'Afirma hechos imposibles sin mostrar ninguna prueba', c: 1 }
          ],
          why: 'Las noticias fiables se apoyan en fuentes verificables, autoría y tono informativo; los bulos buscan provocar miedo o prisa para que los reenvíes sin contrastar.'
        },
        {
          t: 'choice',
          q: 'Llega a un grupo este mensaje: <i>«¡URGENTE! Mañana el agua del grifo saldrá verde según un científico anónimo. ¡Reenvíalo a todos!»</i> ¿Qué actitud demuestra lectura crítica?',
          o: [
            'No reenviarlo y comprobar la información en fuentes oficiales (ayuntamiento o medios fiables)',
            'Reenviarlo enseguida a toda la familia por si acaso fuera cierto',
            'Creerlo porque lleva la palabra «URGENTE» en mayúsculas'
          ],
          a: 0,
          why: 'Los bulos suelen usar fuentes anónimas («un científico»), urgencia artificial y alarma. La lectura crítica exige contrastar antes de creer o reenviar.'
        },
        {
          t: 'order',
          q: 'Ordena de principio a fin los pasos recomendados para comprobar si una noticia de internet es verdadera.',
          items: [
            'Abrir la noticia y leer el texto completo más allá del titular',
            'Revisar en el propio texto su fecha, autoría y fuentes citadas',
            'Contrastar el dato en otros medios oficiales y fiables',
            'Decidir si es veraz antes de reenviarla o compartirla'
          ],
          why: 'Primero se abre la noticia y se lee completa; después se revisan en el texto fecha, autoría y fuentes; luego se contrasta el dato en medios oficiales y fiables y, por último, se decide si es veraz antes de compartirla.'
        },
        {
          t: 'choice',
          q: 'Un diario publica: <i>«Según el informe de hoy de la Agencia Estatal de Meteorología (AEMET), se esperan rachas de cierzo de 70 km/h en el valle del Ebro»</i>. ¿Por qué es fiable?',
          o: [
            'Porque identifica una fuente oficial técnica (AEMET), sitúa el dato en el tiempo y no busca alarmar',
            'Porque afirma que es un secreto que nadie quiere contar',
            'Porque mezcla insultos con exclamaciones llamativas'
          ],
          a: 0,
          why: 'Una noticia contrastada nombra explícitamente una fuente oficial especializada y comprobable (AEMET) y aporta un dato preciso con tono informativo.'
        }
      ]
    }
  ]
});
