import brandLogo from '../assets/images/logo_mauricio_el_sibarita.png';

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
    heroQuote: 'El vino es cultura, conocimiento y una experiencia que merece ser vivida.',
    heroSubcopy:
      'Descubre el fascinante universo del vino a través de experiencias, formación, consultoría y cultura enológica.',
    copyrightHolder: 'MAURICIO EL SIBARITA',
  },

  images: {
    logo: brandLogo,
    hero: '/src/assets/images/hero_sibarita_wine_1795049824653.jpg',
    brandCulture: '/src/assets/images/brand_culture_vineyard_1795049824778.jpg',
    experiencesBanner: '/src/assets/images/experiences_banner_1795049828354.jpg',
    mauricioPortrait: '/src/assets/images/mauricio_portrait_1795049826448.jpg',
    mauricioPortraitIsProvisional: true,
    ctaBanner: '/src/assets/images/blog_oak_cellar_1795049829633.jpg',
  },

  navigation: [
    { label: 'Inicio', path: '/' },
    { label: 'Nosotros', path: '/nosotros' },
    { label: 'Servicios', path: '/servicios' },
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
    locationDisplay: 'Atención internacional y presencial (ubicación configurable)',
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
   * Contenido editable de la página Nosotros.
   * Estructura preparada para incorporar datos reales verificados sin inventar títulos ni premios.
   */
  aboutProfile: {
    heroTitle: 'UNA PASIÓN, QUE SE CONVIRTIÓ EN UNA FORMA DE VIDA.',
    introParagraphs: [
      'El conocimiento se comparte. La pasión se transmite. Mauricio el Sibarita nace de la convicción de que el vino es una expresión viva de territorio, memoria y diálogo entre quienes lo elaboran y quienes lo disfrutan.',
      'Este espacio editorial está diseñado para presentar la voz, la trayectoria y la mirada profesional de Mauricio, integrando rigor técnico, sensibilidad gastronómica y cercanía en cada encuentro.',
    ],
    mission: {
      title: 'NUESTRA MISIÓN',
      text: `Comunicar, promover y acercar la cultura del vino al mundo, transformando el conocimiento en experiencias, las experiencias en historias y las historias en oportunidades.

A través de la comunicación especializada, la asesoría profesional, la formación, el turismo enológico y la creación de experiencias alrededor del vino, busco conectar personas, empresas, bodegas y culturas, contribuyendo al crecimiento y la difusión de la industria vitivinícola.

Creo en un vino que se aprende, se descubre, se disfruta y se comparte; un universo fascinante que merece ser contado de una manera profesional, entretenida, cercana y sin complicaciones.

Desde Colombia para el mundo, mi misión es inspirar nuevas formas de descubrir, entender y vivir la cultura del vino.`,
    },
    vision: {
      title: 'NUESTRA VISIÓN',
      text: `Consolidar la marca como un referente internacional en la comunicación, divulgación y promoción de la cultura del vino, con una voz latinoamericana reconocible, influyente y respetada en la industria vitivinícola global.

Aspiro conectar mercados, bodegas, productores, profesionales, empresas y amantes del vino mediante experiencias, contenidos, proyectos editoriales, asesorías y propuestas innovadoras que trasciendan fronteras.

Que Mauricio El Sibarita sea reconocido como un embajador global de la cultura del vino, capaz de convertir el conocimiento en comunicación, la pasión en oportunidades y cada encuentro alrededor de una copa en una experiencia memorable.

Horizonte es internacional: llevar la esencia de la cultura del vino a nuevos públicos, conquistar espacios de comunicación y construir relaciones que dejen huella en el fascinante mundo vitivinícola`,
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
          `En el año 2024 recibí un reconocimiento internacional en los Vinoinfluencers World Awards, celebrados en Valladolid, España, como uno de los cinco mejores vino influencers del mundo en la categoría #WineSommelier. Representando a Colombia en este escenario internacional.

Pero mi propósito va más allá de los reconocimientos.`,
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
