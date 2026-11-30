import brandLogo from '../assets/images/logo_mauricio_el_sibarita_nuevo.png';
import heroImage from '../assets/images/hero_sibarita_wine_1795049824653.jpg';
import brandCultureImage from '../assets/images/brand_culture_vineyard_1795049824778.jpg';
import experiencesBannerImage from '../assets/images/experiences_banner_1795049828354.jpg';
import mauricioPortraitOfficial from '../assets/images/mauricio_sobre_inicio.jpg';
import ctaBannerImage from '../assets/images/blog_oak_cellar_1795049829633.jpg';
import glossaryHeaderBg from '../assets/images/glosario_header_bg.jpg';
import bookEditorialOfficial from '../assets/images/libro_oficial.jpg';

export interface SocialProfileConfig {
  id: 'instagram' | 'facebook' | 'youtube';
  label: string;
  /** Dejar vacío hasta configurar la URL oficial real */
  url: string;
  handlePlaceholder: string;
}

export interface EditableProfileSection {
  id: string;
  title: string;
  isPlaceholder: boolean;
  items: string[];
}

export const siteConfig = {
  brand: {
    name: 'MAURICIO EL SIBARITA',
    shortName: 'Mauricio el Sibarita',
    tagline: 'Cultura del vino, conocimiento y experiencias',
    heroQuote: 'El vino es cultura, conocimiento y una experiencia que merece ser vivida',
    heroSubcopy:
      'Descubre el fascinante mundo del vino a través de experiencias, formación, consultoría y cultura enológica.',
    copyrightHolder: 'MAURICIO EL SIBARITA',
  },

  images: {
    logo: brandLogo,
    hero: heroImage,
    brandCulture: brandCultureImage,
    experiencesBanner: experiencesBannerImage,
    mauricioPortrait: mauricioPortraitOfficial,
    mauricioPortraitIsProvisional: false,
    ctaBanner: ctaBannerImage,
    bookEditorial: bookEditorialOfficial,
    glossaryHeader: glossaryHeaderBg,
  },

  navigation: [
    { label: 'Inicio', path: '/' },
    { label: 'Sobre mí', path: '/sobre-mi' },
    { label: 'Servicios', path: '/servicios' },
    { label: 'Glosario', path: '/glosario' },
    { label: 'Libro', path: '/libro' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contacto', path: '/contacto' },
  ],

  /**
   * Configuración centralizada de contacto.
   * Reemplazar estos marcadores provisionales con los datos corporativos reales antes de publicar en producción.
   */
  contact: {
    corporateEmail: 'mauricio.tamayo@mauricioelsibarita.com.co',
    isEmailPlaceholder: false,
    /** Número internacional sin '+' ni espacios para enlaces wa.me */
    whatsappNumber: '573137471771',
    whatsappDisplay: '(+57) 313 7471771',
    whatsappDisplayPlaceholder: 'Número WhatsApp corporativo (por configurar)',
    defaultWhatsAppMessage:
      'Hola Mauricio, me gustaría conversar sobre tus servicios y experiencias alrededor del mundo del vino.',
    locationDisplay: 'Medellín, Colombia · Atención nacional e internacional',
    /**
     * Endpoint activo para envío directo de mensajes del formulario a la bandeja corporativa.
     */
    formEndpoint: 'https://formsubmit.co/ajax/mauricio.tamayo@mauricioelsibarita.com.co',
  },

  /**
   * Perfiles sociales oficiales.
   * No se inventan URLs: completar el campo `url` con los enlaces reales de la marca.
   */
  socialLinks: [
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/mauricio.sibarita?bqrl=MWdybW9yZmlpbnhzZQ==',
      handlePlaceholder: '@mauricio.sibarita',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url: 'https://www.facebook.com/share/19jtKQfgA3/',
      handlePlaceholder: 'Mauricio el Sibarita',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      url: 'https://youtube.com/@mauricioelsibarita?si=AZ4ESoZn3-HD6wpJ',
      handlePlaceholder: '@mauricioelsibarita',
    },
  ] as SocialProfileConfig[],

  /**
   * Contenido editable de la página Sobre mí.
   * Estructura preparada para incorporar datos reales verificados sin inventar títulos ni premios.
   */
  aboutProfile: {
    heroTitle: 'UNA PASIÓN, QUE SE CONVIRTIÓ EN UNA FORMA DE VIDA',
    introParagraphs: [
      'El conocimiento se comparte. La pasión se transmite. Mauricio el Sibarita nace de la convicción de que el vino es una expresión viva de territorio, memoria y diálogo entre quienes lo elaboran y quienes lo disfrutan.',
      'Este espacio editorial está diseñado para presentar la voz, la trayectoria y la mirada profesional de Mauricio, integrando rigor técnico, sensibilidad gastronómica y cercanía en cada encuentro.',
    ],
    mission: {
      title: 'MISIÓN',
      text: `Comunicar, promover y acercar la cultura del vino al mundo, transformando el conocimiento en experiencias, las experiencias en historias y las historias en oportunidades.

A través de la comunicación especializada, la asesoría profesional, la formación, el turismo enológico y la creación de experiencias alrededor del vino, busco conectar personas, empresas, bodegas y culturas, contribuyendo al crecimiento y la difusión de la industria vitivinícola.

Creo en un vino que se aprende, se descubre, se disfruta y se comparte; un universo fascinante que merece ser contado de una manera profesional, entretenida, cercana y sin complicaciones.

Desde Colombia para el mundo, mi misión es inspirar nuevas formas de descubrir, entender y vivir la cultura del vino.`,
    },
    vision: {
      title: 'VISIÓN',
      text: `Consolidar a MAURICIO EL SIBARITA como una marca de proyección global y referente internacional en la comunicación, divulgación, promoción y desarrollo de la cultura del vino, posicionándose como una voz latinoamericana influyente, auténtica y respetada dentro de la industria vitivinícola mundial.

Construir una plataforma de relacionamiento, conocimiento y generación de oportunidades que conecte estratégicamente a mercados, bodegas, productores, distribuidores, empresas, instituciones, profesionales y consumidores, a través de contenidos especializados, proyectos editoriales, experiencias enogastronómicas, asesorías, formación, alianzas comerciales e iniciativas innovadoras con alcance internacional.

Proyectar la marca como un embajador de la cultura del vino, capaz de integrar conocimiento, comunicación, experiencias y visión empresarial para generar valor, impulsar conexiones comerciales, promover destinos vitivinícolas y acercar la riqueza del universo del vino a nuevas audiencias y mercados.

Horizonte: trascender fronteras, construir alianzas de impacto y convertir a MAURICIO EL SIBARITA en una marca internacional que contribuya al crecimiento, la visibilidad y la evolución de la cultura del vino, llevando una perspectiva latinoamericana a los principales escenarios de la industria vitivinícola global.`,
    },
    editableSections: [
      {
        id: 'biografia',
        title: 'Biografía',
        isPlaceholder: true,
        items: [
          'Espacio reservado para la biografía oficial de Mauricio: origen, primeros acercamientos al universo vitivinícola y evolución hacia su proyecto personal.',
        ],
      },
      {
        id: 'experiencia',
        title: 'Experiencia laboral',
        isPlaceholder: true,
        items: [
          'Espacio editable para detallar cargos en hospitalidad, dirección de cavas, consultoría gastronómica y proyectos enológicos.',
        ],
      },
      {
        id: 'estudios',
        title: 'Estudios y certificaciones',
        isPlaceholder: true,
        items: [
          'Espacio editable para incorporar formación académica oficial, diplomados en sumillería y certificaciones acreditadas.',
        ],
      },
      {
        id: 'especialidades',
        title: 'Especialidades',
        isPlaceholder: false,
        items: [
          'Cultura del vino y divulgación enológica',
          'Diseño de catas y experiencias sensoriales',
          'Consultoría de cartas y portafolios para hospitalidad',
          'Protocolo, cristalería y excelencia en el servicio',
        ],
      },
      {
        id: 'reconocimientos',
        title: 'Reconocimientos',
        isPlaceholder: false,
        items: [
          `En el año 2024 tuve el honor de recibir un importante reconocimiento internacional en los Vinoinfluencers World Awards, celebrados en Valladolid, España, al ser distinguido como uno de los cinco mejores creadores de contenido sobre vino del mundo en la categoría #WineSommelier, llevando con orgullo el nombre de Colombia a uno de los escenarios más representativos de la comunicación vinícola internacional.

Sin embargo, mi propósito va mucho más allá de los reconocimientos. Mi verdadera motivación es compartir conocimiento, acercar la cultura del vino a las personas, despertar curiosidad y contribuir a que el vino se entienda, se disfrute y se viva sin barreras ni complicaciones.`,
        ],
      },
      {
        id: 'filosofia',
        title: 'Filosofía personal',
        isPlaceholder: false,
        items: [
          'Acercar el vino sin solemnidades innecesarias, manteniendo el respeto absoluto por el origen, la técnica y el disfrute consciente en cada copa.',
        ],
      },
    ] as EditableProfileSection[],
  },
};

export function buildWhatsAppUrl(customMessage?: string): string | null {
  const cleanNumber = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, '');
  if (!cleanNumber) {
    return null;
  }
  const message = encodeURIComponent(customMessage || siteConfig.contact.defaultWhatsAppMessage);
  return `https://wa.me/${cleanNumber}?text=${message}`;
}
