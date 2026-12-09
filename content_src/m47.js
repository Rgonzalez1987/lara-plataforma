Adv.register(47, {
  stations: [
    {
      title: 'Visigodos, Al-Ándalus, Taifa de Zaragoza y Aljafería',
      intro: [
        { i: '⚔️', h: 'El reino visigodo de Toledo', p: 'Tras la caída del Imperio romano de Occidente (<b>476 d. C.</b>), los <b>visigodos</b> —un pueblo germánico— formaron un reino que unificó casi toda la península ibérica con capital en <b>Toledo</b>.<br>Adoptaron el latín, las leyes romanas y, desde el rey <b>Recaredo</b> (589), la religión católica. Destacaron en la orfebrería (coronas votivas) y en pequeñas iglesias de piedra con arcos de herradura.' },
        { i: '🕌', h: 'Llegada musulmana (711) y etapas de Al-Ándalus', p: 'En el año <b>711</b>, tropas musulmanas vencieron a los visigodos en la batalla de <b>Guadalete</b> y conquistaron casi toda la península, a la que llamaron <b>Al-Ándalus</b>.<br>Sus grandes etapas fueron: <b>Emirato</b> de Córdoba (711-929), <b>Califato de Córdoba</b> (929-1031, con Abderramán III, etapa de mayor esplendor), <b>reinos de taifas</b> (desde 1031, pequeños reinos independientes), imperios norteafricanos y <b>Reino nazarí de Granada</b> (hasta 1492).' },
        { i: '🏰', h: 'La Taifa de Zaragoza y el palacio de la Aljafería', p: 'Durante cuatro siglos Zaragoza fue <b>Saraqusta</b> y desarrolló sistemas de regadío y ciencia. En el siglo XI, la <b>taifa de Zaragoza</b> alcanzó un gran brillo cultural.<br>Su rey <b>Al-Muqtadir</b> mandó construir en el siglo XI el <b>palacio de la Aljafería</b>, joya islámica con arcos lobulados y yeserías. En <b>1118</b>, Alfonso I el Batallador conquistó Zaragoza; hoy la Aljafería es la sede de las <b>Cortes de Aragón</b>.' }
      ],
      ex: [
        {
          t: 'num',
          q: '¿En qué año comenzó la conquista musulmana de la península ibérica tras la batalla de Guadalete?',
          a: 711,
          why: 'En el año 711 cruzaron el estrecho de Gibraltar las tropas dirigidas por Tarik y derrotaron al último rey visigodo, don Rodrigo.'
        },
        {
          t: 'order',
          q: 'Ordena cronológicamente estas etapas de la península ibérica desde el fin de Roma hasta el final de Al-Ándalus.',
          items: [
            'Reino visigodo',
            'Emirato de Córdoba',
            'Califato de Córdoba',
            'Reinos de taifas',
            'Reino nazarí de Granada'
          ],
          why: 'Tras el reino visigodo, Al-Ándalus pasó por el Emirato, el Califato de Córdoba, la división en reinos de taifas y finalmente el Reino nazarí de Granada.'
        },
        {
          t: 'choice',
          q: '¿Qué ciudad eligieron los visigodos como capital definitiva de su reino en la península ibérica desde el siglo VI?',
          o: ['Toledo', 'Zaragoza', 'Valencia', 'Granada'],
          a: 0,
          why: 'Los visigodos establecieron su capital en Toledo, ciudad desde la que gobernaron y celebraron los Concilios de Toledo.'
        },
        {
          t: 'choice',
          q: '¿En qué etapa de Al-Ándalus se fragmentó el territorio en pequeños reinos independientes como el de Saraqusta (Zaragoza)?',
          o: [
            'En los reinos de taifas',
            'En el Emirato de Córdoba',
            'En el Califato de Córdoba',
            'En el Reino nazarí de Granada'
          ],
          a: 0,
          why: 'Tras la crisis del Califato en 1031, Al-Ándalus se dividió en numerosos reinos pequeños llamados reinos de taifas, entre los que destacó la taifa de Zaragoza.'
        },
        {
          t: 'tf',
          q: 'El Califato de Córdoba fue la etapa de mayor esplendor político, científico y cultural de Al-Ándalus.',
          a: true,
          why: 'Durante el Califato (siglo X y comienzos del XI), Córdoba destacó en toda Europa por su riqueza, sus bibliotecas, su ciencia y monumentos como Medina Azahara o la ampliación de su mezquita.'
        },
        {
          t: 'tf',
          q: 'El palacio de la Aljafería de Zaragoza fue construido en el siglo VI por los visigodos como fortaleza defensiva.',
          a: false,
          why: 'La Aljafería fue construida en época andalusí (siglo XI) por orden del rey taifa Al-Muqtadir y constituye uno de los grandes palacios islámicos medievales.'
        },
        {
          t: 'match',
          q: 'Une cada personaje histórico con su papel durante el reino visigodo o Al-Ándalus.',
          pairs: [
            ['Recaredo', 'Rey visigodo que adoptó la religión católica en el año 589'],
            ['Abderramán III', 'Proclamó el Califato de Córdoba en el año 929'],
            ['Al-Muqtadir', 'Gobernante andalusí que dio brillo cultural a Saraqusta en el siglo XI'],
            ['Alfonso I el Batallador', 'Rey aragonés que conquistó la ciudad de Zaragoza']
          ],
          why: 'Recaredo unificó la religión del reino visigodo; Abderramán III inició el Califato; Al-Muqtadir gobernó Saraqusta en el siglo XI; y Alfonso I el Batallador tomó Zaragoza.'
        },
        {
          t: 'sort',
          q: 'Clasifica estos rasgos o monumentos según pertenezcan al Reino visigodo o a Al-Ándalus.',
          cats: ['Reino visigodo', 'Al-Ándalus'],
          items: [
            { x: 'Unificación de leyes en latín y adopción del catolicismo en el reino', c: 0 },
            { x: 'Coronas votivas de orfebrería e iglesias de piedra con arco de herradura', c: 0 },
            { x: 'La mezquita de Córdoba y la ciudad palatina de Medina Azahara', c: 1 },
            { x: 'Arquitectura islámica con arcos lobulados y finas yeserías', c: 1 },
            { x: 'Esplendor científico y cultural en ciudades como Córdoba y Saraqusta', c: 1 }
          ],
          why: 'El reino visigodo heredó el latín y brilló en la orfebrería y pequeñas iglesias; Al-Ándalus destacó por su arquitectura islámica, sus ciudades y sus avances científicos.'
        },
        {
          t: 'tap',
          q: 'Caza las dos palabras equivocadas en este texto sobre los orígenes de Al-Ándalus.',
          words: ['En', 'el', 'siglo', 'VIII,', 'los', 'musulmanes', 'entraron', 'en', 'la', 'península', 'y', 'fundaron', 'Al-Ándalus,', 'cuyo', 'califato', 'tuvo', 'su', 'capital', 'en', 'Madrid', 'antes', 'de', 'dividirse', 'en', 'castros.'],
          wrong: [19, 24],
          why: 'La capital del Califato estuvo en <b>Córdoba</b> (no en Madrid) y en 1031 se fragmentó en distintos reinos; en Al-Ándalus tampoco vivían en <b>castros</b> (poblados fortificados celtas).'
        },
        {
          t: 'choice',
          q: '¿Qué institución autonómica de Aragón tiene hoy su sede en el palacio de la Aljafería de Zaragoza?',
          o: [
            'Las Cortes de Aragón',
            'El Gobierno de Aragón',
            'El Justicia de Aragón',
            'El Ayuntamiento de Zaragoza'
          ],
          a: 0,
          why: 'Tras ser palacio taifa y palacio real cristiano, la Aljafería alberga en la actualidad a las Cortes de Aragón (el parlamento aragonés).'
        },
        {
          t: 'num',
          q: '¿En qué año conquistó Alfonso I el Batallador la ciudad de Zaragoza, incorporándola al Reino de Aragón?',
          a: 1118,
          why: 'En diciembre de 1118, Alfonso I el Batallador tomó Zaragoza y poco después extendió el reino por el valle del Ebro y el Jalón.'
        },
        {
          t: 'choice',
          q: '¿Qué gran legado dejaron los siglos andalusíes en la agricultura de las riberas del Ebro y de toda la península?',
          o: [
            'La mejora del regadío mediante acequias y norias y cultivos como el arroz y los cítricos',
            'La introducción de cultivos procedentes de América como la patata, el tomate y el maíz',
            'El abandono del regadío en las vegas para practicar únicamente una agricultura de secano'
          ],
          a: 0,
          why: 'Los agrónomos andalusíes perfeccionaron la red de acequias y azudes para aprovechar el agua de los ríos e introdujeron nuevos cultivos de huerta; la patata o el tomate llegaron siglos después desde América.'
        }
      ]
    },
    {
      title: 'Sociedad feudal y nacimiento de la Corona de Aragón',
      intro: [
        { i: '🏰', h: 'Los reinos cristianos y la sociedad feudal', p: 'En las montañas del norte nacieron núcleos cristianos (Asturias-León, Castilla, Navarra, Aragón y condados catalanes) que avanzaron hacia el sur.<br>La sociedad era <b>feudal y estamental</b>: la <b>nobleza</b> (guerreros con castillos) y el <b>clero</b> (rezaban y copiaban libros en monasterios) eran <b>privilegiados</b> y no pagaban impuestos; el <b>estado llano</b> (campesinos y la burguesía urbana de comerciantes y artesanos en <b>gremios</b>) trabajaba y pagaba tributos.' },
        { i: '👑', h: 'De Ramiro I (1035) a la unión de 1137', p: 'El condado pirenaico de Aragón nació como reino en <b>1035</b>, cuando <b>Ramiro I</b> pasó a ser el primer rey de Aragón.<br>Más tarde, <b>Alfonso I el Batallador</b> conquistó Zaragoza (1118) y el valle medio del Ebro. En <b>1137</b>, el compromiso entre <b>Petronila de Aragón</b> y el conde de Barcelona <b>Ramón Berenguer IV</b> unió dinásticamente ambos territorios, dando origen a la <b>Corona de Aragón</b>. Su hijo <b>Alfonso II</b> heredó ambos territorios y gobernó ya como primer rey de la Corona de Aragón.' },
        { i: '⛵', h: 'Expansión de la Corona: Jaime I el Conquistador', p: 'Dentro de la Corona de Aragón cada territorio mantuvo sus propias <b>leyes (fueros)</b>, lengua e instituciones (como las Cortes y el <b>Justicia de Aragón</b>).<br>En el siglo XIII, el rey <b>Jaime I el Conquistador</b> conquistó las <b>Islas Baleares</b> (Mallorca en 1229) y el <b>Reino de Valencia</b> (1238). Después, la Corona se expandió por el Mediterráneo (Sicilia, Cerdeña y Nápoles) como gran potencia comercial.' }
      ],
      ex: [
        {
          t: 'sort',
          q: 'Clasifica cada grupo social o tarea en su estamento correspondiente de la sociedad feudal medieval.',
          cats: ['Nobleza', 'Clero', 'Estado llano (campesinos y burguesía)'],
          items: [
            { x: 'Caballeros y señores que defendían el reino desde sus castillos', c: 0 },
            { x: 'Guerreros propietarios de grandes tierras hereditarias', c: 0 },
            { x: 'Abades y monjes dedicados a la vida monástica', c: 1 },
            { x: 'Obispos y sacerdotes dedicados a la oración y la enseñanza', c: 1 },
            { x: 'Campesinos que cultivaban las tierras de los señores', c: 2 },
            { x: 'Artesanos urbanos y comerciantes de las ciudades', c: 2 }
          ],
          why: 'En la sociedad estamental, la nobleza defendía, el clero rezaba y conservaba la cultura, y el estado llano producía alimentos y artesanía.'
        },
        {
          t: 'num',
          q: '¿En qué año nació el Reino de Aragón con Ramiro I como su primer monarca?',
          a: 1035,
          why: 'En el año 1035, tras la muerte de Sancho III el Mayor, su hijo Ramiro I convirtió el antiguo condado pirenaico en el Reino de Aragón.'
        },
        {
          t: 'choice',
          q: '¿Qué dos personajes protagonizaron en 1137 la unión dinástica entre el Reino de Aragón y el Condado de Barcelona?',
          o: [
            'Petronila de Aragón y Ramón Berenguer IV',
            'Isabel de Castilla y Fernando de Aragón',
            'Ramiro I y Abderramán III',
            'Alfonso I y Agustina de Aragón'
          ],
          a: 0,
          why: 'Los esponsales de Petronila, heredera de Aragón, y Ramón Berenguer IV, conde de Barcelona, en 1137 dieron nacimiento a la Corona de Aragón.'
        },
        {
          t: 'tf',
          q: 'En la sociedad estamental medieval, la nobleza y el clero formaban los estamentos privilegiados y estaban exentos de pagar los impuestos ordinarios.',
          a: true,
          why: 'Los privilegios se heredaban por nacimiento o cargo eclesiástico: nobleza y clero tenían leyes propias y no pagaban tributos directos.'
        },
        {
          t: 'tf',
          q: 'Al nacer la Corona de Aragón en el siglo XII, Aragón, Cataluña y más tarde Valencia perdieron sus leyes e instituciones propias para obedecer una sola ley uniforme.',
          a: false,
          why: 'La Corona de Aragón era una unión dinástica de territorios que conservaron sus propios fueros, Cortes, moneda e instituciones como el Justicia de Aragón.'
        },
        {
          t: 'match',
          q: 'Une cada figura histórica de Aragón con su hecho más destacado.',
          pairs: [
            ['Ramiro I', 'Primer rey de Aragón tras convertir el condado en reino'],
            ['Alfonso I el Batallador', 'Conquistó Zaragoza y gran parte del valle del Ebro'],
            ['Alfonso II', 'Heredó Aragón y Barcelona como primer rey de la Corona'],
            ['Jaime I el Conquistador', 'Impulsó la gran expansión marítima del siglo XIII']
          ],
          why: 'Desde el primer rey Ramiro I y la conquista del valle del Ebro con Alfonso I, la Corona unida con Alfonso II creció hasta la gran expansión del siglo XIII.'
        },
        {
          t: 'order',
          q: 'Ordena cronológicamente estos hitos de la historia medieval de Aragón.',
          items: [
            'Nacimiento del Reino de Aragón con Ramiro I',
            'Conquista de Zaragoza por Alfonso I el Batallador',
            'Unión del Reino de Aragón y el Condado de Barcelona',
            'Reinado de Jaime I el Conquistador'
          ],
          why: 'Primero nació el Reino de Aragón en el siglo XI, a comienzos del siglo XII se conquistó Zaragoza, poco después se produjo la unión con Barcelona y en el siglo XIII reinó Jaime I.'
        },
        {
          t: 'num',
          q: '¿En qué año conquistó Jaime I el Conquistador el Reino de Valencia?',
          a: 1238,
          why: 'Tras tomar Mallorca en 1229, Jaime I conquistó el Reino de Valencia en <b>1238</b>, incorporándolo a la Corona de Aragón.'
        },
        {
          t: 'tap',
          q: 'Caza las dos palabras equivocadas en este texto sobre las conquistas de Jaime I el Conquistador.',
          words: ['En', 'el', 'siglo', 'XIII,', 'el', 'rey', 'Jaime', 'I', 'el', 'Conquistador', 'amplió', 'la', 'Corona', 'de', 'Aragón', 'con', 'la', 'conquista', 'de', 'Canarias', 'y', 'del', 'Reino', 'de', 'Galicia.'],
          wrong: [19, 24],
          why: 'Jaime I conquistó las <b>Islas Baleares</b> y el <b>Reino de Valencia</b> en el siglo XIII, no Canarias ni Galicia.'
        },
        {
          t: 'choice',
          q: 'En las ciudades medievales que crecieron a partir de los siglos XI y XII, ¿cómo se llamaban las asociaciones de artesanos de un mismo oficio?',
          o: ['Gremios', 'Taifas', 'Castros', 'Legiones'],
          a: 0,
          why: 'Los gremios agrupaban a herreros, tejedores, zapateros o carpinteros de una ciudad para regular precios, calidad y aprendizaje.'
        },
        {
          t: 'choice',
          q: '¿Qué era exactamente un «feudo» en la Edad Media?',
          o: [
            'Una extensión de tierra que un rey o señor entregaba a un vasallo a cambio de fidelidad y ayuda militar',
            'El taller donde trabajaban los maestros y aprendices de un oficio',
            'El tributo en grano que el clero pagaba a los campesinos',
            'La muralla exterior que rodeaba los burgos medievales'
          ],
          a: 0,
          why: 'El feudalismo se basaba en el pacto de vasallaje: el señor entregaba un feudo (tierras y campesinos) y el vasallo le juraba lealtad y servicio armado.'
        },
        {
          t: 'sort',
          q: 'Clasifica estos territorios según fueran conquistados directamente por Jaime I en el siglo XIII o incorporados en la expansión mediterránea posterior.',
          cats: ['Conquistados por Jaime I', 'Expansión mediterránea posterior'],
          items: [
            { x: 'Mallorca e Ibiza (Islas Baleares)', c: 0 },
            { x: 'Reino de Valencia', c: 0 },
            { x: 'Sicilia', c: 1 },
            { x: 'Cerdeña', c: 1 },
            { x: 'Nápoles', c: 1 }
          ],
          why: 'Jaime I incorporó Mallorca y Valencia en el siglo XIII; después sus sucesores ampliaron la Corona por Sicilia, Cerdeña y Nápoles.'
        }
      ]
    },
    {
      title: 'Tres culturas, peregrinaciones y arte medieval en Aragón',
      intro: [
        { i: '🤝', h: 'Tres culturas y el Camino de Santiago aragonés', p: 'En la Edad Media convivieron en la península <b>cristianos</b>, <b>musulmanes</b> y <b>judíos</b>, alternando conflictos con intercambios científicos (como la Escuela de Traductores de Toledo). Los musulmanes en tierra cristiana eran los <b>mudéjares</b>; los cristianos en Al-Ándalus, <b>mozárabes</b>; y los judíos vivían en <b>juderías</b>.<br>Además, el <b>Camino de Santiago aragonés</b> entra en la provincia de Huesca por el puerto del <b>Somport</b> y pasa por <b>Jaca</b> hacia Compostela.' },
        { i: '⛪', h: 'Del románico pirenaico al esplendor gótico', p: '• <b>Arte románico (siglos XI-XII)</b>: muros gruesos, pocas ventanas, <b>arcos de medio punto</b> y <b>bóvedas de cañón</b>. Ejemplos en Aragón: la <b>catedral de Jaca</b> (con su ajedrezado jaqués), el <b>monasterio de San Juan de la Peña</b> y el <b>castillo de Loarre</b>.<br>• <b>Arte gótico (siglos XIII-XV)</b>: templos altos y luminosos con <b>arco apuntado</b>, bóveda de crucería, arbotantes y grandes <b>vidrieras</b>, como en parte de <b>La Seo</b> de Zaragoza o la <b>catedral de Huesca</b>.' },
        { i: '🧱', h: 'El arte mudéjar de Aragón, Patrimonio Mundial', p: 'El <b>mudéjar aragonés</b> fusiona la tradición constructiva <b>islámica</b> con las estructuras cristianas románicas y góticas. Usa <b>ladrillo</b> con dibujos geométricos, brillante <b>cerámica vidriada</b> de colores, yeso tallado y techumbres de madera.<br>Declarado <b>Patrimonio de la Humanidad</b> por la UNESCO, brilla en las <b>torres de Teruel</b> (El Salvador, San Martín, San Pedro y la catedral), <b>La Seo</b> y San Pablo en Zaragoza, <b>Calatayud</b> o <b>Tobed</b>.' }
      ],
      ex: [
        {
          t: 'sort',
          q: 'Clasifica estas características arquitectónicas según pertenezcan al arte románico o al arte gótico.',
          cats: ['Arte románico', 'Arte gótico'],
          items: [
            { x: 'Arco de medio punto (semicircular) y bóveda de cañón', c: 0 },
            { x: 'Muros muy gruesos, poca altura e interior poco iluminado', c: 0 },
            { x: 'Plantas macizas y ventanas pequeñas de aspecto sólido', c: 0 },
            { x: 'Arco apuntado (ojival) y bóveda de crucería', c: 1 },
            { x: 'Gran altura, arbotantes exteriores y amplias vidrieras de colores', c: 1 },
            { x: 'Grandes rosetones luminosos y muros esbeltos', c: 1 }
          ],
          why: 'El románico es sobrio y macizo con arcos de medio punto; el gótico logra mucha más altura y luz con el arco apuntado y los arbotantes.'
        },
        {
          t: 'choice',
          q: '¿Cuáles son los materiales más característicos que distinguen al arte mudéjar de Aragón?',
          o: [
            'El ladrillo, la cerámica vidriada de colores, el yeso y la madera',
            'La piedra sillar con grandes ventanales y vidrieras góticas',
            'El mármol blanco y los mosaicos romanos',
            'Los bloques de granito megalítico sin mortero'
          ],
          a: 0,
          why: 'Los alarifes mudéjares aprovecharon el barro cocido (ladrillo y cerámica vidriada), el yeso y la madera, materiales abundantes en Aragón.'
        },
        {
          t: 'tf',
          q: 'El arte mudéjar de Aragón está declarado Patrimonio de la Humanidad por la UNESCO en monumentos de Teruel y de la provincia de Zaragoza.',
          a: true,
          why: 'En 1986 la UNESCO declaró Patrimonio Mundial el mudéjar de Teruel y en 2001 amplió el reconocimiento al conjunto del mudéjar aragonés.'
        },
        {
          t: 'tf',
          q: 'Los edificios del arte románico destacan por su enorme altura y por tener muros muy finos repletos de grandes vidrieras ojivales.',
          a: false,
          why: 'Esos rasgos corresponden al arte gótico; el románico tenía muros gruesos, ventanas pequeñas e interiores recogidos y con poca luz.'
        },
        {
          t: 'match',
          q: 'Une cada monumento medieval aragonés con su estilo artístico o rasgo principal.',
          pairs: [
            ['Monasterio de San Juan de la Peña y castillo de Loarre', 'Joyas del arte románico aragonés'],
            ['La catedral de Huesca', 'Templo aragonés con destacado estilo gótico'],
            ['Las torres de El Salvador y San Martín (Teruel)', 'Monumentos emblemáticos del arte mudéjar']
          ],
          why: 'Aragón conserva monumentos excepcionales de cada estilo medieval: románico en el Pirineo y Loarre, gótico en Huesca y mudéjar en Teruel y Zaragoza.'
        },
        {
          t: 'choice',
          q: '¿Por qué puerto pirenaico de la provincia de Huesca entra el Camino de Santiago aragonés rumbo a Jaca?',
          o: [
            'El puerto del Somport',
            'El puerto de Roncesvalles',
            'El puerto de Bielsa',
            'El puerto del Portalet'
          ],
          a: 0,
          why: 'Los peregrinos del Camino de Santiago aragonés cruzan los Pirineos por el puerto del Somport hacia Jaca; Roncesvalles está en Navarra y Bielsa y el Portalet unen Huesca con Francia, pero no forman parte de esta ruta jacobea histórica.'
        },
        {
          t: 'tap',
          q: 'Caza las dos palabras equivocadas en este texto sobre el arte mudéjar aragonés.',
          words: ['El', 'arte', 'mudéjar', 'aragonés', 'combina', 'la', 'tradición', 'griega', 'con', 'estructuras', 'cristianas', 'y', 'brilla', 'con', 'yeserías', 'y', 'techumbres', 'en', 'Zaragoza', 'y', 'Galicia.'],
          wrong: [7, 20],
          why: 'El arte mudéjar de Aragón une la tradición constructiva <b>islámica</b> (no griega) con la cristiana, y tiene sus grandes focos en <b>Teruel</b>, Zaragoza, Calatayud o Tobed (no en Galicia).'
        },
        {
          t: 'match',
          q: 'Une cada grupo de población de la España medieval con su descripción correcta.',
          pairs: [
            ['Mudéjares', 'Musulmanes que vivían en territorio cristiano'],
            ['Mozárabes', 'Cristianos que vivían en territorio de Al-Ándalus'],
            ['Judíos', 'Comunidad que habitaba en barrios llamados juderías']
          ],
          why: 'Estos tres nombres identifican a los grupos culturales y religiosos que convivieron en los reinos cristianos y en Al-Ándalus.'
        },
        {
          t: 'order',
          q: 'Ordena cronológicamente estos estilos artísticos presentes en la península ibérica durante la Edad Media.',
          items: [
            'Arte visigodo en Hispania',
            'Arte califal de Al-Ándalus',
            'Arte románico en el Pirineo aragonés',
            'Arte gótico en las grandes catedrales'
          ],
          why: 'Tras el arte visigodo y el arte califal de Al-Ándalus (siglo X), se difundieron el arte románico (siglos XI-XII) y el arte gótico (siglos XIII-XV).'
        },
        {
          t: 'choice',
          q: '¿En qué catedral aragonesa destaca la decoración escultórica llamada «ajedrezado jaqués»?',
          o: [
            'La catedral de Jaca',
            'La catedral de Huesca',
            'La basílica del Pilar',
            'La catedral de Teruel'
          ],
          a: 0,
          why: 'La catedral de Jaca (siglo XI, estilo románico) difundió este motivo decorativo en piedra por todo el Camino de Santiago aragonés.'
        },
        {
          t: 'num',
          q: '¿Cuántas grandes culturas religiosas convivieron en la península ibérica durante la Edad Media?',
          a: 3,
          u: 'culturas',
          why: 'Se habla de la «España de las tres culturas» por la convivencia, entre intercambios y conflictos, de cristianos, musulmanes y judíos.'
        },
        {
          t: 'choice',
          q: '¿Cuál fue una de las funciones culturales más importantes de monasterios medievales como San Juan de la Peña?',
          o: [
            'Conservar y copiar a mano libros y documentos antiguos en forma de códices',
            'Acuñar la moneda del reino y organizar las ferias marítimas',
            'Dirigir las asociaciones gremiales de herreros y zapateros de las ciudades',
            'Cobrar los portazgos de los puertos de montaña y dirigir las Cortes'
          ],
          a: 0,
          why: 'En los escritorios de los monasterios, los monjes copiaron e ilustraron manuscritos (códices) a mano —siglos antes de inventarse la imprenta— que salvaron gran parte del saber de la Antigüedad.'
        }
      ]
    }
  ]
});
