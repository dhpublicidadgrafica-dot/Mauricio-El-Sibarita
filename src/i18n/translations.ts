import type { Language } from './LanguageContext';

const es = {
  brand: {
    tagline: 'Cultura del vino, conocimiento y experiencias',
    heroQuote: 'El vino es cultura, conocimiento y una experiencia que merece ser vivida',
    heroSubcopy:
      'Descubre el fascinante mundo del vino a través de experiencias, formación, consultoría y cultura enológica.',
    defaultWhatsAppMessage:
      'Hola Mauricio, me gustaría conversar sobre tus servicios y experiencias alrededor del mundo del vino.',
    whatsappDisplayPlaceholder: 'Número WhatsApp corporativo (por configurar)',
    locationDisplay: 'Medellín, Colombia · Atención nacional e internacional',
  },
  nav: {
    home: 'Inicio',
    about: 'Sobre mí',
    services: 'Servicios',
    glossary: 'Glosario',
    book: 'Libro',
    blog: 'Blog',
    contact: 'Contacto',
    mainAriaLabel: 'Navegación principal',
    mobileAriaLabel: 'Navegación móvil',
    mobileDrawerAriaLabel: 'Menú de navegación móvil',
    brandHomeAriaLabel: 'MAURICIO EL SIBARITA — Inicio',
    ctaButton: 'HABLEMOS DE VINO',
    openMenuAria: 'Abrir menú de navegación',
    closeMenuAria: 'Cerrar menú de navegación',
    closeMenuShortAria: 'Cerrar menú',
    officialSocials: 'Redes oficiales',
    languageSwitcherAria: 'Cambiar idioma',
    switchToSpanish: 'Cambiar idioma a Español',
    switchToEnglish: 'Cambiar idioma a Inglés',
  },
  footer: {
    socialHeading: 'Redes sociales',
    navigationHeading: 'Navegación',
    servicesHeading: 'Servicios',
    contactHeading: 'Contacto',
    emailPlaceholderNote: 'Correo corporativo editable en configuración',
    rightsReserved: 'Todos los derechos reservados.',
    privacyPolicy: 'Política de privacidad',
  },
  whatsapp: {
    defaultButtonLabel: 'CONSULTAR POR WHATSAPP',
    floatingAriaPrefix: 'Escribir por WhatsApp a',
    floatingImgAlt: 'Contactar por WhatsApp',
  },
  social: {
    officialSuffix: 'oficial de',
    configurableSuffix: '(configurable)',
    pendingNoticeTemplate: 'Perfil oficial de {label} pendiente de configurar en siteConfig.ts ({handle}).',
  },
  hero: {
    sectionAria: 'Presentación principal de Mauricio el Sibarita',
    prevSlideAria: 'Imagen anterior del banner',
    nextSlideAria: 'Siguiente imagen del banner',
    selectSlideAria: 'Seleccionar imagen de fondo',
    goToSlideAria: 'Ir a la imagen {index} de {total}',
    primaryCta: 'DESCUBRE MIS SERVICIOS',
    secondaryCta: 'CONOCE MI HISTORIA',
  },
  home: {
    metaTitle: 'MAURICIO EL SIBARITA | Cultura del Vino, Consultoría y Experiencias',
    metaDescription:
      'Descubre el fascinante mundo del vino con Mauricio el Sibarita: consultoría profesional, formación enológica, catas privadas, turismo enológico y servicio del vino.',
    schemaAreaServed: 'Internacional',
    brandCultureImgAlt: 'Viñedos europeos en ladera iluminados por la luz dorada del amanecer',
    identityEyebrow: 'Identidad y propósito',
    identityHeading: 'MÁS QUE VINO, UNA CULTURA',
    identityBody: `Más que hablar de vinos, se trata de contar historias, descubrir territorios, compartir experiencias y acercar la cultura del vino a las personas.

Soy Mauricio Tamayo, sommelier colombiano, comunicador, escritor y apasionado por el fascinante universo del vino.

Desde 2007 he construido una trayectoria dedicada a explorar, estudiar, comunicar, viajar por el mundo de los viñedos y compartir la cultura vitivinícola, conectando personas, experiencias y conocimientos alrededor de una pasión que no conoce fronteras.

Desde Colombia para el mundo, una mirada latinoamericana para descubrir, comprender y disfrutar el vino.

`,
    identityMotto: 'TOMAR VINO AYUDA A DESCORCHAR IDEAS',
    identityCta: 'CONOCE MI HISTORIA',
    servicesEyebrow: 'Servicios especializados',
    servicesHeading: 'UN UNIVERSO DE POSIBILIDADES',
    servicesViewAll: 'VER TODOS LOS SERVICIOS',
    experiencesImgAlt: 'Degustación al atardecer en terraza frente a viñedos en terrazas',
    experiencesEyebrow: 'Experiencias sensoriales',
    experiencesHeading: 'CADA COPA CUENTA UNA HISTORIA',
    experiencesBody:
      'Explora nuevas sensaciones, descubre aromas, reconoce sabores y comprende la historia que existe detrás de cada vino.',
    experiencesCta: 'DESCUBRIR EXPERIENCIAS',
    aboutImgAlt:
      'Retrato oficial de Mauricio el Sibarita sosteniendo una copa de vino tinto entre barricas',
    aboutEyebrow: 'Sobre Mauricio',
    aboutHeading: 'EL CONOCIMIENTO SE COMPARTE. LA PASIÓN SE TRANSMITE',
    aboutP1: 'Soy Mauricio Tamayo, conocido en el mundo del vino como Mauricio El Sibarita.',
    aboutP2:
      'Colombiano nacido en Medellín, Administrador de Empresas y Sommelier, con una trayectoria que comenzó en 2007 y que, desde entonces, se ha convertido en una apasionante aventura entre copas, viñedos, historias y culturas.',
    aboutCta: 'CONOCE MI HISTORIA',
    associationSectionAria: 'Miembro de Asociación',
    associationHeading: 'MIEMBRO DE ASOCIACIÓN',
    associationLinkAria: 'Visitar Instagram oficial de la Asociación Sommeliers de Colombia',
    associationImgAlt: 'Asociación Sommeliers de Colombia (ASC)',
    blogEyebrow: 'Publicaciones recientes',
    blogHeading: 'EL MUNDO DEL VINO, SIN SECRETOS',
    blogCta: 'IR AL BLOG',
    ctaImgAlt: 'Barricas de roble en bodega tradicional de piedra',
    ctaHeading: '¿ESTÁS LISTO PARA DESCUBRIR EL MUNDO DEL VINO?',
    ctaBody:
      'Conversemos sobre experiencias, formación, consultoría y nuevas oportunidades alrededor de la cultura del vino.',
    ctaButton: 'HABLEMOS',
  },
  youtube: {
    sectionAria: 'Videos del canal de YouTube',
    eyebrow: 'Canal oficial de YouTube',
    heading: 'EL VINO EN PANTALLA',
    channelCta: 'VER CANAL EN YOUTUBE',
    controlsAria: 'Controles del carrusel',
    prevAria: 'Videos anteriores',
    nextAria: 'Siguientes videos',
    watchAriaPrefix: 'Ver video completo en YouTube:',
    songCategoryLabel: 'Canción',
    watchCta: 'VER EN YOUTUBE',
    videosLabel: 'videos',
  },
  serviceCard: {
    learnMore: 'CONOCER MÁS',
  },
  servicesPage: {
    metaTitle: 'Servicios | MAURICIO EL SIBARITA',
    metaDescription:
      'Asesoría profesional, formación enológica, catas y experiencias, turismo enológico, comunicación y cultura del servicio del vino.',
    schemaName: 'Servicios de Mauricio el Sibarita',
    eyebrow: 'Líneas de trabajo',
    heading: 'UN UNIVERSO DE POSIBILIDADES',
    intro:
      'Seis líneas de servicio especializadas para empresas, establecimientos gastronómicos, bodegas y personas que buscan excelencia y autenticidad alrededor del vino.',
    keyBenefitsHeading: 'Beneficios clave',
    requestInfoCta: 'SOLICITAR INFORMACIÓN',
  },
  aboutPage: {
    metaTitle: 'Sobre mí | MAURICIO EL SIBARITA',
    metaDescription:
      'Conoce la historia, trayectoria, filosofía profesional, misión y visión de Mauricio el Sibarita en la cultura del vino.',
    eyebrow: 'SOBRE MI',
    heroTitle: 'UNA PASIÓN, QUE SE CONVIRTIÓ EN UNA FORMA DE VIDA',
    portraitAlt:
      'Retrato oficial de Mauricio el Sibarita sosteniendo una copa de vino tinto entre barricas',
    storyHeading: 'El conocimiento se comparte. La pasión se transmite',
    storyParagraphs: [
      'Soy Mauricio Tamayo, conocido en el mundo del vino como Mauricio El Sibarita. Colombiano nacido en Medellín, Administrador de Empresas y Sommelier, con una trayectoria que comenzó en 2007 y que, desde entonces, se ha convertido en una apasionante aventura entre copas, viñedos, historias y culturas.',
      'Como wineblogger, vino influencer, conferencista, escritor y comunicador de la cultura del vino, mi propósito es compartir conocimiento, despertar curiosidad y demostrar que el vino no tiene por qué ser complicado para convertirse en una experiencia extraordinaria.',
      'Mi recorrido por diferentes regiones vitivinícolas del mundo, el acercamiento a bodegas, productores y protagonistas de la industria, así como mi participación en escenarios internacionales, han enriquecido mi visión y mi manera de comunicar el vino.',
      'Me apasiona contar lo que otros simplemente describen, descubrir lo que muchas veces pasa inadvertido y transformar conceptos especializados en historias que entretienen, educan y conectan con las personas. También disfruto acompañar proyectos empresariales, desarrollar experiencias enológicas, compartir escenarios de formación y explorar nuevas maneras de acercar el vino a diferentes públicos.',
      'Estoy convencido que el vino es cultura, historia, conocimiento, territorio, gastronomía, emociones y, sobre todo, una extraordinaria excusa para encontrarnos.',
      'No pretendo que todos sepan de vino. Me interesa que todos tengan la oportunidad de descubrirlo.',
    ],
    storyHighlight:
      'No solamente hablo de vino: vivo, comparto y comunico una pasión que no conoce fronteras.',
    recognitionsTitle: 'Reconocimientos',
    recognitionsImageAlt:
      'Mauricio El Sibarita en los Vinoinfluencers World Awards en Valladolid, España, sosteniendo la bandera de Colombia',
    recognitionsText: `En el año 2024 tuve el honor de recibir un importante reconocimiento internacional en los Vinoinfluencers World Awards, celebrados en Valladolid, España, al ser distinguido como uno de los cinco mejores creadores de contenido sobre vino del mundo en la categoría #WineSommelier, llevando con orgullo el nombre de Colombia a uno de los escenarios más representativos de la comunicación vinícola internacional.

Sin embargo, mi propósito va mucho más allá de los reconocimientos. Mi verdadera motivación es compartir conocimiento, acercar la cultura del vino a las personas, despertar curiosidad y contribuir a que el vino se entienda, se disfrute y se viva sin barreras ni complicaciones.`,
    missionEyebrow: 'Propósito',
    missionTitle: 'MISIÓN',
    missionText: `Comunicar, promover y acercar la cultura del vino al mundo, transformando el conocimiento en experiencias, las experiencias en historias y las historias en oportunidades.

A través de la comunicación especializada, la asesoría profesional, la formación, el turismo enológico y la creación de experiencias alrededor del vino, busco conectar personas, empresas, bodegas y culturas, contribuyendo al crecimiento y la difusión de la industria vitivinícola.

Creo en un vino que se aprende, se descubre, se disfruta y se comparte; un universo fascinante que merece ser contado de una manera profesional, entretenida, cercana y sin complicaciones.

Desde Colombia para el mundo, mi misión es inspirar nuevas formas de descubrir, entender y vivir la cultura del vino.`,
    visionEyebrow: 'Horizonte',
    visionTitle: 'VISIÓN',
    visionText: `Consolidar a MAURICIO EL SIBARITA como una marca de proyección global y referente internacional en la comunicación, divulgación, promoción y desarrollo de la cultura del vino, posicionándose como una voz latinoamericana influyente, auténtica y respetada dentro de la industria vitivinícola mundial.

Construir una plataforma de relacionamiento, conocimiento y generación de oportunidades que conecte estratégicamente a mercados, bodegas, productores, distribuidores, empresas, instituciones, profesionales y consumidores, a través de contenidos especializados, proyectos editoriales, experiencias enogastronómicas, asesorías, formación, alianzas comerciales e iniciativas innovadoras con alcance internacional.

Proyectar la marca como un embajador de la cultura del vino, capaz de integrar conocimiento, comunicación, experiencias y visión empresarial para generar valor, impulsar conexiones comerciales, promover destinos vitivinícolas y acercar la riqueza del universo del vino a nuevas audiencias y mercados.

Horizonte: trascender fronteras, construir alianzas de impacto y convertir a MAURICIO EL SIBARITA en una marca internacional que contribuya al crecimiento, la visibilidad y la evolución de la cultura del vino, llevando una perspectiva latinoamericana a los principales escenarios de la industria vitivinícola global.`,
    closingQuestion: '¿Deseas colaborar o diseñar una experiencia alrededor del vino?',
    viewServicesCta: 'VER SERVICIOS',
    contactCta: 'CONTACTAR',
  },
  bookPage: {
    metaTitle: 'Libro | MAURICIO EL SIBARITA',
    metaDescription:
      'Descubre la obra editorial de Mauricio el Sibarita: conocimiento, historias y una mirada cercana para vivir y comprender el mundo del vino.',
    eyebrow: 'Obra editorial',
    heading: 'MUY PRONTO, EL VINO TENDRÁ MUCHO QUE CONTARTE…',
    imageAlt: 'Mauricio El Sibarita leyendo su libro El vino sin corbata en su cava',
    caption: 'Edición editorial · Mauricio El Sibarita',
    fromAuthorEyebrow: 'Del autor',
    subtitle: 'Porque tomar vino ayuda a descorchar ideas',
    paragraph1:
      'Durante varios años he reunido historias, conocimientos, experiencias y curiosidades para convertirlos en algo muy especial: mi primer libro. Una invitación a descubrir el vino a través de sus secretos, anécdotas y fascinantes historias.',
    paragraph2: 'Prepárate para abrir sus páginas y descorchar nuevas ideas ... ¡Muy pronto!',
    quote:
      '“No pretendo que todos sepan de vino. Me interesa que todos tengan la oportunidad de descubrirlo.”',
  },
  glossaryPage: {
    metaTitle: 'Glosario Sibarita | MAURICIO EL SIBARITA',
    metaDescription:
      'Glosario Sibarita: 210 palabras y conceptos esenciales del mundo del vino explicados con rigor, claridad y lenguaje cercano de la A a la Z.',
    headerImgAlt:
      'Barricas de roble, copa de vino tinto, corcho de Mauricio El Sibarita y letras iluminadas del glosario',
    eyebrow: 'Lenguaje del vino',
    heading: 'GLOSARIO SIBARITA',
    subtitle: 'Las palabras que todo amante del vino debe conocer',
    downloadCta: 'DESCARGAR GLOSARIO',
    presentationEyebrow: 'Presentación',
    presentationHeading: 'Bienvenidos al universo sibarita del vino',
    presentationP1:
      'El vino tiene su propio lenguaje. Está hecho de palabras que nacen en el viñedo, se transforman en la bodega y cobran sentido cuando llegan a la copa. Algunas describen procesos técnicos; otras, aromas, sabores, territorios, tradiciones y momentos.',
    presentationP2:
      'Este diccionario reúne términos esenciales y especializados de la cultura vinícola, explicados con rigor, claridad y un lenguaje cercano. Su propósito no es convertir la conversación sobre vino en una clase complicada, sino ofrecer herramientas para comprender mejor cada botella y disfrutarla con mayor criterio.',
    presentationP3:
      'Una invitación: recorre el alfabeto, descubre palabras nuevas y recuerda que conocer el vino también es una forma de descorchar ideas.',
    howToUseHeading: 'CÓMO USAR ESTE DICCIONARIO',
    howToUseBody:
      'Los términos están organizados alfabéticamente. Algunas palabras incluyen equivalencias en otros idiomas o precisiones regionales. Cuando una palabra tiene distintos significados según el país o la normativa, se indica expresamente: en el mundo del vino, el contexto importa.',
    alphabetHeading: 'El alfabeto del vino',
    alphabetBody:
      'Una ruta de consulta rápida donde cada letra abre la puerta a conceptos de viticultura, elaboración, cata, servicio y cultura vinícola.',
    editorialNoteLabel: 'Nota editorial:',
    editorialNoteBody:
      'se incluyen términos internacionales y palabras cuyo uso puede variar entre regiones. Las definiciones son orientativas y no sustituyen los reglamentos de cada denominación de origen.',
    searchLabel: 'Buscar término en el glosario',
    searchPlaceholder: 'Buscar palabra o significado (ej. barrica, terroir, bâtonnage)...',
    clearSearchAria: 'Limpiar búsqueda',
    termSingular: 'término encontrado',
    termPlural: 'términos disponibles',
    clearFilters: 'Limpiar filtros',
    filterByLetterAria: 'Filtrar por letra inicial',
    emptyHeading: 'No encontramos términos con ese criterio.',
    emptyBody:
      'Intenta con otra palabra clave o restablece los filtros para explorar el glosario completo de la A a la Z.',
    emptyCta: 'VER TODO EL GLOSARIO',
    letterPrefix: 'LETRA',
    itemSingular: 'término',
    itemPlural: 'términos',
    closingHeading: 'EL VINO NO SE TERMINA DE DESCUBRIR',
    closingSubheading: 'Cada botella cuenta una historia, cada palabra nos ayuda a comprenderla',
    closingMotto: '“TOMAR VINO AYUDA A DESCORCHAR IDEAS”',
  },
  blogPage: {
    metaTitle: 'Blog | EL MUNDO DEL VINO | MAURICIO EL SIBARITA',
    metaDescription:
      'Conocimiento, historias, tendencias y experiencias para descubrir y disfrutar la cultura del vino.',
    eyebrowTemplate: 'Publicación editorial · {count} artículos en {categories} categorías',
    heading: 'EL MUNDO DEL VINO',
    subtitle:
      'Conocimiento, historias, tendencias y experiencias para descubrir y disfrutar la cultura del vino.',
    exploreEyebrow: 'Explora por temática',
    categoriesHeading: 'Categorías editoriales',
    searchPlaceholder: 'Buscar artículo o tema...',
    searchAria: 'Buscar artículos del blog',
    clearSearchAria: 'Limpiar búsqueda',
    filterTabsAria: 'Filtrar artículos por categoría',
    allLabel: 'Todas',
    articleSingular: 'artículo',
    articlePlural: 'artículos',
    viewOnlyCategory: 'Ver solo esta categoría',
    searchResultsPrefix: 'Resultados de búsqueda',
    inThisCategorySuffix: 'en esta categoría',
    resultsForPrefix: 'Resultados para',
    viewAllCategories: 'Ver todas las categorías',
    emptyHeading: 'No encontramos artículos que coincidan con tu búsqueda.',
    emptyBody:
      'Prueba con otras palabras clave o explora las 8 categorías editoriales del blog.',
    emptyCta: 'VER TODOS LOS ARTÍCULOS',
    readArticleCta: 'LEER ARTÍCULO',
  },
  blogPostPage: {
    notFoundMetaTitle: 'Artículo no encontrado',
    notFoundEyebrow: 'Publicación no disponible',
    notFoundHeading: 'Este artículo no se encuentra disponible',
    backToBlogCta: 'VOLVER AL BLOG',
    backToWorldOfWine: 'Volver a El Mundo del Vino',
    byAuthorPrefix: 'Por',
    calendarTitleLead: 'Calendario Mundial de las',
    calendarTitleAccent: 'Cepas',
    calendarEmptyFallback: 'Sin fecha internacional destacada',
    tipAriaLabel: 'Consejo de Mauricio El Sibarita',
    tipHeading: 'Consejo',
    relatedServiceEyebrow: 'Servicio relacionado',
    exploreServiceCta: 'EXPLORAR SERVICIO',
    shareArticle: 'Compartir artículo',
    linkCopied: 'Enlace copiado',
    copyLink: 'Copiar enlace',
    relatedArticlesHeading: 'Artículos relacionados',
  },
  contactPage: {
    metaTitle: 'Contacto | MAURICIO EL SIBARITA',
    metaDescription:
      'Conversa con Mauricio el Sibarita sobre consultoría de vinos, formación, catas privadas, turismo enológico y experiencias corporativas.',
    eyebrow: 'Contacto directo',
    heading: 'HABLEMOS DEL FASCINANTE MUNDO DEL VINO',
    intro:
      'Cada proyecto comienza con una conversación. Cuéntame qué tienes en mente y encontremos juntos la mejor manera de hacerlo realidad.',
    channelsEyebrow: 'Canales oficiales',
    channelsHeading: 'Atención personalizada',
    emailLabel: 'Correo electrónico',
    emailPlaceholderNote: 'Marcador provisional editable en configuración central.',
    whatsappLabel: 'WhatsApp',
    whatsappButtonLabel: 'ESCRIBIR POR WHATSAPP',
    socialsHeading: 'Redes sociales oficiales',
    socialsBody:
      'Sigue las actualizaciones, reflexiones y experiencias alrededor de la cultura del vino.',
    formHeading: 'Envíanos tu consulta',
    formSubtitle:
      'Completa el formulario con los detalles de tu solicitud. Todos los campos marcados con * son obligatorios.',
  },
  contactForm: {
    honeypotLabel: 'No completar este campo',
    fullNameLabel: 'Nombre completo *',
    fullNamePlaceholder: 'Tu nombre y apellido',
    emailLabel: 'Correo electrónico *',
    emailPlaceholder: 'nombre@empresa.com',
    phoneLabel: 'Teléfono / WhatsApp *',
    phonePlaceholder: '+57 300 000 0000',
    companyLabel: 'Empresa',
    optionalLabel: '(opcional)',
    companyPlaceholder: 'Restaurante, hotel, bodega u organización',
    serviceLabel: 'Servicio de interés *',
    servicePlaceholder: 'Selecciona una línea de servicio',
    generalOption: 'Consulta general / Colaboración',
    messageLabel: 'Mensaje *',
    messagePlaceholder:
      'Cuéntanos sobre tu proyecto, número de participantes, fechas estimadas u objetivos...',
    errorFullName: 'Por favor ingresa tu nombre completo.',
    errorEmail: 'Ingresa un correo electrónico válido.',
    errorPhone: 'Ingresa un número de teléfono o WhatsApp válido.',
    errorService: 'Selecciona el servicio de interés.',
    errorMessage: 'Cuéntanos brevemente tu proyecto o consulta (mínimo 15 caracteres).',
    errorCheckFields: 'Revisa los campos señalados antes de enviar tu mensaje.',
    honeypotSuccess: 'Tu mensaje ha sido enviado a {email}.',
    activationSent:
      'Se envió un correo de activación única a {email}. Al confirmarlo una sola vez en la bandeja de entrada, todos los mensajes del formulario llegarán automáticamente.',
    activationRequired:
      'El buzón {email} requiere confirmar el correo de activación única enviado a esa bandeja de entrada. Una vez activado, todos los mensajes llegarán directamente.',
    activationHeading: 'Activación única requerida en el buzón corporativo',
    successHeading: 'Mensaje enviado correctamente',
    successMessage:
      'Tu mensaje fue enviado correctamente a la bandeja de entrada de {email}. Te responderemos muy pronto.',
    submitError:
      'No fue posible entregar el mensaje automáticamente en este momento. Puedes enviarlo directamente a {email} desde tu correo.',
    fallbackSendEmail: 'Enviar desde tu cliente de correo',
    sendAnother: 'Enviar otra consulta',
    submittingButton: 'ENVIANDO...',
    submitButton: 'ENVIAR MENSAJE',
    mailtoSubjectPrefix: 'Consulta web MAURICIO EL SIBARITA —',
    mailtoDefaultService: 'Información general',
    mailtoName: 'Nombre',
    mailtoEmail: 'Correo',
    mailtoPhone: 'Teléfono / WhatsApp',
    mailtoCompany: 'Empresa',
    mailtoService: 'Servicio de interés',
    mailtoMessage: 'Mensaje:',
    companyNotSpecified: 'No especificada',
  },
  privacyPage: {
    metaTitle: 'Política de Privacidad',
    metaDescriptionPrefix:
      'Información sobre el tratamiento de datos personales y privacidad en el sitio web oficial de',
    eyebrow: 'Información legal',
    heading: 'Política de Privacidad',
    policyLead: 'Política vigente de tratamiento de datos personales',
    section1Heading: '1. Responsable del tratamiento',
    section1Body:
      'trata los datos personales proporcionados a través de los formularios de contacto exclusivamente para atender consultas sobre consultoría, formación, catas, turismo enológico y servicios profesionales.',
    section2Heading: '2. Finalidad y conservación',
    section2Body:
      'La información suministrada (nombre, correo electrónico, teléfono, empresa y mensaje) se utiliza únicamente para responder solicitudes de información y coordinar propuestas de colaboración, sin ceder datos a terceros ajenos al servicio solicitado.',
    section3Heading: '3. Derechos de los titulares',
    section3Body:
      'Puedes solicitar el acceso, rectificación o eliminación de tus datos escribiendo al correo corporativo configurado:',
    backHomeCta: 'VOLVER AL INICIO',
  },
  notFoundPage: {
    metaTitle: 'Página no encontrada',
    metaDescription:
      'La página solicitada no existe o ha sido trasladada dentro de Mauricio el Sibarita.',
    eyebrow: 'Error 404',
    heading: 'Esta copa aún no ha sido servida',
    body: 'La dirección que buscas no se encuentra disponible. Te invitamos a regresar al inicio o explorar nuestras líneas de servicio alrededor de la cultura del vino.',
    backHomeCta: 'VOLVER AL INICIO',
    viewServicesCta: 'VER SERVICIOS',
  },
};

