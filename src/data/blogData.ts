import imgCalendarioCepas from '../assets/images/blog_calendario_cepas_v2.png';
import imgCultura1Copa from '../assets/images/blog_cultura_1_copa.jpg';
import imgCultura2Conversacion from '../assets/images/blog_cultura_2_conversacion.jpg';
import imgCultura3IdiomaCata from '../assets/images/blog_cultura_3_idioma_cata.jpg';
import imgHistoria1Antiguedad from '../assets/images/blog_historia_1_antiguedad.jpg';
import imgHistoria2Naufragio from '../assets/images/blog_vinos_naufragio_1796222437440.jpg';
import imgHistoria3Corchos from '../assets/images/blog_historia_3_corchos.jpg';
import imgHistoria4SinCorbata from '../assets/images/blog_historia_4_sin_corbata.jpg';
import imgRegiones1Terroir from '../assets/images/blog_regiones_1_terroir.jpg';
import imgRegiones2Lavaux from '../assets/images/blog_regiones_2_lavaux.jpg';
import imgRegiones3Qvevri from '../assets/images/blog_mapa_qvevri_1796222442195.jpg';
import imgBodegas1Enologo from '../assets/images/blog_bodegas_1_enologo.jpg';
import imgBodegas2Personalidad from '../assets/images/blog_bodegas_2_personalidad.jpg';
import imgBodegas3Precio from '../assets/images/blog_bodegas_3_precio.jpg';
import imgGastronomia1Platos from '../assets/images/blog_gastronomia_1_platos.jpg';
import imgGastronomia2Pescado from '../assets/images/blog_gastronomia_2_pescado.jpg';
import imgGastronomia3Colombiana from '../assets/images/blog_cocina_colombiana_1796222437247.jpg';
import imgTendencias1Consumidores from '../assets/images/blog_tendencias_1_consumidores.jpg';
import imgTendencias2Envases from '../assets/images/blog_envases_futuro_1796222439586.jpg';
import imgTendencias3IaVinedos from '../assets/images/blog_ia_vinedos_1796222439666.jpg';
import imgExperiencias1Historias from '../assets/images/blog_experiencias_1_historias.jpg';
import imgExperiencias2Cita from '../assets/images/blog_cita_vino_1796222440349.jpg';
import imgEnoturismo1Explorador from '../assets/images/blog_enoturismo_1_explorador.jpg';
import imgEnoturismo2Estancia from '../assets/images/blog_enoturismo_2_estancia.jpg';
import imgEnoturismo3Cata from '../assets/images/blog_enoturismo_3_cata.jpg';

export type BlogCategory =
  | 'Cultura del vino'
  | 'Historia y curiosidades'
  | 'Regiones vitivinícolas'
  | 'Bodegas y productores'
  | 'Vino y gastronomía'
  | 'Tendencias de la industria'
  | 'Vinos y experiencias'
  | 'Enoturismo';

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Cultura del vino',
  'Historia y curiosidades',
  'Regiones vitivinícolas',
  'Bodegas y productores',
  'Vino y gastronomía',
  'Tendencias de la industria',
  'Vinos y experiencias',
  'Enoturismo',
];

export const BLOG_CATEGORY_DESCRIPTIONS: Record<BlogCategory, string> = {
  'Cultura del vino':
    'Reflexiones cercanas sobre cómo observar, comprender y conversar alrededor de una copa sin solemnidades innecesarias.',
  'Historia y curiosidades':
    'Relatos fascinantes sobre botellas legendarias, tradiciones milenarias y el papel del vino en la mesa de la humanidad.',
  'Regiones vitivinícolas':
    'Territorios, climas extremos y mapas menos recorridos que demuestran cómo el origen moldea la identidad de cada uva.',
  'Bodegas y productores':
    'El oficio del enólogo, la innovación con sentido y los factores reales detrás del valor de cada botella.',
  'Vino y gastronomía':
    'Principios de equilibrio en la mesa, mitos derribados y una guía completa para maridar la cocina colombiana con vino.',
  'Tendencias de la industria':
    'Nuevas generaciones, envases alternativos y tecnología aplicada a una bebida con siglos de historia.',
  'Vinos y experiencias':
    'La memoria sensorial, las historias compartidas y consejos prácticos para disfrutar cada descorche con naturalidad.',
  Enoturismo:
    'Claves para transformar una visita a bodega en un viaje auténtico por el paisaje, el territorio y sus protagonistas.',
};

export interface PairingTableData {
  title?: string;
  headers: [string, string, string];
  rows: [string, string, string][];
}

export interface GrapeCalendarEntry {
  day: string;
  variety: string;
}

export interface GrapeCalendarMonth {
  month: string;
  entries: GrapeCalendarEntry[];
  emptyNote?: string;
}

export interface GrapeCalendarData {
  title: string;
  subtitle?: string;
  months: GrapeCalendarMonth[];
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: BlogCategory;
  publishedAt: string;
  readTime: string;
  author: string;
  summary: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  isDemoContent: boolean;
  pullQuote?: string;
  tip?: string;
  pairingTable?: PairingTableData;
  grapeCalendar?: GrapeCalendarData;
  sections: {
    heading?: string;
    paragraphs: string[];
  }[];
  relatedServiceSlug?: string;
}

const STORAGE_KEY = 'mauricio_sibarita_cms_articles_v6';

