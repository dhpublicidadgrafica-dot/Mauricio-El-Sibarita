import blogTerroirImg from '../assets/images/blog_terroir_grapes_1795049828472.jpg';
import blogOakCellarImg from '../assets/images/blog_oak_cellar_1795049829633.jpg';
import blogCrystalGlassesImg from '../assets/images/blog_crystal_glasses_1795049828962.jpg';
import blogMaridajeImg from '../assets/images/service_catas_1795049827475.jpg';

export type BlogCategory =
  | 'Cultura del vino'
  | 'Historia y curiosidades'
  | 'Regiones vitivinícolas'
  | 'Bodegas y productores'
  | 'Sommelier y gastronomía'
  | 'Tendencias de la industria'
  | 'Vinos y experiencias'
  | 'Turismo enológico';

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Cultura del vino',
  'Historia y curiosidades',
  'Regiones vitivinícolas',
  'Bodegas y productores',
  'Sommelier y gastronomía',
  'Tendencias de la industria',
  'Vinos y experiencias',
  'Turismo enológico',
];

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
  isDemoContent: boolean;
  pullQuote: string;
  sections: {
    heading?: string;
    paragraphs: string[];
  }[];
  relatedServiceSlug?: string;
}

const STORAGE_KEY = 'mauricio_sibarita_cms_articles_v2';

/**
 * Artículos de demostración claramente identificados como contenido editable.
 * Preparado para conectarse fácilmente a un CMS headless o API REST en producción.
 */
