export interface GlossaryTerm {
  id: string;
  term: string;
  letter: string;
  definition: string;
}

const rawGlossaryTerms: Omit<GlossaryTerm, 'id'>[] = [
  // LETRA A (21 términos)
  {
    letter: 'A',
    term: 'Abocado',
    definition: 'Vino que presenta una ligera sensación de dulzor, aunque no llega a ser dulce.',
  },
  {
    letter: 'A',
    term: 'Acacia',
    definition:
      'Aroma floral que puede aparecer en ciertos vinos blancos; también es una madera usada ocasionalmente en la crianza.',
  },
  {
    letter: 'A',
    term: 'Acerado',
    definition:
      'Matiz de color amarillo pálido con reflejos que recuerdan al acero; suele describir blancos jóvenes y frescos.',
  },
  {
    letter: 'A',
    term: 'Acerbo',
    definition:
      'Vino excesivamente áspero, duro y astringente, generalmente por una combinación de acidez elevada y taninos agresivos.',
  },
  {
    letter: 'A',
    term: 'Acescencia',
    definition:
      'Alteración microbiológica que produce aromas avinagrados por la formación de ácido acético.',
  },
  {
    letter: 'A',
    term: 'Acidez',
    definition:
      'Sensación fresca y vivaz del vino, originada principalmente por sus ácidos naturales. Es clave para el equilibrio y la capacidad de evolución.',
  },
  {
    letter: 'A',
    term: 'Acidez volátil',
    definition:
      'Fracción de la acidez formada sobre todo por ácido acético y sus derivados. En exceso puede recordar al vinagre o al esmalte de uñas.',
  },
  {
    letter: 'A',
    term: 'Aguja',
    definition:
      'Sensación ligera de burbujas de dióxido de carbono, perceptible en algunos vinos tranquilos.',
  },
  {
    letter: 'A',
    term: 'Aireación',
    definition:
      'Contacto controlado del vino con el aire para favorecer la expresión aromática o suavizar ciertas sensaciones.',
  },
  {
    letter: 'A',
    term: 'Albariza',
    definition:
      'Suelo blanco, rico en carbonato cálcico y con gran capacidad de retención de humedad, característico de zonas de Jerez.',
  },
  {
    letter: 'A',
    term: 'Alcohol',
    definition:
      'Etanol producido durante la fermentación alcohólica. Aporta cuerpo, volumen y sensación cálida.',
  },
  {
    letter: 'A',
    term: 'Alcohol potencial',
    definition:
      'Estimación del grado alcohólico que podría alcanzarse si los azúcares presentes en el mosto fermentaran completamente.',
  },
  {
    letter: 'A',
    term: 'Aloque',
    definition:
      'Vino de color intermedio entre el tinto y el clarete, tradicional en algunas zonas de España.',
  },
  {
    letter: 'A',
    term: 'Amargor',
    definition:
      'Sensación gustativa básica que puede aparecer en el final de boca. En intensidad moderada puede formar parte del carácter del vino.',
  },
  {
    letter: 'A',
    term: 'Ampelografía',
    definition:
      'Disciplina que estudia e identifica las variedades de vid mediante sus características botánicas.',
  },
  {
    letter: 'A',
    term: 'Añada',
    definition: 'Año en que se vendimiaron las uvas con las que se elaboró un vino.',
  },
  {
    letter: 'A',
    term: 'Añejo',
    definition:
      'Vino que ha permanecido un tiempo prolongado en crianza o guarda, según el uso legal o tradicional de cada región.',
  },
  {
    letter: 'A',
    term: 'Antocianos',
    definition:
      'Pigmentos fenólicos responsables de buena parte del color rojo, violáceo y azulado de los vinos tintos.',
  },
  {
    letter: 'A',
    term: 'A.O.C. / A.O.P.',
    definition:
      'Sistemas de denominación de origen protegida que vinculan un producto con un territorio y unas normas de producción.',
  },
  {
    letter: 'A',
    term: 'Armonía',
    definition:
      'Equilibrio entre los componentes del vino —acidez, alcohol, taninos, dulzor y aromas— sin que uno domine de forma desproporcionada.',
  },
  {
    letter: 'A',
    term: 'Astringencia',
    definition:
      'Sensación de sequedad y aspereza en las encías y la lengua, causada principalmente por la interacción de los taninos con las proteínas de la saliva.',
  },

  // LETRA B (14 términos)
  {
    letter: 'B',
    term: 'Barrica',
    definition:
      'Recipiente de madera, generalmente de roble, utilizado para fermentar o criar vino. Su tamaño y uso influyen en el aporte de oxígeno y aromas.',
  },
  {
    letter: 'B',
    term: 'Bâtonnage',
    definition:
      'Técnica de remover las lías finas durante la crianza, habitualmente en barrica o depósito, para aportar volumen y complejidad.',
  },
  {
    letter: 'B',
    term: 'Bentonita',
    definition:
      'Arcilla empleada como clarificante para retirar proteínas inestables y prevenir turbideces en el vino.',
  },
  {
    letter: 'B',
    term: 'Biodinámica',
    definition:
      'Enfoque agrícola que considera la viña como un organismo integrado y utiliza preparados y calendarios específicos; sus prácticas y resultados deben evaluarse críticamente.',
  },
  {
    letter: 'B',
    term: 'Biodiversidad',
    definition:
      'Variedad de organismos vivos presentes en el viñedo y su entorno, importante para el equilibrio ecológico.',
  },
  {
    letter: 'B',
    term: 'Blanc de blancs',
    definition:
      'Expresión francesa para un espumoso blanco elaborado exclusivamente con uvas blancas.',
  },
  {
    letter: 'B',
    term: 'Blanc de noirs',
    definition:
      'Espumoso blanco elaborado con uvas tintas, prensadas con mínima extracción de color.',
  },
  {
    letter: 'B',
    term: 'Blando',
    definition: 'Vino con escasa acidez y poca vivacidad, que puede percibirse plano.',
  },
  {
    letter: 'B',
    term: 'Bodega',
    definition:
      'Instalación donde se elaboran, almacenan, crían o embotellan los vinos; también puede designar a la empresa productora.',
  },
  {
    letter: 'B',
    term: 'Botrytis cinerea',
    definition:
      'Hongo que, bajo condiciones específicas, puede provocar podredumbre noble y concentrar azúcares y aromas en la uva.',
  },
  {
    letter: 'B',
    term: 'Bouquet',
    definition:
      'Conjunto de aromas desarrollados durante la crianza y evolución del vino, especialmente en botella.',
  },
  {
    letter: 'B',
    term: 'Brix',
    definition:
      'Escala que expresa la concentración aproximada de sólidos solubles, utilizada para estimar el azúcar de la uva o del mosto.',
  },
  {
    letter: 'B',
    term: 'Brut',
    definition:
      'Categoría de dulzor de los espumosos que indica un contenido bajo de azúcar, conforme a los límites normativos aplicables.',
  },
  {
    letter: 'B',
    term: 'Brut nature',
    definition:
      'Espumoso al que no se añade licor de expedición o cuyo contenido de azúcar residual se encuentra en el nivel más bajo de la clasificación.',
  },

  // LETRA C (18 términos)
  {
    letter: 'C',
    term: 'Cabernet Franc',
    definition:
      'Variedad tinta originaria de Francia, de maduración generalmente más temprana que Cabernet Sauvignon y frecuente en Burdeos y el Loira.',
  },
  {
    letter: 'C',
    term: 'Cabernet Sauvignon',
    definition:
      'Variedad tinta internacional, de piel gruesa y taninos marcados, capaz de producir vinos estructurados y aptos para la guarda.',
  },
  {
    letter: 'C',
    term: 'Cápsula',
    definition: 'Cubierta que protege la parte superior del cuello de la botella y el cierre.',
  },
  {
    letter: 'C',
    term: 'Carbonatación',
    definition: 'Incorporación o presencia de dióxido de carbono disuelto en el vino.',
  },
  {
    letter: 'C',
    term: 'Casta',
    definition: 'Término usado en algunos lugares como sinónimo de variedad de uva.',
  },
  {
    letter: 'C',
    term: 'Cata',
    definition:
      'Evaluación del vino mediante la vista, el olfato, el gusto y las sensaciones táctiles; puede ser técnica, analítica o recreativa.',
  },
  {
    letter: 'C',
    term: 'Cava',
    definition:
      'Vino espumoso español con denominación de origen protegida, elaborado mediante el método tradicional y sujeto a normas específicas.',
  },
  {
    letter: 'C',
    term: 'Cepa',
    definition:
      'En el uso vitivinícola, planta de vid; coloquialmente también se emplea para referirse a una variedad, aunque no son términos idénticos.',
  },
  {
    letter: 'C',
    term: 'Chaptalización',
    definition:
      'Adición regulada de azúcar al mosto antes o durante la fermentación para aumentar el grado alcohólico potencial; su autorización depende de la región.',
  },
  {
    letter: 'C',
    term: 'Chardonnay',
    definition:
      'Variedad blanca originaria de Borgoña, muy adaptable, capaz de expresar el clima, el suelo y las decisiones de elaboración.',
  },
  {
    letter: 'C',
    term: 'Charmat',
    definition:
      'Método de elaboración de espumosos en el que la segunda fermentación ocurre en depósitos cerrados presurizados.',
  },
  {
    letter: 'C',
    term: 'Clarete',
    definition:
      'Estilo tradicional de vino de color ligero, elaborado con uvas tintas y blancas o mediante técnicas de extracción suave; su definición varía regionalmente.',
  },
  {
    letter: 'C',
    term: 'Clima',
    definition:
      'Conjunto de condiciones atmosféricas habituales de una región que influyen en el ciclo de la vid y la maduración de la uva.',
  },
  {
    letter: 'C',
    term: 'Crianza',
    definition:
      'Proceso de evolución del vino antes de salir al mercado, en recipientes como barricas, depósitos o botellas.',
  },
  {
    letter: 'C',
    term: 'Crianza sobre lías',
    definition:
      'Maduración del vino en contacto con las levaduras y partículas que quedan tras la fermentación, con posibles aportes de textura y complejidad.',
  },
  {
    letter: 'C',
    term: 'Cru',
    definition:
      'Término francés que identifica un viñedo, pago o lugar de cultivo reconocido por su calidad o clasificación, según la región.',
  },
  {
    letter: 'C',
    term: 'Cuerpo',
    definition:
      'Sensación de peso, volumen y estructura del vino en la boca, relacionada con alcohol, extracto, glicerol y otros componentes.',
  },
  {
    letter: 'C',
    term: 'Cuvée',
    definition:
      'Mezcla o selección de vinos destinada a una elaboración o embotellado particular; su significado cambia según la región.',
  },

  // LETRA D (9 términos)
  {
    letter: 'D',
    term: 'Decantación',
    definition:
      'Trasiego del vino a un decantador, normalmente para separar sedimentos y, en ocasiones, favorecer su aireación.',
  },
  {
    letter: 'D',
    term: 'Degüelle',
    definition:
      'Operación del método tradicional de espumosos que expulsa las lías acumuladas en el cuello de la botella.',
  },
  {
    letter: 'D',
    term: 'Denominación de origen',
    definition:
      'Sistema que identifica vinos vinculados a un territorio y sometidos a reglas de producción, variedades y controles.',
  },
  {
    letter: 'D',
    term: 'Desfangado',
    definition:
      'Separación de partículas sólidas del mosto antes de la fermentación, especialmente habitual en blancos.',
  },
  {
    letter: 'D',
    term: 'Despalillado',
    definition:
      'Separación de las bayas del raspón o escobajo antes de la fermentación o maceración.',
  },
  {
    letter: 'D',
    term: 'Dióxido de carbono',
    definition:
      'Gas producido durante la fermentación y responsable de la efervescencia de los vinos espumosos; también puede proteger el vino de la oxidación.',
  },
  {
    letter: 'D',
    term: 'D.O.C.',
    definition:
      'Sigla de Denominación de Origen Controlada, utilizada en distintos países con alcances normativos propios.',
  },
  {
    letter: 'D',
    term: 'D.O.C.G.',
    definition:
      'Categoría italiana de Denominación de Origen Controlada y Garantizada, con requisitos adicionales de control y garantía.',
  },
  {
    letter: 'D',
    term: 'Dulzor',
    definition: 'Sensación gustativa asociada principalmente al azúcar residual del vino.',
  },

  // LETRA E (11 términos)
  {
    letter: 'E',
    term: 'Edafología',
    definition:
      'Ciencia que estudia los suelos, sus propiedades y su relación con los organismos y cultivos.',
  },
  {
    letter: 'E',
    term: 'Elegante',
    definition:
      'Descriptor subjetivo para un vino equilibrado, armónico y de expresión refinada, sin excesos dominantes.',
  },
  {
    letter: 'E',
    term: 'Enología',
    definition:
      'Ciencia y conjunto de técnicas relacionadas con la elaboración, conservación y análisis del vino.',
  },
  {
    letter: 'E',
    term: 'Enólogo',
    definition:
      'Profesional con formación especializada en ciencias y técnicas de elaboración del vino.',
  },
  {
    letter: 'E',
    term: 'Envero',
    definition:
      'Etapa del ciclo de la vid en la que las bayas cambian de color, se ablandan y comienzan una fase decisiva de maduración.',
  },
  {
    letter: 'E',
    term: 'Equilibrio',
    definition:
      'Relación armónica entre acidez, alcohol, taninos, dulzor, fruta y demás componentes del vino.',
  },
  {
    letter: 'E',
    term: 'Espaldera',
    definition:
      'Sistema de conducción de la vid en el que los brotes se guían sobre alambres y estructuras verticales.',
  },
  {
    letter: 'E',
    term: 'Espumoso',
    definition:
      'Vino que contiene una concentración significativa de dióxido de carbono disuelto y presenta burbujas al servirlo.',
  },
  {
    letter: 'E',
    term: 'Estructura',
    definition:
      'Conjunto de elementos que dan forma y sostén al vino en boca, como acidez, taninos, alcohol y extracto.',
  },
  {
    letter: 'E',
    term: 'Evolución',
    definition: 'Transformación de aromas, sabores, color y textura del vino con el tiempo.',
  },
  {
    letter: 'E',
    term: 'Extracción',
    definition:
      'Obtención de color, taninos y compuestos aromáticos desde las partes sólidas de la uva durante la maceración.',
  },

  // LETRA F (11 términos)
  {
    letter: 'F',
    term: 'Fermentación alcohólica',
    definition:
      'Proceso en el que las levaduras transforman los azúcares del mosto principalmente en alcohol etílico y dióxido de carbono.',
  },
  {
    letter: 'F',
    term: 'Fermentación maloláctica',
    definition:
      'Transformación del ácido málico en ácido láctico por acción de bacterias lácticas; suele reducir la sensación de acidez.',
  },
  {
    letter: 'F',
    term: 'Filoxera',
    definition:
      'Insecto originario de América que devastó gran parte de los viñedos europeos en el siglo XIX; se combate principalmente mediante portainjertos resistentes.',
  },
  {
    letter: 'F',
    term: 'Final de boca',
    definition:
      'Persistencia de sensaciones gustativas y aromáticas después de tragar o escupir el vino.',
  },
  {
    letter: 'F',
    term: 'Fino',
    definition: 'Estilo de vino generoso de Jerez, seco y criado bajo velo de flor.',
  },
  {
    letter: 'F',
    term: 'Flavonoides',
    definition:
      'Familia de compuestos fenólicos de la uva y el vino que incluye pigmentos y taninos.',
  },
  {
    letter: 'F',
    term: 'Flor',
    definition:
      'Velo de levaduras que se desarrolla sobre ciertos vinos generosos y los protege parcialmente de la oxidación, aportando aromas característicos.',
  },
  {
    letter: 'F',
    term: 'Franco',
    definition:
      'Vino de aromas limpios y definidos, sin defectos perceptibles; también puede describir un suelo de textura equilibrada.',
  },
  {
    letter: 'F',
    term: 'Frizzante',
    definition:
      'Vino ligeramente burbujeante, con presión de dióxido de carbono inferior a la habitual en un espumoso.',
  },
  {
    letter: 'F',
    term: 'Fruta negra',
    definition:
      'Familia descriptiva de aromas que recuerda a mora, ciruela negra, arándano o cassis.',
  },
  {
    letter: 'F',
    term: 'Fruta roja',
    definition: 'Familia aromática que evoca cereza, fresa, frambuesa o grosella roja.',
  },

  // LETRA G (8 términos)
  {
    letter: 'G',
    term: 'Garnacha',
    definition:
      'Variedad tinta de amplia difusión, conocida como Grenache en Francia y otros países; produce desde vinos ligeros hasta tintos concentrados.',
  },
  {
    letter: 'G',
    term: 'Glicerol',
    definition:
      'Compuesto formado durante la fermentación que contribuye a la sensación de suavidad y volumen en boca.',
  },
  {
    letter: 'G',
    term: 'Gota',
    definition:
      'Vino de lágrima o primera fracción que escurre con poca presión; el uso del término varía según la región.',
  },
  {
    letter: 'G',
    term: 'Grado alcohólico',
    definition:
      'Porcentaje de alcohol etílico en volumen que contiene un vino, expresado habitualmente como % vol.',
  },
  {
    letter: 'G',
    term: 'Gran reserva',
    definition:
      'Categoría legal de envejecimiento en determinados países y denominaciones, con requisitos específicos de tiempo y condiciones.',
  },
  {
    letter: 'G',
    term: 'Granvas',
    definition:
      'Depósito de gran capacidad utilizado para la segunda fermentación de espumosos por el método Charmat.',
  },
  {
    letter: 'G',
    term: 'Guarda',
    definition:
      'Periodo durante el cual un vino se conserva para su evolución, en botella u otro recipiente adecuado.',
  },
  {
    letter: 'G',
    term: 'Gusto',
    definition:
      'Conjunto de sensaciones percibidas en la boca, incluyendo sabores básicos, textura, temperatura y persistencia.',
  },

  // LETRA H (4 términos)
  {
    letter: 'H',
    term: 'Hectárea',
    definition:
      'Unidad de superficie equivalente a 10.000 metros cuadrados, utilizada para medir viñedos.',
  },
  {
    letter: 'H',
    term: 'Herbáceo',
    definition:
      'Descriptor aromático que recuerda a hierba, hojas o vegetales verdes; puede ser varietal o consecuencia de una maduración insuficiente.',
  },
  {
    letter: 'H',
    term: 'Hollejo',
    definition:
      'Piel de la baya de uva, donde se concentran pigmentos, aromas y buena parte de los taninos.',
  },
  {
    letter: 'H',
    term: 'Humedad',
    definition:
      'Contenido de agua en el ambiente o en el suelo; influye en el desarrollo de la vid y en la presión de enfermedades.',
  },

  // LETRA I (4 términos)
  {
    letter: 'I',
    term: 'IGP',
    definition:
      'Indicación Geográfica Protegida: figura que vincula un producto con un territorio y establece condiciones de producción menos restrictivas que algunas denominaciones de origen.',
  },
  {
    letter: 'I',
    term: 'Intensidad aromática',
    definition: 'Grado de fuerza o potencia con que se perciben los aromas del vino.',
  },
  {
    letter: 'I',
    term: 'Irisación',
    definition:
      'Reflejos o matices de color que aparecen en la superficie o el borde del vino al observarlo.',
  },
  {
    letter: 'I',
    term: 'Isla de calor',
    definition:
      'Fenómeno por el que un área presenta temperaturas superiores a las de su entorno; puede darse en zonas urbanas y afectar microclimas.',
  },

  // LETRA J (3 términos)
  {
    letter: 'J',
    term: 'Jerez',
    definition:
      'Vino generoso elaborado en el marco de la denominación de origen Jerez-Xérès-Sherry, en Andalucía, con diversos estilos de crianza y dulzor.',
  },
  {
    letter: 'J',
    term: 'Joven',
    definition:
      'Vino comercializado sin una crianza prolongada, pensado generalmente para expresar fruta y frescura.',
  },
  {
    letter: 'J',
    term: 'Juventud',
    definition:
      'Estado de evolución en el que predominan los aromas primarios y la vivacidad del vino.',
  },

  // LETRA K (2 términos)
  {
    letter: 'K',
    term: 'Kabinett',
    definition:
      'Categoría tradicional alemana de Prädikatswein elaborada con uvas de madurez determinada; puede dar vinos secos o con dulzor, según el estilo.',
  },
  {
    letter: 'K',
    term: 'Kosher',
    definition:
      'Vino elaborado y manipulado conforme a las normas alimentarias judías, bajo supervisión y certificación correspondiente.',
  },

  // LETRA L (9 términos)
  {
    letter: 'L',
    term: 'Lagar',
    definition:
      'Espacio o recipiente donde se pisan o prensan las uvas y se obtiene el mosto.',
  },
  {
    letter: 'L',
    term: 'Lágrimas',
    definition:
      'Surcos que se forman en las paredes de la copa después de agitar el vino; dependen de factores como alcohol, tensión superficial y temperatura, y no son una medida directa de calidad.',
  },
  {
    letter: 'L',
    term: 'Largo',
    definition:
      'Vino cuyas sensaciones aromáticas y gustativas permanecen durante un tiempo prolongado tras la degustación.',
  },
  {
    letter: 'L',
    term: 'Levaduras',
    definition:
      'Microorganismos responsables de transformar los azúcares del mosto en alcohol y otros compuestos durante la fermentación.',
  },
  {
    letter: 'L',
    term: 'Lías',
    definition:
      'Restos de levaduras y otras partículas que se depositan después de la fermentación.',
  },
  {
    letter: 'L',
    term: 'Licor de expedición',
    definition:
      'Mezcla añadida tras el degüelle en el método tradicional para ajustar el estilo y el nivel de azúcar del espumoso.',
  },
  {
    letter: 'L',
    term: 'Licor de tiraje',
    definition:
      'Mezcla de vino, azúcar y levaduras que se añade para provocar la segunda fermentación en botella en el método tradicional.',
  },
  {
    letter: 'L',
    term: 'Limpidez',
    definition:
      'Grado de transparencia y ausencia de partículas en suspensión en el vino.',
  },
  {
    letter: 'L',
    term: 'Lote',
    definition:
      'Conjunto de botellas o producto elaborado bajo condiciones identificables y homogéneas.',
  },

  // LETRA M (13 términos)
  {
    letter: 'M',
    term: 'Maceración',
    definition:
      'Contacto del mosto o vino con hollejos, semillas y, en ocasiones, raspones para extraer color, aromas y taninos.',
  },
  {
    letter: 'M',
    term: 'Maceración carbónica',
    definition:
      'Técnica en la que racimos o bayas enteras fermentan parcialmente en una atmósfera rica en dióxido de carbono, generando vinos muy frutales.',
  },
  {
    letter: 'M',
    term: 'Malbec',
    definition:
      'Variedad tinta originaria del suroeste de Francia, ampliamente reconocida por su desarrollo en Argentina.',
  },
  {
    letter: 'M',
    term: 'Maloláctica',
    definition: 'Forma abreviada de referirse a la fermentación maloláctica.',
  },
  {
    letter: 'M',
    term: 'Maridaje',
    definition:
      'Combinación de vino y alimento que busca generar armonía, contraste o complementariedad entre ambos.',
  },
  {
    letter: 'M',
    term: 'Merlot',
    definition:
      'Variedad tinta de Burdeos, apreciada por su textura amable, fruta y taninos generalmente redondos.',
  },
  {
    letter: 'M',
    term: 'Método ancestral',
    definition:
      'Técnica de elaboración de espumosos en la que la fermentación termina en botella, sin realizar necesariamente una segunda fermentación separada.',
  },
  {
    letter: 'M',
    term: 'Método tradicional',
    definition:
      'Método de elaboración de espumosos en el que la segunda fermentación ocurre dentro de la botella que llegará al consumidor.',
  },
  {
    letter: 'M',
    term: 'Microclima',
    definition:
      'Condiciones climáticas particulares de un lugar pequeño, como una parcela o ladera, que pueden diferir del entorno.',
  },
  {
    letter: 'M',
    term: 'Millesimé',
    definition:
      'Término francés para un espumoso de añada, elaborado con uvas de una cosecha determinada.',
  },
  {
    letter: 'M',
    term: 'Monastrell',
    definition:
      'Variedad tinta conocida como Mourvèdre en Francia y Mataró en otros lugares; suele producir vinos de color y estructura.',
  },
  {
    letter: 'M',
    term: 'Mosto',
    definition:
      'Zumo de uva obtenido por estrujado o prensado, antes de completar la fermentación alcohólica.',
  },
  {
    letter: 'M',
    term: 'Mousse',
    definition:
      'Sensación y aspecto de la espuma que se forma al servir un vino espumoso.',
  },

  // LETRA N (5 términos)
  {
    letter: 'N',
    term: 'Nariz',
    definition: 'Término de cata que se refiere al conjunto de aromas que se perciben en el vino.',
  },
  {
    letter: 'N',
    term: 'Nervio',
    definition:
      'Expresión que describe vivacidad y energía, generalmente asociadas a una acidez marcada y bien integrada.',
  },
  {
    letter: 'N',
    term: 'Neutro',
    definition: 'Vino o variedad de expresión aromática discreta, sin rasgos dominantes.',
  },
  {
    letter: 'N',
    term: 'Nivel de llenado',
    definition:
      'Altura del vino dentro de la botella; en vinos de guarda se observa para evaluar posibles pérdidas o evaporación.',
  },
  {
    letter: 'N',
    term: 'Notas terciarias',
    definition:
      'Aromas desarrollados durante la crianza y evolución, como cuero, tabaco, frutos secos, sotobosque o especias.',
  },

  // LETRA O (5 términos)
  {
    letter: 'O',
    term: 'Oídio',
    definition:
      'Enfermedad fúngica de la vid que afecta hojas y racimos y puede perjudicar la maduración de la uva.',
  },
  {
    letter: 'O',
    term: 'Olfato',
    definition:
      'Sentido que permite percibir los compuestos volátiles responsables de los aromas del vino.',
  },
  {
    letter: 'O',
    term: 'Orujo',
    definition:
      'Residuo sólido de la uva tras el prensado, compuesto por pieles, semillas y, según el proceso, raspones.',
  },
  {
    letter: 'O',
    term: 'Oxidación',
    definition:
      'Reacción del vino con el oxígeno que puede modificar color, aroma y sabor; controlada puede formar parte de ciertos estilos, pero en exceso es un defecto.',
  },
  {
    letter: 'O',
    term: 'Oxidativo',
    definition:
      'Estilo de elaboración o crianza en el que el vino evoluciona con exposición deliberada al oxígeno.',
  },

  // LETRA P (13 términos)
  {
    letter: 'P',
    term: 'Pámpano',
    definition: 'Brote verde y tierno de la vid que se desarrolla durante el ciclo vegetativo.',
  },
  {
    letter: 'P',
    term: 'Parcela',
    definition:
      'Porción delimitada de terreno dentro de un viñedo; puede tener características propias de suelo, orientación y microclima.',
  },
  {
    letter: 'P',
    term: 'Persistencia',
    definition: 'Duración de las sensaciones aromáticas y gustativas después de la degustación.',
  },
  {
    letter: 'P',
    term: 'pH',
    definition:
      'Medida de la acidez activa del vino. Influye en estabilidad microbiológica, color y percepción gustativa.',
  },
  {
    letter: 'P',
    term: 'Pinot Noir',
    definition:
      'Variedad tinta de piel fina, originaria de Borgoña, sensible al clima y capaz de producir vinos elegantes y complejos.',
  },
  {
    letter: 'P',
    term: 'Poda',
    definition:
      'Corte de sarmientos y partes de la vid para regular su crecimiento, producción y estructura.',
  },
  {
    letter: 'P',
    term: 'Polifenoles',
    definition:
      'Familia de compuestos de la uva y el vino que incluye taninos y antocianos, relevantes para color, estructura y evolución.',
  },
  {
    letter: 'P',
    term: 'Portainjerto',
    definition:
      'Parte inferior de una vid injertada que aporta el sistema radicular y determinadas características de adaptación al suelo y resistencia.',
  },
  {
    letter: 'P',
    term: 'Prädikatswein',
    definition:
      'Categoría superior de vino alemán basada en niveles de madurez de la uva en cosecha, sin chaptalización en la categoría.',
  },
  {
    letter: 'P',
    term: 'Premier Cru',
    definition:
      'Expresión francesa que significa primer crecimiento o pago de primera categoría; su alcance depende de la clasificación regional.',
  },
  {
    letter: 'P',
    term: 'Prensado',
    definition:
      'Operación mecánica para extraer el mosto o vino de las uvas o de sus partes sólidas.',
  },
  {
    letter: 'P',
    term: 'Primarios, aromas',
    definition:
      'Aromas procedentes principalmente de la variedad de uva y de la fruta, como flores, frutas y hierbas.',
  },
  {
    letter: 'P',
    term: 'Puntaje',
    definition:
      'Valor numérico asignado por un crítico, concurso o guía para expresar una evaluación; depende de su escala y metodología.',
  },

  // LETRA Q (2 términos)
  {
    letter: 'Q',
    term: 'Quebrado',
    definition:
      'Vino que ha sufrido una alteración de su limpidez, color o estabilidad; el significado técnico puede variar según el contexto.',
  },
  {
    letter: 'Q',
    term: 'Quinta',
    definition:
      'Término portugués para una finca o propiedad agrícola, frecuentemente asociada a una explotación vitivinícola.',
  },

  // LETRA R (9 términos)
  {
    letter: 'R',
    term: 'Racimo',
    definition: 'Conjunto de bayas de uva unidas al raspón.',
  },
  {
    letter: 'R',
    term: 'Raspón',
    definition:
      'Estructura leñosa o herbácea que sostiene las bayas dentro del racimo; también llamado escobajo.',
  },
  {
    letter: 'R',
    term: 'Redondo',
    definition: 'Descriptor de un vino equilibrado, suave y sin aristas perceptibles.',
  },
  {
    letter: 'R',
    term: 'Reducción',
    definition:
      'Conjunto de aromas que pueden aparecer por condiciones de escasez de oxígeno; algunos desaparecen con aireación, otros indican defectos.',
  },
  {
    letter: 'R',
    term: 'Reserva',
    definition:
      'Mención o categoría de envejecimiento regulada en algunas regiones; sus requisitos dependen de la legislación local.',
  },
  {
    letter: 'R',
    term: 'Retrogusto',
    definition:
      'Sensaciones aromáticas y gustativas que permanecen después de tragar o escupir el vino.',
  },
  {
    letter: 'R',
    term: 'Riesling',
    definition:
      'Variedad blanca originaria de Alemania, de gran capacidad para expresar el clima y producir vinos secos o dulces.',
  },
  {
    letter: 'R',
    term: 'Roble',
    definition:
      'Madera utilizada habitualmente en barricas para la crianza; puede aportar compuestos aromáticos y permitir una microoxigenación.',
  },
  {
    letter: 'R',
    term: 'Rosado',
    definition:
      'Vino elaborado con uvas tintas mediante un contacto limitado con los hollejos, o por otros métodos autorizados.',
  },

  // LETRA S (10 términos)
  {
    letter: 'S',
    term: 'Sangrado',
    definition:
      'Separación de una parte del mosto de un depósito de tinto para concentrar la proporción de sólidos en el volumen restante.',
  },
  {
    letter: 'S',
    term: 'Sarmiento',
    definition: 'Rama anual de la vid, que puede podarse durante el reposo vegetativo.',
  },
  {
    letter: 'S',
    term: 'Seco',
    definition:
      'Vino con bajo contenido de azúcar residual, dentro de los límites establecidos para cada categoría.',
  },
  {
    letter: 'S',
    term: 'Selección de racimos',
    definition:
      'Práctica de escoger racimos en el viñedo o bodega para controlar calidad y homogeneidad.',
  },
  {
    letter: 'S',
    term: 'Semidulce',
    definition:
      'Categoría de vino con una cantidad de azúcar residual superior a la de un vino seco, según límites normativos.',
  },
  {
    letter: 'S',
    term: 'Sommelier',
    definition:
      'Profesional especializado en servicio, selección, conservación y comunicación del vino y otras bebidas, especialmente en restauración.',
  },
  {
    letter: 'S',
    term: 'Sotobosque',
    definition:
      'Familia de aromas que recuerda a hojas húmedas, hongos, tierra, musgo y vegetación de bosque.',
  },
  {
    letter: 'S',
    term: 'Sulfitos',
    definition:
      'Compuestos derivados del dióxido de azufre, utilizados en enología como antioxidantes y antimicrobianos; deben declararse según la normativa aplicable.',
  },
  {
    letter: 'S',
    term: 'Sur lie',
    definition:
      'Expresión francesa que significa sobre lías; describe vinos que permanecen en contacto con sus lías.',
  },
  {
    letter: 'S',
    term: 'Syrah',
    definition:
      'Variedad tinta originaria del valle del Ródano, conocida como Shiraz en varios países; produce vinos especiados y estructurados.',
  },

  // LETRA T (12 términos)
  {
    letter: 'T',
    term: 'Tánico',
    definition: 'Vino con presencia notable de taninos, que generan estructura y astringencia.',
  },
  {
    letter: 'T',
    term: 'Tanino',
    definition:
      'Compuesto fenólico presente en pieles, semillas, raspones y madera, responsable de buena parte de la astringencia y estructura de los tintos.',
  },
  {
    letter: 'T',
    term: 'Tanino dulce',
    definition:
      'Expresión sensorial para describir taninos maduros, suaves y menos secantes; no significa que el vino tenga azúcar.',
  },
  {
    letter: 'T',
    term: 'Tanino verde',
    definition:
      'Tanino que se percibe duro, vegetal o agresivo, asociado a menudo con madurez fenólica insuficiente.',
  },
  {
    letter: 'T',
    term: 'Temperatura de servicio',
    definition:
      'Temperatura a la que se recomienda servir un vino para favorecer su expresión y equilibrio.',
  },
  {
    letter: 'T',
    term: 'Terroir',
    definition:
      'Concepto que integra suelo, clima, topografía, biodiversidad, variedades y prácticas humanas que influyen en la identidad de un vino.',
  },
  {
    letter: 'T',
    term: 'Terroso',
    definition: 'Descriptor aromático que recuerda a tierra húmeda, suelo o raíces.',
  },
  {
    letter: 'T',
    term: 'Tinto',
    definition:
      'Vino elaborado mediante extracción de color y compuestos de las pieles de uvas tintas.',
  },
  {
    letter: 'T',
    term: 'Tipicidad',
    definition:
      'Conjunto de características que permiten reconocer la identidad habitual de una variedad, región o estilo.',
  },
  {
    letter: 'T',
    term: 'Tranquilo',
    definition:
      'Vino sin una presión significativa de dióxido de carbono; se contrapone a espumoso o de aguja.',
  },
  {
    letter: 'T',
    term: 'Trasiego',
    definition:
      'Transferencia del vino de un recipiente a otro para separarlo de sedimentos o gestionar su crianza.',
  },
  {
    letter: 'T',
    term: 'Turbidez',
    definition:
      'Pérdida de transparencia causada por partículas en suspensión; puede ser deliberada en algunos vinos sin filtrar.',
  },

  // LETRA U (3 términos)
  {
    letter: 'U',
    term: 'Ullage',
    definition:
      'Término inglés para el espacio vacío entre el vino y el cierre de la botella o recipiente; aumenta por evaporación o pérdidas.',
  },
  {
    letter: 'U',
    term: 'Umbral de percepción',
    definition:
      'Concentración mínima de una sustancia que una persona puede detectar sensorialmente.',
  },
  {
    letter: 'U',
    term: 'Uva',
    definition:
      'Fruto de la vid utilizado para elaborar vino; su composición depende de variedad, clima, suelo y manejo del viñedo.',
  },

  // LETRA V (14 términos)
  {
    letter: 'V',
    term: 'Variedad',
    definition:
      'Tipo de vid con características genéticas y ampelográficas propias, como Tempranillo, Chardonnay o Carménère.',
  },
  {
    letter: 'V',
    term: 'Vaso de precipitados',
    definition:
      'Recipiente de laboratorio utilizado en análisis enológicos; no es una copa de cata.',
  },
  {
    letter: 'V',
    term: 'Velo de flor',
    definition:
      'Capa de levaduras que se desarrolla en la superficie de ciertos vinos, especialmente en la crianza biológica de Jerez.',
  },
  {
    letter: 'V',
    term: 'Vendimia',
    definition: 'Recolección de las uvas destinadas a la elaboración del vino.',
  },
  {
    letter: 'V',
    term: 'Veraison',
    definition:
      'Término francés equivalente a envero: fase en que la uva cambia de color e inicia la maduración.',
  },
  {
    letter: 'V',
    term: 'Vid',
    definition: 'Planta trepadora del género Vitis, cuyo fruto se utiliza para elaborar vino.',
  },
  {
    letter: 'V',
    term: 'Vigor',
    definition:
      'Capacidad de crecimiento vegetativo de la vid, expresada en desarrollo de brotes y hojas.',
  },
  {
    letter: 'V',
    term: 'Vino de guarda',
    definition:
      'Vino con estructura y equilibrio adecuados para evolucionar favorablemente durante un periodo de conservación.',
  },
  {
    letter: 'V',
    term: 'Vino de hielo',
    definition:
      'Vino dulce elaborado con uvas que se cosechan congeladas de manera natural en la vid, bajo condiciones climáticas específicas.',
  },
  {
    letter: 'V',
    term: 'Vino generoso',
    definition:
      'Categoría de vinos especiales, a menudo fortificados, elaborados mediante prácticas tradicionales y reguladas.',
  },
  {
    letter: 'V',
    term: 'Vino naranja',
    definition:
      'Vino blanco elaborado mediante maceración prolongada del mosto con los hollejos, lo que le aporta color y estructura.',
  },
  {
    letter: 'V',
    term: 'Vino natural',
    definition:
      'Expresión usada para vinos elaborados con mínima intervención; no existe una definición legal universal y las prácticas pueden variar.',
  },
  {
    letter: 'V',
    term: 'Vinosidad',
    definition:
      'Sensación aromática y gustativa que recuerda al carácter propio del vino; término tradicional y subjetivo.',
  },
  {
    letter: 'V',
    term: 'Volátil',
    definition:
      'Relacionado con compuestos que pasan fácilmente al estado gaseoso; en cata suele aludir a la acidez volátil.',
  },

  // LETRA W (3 términos)
  {
    letter: 'W',
    term: 'Wine bar',
    definition:
      'Establecimiento especializado en ofrecer vinos por copa o botella, a menudo acompañados de alimentos.',
  },
  {
    letter: 'W',
    term: 'Wine pairing',
    definition: 'Expresión inglesa equivalente a maridaje de vino y comida.',
  },
  {
    letter: 'W',
    term: 'Wine tourism',
    definition: 'Enoturismo: actividad turística vinculada a viñedos, bodegas, catas y cultura del vino.',
  },

  // LETRA X (2 términos)
  {
    letter: 'X',
    term: 'Xarel·lo',
    definition:
      'Variedad blanca tradicional de Cataluña, una de las principales uvas utilizadas en la elaboración de Cava.',
  },
  {
    letter: 'X',
    term: 'Xérès',
    definition:
      'Nombre francés de Jerez; aparece en la denominación Jerez-Xérès-Sherry.',
  },

  // LETRA Y (2 términos)
  {
    letter: 'Y',
    term: 'Yeast',
    definition:
      'Término inglés para levadura; microorganismo que transforma los azúcares del mosto durante la fermentación.',
  },
  {
    letter: 'Y',
    term: 'Yema',
    definition:
      'Primera fracción del mosto que se obtiene con un prensado muy suave o por escurrido, según el método de elaboración.',
  },

  // LETRA Z (3 términos)
  {
    letter: 'Z',
    term: 'Zarcillo',
    definition:
      'Órgano filamentoso de la vid que le permite sujetarse a soportes mientras crece.',
  },
  {
    letter: 'Z',
    term: 'Zinfandel',
    definition:
      'Variedad tinta muy asociada a California, genéticamente relacionada con Primitivo de Italia y Crljenak Kaštelanski de Croacia.',
  },
  {
    letter: 'Z',
    term: 'Zona vitivinícola',
    definition:
      'Área geográfica donde se cultiva la vid y se elaboran vinos con características y prácticas propias.',
  },
];

function slugifyTerm(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const glossaryTerms: GlossaryTerm[] = [...rawGlossaryTerms]
  .sort((a, b) => {
    const letterCmp = a.letter.localeCompare(b.letter, 'es');
    if (letterCmp !== 0) return letterCmp;
    return a.term.localeCompare(b.term, 'es', { sensitivity: 'base' });
  })
  .map((item) => ({
    ...item,
    id: `${item.letter.toLowerCase()}-${slugifyTerm(item.term)}`,
  }));