export type SiteTranslations = typeof es;

const en: SiteTranslations = {
  brand: {
    tagline: 'Wine culture, knowledge, and experiences',
    heroQuote: 'Wine is culture, knowledge, and an experience meant to be lived',
    heroSubcopy:
      'Discover the fascinating world of wine through curated experiences, education, consulting, and oenological culture.',
    defaultWhatsAppMessage:
      'Hello Mauricio, I would love to connect regarding your wine services and curated experiences.',
    whatsappDisplayPlaceholder: 'Corporate WhatsApp number (to be configured)',
    locationDisplay: 'Medellín, Colombia · National and international services',
  },
  nav: {
    home: 'Home',
    about: 'About Me',
    services: 'Services',
    glossary: 'Glossary',
    book: 'Book',
    blog: 'Blog',
    contact: 'Contact',
    mainAriaLabel: 'Main navigation',
    mobileAriaLabel: 'Mobile navigation',
    mobileDrawerAriaLabel: 'Mobile navigation menu',
    brandHomeAriaLabel: 'MAURICIO EL SIBARITA — Home',
    ctaButton: "LET'S TALK WINE",
    openMenuAria: 'Open navigation menu',
    closeMenuAria: 'Close navigation menu',
    closeMenuShortAria: 'Close menu',
    officialSocials: 'Official social channels',
    languageSwitcherAria: 'Switch language',
    switchToSpanish: 'Switch language to Spanish',
    switchToEnglish: 'Switch language to English',
  },
  footer: {
    socialHeading: 'Social Media',
    navigationHeading: 'Navigation',
    servicesHeading: 'Services',
    contactHeading: 'Contact',
    emailPlaceholderNote: 'Corporate email editable in configuration',
    rightsReserved: 'All rights reserved.',
    privacyPolicy: 'Privacy Policy',
  },
  whatsapp: {
    defaultButtonLabel: 'INQUIRE VIA WHATSAPP',
    floatingAriaPrefix: 'Message on WhatsApp:',
    floatingImgAlt: 'Contact via WhatsApp',
  },
  social: {
    officialSuffix: 'official profile of',
    configurableSuffix: '(configurable)',
    pendingNoticeTemplate: 'Official {label} profile pending configuration in siteConfig.ts ({handle}).',
  },
  hero: {
    sectionAria: 'Mauricio el Sibarita main showcase',
    prevSlideAria: 'Previous banner image',
    nextSlideAria: 'Next banner image',
    selectSlideAria: 'Select background image',
    goToSlideAria: 'Go to slide {index} of {total}',
    primaryCta: 'EXPLORE MY SERVICES',
    secondaryCta: 'READ MY STORY',
  },
  home: {
    metaTitle: 'MAURICIO EL SIBARITA | Wine Culture, Consulting & Curated Experiences',
    metaDescription:
      'Discover the fascinating world of wine with Mauricio el Sibarita: professional consulting, wine education, private tastings, wine tourism, and wine service culture.',
    schemaAreaServed: 'International',
    brandCultureImgAlt: 'Hillside European vineyards bathed in golden sunrise light',
    identityEyebrow: 'Identity & Purpose',
    identityHeading: 'MORE THAN WINE, A CULTURE',
    identityBody: `More than just talking about wine, it is about telling stories, discovering wine regions, sharing memorable experiences, and bringing wine culture closer to people.

I am Mauricio Tamayo, a Colombian sommelier, communicator, writer, and lifelong enthusiast of the fascinating world of wine.

Since 2007, I have built a career dedicated to exploring, studying, communicating, traveling the world's vineyards, and sharing winemaking culture—connecting people, experiences, and knowledge around a passion that knows no borders.

From Colombia to the world, a Latin American perspective to discover, understand, and enjoy wine.

`,
    identityMotto: 'DRINKING WINE HELPS UNCORK IDEAS',
    identityCta: 'READ MY STORY',
    servicesEyebrow: 'Specialized Services',
    servicesHeading: 'A UNIVERSE OF POSSIBILITIES',
    servicesViewAll: 'VIEW ALL SERVICES',
    experiencesImgAlt: 'Sunset wine tasting on a terrace overlooking terraced vineyards',
    experiencesEyebrow: 'Sensory Experiences',
    experiencesHeading: 'EVERY GLASS TELLS A STORY',
    experiencesBody:
      'Explore new sensations, uncover aromas, recognize flavors, and understand the story behind every bottle of wine.',
    experiencesCta: 'DISCOVER EXPERIENCES',
    aboutImgAlt:
      'Official portrait of Mauricio el Sibarita holding a glass of red wine among oak barrels',
    aboutEyebrow: 'About Mauricio',
    aboutHeading: 'KNOWLEDGE IS SHARED. PASSION IS PASSED ON',
    aboutP1: 'I am Mauricio Tamayo, known in the wine world as Mauricio El Sibarita.',
    aboutP2:
      'Born in Medellín, Colombia, I am a Business Administrator and Sommelier whose journey began in 2007—evolving into an inspiring adventure woven through glasses, vineyards, stories, and cultures.',
    aboutCta: 'READ MY STORY',
    associationSectionAria: 'Association Member',
    associationHeading: 'ASSOCIATION MEMBER',
    associationLinkAria: 'Visit the official Instagram of Asociación Sommeliers de Colombia',
    associationImgAlt: 'Asociación Sommeliers de Colombia (ASC)',
    blogEyebrow: 'Recent Articles',
    blogHeading: 'THE WORLD OF WINE, DEMYSTIFIED',
    blogCta: 'VISIT THE BLOG',
    ctaImgAlt: 'Oak barrels resting inside a traditional stone wine cellar',
    ctaHeading: 'READY TO DISCOVER THE WORLD OF WINE?',
    ctaBody:
      'Let’s talk about curated experiences, wine education, consulting, and new opportunities around wine culture.',
    ctaButton: "LET'S TALK",
  },
  youtube: {
    sectionAria: 'YouTube channel videos',
    eyebrow: 'Official YouTube Channel',
    heading: 'WINE ON SCREEN',
    channelCta: 'VISIT YOUTUBE CHANNEL',
    controlsAria: 'Carousel controls',
    prevAria: 'Previous videos',
    nextAria: 'Next videos',
    watchAriaPrefix: 'Watch full video on YouTube:',
    songCategoryLabel: 'Song',
    watchCta: 'WATCH ON YOUTUBE',
    videosLabel: 'videos',
  },
  serviceCard: {
    learnMore: 'LEARN MORE',
  },
  servicesPage: {
    metaTitle: 'Services | MAURICIO EL SIBARITA',
    metaDescription:
      'Professional wine consulting, wine education, private tastings and experiences, wine tourism, brand communication, and wine service culture.',
    schemaName: 'Mauricio el Sibarita Services',
    eyebrow: 'Practice Areas',
    heading: 'A UNIVERSE OF POSSIBILITIES',
    intro:
      'Six specialized service areas crafted for businesses, hospitality venues, wineries, and individuals seeking excellence and authenticity around wine.',
    keyBenefitsHeading: 'Key Benefits',
    requestInfoCta: 'REQUEST INFORMATION',
  },
  aboutPage: {
    metaTitle: 'About Me | MAURICIO EL SIBARITA',
    metaDescription:
      'Discover the story, career, professional philosophy, mission, and vision of Mauricio el Sibarita in the world of wine culture.',
    eyebrow: 'ABOUT ME',
    heroTitle: 'A PASSION THAT BECAME A WAY OF LIFE',
    portraitAlt:
      'Official portrait of Mauricio el Sibarita holding a glass of red wine among oak barrels',
    storyHeading: 'Knowledge is shared. Passion is passed on',
    storyParagraphs: [
      'I am Mauricio Tamayo, known in the wine world as Mauricio El Sibarita. Born in Medellín, Colombia, I am a Business Administrator and Sommelier whose journey began in 2007 and has since grown into an exciting adventure through glasses, vineyards, stories, and cultures.',
      'As a wine blogger, wine influencer, speaker, writer, and wine culture communicator, my purpose is to share knowledge, spark curiosity, and prove that wine does not have to be complicated to become an extraordinary experience.',
      'My travels across diverse wine regions around the globe, close ties with wineries, winemakers, and industry leaders, and participation on international stages have enriched my perspective and the way I communicate wine.',
      'I am passionate about telling the stories others merely describe, uncovering details that often go unnoticed, and turning specialized concepts into engaging narratives that entertain, educate, and connect with people. I also enjoy advising business projects, designing wine experiences, leading training sessions, and finding fresh ways to bring wine closer to every audience.',
      'I firmly believe that wine is culture, history, knowledge, territory, gastronomy, emotion—and above all, an extraordinary excuse to come together.',
      'I do not expect everyone to be a wine expert. What matters to me is that everyone has the opportunity to discover it.',
    ],
    storyHighlight:
      'I do not simply talk about wine: I live, share, and communicate a passion that knows no borders.',
    recognitionsTitle: 'Recognitions',
    recognitionsImageAlt:
      'Mauricio El Sibarita at the Vinoinfluencers World Awards in Valladolid, Spain, holding the Colombian flag',
    recognitionsText: `In 2024, I had the honor of receiving a major international recognition at the Vinoinfluencers World Awards in Valladolid, Spain, where I was distinguished as one of the top five wine content creators in the world in the #WineSommelier category—proudly representing Colombia on one of the most iconic stages of international wine communication.

Yet my purpose goes far beyond awards. My true motivation is to share knowledge, bring wine culture closer to people, awaken curiosity, and help make wine understood, enjoyed, and lived without barriers or complications.`,
    missionEyebrow: 'Purpose',
    missionTitle: 'MISSION',
    missionText: `To communicate, promote, and bring wine culture closer to the world—turning knowledge into experiences, experiences into stories, and stories into opportunities.

Through specialized communication, professional consulting, wine education, wine tourism, and curated wine experiences, I strive to connect people, companies, wineries, and cultures, contributing to the growth and reach of the wine industry.

I believe in wine that is learned, discovered, enjoyed, and shared—a fascinating universe that deserves to be told in a professional, engaging, approachable, and uncomplicated way.

From Colombia to the world, my mission is to inspire new ways to discover, understand, and live wine culture.`,
    visionEyebrow: 'Horizon',
    visionTitle: 'VISION',
    visionText: `To establish MAURICIO EL SIBARITA as a globally recognized brand and an international benchmark in communicating, promoting, and advancing wine culture—positioned as an influential, authentic, and respected Latin American voice within the global wine industry.

To build a platform for relationships, knowledge, and opportunity that strategically connects markets, wineries, producers, distributors, companies, institutions, professionals, and consumers through specialized content, editorial projects, food-and-wine experiences, consulting, training, commercial partnerships, and innovative initiatives with international reach.

To position the brand as an ambassador of wine culture capable of integrating knowledge, communication, experiences, and business vision to generate value, drive commercial connections, promote wine destinations, and introduce the richness of wine to new audiences and markets.

Horizon: to transcend borders, forge high-impact alliances, and make MAURICIO EL SIBARITA an international brand that contributes to the growth, visibility, and evolution of wine culture—bringing a Latin American perspective to the world's leading wine industry stages.`,
    closingQuestion: 'Would you like to collaborate or design a bespoke wine experience?',
    viewServicesCta: 'VIEW SERVICES',
    contactCta: 'GET IN TOUCH',
  },
  bookPage: {
    metaTitle: 'Book | MAURICIO EL SIBARITA',
    metaDescription:
      'Discover the upcoming book by Mauricio el Sibarita: knowledge, stories, and an approachable perspective to live and understand the world of wine.',
    eyebrow: 'Editorial Work',
    heading: 'VERY SOON, WINE WILL HAVE A LOT TO TELL YOU…',
    imageAlt: 'Mauricio El Sibarita reading his book El vino sin corbata inside his wine cellar',
    caption: 'Editorial Edition · Mauricio El Sibarita',
    fromAuthorEyebrow: 'From the Author',
    subtitle: 'Because drinking wine helps uncork ideas',
    paragraph1:
      'Over the years, I have gathered stories, knowledge, experiences, and curiosities to bring something truly special to life: my first book. An invitation to discover wine through its secrets, anecdotes, and captivating stories.',
    paragraph2: 'Get ready to open its pages and uncork new ideas ... Coming very soon!',
    quote:
      '“I do not expect everyone to be a wine expert. What matters to me is that everyone has the opportunity to discover it.”',
  },
  glossaryPage: {
    metaTitle: 'Sibarita Wine Glossary | MAURICIO EL SIBARITA',
    metaDescription:
      'Sibarita Wine Glossary: essential wine terms and concepts explained from A to Z with clarity, accuracy, and an approachable voice.',
    headerImgAlt:
      'Oak barrels, red wine glass, Mauricio El Sibarita cork, and illuminated glossary letters',
    eyebrow: 'The Language of Wine',
    heading: 'SIBARITA GLOSSARY',
    subtitle: 'The essential wine words every wine lover should know',
    downloadCta: 'DOWNLOAD GLOSSARY',
    presentationEyebrow: 'Introduction',
    presentationHeading: 'Welcome to the sibarita universe of wine',
    presentationP1:
      'Wine has a language all its own. It is made of words born in the vineyard, transformed in the cellar, and brought to life in the glass. Some describe technical winemaking processes; others capture aromas, flavors, territories, traditions, and moments.',
    presentationP2:
      'This dictionary gathers essential and specialized terms from wine culture, explained with accuracy, clarity, and approachable language. Its purpose is not to turn wine conversations into an intimidating lecture, but to give you the tools to understand every bottle better and enjoy it with greater confidence.',
    presentationP3:
      'An invitation: explore the alphabet, discover new words, and remember that learning about wine is also a way to uncork ideas.',
    howToUseHeading: 'HOW TO USE THIS DICTIONARY',
    howToUseBody:
      'Terms are organized alphabetically. Several entries include international equivalents or regional nuances. Whenever a word carries different meanings depending on the country or wine law, it is clearly noted: in the world of wine, context matters.',
    alphabetHeading: 'The Alphabet of Wine',
    alphabetBody:
      'A quick-reference guide where every letter opens the door to viticulture, winemaking, tasting, service, and wine culture.',
    editorialNoteLabel: 'Editorial note:',
    editorialNoteBody:
      'includes international terms and words whose usage may vary by region. Definitions are provided as a practical guide and do not replace official appellation regulations.',
    searchLabel: 'Search glossary terms',
    searchPlaceholder: 'Search a word or meaning (e.g. barrel, terroir, bâtonnage)...',
    clearSearchAria: 'Clear search',
    termSingular: 'term found',
    termPlural: 'terms available',
    clearFilters: 'Clear filters',
    filterByLetterAria: 'Filter by starting letter',
    emptyHeading: 'No terms matched your search.',
    emptyBody:
      'Try another keyword or reset the filters to browse the full wine glossary from A to Z.',
    emptyCta: 'VIEW FULL GLOSSARY',
    letterPrefix: 'LETTER',
    itemSingular: 'term',
    itemPlural: 'terms',
    closingHeading: 'WINE IS NEVER DONE BEING DISCOVERED',
    closingSubheading: 'Every bottle tells a story; every word helps us understand it',
    closingMotto: '“DRINKING WINE HELPS UNCORK IDEAS”',
  },
  blogPage: {
    metaTitle: 'Blog | THE WORLD OF WINE | MAURICIO EL SIBARITA',
    metaDescription:
      'Knowledge, stories, industry trends, and curated experiences to discover and enjoy wine culture.',
    eyebrowTemplate: 'Editorial publication · {count} articles across {categories} categories',
    heading: 'THE WORLD OF WINE',
    subtitle:
      'Knowledge, stories, trends, and experiences to discover and enjoy the culture of wine.',
    exploreEyebrow: 'Browse by Topic',
    categoriesHeading: 'Editorial Categories',
    searchPlaceholder: 'Search articles or topics...',
    searchAria: 'Search blog articles',
    clearSearchAria: 'Clear search',
    filterTabsAria: 'Filter articles by category',
    allLabel: 'All',
    articleSingular: 'article',
    articlePlural: 'articles',
    viewOnlyCategory: 'View only this category',
    searchResultsPrefix: 'Search results',
    inThisCategorySuffix: 'in this category',
    resultsForPrefix: 'Results for',
    viewAllCategories: 'View all categories',
    emptyHeading: 'No articles matched your search.',
    emptyBody: 'Try different keywords or explore all 8 editorial categories in the blog.',
    emptyCta: 'VIEW ALL ARTICLES',
    readArticleCta: 'READ ARTICLE',
  },
  blogPostPage: {
    notFoundMetaTitle: 'Article not found',
    notFoundEyebrow: 'Article unavailable',
    notFoundHeading: 'This article is currently unavailable',
    backToBlogCta: 'BACK TO BLOG',
    backToWorldOfWine: 'Back to The World of Wine',
    byAuthorPrefix: 'By',
    calendarTitleLead: 'World Calendar of',
    calendarTitleAccent: 'Grape Varieties',
    calendarEmptyFallback: 'No major international date',
    tipAriaLabel: "Mauricio El Sibarita's Tip",
    tipHeading: 'Sommelier Tip',
    relatedServiceEyebrow: 'Related Service',
    exploreServiceCta: 'EXPLORE SERVICE',
    shareArticle: 'Share article',
    linkCopied: 'Link copied',
    copyLink: 'Copy link',
    relatedArticlesHeading: 'Related Articles',
  },
  contactPage: {
    metaTitle: 'Contact | MAURICIO EL SIBARITA',
    metaDescription:
      'Connect with Mauricio el Sibarita for wine consulting, education, private tastings, wine tourism, and corporate experiences.',
    eyebrow: 'Direct Contact',
    heading: "LET'S TALK ABOUT THE FASCINATING WORLD OF WINE",
    intro:
      'Every project begins with a conversation. Tell me what you have in mind, and together we will find the best way to bring it to life.',
    channelsEyebrow: 'Official Channels',
    channelsHeading: 'Personalized Attention',
    emailLabel: 'Email',
    emailPlaceholderNote: 'Provisional placeholder editable in central configuration.',
    whatsappLabel: 'WhatsApp',
    whatsappButtonLabel: 'MESSAGE ON WHATSAPP',
    socialsHeading: 'Official Social Media',
    socialsBody:
      'Follow updates, reflections, and curated experiences celebrating the culture of wine.',
    formHeading: 'Send Us Your Inquiry',
    formSubtitle:
      'Complete the form with the details of your request. All fields marked with * are required.',
  },
  contactForm: {
    honeypotLabel: 'Do not fill out this field',
    fullNameLabel: 'Full Name *',
    fullNamePlaceholder: 'Your first and last name',
    emailLabel: 'Email Address *',
    emailPlaceholder: 'name@company.com',
    phoneLabel: 'Phone / WhatsApp *',
    phonePlaceholder: '+57 300 000 0000',
    companyLabel: 'Company',
    optionalLabel: '(optional)',
    companyPlaceholder: 'Restaurant, hotel, winery, or organization',
    serviceLabel: 'Service of Interest *',
    servicePlaceholder: 'Select a service area',
    generalOption: 'General Inquiry / Collaboration',
    messageLabel: 'Message *',
    messagePlaceholder:
      'Tell us about your project, number of guests, target dates, or goals...',
    errorFullName: 'Please enter your full name.',
    errorEmail: 'Please enter a valid email address.',
    errorPhone: 'Please enter a valid phone or WhatsApp number.',
    errorService: 'Please select a service of interest.',
    errorMessage: 'Please tell us briefly about your project or inquiry (at least 15 characters).',
    errorCheckFields: 'Please review the highlighted fields before sending your message.',
    honeypotSuccess: 'Your message has been sent to {email}.',
    activationSent:
      'A one-time activation email was sent to {email}. Once confirmed in that inbox, all form submissions will arrive automatically.',
    activationRequired:
      'The inbox {email} needs to confirm the one-time activation email sent there. Once activated, all messages will be delivered directly.',
    activationHeading: 'One-time inbox activation required',
    successHeading: 'Message sent successfully',
    successMessage:
      'Your message was delivered directly to {email}. We will get back to you very soon.',
    submitError:
      'We could not deliver your message automatically right now. You can send it directly to {email} using your email client.',
    fallbackSendEmail: 'Send from your email client',
    sendAnother: 'Send another inquiry',
    submittingButton: 'SENDING...',
    submitButton: 'SEND MESSAGE',
    mailtoSubjectPrefix: 'Web Inquiry MAURICIO EL SIBARITA —',
    mailtoDefaultService: 'General Information',
    mailtoName: 'Name',
    mailtoEmail: 'Email',
    mailtoPhone: 'Phone / WhatsApp',
    mailtoCompany: 'Company',
    mailtoService: 'Service of interest',
    mailtoMessage: 'Message:',
    companyNotSpecified: 'Not specified',
  },
  privacyPage: {
    metaTitle: 'Privacy Policy',
    metaDescriptionPrefix:
      'Information regarding personal data processing and privacy on the official website of',
    eyebrow: 'Legal Information',
    heading: 'Privacy Policy',
    policyLead: 'Current personal data processing policy',
    section1Heading: '1. Data Controller',
    section1Body:
      'processes personal data submitted through contact forms exclusively to respond to inquiries regarding wine consulting, training, tastings, wine tourism, and professional services.',
    section2Heading: '2. Purpose and Retention',
    section2Body:
      'The information provided (name, email address, phone number, company, and message) is used solely to answer information requests and coordinate collaboration proposals, without sharing data with third parties unrelated to the requested service.',
    section3Heading: '3. Rights of Data Subjects',
    section3Body:
      'You may request access to, rectification of, or deletion of your personal data at any time by writing to our official corporate email:',
    backHomeCta: 'BACK TO HOME',
  },
  notFoundPage: {
    metaTitle: 'Page Not Found',
    metaDescription:
      'The requested page does not exist or has been moved within Mauricio el Sibarita.',
    eyebrow: 'Error 404',
    heading: 'This glass has not been poured yet',
    body: 'The page you are looking for is not available. We invite you to return home or explore our wine culture service areas.',
    backHomeCta: 'BACK TO HOME',
    viewServicesCta: 'VIEW SERVICES',
  },
};

export const translations: Record<Language, SiteTranslations> = {
  es,
  en,
};