export const initialBlogArticles: BlogArticle[] = [
  {
    id: 'demo-1',
    slug: 'el-terroir-y-la-memoria-de-la-vid',
    title: 'El terroir y la memoria silenciosa de la vid vieja',
    category: 'Regiones vitivinícolas',
    publishedAt: 'Artículo de demostración · Editable',
    readTime: '4 min de lectura',
    author: 'Mauricio el Sibarita (Redacción editorial)',
    summary:
      'Una aproximación reflexiva sobre cómo el suelo, el microclima y la mano del viticultor dialogan para dar identidad irrepetible a cada añada.',
    image: blogTerroirImg,
    imageAlt: 'Racimo de uvas tintas maduras en cepa antigua con rocío matinal',
    isDemoContent: true,
    pullQuote:
      'Comprender el terroir es aprender a leer un paisaje completo a través de los aromas, la tensión y la textura de una sola copa.',
    relatedServiceSlug: 'turismo-enologico',
    sections: [
      {
        paragraphs: [
          'Cuando nos acercamos a un vino con verdadera curiosidad, descubrimos pronto que la etiqueta es apenas la portada de una historia mucho más profunda. En el viñedo, cada raíz que penetra capas minerales durante décadas registra el carácter de su entorno.',
          'Hablar de terroir no significa recurrir a un concepto abstracto, sino reconocer la interacción precisa entre geología, altitud, exposición solar, régimen de lluvias y decisiones humanas tomadas a lo largo del ciclo vegetativo.',
        ],
      },
      {
        heading: 'La huella del clima y la maduración pausada',
        paragraphs: [
          'Las oscilaciones térmicas entre el día y la noche permiten que la uva conserve su acidez natural mientras desarrolla madurez aromática y fenólica. Este equilibrio es el que distingue a los vinos con nervio, longevidad y elegancia frente a elaboraciones simplemente exuberantes.',
        ],
      },
      {
        heading: 'Del campo a la mesa',
        paragraphs: [
          'En nuestras sesiones de formación y rutas de turismo enológico, observar la poda, el suelo y el porte de la planta transforma para siempre la manera en que interpretamos lo que ocurre dentro de la copa.',
        ],
      },
    ],
  },
  {
    id: 'demo-2',
    slug: 'crianza-en-roble-equilibrio-entre-tiempo-y-madera',
    title: 'Crianza en roble: el equilibrio entre el tiempo, el oxígeno y la madera',
    category: 'Cultura del vino',
    publishedAt: 'Artículo de demostración · Editable',
    readTime: '5 min de lectura',
    author: 'Mauricio el Sibarita (Redacción editorial)',
    summary:
      'Por qué la barrica no busca ocultar la fruta, sino acompañar la evolución del vino mediante una microoxigenación paciente y respetuosa.',
    image: blogOakCellarImg,
    imageAlt: 'Barricas de roble descansando en bodega subterránea de piedra con haz de luz natural',
    isDemoContent: true,
    pullQuote:
      'La mejor madera en un vino es aquella que sostiene su arquitectura sin reclamar el protagonismo de la fruta ni del origen.',
    relatedServiceSlug: 'formacion-y-conocimiento',
    sections: [
      {
        paragraphs: [
          'Durante décadas, el roble fue interpretado en ocasiones como sinónimo automático de prestigio. Sin embargo, la sensibilidad enológica contemporánea valora la madera como una herramienta de precisión al servicio de la armonía.',
          'El origen del bosque, el grano de la duela, el nivel de tostado y el número de usos de cada barrica determinan cómo respirará el vino durante su reposo en cava.',
        ],
      },
      {
        heading: 'Microoxigenación y textura',
        paragraphs: [
          'A través de los poros naturales de la madera ingresa una cantidad mínima y constante de oxígeno que suaviza los taninos, estabiliza el color y aporta complejidad terciaria con notas sutiles de especias, cacao o cedro.',
        ],
      },
      {
        heading: 'Criterio en la cata',
        paragraphs: [
          'Aprender a identificar la integración de la crianza permite valorar cuándo un vino se encuentra en su plenitud o cuánto potencial de guarda conserva en botella.',
        ],
      },
    ],
  },
  {
    id: 'demo-3',
    slug: 'arquitectura-de-la-copa-y-protocolo-de-servicio',
    title: 'La arquitectura de la copa y los fundamentos del servicio impecable',
    category: 'Sommelier y gastronomía',
    publishedAt: 'Artículo de demostración · Editable',
    readTime: '4 min de lectura',
    author: 'Mauricio el Sibarita (Redacción editorial)',
    summary:
      'Cómo la geometría del cáliz, la temperatura exacta y la decantación consciente transforman por completo la expresión aromática de un vino.',
    image: blogCrystalGlassesImg,
    imageAlt: 'Tres copas de cristal fino de distintas geometrías alineadas sobre piedra oscura',
    isDemoContent: true,
    pullQuote:
      'Servir a la temperatura adecuada y en la copa correcta es el último acto de respeto hacia el trabajo del bodeguero.',
    relatedServiceSlug: 'cultura-y-servicio-del-vino',
    sections: [
      {
        paragraphs: [
          'Un gran vino servido en condiciones inadecuadas puede parecer cerrado, plano o desequilibrado en alcohol. Por el contrario, una cristalería fina y proporcionada dirige los compuestos volátiles hacia la nariz y conduce el líquido hacia las zonas ideales del paladar.',
          'No se trata de coleccionar decenas de formas por ostentación, sino de comprender cómo influyen el diámetro de la boca, la amplitud del cáliz y la limpieza absoluta del cristal.',
        ],
      },
      {
        heading: 'Tres pilares prácticos en sala y en casa',
        paragraphs: [
          'Primero, vigilar la temperatura real de servicio, recordando que los tintos suelen servirse demasiado cálidos y los blancos en exceso fríos. Segundo, decidir con criterio cuándo decantar: para oxigenar un vino joven con estructura o para separar sedimentos en añadas maduras.',
          'Tercero, cuidar el ritmo de la mesa para que cada copa acompañe el momento gastronómico sin interrumpir la conversación.',
        ],
      },
    ],
  },
  {
    id: 'demo-4',
    slug: 'dialogo-gastronomico-principios-del-maridaje',
    title: 'El diálogo gastronómico: principios esenciales del maridaje consciente',
    category: 'Vinos y experiencias',
    publishedAt: 'Artículo de demostración · Editable',
    readTime: '5 min de lectura',
    author: 'Mauricio el Sibarita (Redacción editorial)',
    summary:
      'Más allá de las reglas rígidas entre colores, explorar pesos, acidez, grasas y texturas abre infinitas posibilidades en la mesa.',
    image: blogMaridajeImg,
    imageAlt: 'Mesa de degustación y maridaje con copas de vino y propuesta gastronómica artesanal',
    isDemoContent: true,
    pullQuote:
      'Un maridaje memorable no busca que el vino compita con el plato, sino que ambos revelen matices que no existían por separado.',
    relatedServiceSlug: 'catas-y-experiencias',
    sections: [
      {
        paragraphs: [
          'Durante mucho tiempo se repitió la fórmula simplificada de asociar carnes con tintos y pescados con blancos. Hoy sabemos que la técnica de cocción, la salsa, la acidez y la intensidad aromática mandan mucho más que la proteína principal.',
          'Un pescado graso cocinado a la brasa con reducción de su propio jugo puede dialogar con enorme elegancia con un tinto de tanino sedoso y acidez vibrante, mientras un plato especiado agradecerá frescura y moderado grado alcohólico.',
        ],
      },
      {
        heading: 'Equilibrio por afinidad o por contraste',
        paragraphs: [
          'Al diseñar menús o catas maridadas, trabajamos dos caminos complementarios: la afinidad, donde aromas y untuosidades se refuerzan mutuamente; y el contraste, donde la acidez o la burbuja limpian y aligeran un bocado rico en grasa.',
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

export function resetBlogArticlesToDemo(): BlogArticle[] {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(STORAGE_KEY);
  }
  return initialBlogArticles;
}