export const initialBlogArticles: BlogArticle[] = [
  // =========================================================================
  // 1. CULTURA DEL VINO (4 artículos)
  // =========================================================================
  {
    id: 'cultura-4',
    slug: 'el-calendario-mundial-de-las-cepas',
    title: 'El Calendario Mundial de las Cepas',
    category: 'Cultura del vino',
    publishedAt: 'Diciembre 2026',
    readTime: '4 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      '365 días para celebrar la cultura del vino: un recorrido de enero a diciembre por las efemérides internacionales de las variedades de uva más emblemáticas y singulares del mundo.',
    image: imgCalendarioCepas,
    imageAlt:
      'Viñedo con racimos de uva tinta y los doce meses del año ilustrando el Calendario Mundial de las Cepas',
    imagePosition: 'object-[center_10%]',
    isDemoContent: false,
    relatedServiceSlug: 'formacion-y-conocimiento',
    sections: [
      {
        heading: '365 días para celebrar la cultura del vino',
        paragraphs: [
          'El vino también tiene su calendario de celebraciones. A lo largo del año, distintas fechas invitan a descubrir, recordar y brindar por las variedades de uva que dan vida a algunos de los vinos más interesantes del mundo. El Calendario Mundial de las Cepas reúne estas efemérides en un recorrido de enero a diciembre: desde variedades reconocidas internacionalmente, como Malbec, Syrah, Chardonnay y Cabernet Sauvignon, hasta otras que despiertan la curiosidad, como Furmint, Xinomavro, Mavrud o Saperavi.',
          'Más que una lista de fechas, es una invitación a explorar la diversidad del universo vitivinícola, conocer el origen y las particularidades de cada cepa, probar nuevas etiquetas y compartir historias alrededor de una copa. Porque el vino se disfruta… y también se celebra.',
        ],
      },
    ],
    grapeCalendar: {
      title: 'Calendario Mundial de las Cepas',
      subtitle: 'Efemérides internacionales de enero a diciembre',
      months: [
        {
          month: 'Enero',
          emptyNote: 'Sin fecha internacional destacada',
          entries: [],
        },
        {
          month: 'Febrero',
          entries: [
            { day: '1', variety: 'Furmint' },
            { day: '16', variety: 'Syrah' },
          ],
        },
        {
          month: 'Marzo',
          entries: [{ day: '13', variety: 'Riesling' }],
        },
        {
          month: 'Abril',
          entries: [
            { day: '14', variety: 'Tannat' },
            { day: '17', variety: 'Malbec' },
            { day: '24', variety: 'Viognier' },
            { day: '27', variety: 'Marselan' },
          ],
        },
        {
          month: 'Mayo',
          entries: [
            { day: '1', variety: 'Sauvignon Blanc' },
            { day: '9', variety: 'Moscato' },
            { day: '17', variety: 'Pinot Grigio' },
            { day: '21', variety: 'Chardonnay' },
          ],
        },
        {
          month: 'Junio',
          entries: [
            { day: '12', variety: 'Verdejo' },
            { day: '13', variety: 'Chenin Blanc' },
            { day: '21', variety: 'Lambrusco' },
          ],
        },
        {
          month: 'Julio',
          entries: [{ day: '23', variety: 'Shiraz' }],
        },
        {
          month: 'Agosto',
          entries: [
            { day: '1', variety: 'Albariño' },
            { day: '13', variety: 'Prosecco' },
            { day: '18', variety: 'Pinot Noir' },
          ],
        },
        {
          month: 'Septiembre',
          entries: [
            { day: '1', variety: 'Cap Classique' },
            { day: '3', variety: 'Cabernet Sauvignon' },
            { day: '4', variety: 'Sangiovese' },
            { day: '18', variety: 'Garnacha' },
          ],
        },
        {
          month: 'Octubre',
          entries: [
            { day: '5', variety: 'Vranec' },
            { day: '6', variety: 'Vinos naranjas' },
            { day: '10', variety: 'Pinotage' },
            { day: '14', variety: 'Prokupac' },
            { day: '23', variety: 'Champagne' },
            { day: '26', variety: 'Mavrud' },
            { day: '29', variety: 'Cariñena' },
          ],
        },
        {
          month: 'Noviembre',
          entries: [
            { day: '1', variety: 'Xinomavro' },
            { day: '7', variety: 'Merlot' },
            { day: '12', variety: 'Tempranillo' },
            { day: '18', variety: 'Zinfandel' },
            { day: '19', variety: 'Gamay' },
            { day: '24', variety: 'Carménère' },
            { day: '30', variety: 'Saperavi' },
          ],
        },
        {
          month: 'Diciembre',
          entries: [
            { day: '1', variety: 'Maratheftiko' },
            { day: '4', variety: 'Cabernet Franc' },
            { day: '10', variety: 'Furmint (Aszú)' },
            { day: '16', variety: 'Pinot Meunier' },
          ],
        },
      ],
    },
  },
  {
    id: 'cultura-1',
    slug: 'el-vino-no-se-toma-se-interpreta',
    title: 'El vino no se toma, se interpreta',
    category: 'Cultura del vino',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'Detenerse unos segundos frente a la copa convierte un simple trago en una conversación honesta con el origen, la cosecha y el momento.',
    image: imgCultura1Copa,
    imageAlt: 'Servicio de vino tinto en copas de cristal reflejando color, textura y atención al detalle',
    isDemoContent: false,
    tip: 'El vino no exige que lo descifres; te invita a conversar con él. Y, como en toda buena conversación, escuchar primero suele ser una gran idea.',
    relatedServiceSlug: 'cultura-y-servicio-del-vino',
    sections: [
      {
        paragraphs: [
          'Hay quien abre una botella, sirve la copa y pregunta si está bueno. Y hay quien se detiene un momento, mira el color, acerca la nariz y trata de entender qué tiene delante. Ninguna de las dos maneras está prohibida; pero la segunda convierte un trago en una conversación.',
          'Interpretar un vino no significa descubrir veinte aromas imposibles ni fingir que uno encuentra recuerdos de un bosque encantado. Significa prestar atención. ¿Es ligero o potente? ¿La acidez despierta la boca? ¿Los taninos acarician o raspan? ¿La fruta se siente fresca, madura o confitada? Son preguntas sencillas que ayudan a reconocer el estilo de una botella.',
          'También importa el contexto. Un vino puede parecer extraordinario en una tarde de amigos y menos memorable durante una cata apresurada. La temperatura, la copa, la comida y hasta nuestro estado de ánimo participan en la experiencia. El vino no llega solo a la mesa: llega acompañado de un lugar, una cosecha y muchas decisiones humanas.',
          'No hace falta hablar como un diccionario para disfrutarlo. Basta con describir lo que uno percibe con honestidad. Si huele a cereza, se dice cereza; si recuerda a una tarde lluviosa, también vale. La percepción es personal, aunque el conocimiento permita afinarla.',
          'La próxima vez que sirvas una copa, regálale unos segundos de atención. Quizá descubras que no necesitabas saber más palabras, sino hacer mejores preguntas.',
        ],
      },
    ],
  },
  {
    id: 'cultura-2',
    slug: 'beber-vino-te-hace-mas-interesante-o-mas-pretencioso',
    title: '¿Beber vino te hace más interesante o solamente más pretencioso?',
    category: 'Cultura del vino',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'La verdadera elegancia alrededor del vino está en compartir historias que conecten a las personas, no en convertir la mesa en un examen.',
    image: imgCultura2Conversacion,
    imageAlt: 'Amigas brindando con copas de vino tinto entre sonrisas y conversación espontánea en una mesa',
    isDemoContent: false,
    tip: 'Una botella puede costar mucho dinero y una conversación puede no valer ni el descorche. Lo interesante no está en la etiqueta que exhibimos, sino en lo que somos capaces de compartir alrededor de ella.',
    relatedServiceSlug: 'cultura-y-servicio-del-vino',
    sections: [
      {
        paragraphs: [
          'Una copa en la mano no convierte a nadie en intelectual, aventurero ni experto en geografía francesa. Tampoco pronunciar correctamente el nombre de una denominación garantiza una conversación memorable. El vino puede acompañar una buena charla, pero no reemplaza la personalidad.',
          'A veces confundimos cultura con ceremonia. Aparecen las copas enormes, las palabras complicadas y ese silencio solemne que parece anunciar la llegada de un examen. De pronto, alguien pregunta qué estamos bebiendo y otro responde con una descripción tan larga que la cena se enfría. El vino, que nació para compartirse, termina convertido en una prueba de admisión.',
          'Conocer sobre vino sí puede hacernos más interesantes, siempre que ese conocimiento abra puertas. Saber de dónde viene una uva, por qué una región tiene determinado clima o qué buscó expresar el productor permite contar historias. Y contar historias conecta a las personas mucho más que recitar fichas técnicas.',
          'La verdadera elegancia está en adaptar el lenguaje al interlocutor. Si alguien empieza a descubrir el vino, no necesita una conferencia sobre polimerización de taninos. Necesita una explicación clara, una recomendación honesta y permiso para decir qué le gusta sin sentirse juzgado.',
          '¿Y la pretensión? Se reconoce cuando el objetivo deja de ser disfrutar y pasa a ser demostrar que sabemos más que los demás. El buen aficionado comparte, pregunta y también admite cuando no conoce algo.',
        ],
      },
    ],
  },
  {
    id: 'cultura-3',
    slug: 'el-extrano-idioma-de-los-amantes-del-vino',
    title: 'El extraño idioma de los amantes del vino',
    category: 'Cultura del vino',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'Acidez, taninos, final largo o piedras mojadas: una guía honesta para entender el vocabulario sensorial sin intimidaciones.',
    image: imgCultura3IdiomaCata,
    imageAlt: 'Servicio de vino blanco en una fila de copas de degustación junto a escupidera de cata',
    isDemoContent: false,
    tip: 'Si para explicar un vino necesitas un traductor, quizá el problema no está en la botella. Está en quien sostiene la copa.',
    relatedServiceSlug: 'formacion-y-conocimiento',
    sections: [
      {
        paragraphs: [
          'En el mundo del vino se escuchan frases que, fuera de una cata, podrían provocar una llamada al médico: “tiene buena acidez”, “aparecen notas de cuero”, “se siente mineral” o “el final es largo”. Tranquilidad: casi siempre estamos hablando de sensaciones, no de accidentes.',
          'El vocabulario del vino intenta poner palabras a percepciones que son difíciles de describir. Cuando alguien menciona frutas rojas puede referirse a recuerdos aromáticos parecidos a cereza, frambuesa o fresa. “Acidez” describe esa sensación fresca que hace salivar. Los taninos, presentes especialmente en tintos, pueden producir una sensación de sequedad en las encías. Y un final largo significa que ciertos sabores y sensaciones permanecen después de tragar o escupir la muestra.',
          '¿Y las piedras mojadas? Es una expresión sensorial usada por algunos catadores para describir determinados perfiles. No significa que hayan triturado el jardín y lo hayan echado al tanque. Tampoco existe una nariz universal: dos personas pueden percibir cosas distintas en la misma copa.',
          'El problema aparece cuando el lenguaje se convierte en una competencia. Una nota de cata no debería ser una exhibición de adjetivos, sino una herramienta para comunicar. Decir “es fresco, de fruta roja y tanino suave” puede orientar mucho más que una lista interminable de metáforas.',
          'La mejor descripción es la que ayuda a otra persona a imaginar el vino y decidir si le gustaría probarlo. Para eso, las palabras deben aclarar, no intimidar.',
        ],
      },
    ],
  },

  // =========================================================================
  // 2. HISTORIA Y CURIOSIDADES (4 artículos)
  // =========================================================================
  {
    id: 'historia-1',
    slug: 'borrachos-de-historia-cuando-el-vino-cambio-el-destino-de-la-humanidad',
    title: 'Borrachos de historia: cuando el vino cambió el destino de la humanidad',
    category: 'Historia y curiosidades',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'Del Mediterráneo antiguo a los monasterios y rutas marítimas: cada copa guarda una pista sobre la agricultura, el comercio y la sociedad que la creó.',
    image: imgHistoria1Antiguedad,
    imageAlt: 'Ánforas antiguas de vino de la Antigüedad conservadas en museo histórico',
    isDemoContent: false,
    tip: 'El vino no escribió todos los capítulos de la historia, pero consiguió una silla en muchísimas de sus reuniones importantes.',
    relatedServiceSlug: 'formacion-y-conocimiento',
    sections: [
      {
        paragraphs: [
          'El vino no ha sido un simple invitado en la historia: muchas veces se sentó en la mesa principal. Ha acompañado rituales religiosos, celebraciones, intercambios comerciales y encuentros diplomáticos. Su recorrido permite observar cómo distintas sociedades cultivaron la vid, organizaron el comercio y construyeron símbolos alrededor de una bebida.',
          'En el mundo antiguo, el vino tuvo un lugar importante en las culturas del Mediterráneo. Griegos y romanos lo integraron a la vida social, aunque su consumo y sus costumbres variaban según la época y la posición de cada persona. Los romanos, además, contribuyeron a extender la viticultura por territorios de Europa occidental. Allí donde avanzaban sus redes comerciales y asentamientos, la vid encontraba nuevas oportunidades.',
          'Más tarde, monasterios y comunidades religiosas conservaron conocimientos agrícolas y prácticas de elaboración en distintas regiones europeas. No fueron los únicos responsables de la expansión del vino, pero sí desempeñaron un papel relevante en algunos territorios. Con el tiempo, rutas marítimas, migraciones y colonizaciones llevaron cepas y técnicas a nuevos continentes.',
          'El vino también aparece en relatos de banquetes, tratados y revoluciones culturales. Pero conviene evitar la leyenda fácil: rara vez una bebida, por sí sola, cambia el curso de la humanidad. Lo que sí hace es acompañar a las personas que toman decisiones, celebran victorias o atraviesan crisis.',
          'Mirar la historia del vino es mirar la historia de la agricultura, la religión, la economía y el gusto. Cada copa contiene una pequeña pista sobre la sociedad que la produjo.',
        ],
      },
    ],
  },
  {
    id: 'historia-2',
    slug: 'vinos-con-pasado-oscuro-botellas-que-sobrevivieron-a-guerras-naufragios-y-tragedias',
    title: 'Vinos con pasado oscuro: botellas que sobrevivieron a guerras, naufragios y tragedias',
    category: 'Historia y curiosidades',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'Botellas rescatadas del fondo del mar o protegidas en cavas olvidadas nos fascinan porque conectan el vino con la huella del tiempo.',
    image: imgHistoria2Naufragio,
    imageAlt: 'Botella histórica cubierta de pátina y sal marina iluminada en una bóveda antigua de piedra',
    isDemoContent: false,
    tip: 'Algunas botellas envejecen en silencio; otras acumulan tantos secretos que uno casi quisiera entrevistarlas antes de abrirlas.',
    relatedServiceSlug: 'consultoria-profesional',
    sections: [
      {
        paragraphs: [
          'Una botella antigua puede parecer una cápsula del tiempo. Algunas han permanecido bajo el mar, otras aparecieron en bodegas olvidadas y unas cuantas sobrevivieron a guerras o cambios de propietarios. Su atractivo no está solamente en el líquido: también está en la historia que las rodea.',
          'Los hallazgos de cargamentos hundidos han ofrecido a investigadores y especialistas la oportunidad de estudiar cómo se transportaba y conservaba el vino. En ciertos naufragios se han recuperado botellas o recipientes que permanecieron durante décadas o siglos bajo el agua. Eso no significa que todo vino rescatado sea bebible. La conservación depende de factores como el cierre, la temperatura, la presión, la luz y el estado del recipiente.',
          'Las guerras también dejaron bodegas expuestas a saqueos, destrucción y abandono. En algunos casos, propietarios y trabajadores escondieron botellas para protegerlas; en otros, colecciones enteras desaparecieron. Las historias más conocidas suelen mezclar documentos, testimonios y leyendas, por lo que conviene distinguir los hechos comprobados de las versiones románticas.',
          '¿Por qué nos fascinan estas botellas? Porque conectan el vino con algo que ninguna ficha técnica puede ofrecer: el paso del tiempo. Una etiqueta desgastada puede despertar preguntas sobre quién la guardó, qué celebró aquella persona y cómo llegó hasta nosotros.',
          'Eso sí, antigüedad no equivale automáticamente a calidad. Un vino puede ser histórico y estar agotado. Antes de descorchar una botella excepcional, se necesita evaluar su procedencia y conservación con ayuda especializada.',
        ],
      },
    ],
  },
  {
    id: 'historia-3',
    slug: 'quien-tuvo-la-brillante-idea-de-meter-el-vino-en-una-botella',
    title: '¿Quién tuvo la brillante idea de meter el vino en una botella?',
    category: 'Historia y curiosidades',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'De las ánforas y toneles al vidrio y el corcho: cómo la botella transformó el transporte, la guarda y las siluetas clásicas del vino.',
    image: imgHistoria3Corchos,
    imageAlt: 'Colección de corchos naturales grabados de diversas botellas y tradiciones vinícolas',
    isDemoContent: false,
    tip: 'La botella hizo mucho más que vestir al vino. Le dio una casa portátil, aunque no deberíamos juzgar el contenido por lo elegante que sea la fachada.',
    relatedServiceSlug: 'formacion-y-conocimiento',
    sections: [
      {
        paragraphs: [
          'Durante siglos, el vino viajó y se almacenó en recipientes muy distintos: ánforas, odres, toneles y otros contenedores disponibles en cada cultura. La botella de vidrio terminó convirtiéndose en protagonista, pero no apareció de un día para otro ni fue obra de un único inventor.',
          'El vidrio se conocía desde la Antigüedad, aunque fabricar recipientes resistentes y uniformes era complejo y costoso. Con mejoras en los hornos y en las técnicas de soplado, las botellas se hicieron más prácticas. En Europa, su uso se extendió progresivamente, especialmente cuando se comprendió que podían facilitar el transporte y el almacenamiento de ciertos vinos.',
          'La botella también cambió la relación del vino con el tiempo. Un cierre adecuado y unas condiciones correctas de guarda permiten que algunos vinos evolucionen dentro del envase. El corcho natural se volvió un compañero importante porque puede ofrecer un cierre eficaz y manejar pequeñas cantidades de intercambio gaseoso, aunque no es el único sistema disponible ni todos los vinos necesitan crianza en botella.',
          'La forma y el tamaño también cuentan historias comerciales y culturales. Las botellas bordelesas, borgoñonas y de otras tradiciones se volvieron referencias reconocibles, pero sus siluetas no son certificados automáticos de calidad. Una botella pesada tampoco garantiza un gran vino: a veces solo significa más vidrio.',
          'Hoy conviven corchos naturales, técnicos, sintéticos, tapas de rosca y otros cierres. La elección depende del estilo, el mercado, el costo y la intención del productor.',
        ],
      },
    ],
  },
  {
    id: 'historia-4',
    slug: 'el-vino-no-necesita-corbata-necesita-buenos-momentos',
    title: 'El vino no necesita corbata, necesita buenos momentos',
    category: 'Historia y curiosidades',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'El vino nació para acompañar mesas familiares, conversaciones espontáneas y curiosidad genuina sin necesidad de solemnidad excesiva.',
    image: imgHistoria4SinCorbata,
    imageAlt: 'Grupo de amigos compartiendo copas de vino tinto y blanco en una mesa informal sin pretensiones',
    isDemoContent: false,
    tip: 'El vino puede ponerse traje de gala cuando la ocasión lo pide, pero no debería olvidar cómo sentarse cómodamente a la mesa.',
    relatedServiceSlug: 'catas-y-experiencias',
    sections: [
      {
        paragraphs: [
          'A veces parece que para disfrutar del vino hay que preparar una ceremonia: mantel impecable, palabras francesas, copas de diseño y una expresión que diga “estoy analizando el bouquet”. Todo eso puede tener su encanto, pero no es un requisito para abrir una botella.',
          'El vino tiene una larga historia de presencia en mesas familiares, reuniones sencillas y celebraciones cotidianas. Su cultura incluye grandes restaurantes y catas especializadas, pero también conversaciones espontáneas y platos preparados sin pretensiones. La elegancia no depende de que todo sea costoso; depende de la atención que ponemos en compartir.',
          'Eso no significa descuidar el servicio. La temperatura adecuada, una copa limpia y una conservación correcta ayudan a disfrutar mejor. Pero esos cuidados deben facilitar la experiencia, no intimidar a quien se acerca por primera vez.',
          'También podemos dejar espacio para la curiosidad. Probar una variedad nueva, preguntar por una región o descubrir un productor pequeño convierte una comida corriente en una oportunidad de aprendizaje. No hace falta memorizar una enciclopedia: basta con estar dispuesto a explorar.',
          'El vino no tiene que justificar su presencia con discursos interminables. Si acompaña bien la comida, despierta una conversación y respeta el momento, ya está cumpliendo una buena misión. Y si no queremos beber alcohol, siempre podemos compartir la mesa con otra bebida.',
        ],
      },
    ],
  },

  // =========================================================================
  // 3. REGIONES VITIVINÍCOLAS (3 artículos)
  // =========================================================================
  {
    id: 'regiones-1',
    slug: 'el-vino-tiene-direccion-por-que-la-misma-uva-sabe-diferente-segun-donde-nace',
    title: 'El vino tiene dirección: ¿por qué la misma uva sabe diferente según dónde nace?',
    category: 'Regiones vitivinícolas',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'Temperatura, sol, altitud, suelo y decisiones humanas explican por qué una misma cepa cambia de acento según el territorio donde crece.',
    image: imgRegiones1Terroir,
    imageAlt: 'Hileras de viñedos al atardecer mostrando suelo, exposición solar y relieve montañoso',
    isDemoContent: false,
    tip: 'La uva pone el apellido; el territorio le da acento. Y como ocurre con las personas, escuchar ese acento puede revelar una buena historia.',
    relatedServiceSlug: 'formacion-y-conocimiento',
    sections: [
      {
        paragraphs: [
          'Imagina dos cocineros que reciben exactamente el mismo ingrediente, pero trabajan en cocinas distintas. Uno tiene fuego suave y abundante tiempo; el otro, calor intenso y una despensa diferente. El resultado difícilmente será idéntico. Con la uva ocurre algo parecido.',
          'Una variedad conserva características propias, pero su expresión cambia según el lugar donde crece. La temperatura influye en la maduración; la cantidad de sol afecta el desarrollo de los componentes de la baya; el agua disponible condiciona el crecimiento de la vid; y la altitud puede modificar las temperaturas y la amplitud térmica. También importan el suelo, la orientación del viñedo, el viento y las prácticas agrícolas.',
          'A ese conjunto de factores se le suele relacionar con el concepto de terroir. No es una fórmula mágica ni significa que el suelo, por sí solo, determine el sabor. Es una manera de entender la interacción entre ambiente, variedad y decisiones humanas.',
          'Por eso un Malbec de Mendoza puede mostrar un perfil distinto al de uno elaborado en otra región, y un Chardonnay de clima fresco puede sentirse diferente al de uno procedente de zonas más cálidas. Incluso dentro de una misma denominación existen diferencias entre parcelas, cosechas y productores.',
          'La próxima vez que pruebes una uva conocida, pregunta de dónde viene. La respuesta puede explicar más que una larga lista de adjetivos. El origen no dicta cada detalle, pero ofrece pistas valiosas sobre el estilo que encontrarás en la copa.',
        ],
      },
    ],
  },
  {
    id: 'regiones-2',
    slug: 'vinedos-al-limite-lugares-donde-producir-vino-parece-una-locura',
    title: 'Viñedos al límite: lugares donde producir vino parece una locura',
    category: 'Regiones vitivinícolas',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'Laderas empinadas, montañas de gran altitud y climas atlánticos ponen a prueba la experiencia del viticultor y el carácter de cada cosecha.',
    image: imgRegiones2Lavaux,
    imageAlt: 'Viñedos en terrazas de piedra construidas sobre laderas empinadas frente al agua',
    isDemoContent: false,
    tip: 'Hay vinos que nacen en lugares tan difíciles que uno sospecha que la vid también tiene espíritu aventurero.',
    relatedServiceSlug: 'turismo-enologico',
    sections: [
      {
        paragraphs: [
          'Hay viñedos que parecen instalados en lugares donde cualquier agricultor sensato pediría vacaciones: laderas empinadas, valles fríos, zonas secas o terrenos de montaña. Sin embargo, allí se producen vinos que despiertan interés precisamente por las condiciones que hacen difícil cultivarlos.',
          'En regiones como el Mosela alemán, algunas viñas crecen sobre pendientes pronunciadas que obligan a trabajar con enorme esfuerzo. En zonas de altura de Argentina, la radiación solar y las diferencias de temperatura entre el día y la noche plantean retos particulares. En territorios atlánticos, el viento y la humedad pueden exigir una vigilancia constante frente a enfermedades de la vid.',
          'No hay que confundir dificultad con calidad automática. Un viñedo extremo no produce necesariamente un vino extraordinario. El desafío consiste en adaptar variedades, conducción de la planta, manejo del suelo y fechas de cosecha a las condiciones reales del lugar. La experiencia del viticultor resulta decisiva.',
          'Estos paisajes también nos recuerdan que la viticultura no es una actividad idéntica en todas partes. Lo que funciona en una llanura cálida puede ser inadecuado en una montaña fría. Y con el cambio climático, algunas regiones están reconsiderando altitudes, variedades y prácticas para proteger sus viñedos.',
          'Visitar uno de estos lugares permite entender el trabajo que hay detrás de cada botella. A veces, antes de admirar el vino, conviene mirar el camino que tuvo que recorrer la persona que cultivó sus uvas.',
        ],
      },
    ],
  },
  {
    id: 'regiones-3',
    slug: 'el-mapa-del-vino-que-nadie-te-enseno',
    title: 'El mapa del vino que nadie te enseñó',
    category: 'Regiones vitivinícolas',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'Georgia, Portugal, Grecia, Eslovenia, Uruguay o Brasil demuestran que la cultura vitivinícola es mucho más amplia que las cinco capitales clásicas.',
    image: imgRegiones3Qvevri,
    imageAlt: 'Ánforas tradicionales georgianas de barro qvevri junto a una copa de vino ámbar y un mapa antiguo',
    isDemoContent: false,
    tip: 'El mundo del vino es demasiado grande para quedarse siempre en las mismas cinco direcciones. A veces, la mejor copa llega desde el rincón menos esperado del mapa.',
    relatedServiceSlug: 'turismo-enologico',
    sections: [
      {
        paragraphs: [
          'Cuando pensamos en países del vino, suelen aparecer Francia, Italia, España, Argentina o Chile. Pero el mapa vitivinícola es mucho más amplio y está lleno de territorios que merecen atención sin necesidad de competir por fama.',
          'Georgia, en el Cáucaso, conserva una tradición milenaria de elaboración en recipientes de barro llamados qvevri, enterrados o parcialmente enterrados. Portugal ofrece una diversidad enorme más allá del Oporto: regiones y variedades locales que expresan paisajes muy diferentes. Grecia trabaja con uvas autóctonas como Assyrtiko, mientras que Eslovenia y Croacia muestran tradiciones regionales de gran personalidad.',
          'También hay proyectos interesantes en países que no suelen ocupar el centro de las conversaciones, como Uruguay, con su vínculo con la Tannat, o Brasil, donde distintas zonas exploran estilos de espumosos y vinos tranquilos. Incluso en lugares de clima inesperado, productores experimentan con variedades y técnicas adaptadas a sus condiciones.',
          'Explorar regiones menos conocidas no significa buscar rarezas por obligación. Significa ampliar el repertorio y descubrir que la cultura del vino no tiene una sola capital. Cada territorio aporta variedades, costumbres, paisajes y maneras de entender la mesa.',
          'Una buena forma de empezar es elegir una uva autóctona, investigar dónde se cultiva y probar una botella de un productor confiable. Después, compara estilos y pregunta qué hace particular a ese lugar.',
        ],
      },
    ],
  },

  // =========================================================================
  // 4. BODEGAS Y PRODUCTORES (3 artículos)
  // =========================================================================
  {
    id: 'bodegas-1',
    slug: 'el-senor-de-las-uvas-que-pasa-por-la-cabeza-de-quien-crea-un-vino',
    title: 'El señor de las uvas: ¿qué pasa por la cabeza de quien crea un vino?',
    category: 'Bodegas y productores',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'Desde la parcela hasta la fermentación y la crianza: detrás de cada botella hay cientos de decisiones técnicas y creativas del enólogo.',
    image: imgBodegas1Enologo,
    imageAlt: 'Enólogo rellenando y cuidando barricas de roble durante la crianza del vino en bodega',
    isDemoContent: false,
    tip: 'El enólogo no hace magia, aunque a veces tenga que resolver problemas que parecen necesitar una varita y tres barricas de paciencia.',
    relatedServiceSlug: 'consultoria-profesional',
    sections: [
      {
        paragraphs: [
          'El enólogo no recibe una receta universal que diga cuánto aroma, color o elegancia debe tener cada botella. Su trabajo consiste en tomar decisiones técnicas y creativas a partir de la uva disponible, el estado de la cosecha, el estilo buscado y las condiciones de la bodega.',
          'Todo empieza mucho antes de la fermentación. En el viñedo se decide cómo manejar la planta, cuándo cosechar y qué parcelas pueden expresar mejor el objetivo del productor. Una vez llegan las uvas, aparecen nuevas preguntas: ¿se despalilla todo o una parte? ¿Se fermenta con levaduras seleccionadas o espontáneas? ¿Qué temperatura conviene? ¿Cuánto tiempo debe permanecer el vino en contacto con pieles y semillas?',
          'Después llega la crianza, si el estilo la requiere. El acero inoxidable, el hormigón, la madera y otros recipientes no son simples adornos: cada uno ofrece condiciones distintas. La barrica puede aportar aromas y modificar la evolución del vino, pero usar más madera no significa elaborar mejor.',
          'La decisión más difícil quizá sea saber cuándo intervenir y cuándo dejar que el proceso avance. Hay productores que buscan precisión y consistencia; otros priorizan mínima intervención y expresión del lugar. No existe un único camino correcto, siempre que el vino esté bien elaborado y responda a una intención clara.',
          'La próxima vez que visites una bodega, pregunta al enólogo qué decisión le quitó más horas de sueño durante la última cosecha. Es probable que escuches una historia mucho más interesante que una explicación de catálogo.',
        ],
      },
    ],
  },
  {
    id: 'bodegas-2',
    slug: 'bodegas-con-personalidad-cuando-hacer-vino-es-tambien-romper-las-reglas',
    title: 'Bodegas con personalidad: cuando hacer vino es también romper las reglas',
    category: 'Bodegas y productores',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'La innovación enológica cobra verdadero sentido cuando dialoga con la tradición, respeta el origen y responde a preguntas concretas con método.',
    image: imgBodegas2Personalidad,
    imageAlt: 'Tanques de fermentación de hormigón oscuro en una bodega contemporánea con identidad propia',
    isDemoContent: false,
    tip: 'En el vino, como en la vida, no todas las reglas están para romperse. Pero algunas merecen, por lo menos, una buena pregunta y una copa para pensarlo.',
    relatedServiceSlug: 'comunicacion-y-representacion',
    sections: [
      {
        paragraphs: [
          'La tradición es una gran maestra, pero no tiene por qué convertirse en una cárcel. En distintas regiones, productores han cuestionado prácticas establecidas para explorar nuevas formas de expresar la uva y el territorio.',
          'Algunos recuperan variedades autóctonas que estuvieron cerca del abandono. Otros experimentan con fermentaciones en recipientes de barro, hormigón o materiales alternativos. Hay bodegas que reducen el uso de madera para mostrar una fruta más directa, mientras otras revisitan técnicas antiguas como la fermentación con racimos enteros o el contacto prolongado con pieles en vinos blancos.',
          'Romper reglas no consiste en hacer algo extravagante para llamar la atención. Una innovación tiene sentido cuando responde a una pregunta: ¿puede esta variedad adaptarse mejor al clima? ¿Podemos trabajar el suelo de manera más sostenible? ¿Qué ocurre si cambiamos el recipiente o la fecha de cosecha? El experimento debe tener método, evaluación y responsabilidad.',
          'También conviene recordar que lo “natural”, lo “tradicional” o lo “moderno” no son garantías automáticas de calidad. Un vino de mínima intervención puede ser magnífico o presentar defectos; una bodega tecnológica puede elaborar con sensibilidad y respeto por el origen.',
          'Las bodegas con personalidad son aquellas capaces de explicar por qué hacen lo que hacen. No necesitan despreciar a sus vecinos ni declarar obsoleta toda la historia del vino. Pueden dialogar con ella, conservar lo que funciona y atreverse a probar.',
        ],
      },
    ],
  },
  {
    id: 'bodegas-3',
    slug: 'la-botella-tiene-secretos-lo-que-nunca-te-cuentan-sobre-el-precio-de-un-vino',
    title: 'La botella tiene secretos: lo que nunca te cuentan sobre el precio de un vino',
    category: 'Bodegas y productores',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'Viñedo, crianza, logística, impuestos y valor de marca explican por qué una botella cuesta diez, treinta o trescientos dólares, y cómo comprar con criterio.',
    image: imgBodegas3Precio,
    imageAlt: 'Selección de botellas de vino en estantería junto a copas de cristal en una tienda especializada',
    isDemoContent: false,
    tip: 'El precio está escrito en la etiqueta de la tienda; el placer no. Y ese último no siempre necesita tres ceros.',
    relatedServiceSlug: 'consultoria-profesional',
    sections: [
      {
        paragraphs: [
          '¿Por qué una botella cuesta diez, treinta o trescientos dólares? La respuesta no cabe en una sola palabra, y tampoco se explica únicamente por la calidad del líquido.',
          'El precio comienza en el viñedo. La tierra, la ubicación, la pendiente, el rendimiento por hectárea y el trabajo manual pueden elevar los costos. Una parcela difícil de mecanizar exige más horas de labor. Una cosecha pequeña puede reducir la cantidad disponible, aunque eso no convierte automáticamente el vino en excepcional.',
          'En la bodega se suman otros factores: selección de uvas, tecnología, barricas, tiempo de crianza, personal, energía y almacenamiento. Después aparecen el embotellado, el diseño, el transporte, los impuestos, la distribución y los márgenes comerciales. En mercados de importación, la logística y la carga tributaria pueden influir de forma importante en el precio final.',
          'También interviene el valor de marca. La reputación de una región, la trayectoria del productor, las puntuaciones, la demanda y la escasez pueden posicionar una botella en segmentos muy altos. Ese precio refleja una mezcla de costos, prestigio y mercado, no una garantía de que a todos les gustará más.',
          'Entonces, ¿cómo comprar con criterio? Define cuánto quieres gastar, piensa en la ocasión y pregunta por el estilo que disfrutas. Un buen comerciante o sommelier puede ayudarte a encontrar productores menos conocidos que ofrezcan gran relación entre calidad y precio.',
        ],
      },
    ],
  },

  // =========================================================================
  // 5. VINO Y GASTRONOMÍA (3 artículos)
  // =========================================================================
  {
    id: 'gastronomia-1',
    slug: 'matrimonios-peligrosos-cuando-el-vino-y-la-comida-no-se-soportan',
    title: 'Matrimonios peligrosos: cuando el vino y la comida no se soportan',
    category: 'Vino y gastronomía',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'Intensidad, salsas, acidez y picante determinan si un vino y un plato encuentran equilibrio o chocan en el paladar.',
    image: imgGastronomia1Platos,
    imageAlt: 'Plato gastronómico con salsa intensa servido en mesa junto a copas de vino blanco y espumoso',
    isDemoContent: false,
    tip: 'Antes de presentar al vino con el plato, averigua cómo se llevan. No todas las citas terminan en un matrimonio feliz.',
    relatedServiceSlug: 'catas-y-experiencias',
    sections: [
      {
        paragraphs: [
          'Hay parejas gastronómicas que parecen hechas la una para la otra y otras que necesitan terapia. Un vino muy tánico junto a un pescado delicado puede dominarlo; un blanco demasiado ligero frente a una carne con salsa intensa puede desaparecer sin dejar rastro. El maridaje no es una boda obligatoria: es una búsqueda de equilibrio.',
          'Una regla útil es pensar en intensidad. Preparaciones delicadas suelen agradecer vinos que no las aplasten, mientras platos robustos pueden necesitar estructura y concentración. La acidez también importa: un vino fresco puede limpiar la sensación grasa de ciertos alimentos y devolver energía al siguiente bocado.',
          'Las salsas suelen ser más decisivas que el ingrediente principal. No es lo mismo un pollo a la plancha que uno servido con una salsa cremosa, cítrica o picante. Por eso, recomendar “blanco para pescado y tinto para carne” es una simplificación que deja por fuera la mitad de la historia.',
          'El picante merece atención especial. El alcohol puede intensificar la sensación de ardor, mientras que un vino con algo de dulzor y buena frescura puede resultar más amable en determinadas preparaciones. Con alimentos muy ácidos, conviene que el vino tenga acidez suficiente para no parecer plano.',
          '¿Y si la combinación no funciona? No hay que dramatizar. Cambia el orden, prueba un sorbo de agua o elige otra botella. El paladar aprende experimentando, no obedeciendo mandamientos.',
        ],
      },
    ],
  },
  {
    id: 'gastronomia-2',
    slug: 'quien-dijo-que-el-vino-blanco-es-para-el-pescado-y-el-tinto-para-la-carne',
    title: '¿Quién dijo que el vino blanco es para el pescado y el tinto para la carne?',
    category: 'Vino y gastronomía',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'La gastronomía tiene más matices que un semáforo: mirar el plato completo y jugar con afinidad o contraste abre un mundo de posibilidades.',
    image: imgGastronomia2Pescado,
    imageAlt: 'Filete de salmón sellado con pimienta y especias servido sobre plato oscuro para maridaje versátil',
    isDemoContent: false,
    tip: 'El maridaje no necesita policía. Necesita curiosidad, buen producto y una mesa con ganas de experimentar.',
    relatedServiceSlug: 'cultura-y-servicio-del-vino',
    sections: [
      {
        paragraphs: [
          'La frase parece sencilla y ha sobrevivido en muchas mesas: blanco para pescado, tinto para carne. El problema es que la gastronomía tiene más matices que un semáforo y el vino también.',
          'Un pescado graso, como el salmón, puede funcionar con ciertos tintos ligeros y poco tánicos, especialmente si la preparación tiene intensidad. Un pollo asado puede acompañarse con un blanco estructurado o un tinto delicado. Y una carne roja servida con salsa cítrica o hierbas puede pedir una combinación distinta a la de un corte a la parrilla.',
          'La clave está en mirar el plato completo. Importan la grasa, la acidez, el dulzor, el picante, las hierbas, la cocción y la intensidad de la salsa. También importa el estilo del vino: no todos los blancos son ligeros ni todos los tintos son potentes.',
          'Una buena estrategia consiste en buscar afinidad o contraste. Un vino ácido puede equilibrar una preparación grasa; uno aromático puede acompañar ingredientes herbales; un tinto con taninos firmes puede encontrar aliados en proteínas y preparaciones ricas, aunque la salsa y el método de cocción cambian el resultado.',
          'Las reglas tradicionales sirven como punto de partida, no como sentencia. La mejor combinación es la que hace que el plato y el vino se entiendan sin que uno silencie al otro.',
          'La próxima vez que alguien diga que el pescado prohíbe el tinto, sonríe y pregunta qué pescado, qué salsa y qué vino tiene en mente.',
        ],
      },
    ],
  },
  {
    id: 'gastronomia-3',
    slug: 'la-cocina-colombiana-tambien-se-marida-con-vino',
    title: 'La cocina colombiana también se marida con vino',
    category: 'Vino y gastronomía',
    publishedAt: 'Diciembre 2026',
    readTime: '5 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'Desde la lechona y el ajiaco hasta la posta cartagenera, la mamona y el rondón: descorchando el mito con una guía de 23 platos colombianos.',
    image: imgGastronomia3Colombiana,
    imageAlt: 'Gastronomía colombiana con empanadas, patacones y posta cartagenera maridada con copas de vino tinto y blanco',
    isDemoContent: false,
    tip: 'Algunos creen que el vino nació para acompañar quesos franceses y carnes europeas. ¡Qué despiste! Si una copa puede conquistar un risotto italiano, también puede maridar comida colombiana. En Colombia no le hacemos reverencias al vino: lo sentamos a la mesa y le servimos nuestra gastronomía.',
    relatedServiceSlug: 'catas-y-experiencias',
    sections: [
      {
        paragraphs: [
          'En Colombia tenemos una relación bastante particular con el vino: nos encanta, nos da curiosidad, pero cuando llega la hora de sentarnos frente a una bandeja paisa, un sancocho o una lechona, muchos creen que la botella debe quedarse guardada. ¿Y quién decretó semejante destierro?',
          'Parte de la explicación es histórica. No somos un país de tradición vitivinícola como Argentina, Chile o España, donde el vino forma parte de la mesa cotidiana. Por eso, para muchos colombianos, acompañar los platos de nuestra cocina con una copa puede parecer tan extraño como echarle hogao a una paella. Pero una cosa es la costumbre y otra muy distinta, el placer: afirmar que la gastronomía colombiana no marida con vino es un mito que merece descorcharse … ¡y sin sacacorchos eléctrico!',
          'Nuestra cocina es una fiesta de texturas, aromas, grasas, acidez, dulzor, picante y sazón. Desde la crocancia de una empanada hasta la contundencia de unos fríjoles; desde el coco del Caribe hasta los pescados del Amazonas, Colombia tiene una diversidad culinaria que ofrece muchísimas posibilidades para jugar con el vino.',
          'El secreto no consiste en buscar un vino “correcto” escrito en piedra, sino en encontrar armonía. La intensidad del plato, sus salsas, sus condimentos, la grasa, la acidez y hasta la forma de prepararlo pueden cambiar la elección. Además, el gusto es personal: lo que para uno es un maridaje celestial, para otro puede ser una combinación inesperada. Y de eso también se trata: probar, descubrir y disfrutar.',
          'Les comparto algunas de mis recomendaciones para llevar nuestras recetas a otra dimensión. No son mandamientos ni matrimonios indisolubles, son invitaciones a experimentar. La misma preparación puede admitir otros vinos según sus ingredientes y sazón.',
        ],
      },
    ],
    pairingTable: {
      title: 'Guía de maridaje: Gastronomía colombiana y vino',
      headers: ['Gastronomía', 'Región', 'Maridaje Sugerido'],
      rows: [
        ['Arroz con pollo', 'Andina y cocina casera colombiana', 'Rosado seco o Chardonnay joven'],
        ['Lechona', 'Tolima', 'Espumoso brut o Pinot Noir'],
        ['Empanada y papa rellena', 'Andina; tradición extendida por Colombia', 'Tempranillo joven'],
        ['Chorizo', 'Varias regiones de Colombia', 'Tempranillo, Cabernet Franc o Cabernet Sauvignon'],
        ['Morcilla', 'Antioquia y región Andina', 'Malbec o Pinot Noir con crianza'],
        ['Ajiaco', 'Cundinamarca', 'Sauvignon Blanc, Chardonnay sin mucha madera o Riesling seco'],
        ['Mondongo', 'Antioquia', 'Torrontés o Riesling'],
        ['Sancocho', 'Varias regiones de Colombia', 'Chardonnay, rosado seco, Riesling seco o Albariño'],
        ['Frijoles', 'Antioquia y región Andina', 'Malbec, Montepulciano o Sangiovese'],
        ['Bandeja paisa', 'Antioquia', 'Merlot'],
        ['Tamal', 'Tolima y otras regiones Andinas', 'Rosado seco o Pinot Noir'],
        ['Hayacas', 'Llanos Orientales', 'Rosado seco o Garnacha joven'],
        ['Mute', 'Santander', 'Chardonnay o Viognier'],
        ['Fritanga', 'Cundinamarca y Bogotá', 'Espumoso brut o rosado seco'],
        ['Cabrito con pepitoria', 'Santander', 'Tempranillo crianza o Garnacha'],
        ['Changua', 'Cundinamarca y Boyacá', 'Chardonnay joven o Sauvignon Blanc'],
        ['Pescado frito con patacón', 'Región Caribe', 'Albariño, Verdejo o Sauvignon Blanc'],
        ['Posta cartagenera', 'Cartagena, Bolívar', 'Syrah o Malbec de cuerpo medio'],
        ['Arroz atollado', 'Valle del Cauca', 'Rosado seco o Pinot Noir'],
        ['Mamona o ternera a la llanera', 'Llanos Orientales', 'Cabernet Sauvignon, Malbec o Tannat'],
        ['Pirarucú asado', 'Amazonía', 'Chardonnay o Viognier'],
        ['Rondón', 'San Andrés y Providencia', 'Chardonnay con buena acidez o espumoso brut'],
        ['Sudao', 'Preparación popular en distintas regiones', 'Rosado seco o Merlot joven'],
      ],
    },
  },

  // =========================================================================
  // 6. TENDENCIAS DE LA INDUSTRIA (3 artículos)
  // =========================================================================
  {
    id: 'tendencias-1',
    slug: 'el-vino-esta-cambiando-de-copa-estamos-ante-una-nueva-generacion-de-consumidores',
    title: 'El vino está cambiando de copa: ¿estamos ante una nueva generación de consumidores?',
    category: 'Tendencias de la industria',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'Transparencia, sostenibilidad, comunicación clara y escucha activa marcan el nuevo diálogo entre la industria del vino y los públicos emergentes.',
    image: imgTendencias1Consumidores,
    imageAlt: 'Barra contemporánea con variedad de copas de vino tinto y rosado para una nueva generación de consumidores',
    isDemoContent: false,
    tip: 'Quizá el futuro del vino no consista en convencer a todos de beber como antes, sino en aprender a conversar con quienes lo descubren hoy.',
    relatedServiceSlug: 'comunicacion-y-representacion',
    sections: [
      {
        paragraphs: [
          'El mundo del vino está viviendo un cambio de conversación. Muchos consumidores jóvenes se acercan a la bebida con expectativas distintas: quieren conocer el origen, entender cómo se produce, cuidar el presupuesto y encontrar opciones que encajen con su estilo de vida.',
          'Eso no significa que toda una generación piense igual. Hay personas que buscan vinos clásicos y otras que prefieren descubrir etiquetas pequeñas, variedades poco conocidas o propuestas de menor graduación alcohólica. También crece el interés por la sostenibilidad, la transparencia y las historias reales detrás de los productos.',
          'La industria tiene un reto: dejar de hablar solamente para quienes ya conocen el lenguaje del vino. Una carta llena de términos técnicos, regiones sin explicación y precios sin contexto puede intimidar a quien está empezando. La comunicación clara, las experiencias accesibles y los formatos educativos pueden abrir nuevas puertas.',
          'Las redes sociales han cambiado la manera de descubrir marcas. Una recomendación, un video corto o una visita a una bodega pueden despertar curiosidad, pero también exigen responsabilidad: informar sin exagerar y promover un consumo moderado. El vino no necesita competir con cada tendencia; necesita encontrar formas honestas de conversar con públicos diversos.',
          'Para bodegas, restaurantes y distribuidores, escuchar al consumidor es tan importante como lanzar una nueva etiqueta. ¿Qué busca? ¿Qué le preocupa? ¿Qué entiende por calidad? Las respuestas pueden variar según el país, la edad y la ocasión.',
        ],
      },
    ],
  },
  {
    id: 'tendencias-2',
    slug: 'el-futuro-del-vino-viene-en-una-lata-una-caja-o-una-botella-sin-corcho',
    title: '¿El futuro del vino viene en una lata, una caja o una botella sin corcho?',
    category: 'Tendencias de la industria',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'Latas, bag-in-box, botellas livianas y cierres alternativos abren un debate práctico sobre conservación, sostenibilidad y ocasión de consumo.',
    image: imgTendencias2Envases,
    imageAlt: 'Lata minimalista de vino, botella liviana con tapa de rosca y copa de vino blanco sobre piedra oscura',
    isDemoContent: false,
    tip: 'No juzgues el vino por su vestuario. A veces la innovación llega en envase discreto y con muy buenas maneras.',
    relatedServiceSlug: 'consultoria-profesional',
    sections: [
      {
        paragraphs: [
          'Durante mucho tiempo, la botella de vidrio fue la imagen indiscutible del vino. Pero el mercado explora formatos distintos: latas, envases de cartón, bolsas dentro de cajas y botellas con cierres alternativos. ¿Es una amenaza a la tradición o una respuesta práctica a nuevas necesidades?',
          'Cada formato tiene ventajas y limitaciones. La lata puede ser cómoda para porciones individuales y actividades al aire libre, siempre que el vino esté diseñado para ese consumo y el envase tenga un sistema adecuado. Los formatos tipo bag-in-box pueden conservar el vino durante más tiempo después de abiertos, porque reducen el contacto con el oxígeno. Las botellas livianas pueden disminuir el peso transportado y contribuir a reducir emisiones logísticas.',
          'El vidrio sigue teniendo atributos importantes: es inerte, reciclable en muchos sistemas y está asociado a la guarda de vinos que evolucionan en botella. Sin embargo, producirlo y transportarlo también requiere energía. La sostenibilidad depende del ciclo completo, de la infraestructura local de reciclaje y de cómo se utilice cada envase.',
          'Los cierres tampoco determinan por sí solos la calidad. Corcho natural, corcho técnico, tapa de rosca y otros sistemas pueden funcionar bien si se eligen según el estilo y la vida útil esperada del vino.',
          'La pregunta útil no es cuál envase es más elegante, sino cuál protege mejor el producto y responde a la ocasión. Un gran vino merece un recipiente apropiado; no necesariamente el más pesado ni el más ceremonioso.',
        ],
      },
    ],
  },
  {
    id: 'tendencias-3',
    slug: 'inteligencia-artificial-robots-y-vinedos-quien-terminara-haciendo-nuestro-vino',
    title: 'Inteligencia artificial, robots y viñedos: ¿quién terminará haciendo nuestro vino?',
    category: 'Tendencias de la industria',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'Sensores, drones y análisis de datos ya ayudan a vigilar viñas y fermentaciones, pero el criterio humano sigue siendo irremplazable.',
    image: imgTendencias3IaVinedos,
    imageAlt: 'Dron agrícola sobrevolando hileras de viñedos al amanecer en viticultura de precisión',
    isDemoContent: false,
    tip: 'Los robots pueden vigilar las viñas, pero todavía falta que alguno explique por qué una botella nos recuerda a una persona. Esa parte sigue siendo muy humana.',
    relatedServiceSlug: 'comunicacion-y-representacion',
    sections: [
      {
        paragraphs: [
          'La tecnología ya está entrando en distintas etapas de la viticultura y la elaboración. Sensores, imágenes satelitales, estaciones meteorológicas, drones y sistemas de análisis ayudan a observar el viñedo con un nivel de detalle que antes era difícil conseguir.',
          'Con esos datos, los equipos pueden identificar diferencias entre parcelas, vigilar el estrés hídrico, anticipar riesgos de enfermedades y planificar intervenciones con mayor precisión. La inteligencia artificial puede procesar grandes volúmenes de información y apoyar decisiones, pero no reemplaza automáticamente la experiencia de quien conoce el terreno.',
          'En bodega también hay herramientas para controlar temperaturas, seguir fermentaciones y mejorar la trazabilidad. La automatización puede reducir tareas repetitivas y aportar consistencia, aunque la interpretación de los resultados sigue necesitando criterio humano. Un algoritmo puede señalar una anomalía; alguien debe decidir qué significa y cómo actuar.',
          'La tecnología también plantea preguntas. ¿Quién controla los datos? ¿Pueden acceder a estas herramientas las pequeñas bodegas? ¿La búsqueda de eficiencia terminará uniformando los vinos? El reto consiste en usar la innovación para comprender mejor cada lugar, no para fabricar productos idénticos.',
          'El vino siempre ha combinado naturaleza y conocimiento. La diferencia es que ahora contamos con instrumentos más precisos para observar procesos que antes dependían de la intuición y la experiencia.',
        ],
      },
    ],
  },

  // =========================================================================
  // 7. VINOS Y EXPERIENCIAS (2 artículos)
  // =========================================================================
  {
    id: 'experiencias-1',
    slug: 'una-botella-mil-historias-por-que-recordamos-algunos-vinos-toda-la-vida',
    title: 'Una botella, mil historias: ¿por qué recordamos algunos vinos toda la vida?',
    category: 'Vinos y experiencias',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'El vínculo entre el olfato, las emociones y el contexto explica por qué ciertas copas se quedan para siempre en nuestra memoria.',
    image: imgExperiencias1Historias,
    imageAlt: 'Botella de vino tinto y racimo de uvas maduras en cesta artesanal evocando recuerdos de viaje y sobremesa',
    isDemoContent: false,
    tip: 'Algunas botellas se terminan; las historias que nacen alrededor de ellas se quedan haciendo sobremesa en la memoria.',
    relatedServiceSlug: 'catas-y-experiencias',
    sections: [
      {
        paragraphs: [
          'Hay vinos que olvidamos antes de llegar al postre y otros que permanecen en la memoria durante años. A veces no eran los más caros ni los mejor puntuados. Simplemente estaban allí cuando ocurrió algo importante.',
          'El olfato tiene una relación estrecha con la memoria y las emociones. Un aroma puede llevarnos a una cocina familiar, un viaje o una persona. Por eso, al probar un vino, no solo reconocemos fruta, especias o madera: también podemos activar recuerdos personales. La experiencia depende de nuestra historia, no únicamente de la composición del líquido.',
          'El contexto amplifica esa conexión. La primera botella que compartimos en un viaje, el vino de una celebración o aquel que descubrimos con alguien especial puede adquirir un significado que supera sus características técnicas. La compañía, el lugar, la música y la comida forman parte del recuerdo.',
          'Esto no quiere decir que la calidad sea irrelevante. Un vino equilibrado y bien elaborado puede ofrecer una experiencia sensorial más completa. Pero las puntuaciones y las fichas de cata no miden la emoción de una sobremesa que se alargó sin mirar el reloj.',
          'La próxima vez que pruebes algo memorable, anota el nombre del vino, la cosecha y, sobre todo, el momento. Quizá años después descubras que guardaste mucho más que una referencia de compra.',
        ],
      },
    ],
  },
  {
    id: 'experiencias-2',
    slug: 'manual-para-una-cita-con-el-vino-como-conquistar-sin-parecer-un-sommelier-desesperado',
    title: 'Manual para una cita con el vino: cómo conquistar sin parecer un sommelier desesperado',
    category: 'Vinos y experiencias',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'Escuchar a tu acompañante, pensar en la comida y evitar monólogos técnicos son las mejores claves para que el vino sume encanto a la velada.',
    image: imgExperiencias2Cita,
    imageAlt: 'Pareja conversando con naturalidad durante una cena a la luz de las velas con dos copas de vino tinto',
    isDemoContent: false,
    tip: 'Si necesitas explicar durante veinte minutos por qué elegiste el vino, quizá la cita ya está esperando que llegue el postre. Menos discurso, más conversación.',
    relatedServiceSlug: 'catas-y-experiencias',
    sections: [
      {
        paragraphs: [
          'Una cena puede ser una buena oportunidad para compartir una botella, pero conviene recordar que la cita es con una persona, no con el catálogo de la bodega. El vino acompaña; no debe convertirse en protagonista involuntario.',
          'Primera recomendación: pregunta qué le gusta a la otra persona. No todos disfrutan los tintos potentes ni todos quieren probar una variedad desconocida. Escuchar es más seductor que imponer. Si van a elegir en un restaurante, revisen juntos la carta y pidan orientación al sommelier si hace falta.',
          'Segunda: no conviertas la copa en un examen. Puedes contar una curiosidad sobre la región o la uva, pero evita interrogar sobre aromas, taninos y acidez. La conversación debe fluir. Si la otra persona no tiene interés en el tema, cambia de rumbo con naturalidad.',
          'Tercera: piensa en la comida. Una botella versátil puede ser mejor elección que una etiqueta espectacular que choque con todos los platos. Y recuerda que el precio no es una demostración de afecto. Elegir con criterio y dentro del presupuesto resulta mucho más elegante.',
          'Por último, el consumo responsable también forma parte de una buena experiencia. Nadie necesita beber para disfrutar de una cita; siempre debe existir la opción de pedir otra bebida y organizar un regreso seguro.',
        ],
      },
    ],
  },

  // =========================================================================
  // 8. ENOTURISMO (3 artículos)
  // =========================================================================
  {
    id: 'enoturismo-1',
    slug: 'de-turista-a-explorador-de-vinedos-como-vivir-una-experiencia-enoturistica-de-verdad',
    title: 'De turista a explorador de viñedos: cómo vivir una experiencia enoturística de verdad',
    category: 'Enoturismo',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'Investigar la propuesta, observar el viñedo, hacer buenas preguntas y descubrir pequeños productores convierten una visita en un viaje memorable.',
    image: imgEnoturismo1Explorador,
    imageAlt: 'Paisaje de viñedos bañados por el sol al pie de montañas invitando a explorar el territorio vitivinícola',
    isDemoContent: false,
    tip: 'El mejor recuerdo de un viaje de vino no siempre cabe en la maleta. A veces es una historia que te llevas en la cabeza y que vuelve cada vez que descorchas una botella.',
    relatedServiceSlug: 'turismo-enologico',
    sections: [
      {
        paragraphs: [
          'Visitar una bodega puede ser mucho más que recorrer una sala de barricas, tomarse una fotografía y comprar una botella. El enoturismo permite comprender un territorio a través de su paisaje, su agricultura, su gastronomía y las personas que trabajan en él.',
          'Antes de reservar, conviene investigar qué ofrece la experiencia. Algunas visitas se concentran en el proceso de elaboración; otras incluyen caminatas por el viñedo, degustaciones comparativas, almuerzos, actividades culturales o encuentros con productores. No todas tienen el mismo enfoque ni la misma duración.',
          'Durante el recorrido, pregunta por la variedad que mejor se adapta al lugar, los desafíos climáticos, la historia de la finca y las decisiones que distinguen sus vinos. Si puedes caminar por el viñedo, observa la pendiente, el suelo, la orientación y la vegetación. Esas pistas ayudan a entender por qué el vino tiene determinada identidad.',
          'También es importante planear el transporte, revisar las políticas de reserva y respetar los horarios. Una visita responsable considera el entorno y evita convertir la degustación en una carrera por probarlo todo. Escuchar, observar y tomar notas puede enriquecer mucho más la jornada.',
          'Y no te limites a la bodega más famosa. Los pequeños productores, restaurantes locales y alojamientos rurales pueden ofrecer perspectivas valiosas sobre la región.',
        ],
      },
    ],
  },
  {
    id: 'enoturismo-2',
    slug: 'dormir-entre-barricas-y-despertar-entre-vinedos-el-lujo-de-vivir-el-vino-desde-adentro',
    title: 'Dormir entre barricas y despertar entre viñedos: el lujo de vivir el vino desde adentro',
    category: 'Enoturismo',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'Alojarse en una región vitivinícola permite sentir el ritmo agrícola de las estaciones y conectar el vino con la gastronomía y cultura local.',
    image: imgEnoturismo2Estancia,
    imageAlt: 'Estancia y bodega arquitectónica rodeada de jardines para vivir el vino desde adentro',
    isDemoContent: false,
    tip: 'Hay despertadores que suenan a alarma y otros que llegan con luz de amanecer, olor a tierra y un viñedo al otro lado de la ventana.',
    relatedServiceSlug: 'turismo-enologico',
    sections: [
      {
        paragraphs: [
          'Hay viajes en los que el paisaje forma parte de la habitación. Alojarse en una región vitivinícola permite despertar con vistas a los viñedos, caminar entre hileras de vid y descubrir cómo cambia el territorio a lo largo del día.',
          'La oferta de hospedaje vinculada al vino es muy variada. Existen hoteles boutique dentro de fincas, antiguas casas rurales restauradas, alojamientos contemporáneos junto a bodegas y establecimientos que combinan bienestar, gastronomía y actividades enoturísticas. El lujo no siempre está en el tamaño de la habitación: puede estar en la tranquilidad, el paisaje y la atención personalizada.',
          'Para elegir bien, revisa qué incluye la estancia. Algunos lugares ofrecen visitas y degustaciones; otros cobran esas actividades por separado. También conviene comprobar la distancia a restaurantes, la disponibilidad de transporte y la temporada de cosecha, que puede modificar el ambiente y la actividad de la región.',
          'Una experiencia completa no debería limitarse a beber vino. Busca propuestas que conecten con la cultura local: mercados, cocina regional, caminatas, arte, arquitectura y conversaciones con productores. Así, el viaje adquiere profundidad y no se convierte en una sucesión de copas.',
          'Dormir cerca de los viñedos también permite comprender el ritmo agrícola. La vid cambia con las estaciones y la bodega vive momentos de intensa actividad durante la vendimia. Cada visita puede mostrar una cara distinta del mismo lugar.',
        ],
      },
    ],
  },
  {
    id: 'enoturismo-3',
    slug: 'no-todo-lo-que-tiene-vinedos-es-enoturismo-las-experiencias-que-realmente-valen-la-pena',
    title: 'No todo lo que tiene viñedos es enoturismo: las experiencias que realmente valen la pena',
    category: 'Enoturismo',
    publishedAt: 'Diciembre 2026',
    readTime: '3 min de lectura',
    author: 'Mauricio El Sibarita',
    summary:
      'Más allá de la foto entre hileras de vid, el verdadero enoturismo se distingue por el factor humano, el aprendizaje y el respeto por el territorio.',
    image: imgEnoturismo3Cata,
    imageAlt: 'Degustación comparativa al aire libre con cuatro decantadores de distintas parcelas de viñedo',
    isDemoContent: false,
    tip: 'Si al salir solo recuerdas el número de copas que probaste, quizá visitaste una bodega. Si recuerdas el paisaje, las personas y lo que aprendiste, empezaste a vivir el territorio.',
    relatedServiceSlug: 'turismo-enologico',
    sections: [
      {
        paragraphs: [
          'Una fotografía entre hileras de vid puede ser bonita, pero no basta para convertir una visita en una experiencia enoturística memorable. El enoturismo de calidad conecta al visitante con el territorio y le permite comprender algo que no habría descubierto mirando una etiqueta.',
          'Una visita guiada puede explicar cómo se cultiva la vid, por qué se eligió una variedad y qué desafíos enfrenta la finca. Una degustación bien diseñada compara vinos con un propósito: distintas parcelas, cosechas, métodos de elaboración o estilos. La comida local puede revelar cómo se relaciona el vino con la cultura de la región.',
          'También cuenta el factor humano. Escuchar a un viticultor, una enóloga o una familia productora ofrece una perspectiva que difícilmente se consigue en una sala de ventas. No hace falta que el anfitrión utilice palabras sofisticadas; lo importante es que comparta conocimiento con autenticidad.',
          'Una experiencia valiosa cuida los detalles: grupos de tamaño razonable, información comprensible, tiempos suficientes, accesibilidad, respeto por el paisaje y opciones para quienes no consumen alcohol. La sostenibilidad debe reflejarse en prácticas concretas, no solo en un discurso atractivo.',
          'Como viajero, puedes evaluar la propuesta con preguntas sencillas: ¿aprendí algo del lugar?, ¿conocí a sus protagonistas?, ¿probé productos vinculados al territorio?, ¿me llevo una historia que no habría encontrado en otro destino?',
        ],
      },
    ],
  },
];

export function loadBlogArticles(): BlogArticle[] {
  if (typeof window === 'undefined') {
    return initialBlogArticles;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return initialBlogArticles;
    }
    const parsed = JSON.parse(raw) as BlogArticle[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : initialBlogArticles;
  } catch {
    return initialBlogArticles;
  }
}

export function saveBlogArticles(articles: BlogArticle[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function resetBlogArticles(): BlogArticle[] {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(STORAGE_KEY);
  }
  return initialBlogArticles;
}

export const resetBlogArticlesToDemo = resetBlogArticles;
