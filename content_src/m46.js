Adv.register(46, {
  stations: [
    {
      title: 'Fuentes, cronología y Prehistoria en Aragón',
      intro: [
        { i: '🔎', h: 'Las fuentes y las cinco edades de la historia', p: 'Para investigar el pasado usamos <b>fuentes históricas</b>: <b>materiales</b> (herramientas, monedas, edificios), <b>escritas</b> (cartas, leyes, libros), <b>orales</b> (relatos y entrevistas) y <b>gráficas</b> (pinturas, mapas, fotos).<br>Dividimos la historia humana en cinco etapas: <b>Prehistoria</b> (hasta la escritura), <b>Edad Antigua</b> (hasta el 476 d. C.), <b>Edad Media</b> (hasta 1492), <b>Edad Moderna</b> (hasta 1789) y <b>Edad Contemporánea</b> (hasta hoy).' },
        { i: '⏳', h: 'Cronología: a. C., d. C. y cálculo de siglos', p: 'Contamos los años desde el nacimiento de Cristo: los años <b>a. C.</b> (antes de Cristo) se cuentan hacia atrás (el 500 a. C. es anterior al 200 a. C.) y los <b>d. C.</b> (después de Cristo) hacia delante.<br>Un <b>siglo</b> dura <b>100 años</b> y se escribe en números romanos. Si el año no acaba en 00, quita las dos últimas cifras y <b>suma 1</b> (476 → 4+1 = siglo V; 218 a. C. → 2+1 = siglo III a. C.). Si acaba en 00, no sumes 1 (1800 → siglo XVIII).' },
        { i: '🪨', h: 'La Prehistoria y el arte rupestre aragonés', p: '• <b>Paleolítico</b>: cazadores-recolectores <b>nómadas</b>, piedra tallada, fuego y cuevas.<br>• <b>Neolítico</b>: surge la <b>agricultura y ganadería</b>; vida <b>sedentaria</b> en aldeas, piedra pulida, cerámica y telar.<br>• <b>Edad de los Metales</b>: cobre, bronce y hierro; primeras ciudades, comercio y megalitos.<br>En Aragón brilla el <b>arte rupestre del arco mediterráneo</b> (Patrimonio Mundial), con escenas al aire libre en el <b>río Vero</b> (Huesca), <b>Albarracín</b> (Teruel) o <b>Caspe</b>.' }
      ],
      ex: [
        {
          t: 'sort',
          q: 'Clasifica cada ejemplo según el tipo de fuente histórica al que pertenece.',
          cats: ['Fuente material', 'Fuente escrita', 'Fuente oral'],
          items: [
            { x: 'Una vasija de cerámica y un hacha de piedra', c: 0 },
            { x: 'Los restos de una muralla y unas monedas antiguas', c: 0 },
            { x: 'Una carta antigua y un código de leyes en pergamino', c: 1 },
            { x: 'Un tratado de paz escrito en latín y una crónica antigua', c: 1 },
            { x: 'El relato grabado de un abuelo contando su infancia', c: 2 },
            { x: 'Una canción popular transmitida de voz en voz', c: 2 }
          ],
          why: 'Las fuentes materiales son objetos y restos físicos; las escritas usan textos; y las orales recogen testimonios hablados o cantados.'
        },
        {
          t: 'num',
          q: '¿Cuántos años comprende un siglo?',
          a: 100,
          u: 'años',
          why: 'Un siglo equivale a 100 años (mientras que una década son 10 años, un lustro son 5 años y un milenio son 1000 años).'
        },
        {
          t: 'choice',
          q: 'Si una batalla ocurrió en el año 218 a. C., ¿a qué siglo pertenece?',
          o: ['Siglo III a. C.', 'Siglo II a. C.', 'Siglo I a. C.', 'Siglo XXI a. C.'],
          a: 0,
          why: 'Como 218 no termina en 00, quitamos las dos últimas cifras (2) y sumamos 1 (2 + 1 = 3): pertenece al siglo III a. C.'
        },
        {
          t: 'order',
          q: 'Ordena de la más antigua a la más reciente las cinco grandes etapas en las que dividimos el pasado humano.',
          items: ['Prehistoria', 'Edad Antigua', 'Edad Media', 'Edad Moderna', 'Edad Contemporánea'],
          why: 'La Prehistoria da paso a la Edad Antigua y, tras el fin del Imperio romano de Occidente, llegan la Edad Media, la Edad Moderna y la Edad Contemporánea.'
        },
        {
          t: 'tf',
          q: 'El año 600 a. C. es más antiguo que el año 150 a. C.',
          a: true,
          why: 'Antes de Cristo (a. C.) los años se cuentan hacia atrás: cuanto mayor es el número, más lejos está en el pasado.'
        },
        {
          t: 'tf',
          q: 'En el Paleolítico los grupos humanos ya vivían en grandes ciudades amuralladas, practicaban la agricultura y fundían hierro.',
          a: false,
          why: 'En el Paleolítico eran nómadas que cazaban, pescaban y recolectaban con piedra tallada; la agricultura surgió en el Neolítico y los metales después.'
        },
        {
          t: 'match',
          q: 'Une cada etapa de la Prehistoria con su avance o forma de vida principal.',
          pairs: [
            ['Paleolítico', 'Nómadas que cazan, recolectan y usan piedra tallada'],
            ['Neolítico', 'Sedentarios con agricultura, ganadería y cerámica'],
            ['Edad de los Metales', 'Uso de cobre, bronce y hierro; ciudades y comercio']
          ],
          why: 'La Prehistoria evoluciona de cazadores nómadas (Paleolítico) a agricultores sedentarios (Neolítico) y artesanos metalúrgicos (Edad de los Metales).'
        },
        {
          t: 'choice',
          q: '¿Qué gran invento marca el final de la Prehistoria y el comienzo de la Edad Antigua?',
          o: [
            'La invención de la escritura',
            'El descubrimiento del fuego',
            'La llegada de Colón a América en 1492',
            'La caída del Imperio romano de Occidente'
          ],
          a: 0,
          why: 'La aparición de los primeros documentos escritos (hacia el 3500-3000 a. C.) marca el inicio de la Edad Antigua.'
        },
        {
          t: 'tap',
          q: 'Caza las dos palabras equivocadas en este resumen sobre el Neolítico.',
          words: ['En', 'el', 'Neolítico', 'los', 'grupos', 'humanos', 'inventaron', 'la', 'imprenta,', 'se', 'hicieron', 'nómadas', 'y', 'trabajaron', 'la', 'piedra', 'pulida.'],
          wrong: [8, 11],
          why: 'En el Neolítico no existía la imprenta (inventaron la cerámica y el telar, además de la agricultura y la ganadería) y se hicieron <b>sedentarios</b>, no nómadas.'
        },
        {
          t: 'num',
          q: 'El año 1492 marca el inicio de la Edad Moderna. ¿A qué siglo corresponde el año 1492? (Escribe el número).',
          a: 15,
          why: 'Quitamos las dos últimas cifras de 1492 (queda 14) y sumamos 1 porque no acaba en 00: 14 + 1 = 15 (siglo XV).'
        },
        {
          t: 'choice',
          q: '¿Qué rasgo caracteriza al arte rupestre del arco mediterráneo conservado en abrigos de zonas aragonesas como el río Vero o Albarracín?',
          o: [
            'Se pintó en abrigos rocosos al aire libre con escenas de caza y figuras humanas',
            'Se esculpió en mármol dentro de grandes teatros romanos',
            'Consiste en pirámides de ladrillo construidas en la Edad Media'
          ],
          a: 0,
          why: 'Declarado Patrimonio de la Humanidad por la UNESCO, el arte rupestre levantino aragonés destaca por sus escenas humanas y de caza pintadas al aire libre.'
        },
        {
          t: 'sort',
          q: 'Clasifica estos rasgos según correspondan al Paleolítico o al Neolítico.',
          cats: ['Paleolítico', 'Neolítico'],
          items: [
            { x: 'Vida nómada en busca de caza y frutos', c: 0 },
            { x: 'Herramientas de piedra tallada y dominio del fuego', c: 0 },
            { x: 'Cultivo de cereales y cría de ganado', c: 1 },
            { x: 'Poblados estables, vasijas de cerámica y tejidos', c: 1 }
          ],
          why: 'El Paleolítico se basa en la caza nómada y la piedra tallada; el Neolítico introduce la producción de alimentos, el sedentarismo, la cerámica y el tejido.'
        }
      ]
    },
    {
      title: 'Pueblos prerromanos y colonizadores del Mediterráneo',
      intro: [
        { i: '🏺', h: 'Los íberos en la costa y el valle del Ebro', p: 'Antes de Roma, el este y sur peninsular y gran parte del <b>valle del Ebro</b> estaban poblados por los <b>íberos</b> (en Aragón hubo poblados destacados como el <b>Cabezo de Alcalá</b> en Azaila, Teruel).<br>Vivían en poblados fortificados en alto, cultivaban cereales, vid y olivo, hacían cerámica a <b>torno</b>, acuñaban <b>moneda</b> y conocían la <b>escritura</b>.' },
        { i: '🛡️', h: 'Celtas y celtíberos en la Meseta y el Sistema Ibérico', p: '• Los <b>celtas</b> habitaban el norte y oeste peninsular en aldeas fortificadas de casas circulares llamadas <b>castros</b>; vivían de la ganadería y dominaban el <b>hierro</b>, sin usar moneda ni escritura.<br>• En las tierras del <b>Sistema Ibérico</b> (como parte de Teruel y el sur y oeste de Zaragoza: <i>Bilbilis</i>, <i>Contrebia Belaisca</i> o <i>Segeda</i>) vivían los <b>celtíberos</b>, que mezclaron rasgos celtas e íberos y forjaron excelentes armas de hierro.' },
        { i: '⛵', h: 'Colonizadores: fenicios, griegos y cartagineses', p: 'Atraídos por los metales (cobre, plata, estaño) y el comercio, llegaron por el Mediterráneo tres pueblos colonizadores:<br>• <b>Fenicios</b>: fundaron <i>Gadir</i> (Cádiz) y trajeron el <b>alfabeto</b> y el torno alfarero.<br>• <b>Griegos</b>: fundaron <i>Emporion</i> (Ampurias) y difundieron la <b>moneda</b>, la vid y el olivo.<br>• <b>Cartagineses</b>: controlaron <i>Ebusus</i> (Ibiza) y fundaron <i>Cartago Nova</i> (Cartagena); su choque con Roma provocó las <b>guerras púnicas</b>.' }
      ],
      ex: [
        {
          t: 'match',
          q: 'Une cada pueblo prerromano de la península ibérica con su modo de vida y rasgo principal.',
          pairs: [
            ['Íberos', 'Costa mediterránea y valle del Ebro; con escritura y moneda'],
            ['Celtas', 'Ganadería, metalurgia del hierro y sin moneda ni escritura'],
            ['Celtíberos', 'Armas de hierro en las sierras del interior y la Meseta']
          ],
          why: 'Los íberos poblaron el levante y el valle del Ebro con escritura y moneda; los celtas practicaban la ganadería y la forja del hierro; y los celtíberos destacaron por sus armas de hierro en el interior.'
        },
        {
          t: 'sort',
          q: 'Clasifica estos pueblos de la Edad Antigua según fueran pueblos prerromanos peninsulares o colonizadores venidos por el Mediterráneo.',
          cats: ['Pueblo prerromano', 'Pueblo colonizador'],
          items: [
            { x: 'Íberos', c: 0 },
            { x: 'Celtas', c: 0 },
            { x: 'Celtíberos', c: 0 },
            { x: 'Fenicios', c: 1 },
            { x: 'Griegos', c: 1 },
            { x: 'Cartagineses', c: 1 }
          ],
          why: 'Íberos, celtas y celtíberos habitaban ya la península antes de Roma; fenicios, griegos y cartagineses llegaron navegando por el Mediterráneo para comerciar.'
        },
        {
          t: 'choice',
          q: '¿Qué gran aportación cultural introdujeron los fenicios en la península ibérica y sirve de base a nuestra escritura actual?',
          o: [
            'El alfabeto',
            'El derecho romano y los acueductos de piedra',
            'El calendario juliano y el hormigón romano',
            'La construcción de grandes calzadas militares por toda Hispania'
          ],
          a: 0,
          why: 'Los fenicios difundieron el alfabeto fonético y el torno alfarero en sus contactos comerciales con los pueblos del sur y levante; las calzadas, el derecho o los acueductos llegaron siglos después con Roma.'
        },
        {
          t: 'tf',
          q: 'Los celtíberos habitaban zonas del Sistema Ibérico (como el oeste de Zaragoza y parte de Teruel) y combinaban rasgos culturales celtas e íberos.',
          a: true,
          why: 'En tierras aragonesas convivieron íberos en el valle del Ebro y celtíberos en las sierras del Sistema Ibérico y valle del Jalón.'
        },
        {
          t: 'tf',
          q: 'Los pueblos celtas del norte y oeste peninsular fueron quienes fundaron las colonias comerciales de Emporion y Rhode en el Mediterráneo.',
          a: false,
          why: 'Emporion (Ampurias) y Rhode (Rosas) fueron colonias fundadas por navegantes griegos, no por los celtas del interior y noroeste.'
        },
        {
          t: 'match',
          q: 'Une cada pueblo colonizador del Mediterráneo con una aportación o rasgo que lo caracteriza.',
          pairs: [
            ['Fenicios', 'Llegaron desde Oriente, fundaron Gadir y trajeron el torno alfarero'],
            ['Griegos', 'Difundieron la moneda y los cultivos de la vid y el olivo'],
            ['Cartagineses', 'Controlaron Ebusus y chocaron con Roma en las guerras púnicas']
          ],
          why: 'Los fenicios fundaron Gadir (Cádiz) y trajeron el torno; los griegos difundieron la moneda, la vid y el olivo; y los cartagineses controlaron Ebusus (Ibiza) antes de enfrentarse a Roma.'
        },
        {
          t: 'choice',
          q: '¿Cómo se llamaban los poblados fortificados con casas de planta circular típicos de los pueblos celtas?',
          o: ['Castros', 'Dólmenes', 'Anfiteatros', 'Acueductos'],
          a: 0,
          why: 'Los castros eran poblados amurallados situados en alto con viviendas circulares de piedra y techo vegetal.'
        },
        {
          t: 'tap',
          q: 'Caza las dos palabras erróneas en este resumen sobre los pueblos colonizadores.',
          words: ['Los', 'fenicios,', 'griegos', 'y', 'cartagineses', 'navegaron', 'por', 'el', 'Cantábrico', 'fundando', 'colonias', 'costeras', 'e', 'introdujeron', 'el', 'torno', 'alfarero', 'y', 'la', 'pólvora.'],
          wrong: [8, 19],
          why: 'Los colonizadores navegaron por el mar <b>Mediterráneo</b> e introdujeron avances como el <b>torno alfarero</b> o la moneda, nunca la pólvora.'
        },
        {
          t: 'order',
          q: 'Ordena cronológicamente la llegada de estos pueblos mediterráneos a la península ibérica (del más antiguo al más reciente).',
          items: [
            'Llegada de los primeros comerciantes fenicios desde Oriente',
            'Expansión de las colonias griegas por la costa oriental',
            'Consolidación del dominio cartaginés en el sur y levante',
            'Desembarco romano en la península al inicio de la conquista (218 a. C.)'
          ],
          why: 'Primero llegaron los fenicios (hacia el siglo VIII a. C.), después los griegos, más tarde los cartagineses ampliaron su control y en el 218 a. C. desembarcaron los romanos.'
        },
        {
          t: 'choice',
          q: '¿Cómo se llama el importante poblado ibérico conservado en Azaila (Teruel), ejemplo de ciudad prerromana en el valle del Ebro?',
          o: [
            'El Cabezo de Alcalá',
            'El palacio de la Aljafería',
            'La catedral de Jaca',
            'El monasterio de Piedra'
          ],
          a: 0,
          why: 'El yacimiento del Cabezo de Alcalá, en Azaila (Teruel), muestra calles, casas, murallas y cerámica de una próspera ciudad del valle del Ebro.'
        },
        {
          t: 'choice',
          q: '¿Cuál fue el motivo principal por el que fenicios, griegos y cartagineses establecieron colonias en nuestras costas?',
          o: [
            'El comercio marítimo y el acceso a metales como el cobre, la plata y el estaño',
            'Fundar aldeas ganaderas en las cumbres nevadas del interior',
            'Construir grandes calzadas militares hacia el centro de Europa'
          ],
          a: 0,
          why: 'La península ibérica era famosa en el Mediterráneo antiguo por su riqueza minera y su posición estratégica para el comercio.'
        },
        {
          t: 'num',
          q: 'Los pueblos colonizadores llegaron a la península durante el I milenio a. C. ¿Cuántos años dura un milenio?',
          a: 1000,
          u: 'años',
          why: 'Un milenio equivale a 1000 años (es decir, 10 siglos).'
        }
      ]
    },
    {
      title: 'Hispania romana, la romanización y Caesaraugusta',
      intro: [
        { i: '🦅', h: 'La conquista de Hispania y la romanización', p: 'Los romanos desembarcaron en <b>Emporion</b> en el <b>218 a. C.</b> durante las guerras púnicas contra Cartago y tardaron dos siglos en conquistar toda la península (hasta el <b>19 a. C.</b>, con <b>Augusto</b>), venciendo la dura resistencia de ciudades como <b>Numancia</b>.<br>Llamaron a la península <b>Hispania</b> y la dividieron en provincias; con la división de <b>Augusto</b>, todo Aragón quedó integrado en la provincia <b>Tarraconense</b>.' },
        { i: '🏛️', h: 'El legado romano y la colonia de Caesaraugusta', p: 'Con la <b>romanización</b>, Hispania adoptó el <b>latín</b> (origen del castellano, aragonés y catalán), el <b>derecho romano</b> y una red de <b>calzadas</b>, puentes y <b>acueductos</b>.<br>En época del emperador <b>Augusto</b> (hacia el 14 a. C.) se fundó junto al Ebro la colonia de <b>Caesaraugusta</b> (Zaragoza), de la que conservamos el <b>teatro</b>, <b>foro</b>, <b>termas</b>, <b>puerto fluvial</b> y muralla. También destacaron <i>Osca</i>, <i>Bilbilis</i> y <i>Turiaso</i>.' },
        { i: '🏚️', h: 'Fin del Imperio romano de Occidente (476 d. C.)', p: 'Hispania dio a Roma pensadores como <b>Séneca</b>, al poeta hispanorromano <b>Marcial</b> (nacido en <i>Bilbilis</i>) y emperadores como <b>Trajano</b> y <b>Adriano</b>.<br>Sin embargo, a partir del siglo III el Imperio sufrió crisis económicas y la presión de los pueblos germánicos en sus fronteras. En el año <b>476 d. C.</b> cayó el <b>Imperio romano de Occidente</b>, cerrando la <b>Edad Antigua</b> y abriendo la <b>Edad Media</b>.' }
      ],
      ex: [
        {
          t: 'num',
          q: '¿En qué año d. C. cayó el Imperio romano de Occidente, marcando el fin de la Edad Antigua?',
          a: 476,
          why: 'En el año 476 d. C. fue depuesto el último emperador romano de Occidente, hecho que marca el comienzo de la Edad Media.'
        },
        {
          t: 'num',
          q: 'La conquista romana de Hispania empezó en el 218 a. C. y terminó en el 19 a. C. ¿Cuántos años transcurrieron entre esas dos fechas?',
          a: 199,
          u: 'años',
          why: 'Restamos 218 − 19 = 199 años (casi dos siglos de luchas hasta dominar toda la península).'
        },
        {
          t: 'choice',
          q: '¿En honor a qué emperador romano recibió su nombre la colonia de Caesaraugusta?',
          o: [
            'Emperador Augusto (César Augusto)',
            'Emperador Trajano',
            'Emperador Nerón',
            'Emperador Adriano'
          ],
          a: 0,
          why: 'El emperador Octavio Augusto fundó la colonia para soldados veteranos y le dio su propio nombre oficial: Caesaraugusta.'
        },
        {
          t: 'match',
          q: 'Une cada obra o edificio romano con su función en las ciudades de Hispania.',
          pairs: [
            ['Acueducto', 'Transportar agua potable hasta la ciudad'],
            ['Calzada', 'Vía empedrada para comunicar ciudades y legiones'],
            ['Teatro', 'Representar comedias y tragedias ante el público'],
            ['Termas', 'Baños públicos y lugar de reunión ciudadana']
          ],
          why: 'La ingeniería y urbanismo romanos dotaron a Hispania de agua corriente, caminos resistentes, espectáculos y baños públicos.'
        },
        {
          t: 'sort',
          q: 'Clasifica estos elementos según formen parte del legado de la romanización en Hispania o pertenezcan a otras épocas.',
          cats: ['Legado de la romanización', 'Ajeno a Roma'],
          items: [
            { x: 'El latín, base del castellano, aragonés y catalán', c: 0 },
            { x: 'El derecho romano y la red de calzadas y acueductos', c: 0 },
            { x: 'El teatro, foro y puerto fluvial de Caesaraugusta', c: 0 },
            { x: 'Las torres mudéjares de ladrillo y cerámica vidriada', c: 1 },
            { x: 'La máquina de vapor y el ferrocarril industrial', c: 1 }
          ],
          why: 'Roma dejó la lengua latina, las leyes, el trazado urbano y las grandes obras públicas; el mudéjar es medieval y el tren pertenece al siglo XIX.'
        },
        {
          t: 'tf',
          q: 'Hispania llegó a estar tan romanizada que dio a Roma emperadores de origen hispano como Trajano y Adriano.',
          a: true,
          why: 'Trajano (nacido en Itálica, cerca de Sevilla) y su sucesor Adriano (de familia hispana de Itálica) gobernaron el Imperio romano en el siglo II d. C.'
        },
        {
          t: 'tf',
          q: 'La ciudad celtíbera de Numancia se rindió de inmediato y sin combatir cuando llegaron las primeras legiones romanas.',
          a: false,
          why: 'Numancia resistió durante años a los ejércitos romanos y se convirtió en un símbolo de resistencia antes de caer en el 133 a. C.'
        },
        {
          t: 'match',
          q: 'Une cada nombre latino de ciudad romana en el actual territorio de Aragón con su ciudad actual.',
          pairs: [
            ['Caesaraugusta', 'Zaragoza'],
            ['Osca', 'Huesca'],
            ['Bilbilis', 'Calatayud'],
            ['Turiaso', 'Tarazona']
          ],
          why: 'Muchas ciudades actuales de Aragón conservan el recuerdo o la evolución del nombre de sus antiguas ciudades romanas.'
        },
        {
          t: 'order',
          q: 'Ordena cronológicamente estos acontecimientos de la presencia romana en la península ibérica.',
          items: [
            'Desembarco romano en Emporion (218 a. C.)',
            'Guerras celtibéricas y conquista del interior peninsular (siglo II a. C.)',
            'Fundación de la colonia romana de Caesaraugusta (hacia el 14 a. C.)',
            'Caída del Imperio romano de Occidente'
          ],
          why: 'Roma entró en el 218 a. C., sometió el interior peninsular en el siglo II a. C., fundó Caesaraugusta hacia el 14 a. C. y su Imperio occidental cayó en el siglo V d. C.'
        },
        {
          t: 'tap',
          q: 'Caza las dos palabras equivocadas en este texto sobre Caesaraugusta y la romanización.',
          words: ['En', 'tiempos', 'del', 'Alto', 'Imperio', 'se', 'fundó', 'junto', 'al', 'río', 'Tajo', 'la', 'colonia', 'de', 'Caesaraugusta,', 'cuyos', 'habitantes', 'hablaban', 'griego', 'y', 'construyeron', 'teatro', 'y', 'termas.'],
          wrong: [10, 18],
          why: 'Caesaraugusta se fundó junto al río <b>Ebro</b> y sus habitantes adoptaron el <b>latín</b> como lengua común de todo el Imperio occidental.'
        },
        {
          t: 'choice',
          q: '¿A qué provincia romana de Hispania pertenecía todo el actual territorio de Aragón en tiempos de Augusto?',
          o: ['Tarraconense (Tarraconensis)', 'Bética', 'Lusitania'],
          a: 0,
          why: 'Con la división de Augusto, las tierras del valle del Ebro y los Pirineos formaban parte de la extensa provincia Hispania Tarraconensis.'
        },
        {
          t: 'choice',
          q: '¿Qué célebre poeta hispanorromano nació en Bilbilis y triunfó en Roma con sus epigramas?',
          o: ['Marcial', 'Séneca', 'Trajano', 'Quintiliano'],
          a: 0,
          why: 'Marco Valerio Marcial nació en Bilbilis (siglo I d. C.) y fue un célebre poeta latino; Séneca nació en Corduba, Trajano procedía de Itálica y Quintiliano nació en Calagurris (Calahorra).'
        }
      ]
    }
  ]
});
