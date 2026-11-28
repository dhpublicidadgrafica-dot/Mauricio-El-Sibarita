import servicioAsesoriaOficial from '../assets/images/servicio_asesoria_oficial.jpg';
import servicioFormacionOficial from '../assets/images/servicio_formacion_oficial.jpg';
import servicioCatasOficial from '../assets/images/servicio_catas_oficial.jpg';
import servicioTurismoOficial from '../assets/images/servicio_turismo_oficial.jpg';
import servicioComunicacionOficial from '../assets/images/servicio_comunicacion_v2.jpg';
import servicioCulturaOficial from '../assets/images/servicio_cultura_oficial.jpg';

export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  focusTitle: string;
  focusItems: string[];
  benefits: string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
  whatsappPresetMessage: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: 'consultoria-profesional',
    number: '01',
    slug: 'consultoria-profesional',
    title: 'Asesoría profesional',
    shortDescription:
      'Asesorías, cartas de vinos, selección de etiquetas, inventarios y proyectos comerciales.',
    fullDescription:
      'Asesoría especializada para empresas, establecimientos gastronómicos, restaurantes, hoteles, distribuidores y negocios relacionados con el mundo del vino. Cada proyecto se aborda desde el equilibrio entre identidad culinaria, rentabilidad de cava y experiencia del comensal.',
    focusTitle: 'Enfoque de trabajo',
    focusItems: [
      'Asesoría en selección de vinos',
      'Diseño y optimización de cartas de vinos',
      'Recomendaciones de portafolio',
      'Estrategias comerciales',
      'Asesoramiento en experiencias de servicio',
    ],
    benefits: [
      'Cartas coherentes con la propuesta gastronómica y la rotación real de bodega',
      'Criterios claros de compra, conservación y márgenes por copa o botella',
      'Acompañamiento integral adaptado al perfil de cada establecimiento',
    ],
    image: servicioAsesoriaOficial,
    imageAlt: 'Mauricio El Sibarita brindando asesoría profesional sobre vinos con copa en mano',
    whatsappPresetMessage:
      'Hola Mauricio, me gustaría recibir más información sobre el servicio de Asesoría profesional.',
  },
  {
    id: 'formacion-y-conocimiento',
    number: '02',
    slug: 'formacion-y-conocimiento',
    title: 'Formación y conocimiento',
    shortDescription:
      'Capacitaciones, talleres, conferencias y entrenamiento de equipos.',
    fullDescription:
      'Experiencias educativas para quienes desean ampliar sus conocimientos y desarrollar habilidades en el mundo del vino. Sesiones diseñadas con claridad pedagógica para construir criterio propio y seguridad al hablar, elegir o servir vino.',
    focusTitle: 'Áreas formativas',
    focusItems: [
      'Formación sobre cultura del vino',
      'Introducción al mundo de la enología',
      'Variedades de uva',
      'Regiones vitivinícolas',
      'Técnicas de degustación',
      'Capacitación para equipos de trabajo',
    ],
    benefits: [
      'Metodología práctica centrada en la percepción sensorial y el contexto geográfico',
      'Contenidos adaptados tanto a entusiastas como a brigadas de sala y ventas',
      'Material didáctico estructurado para consolidar el aprendizaje',
    ],
    image: servicioFormacionOficial,
    imageAlt: 'Mauricio El Sibarita dictando una conferencia y sesión de formación enológica con copas de cata',
    imagePosition: 'object-[center_12%]',
    whatsappPresetMessage:
      'Hola Mauricio, me gustaría recibir más información sobre el servicio de Formación y conocimiento.',
  },
  {
    id: 'catas-y-experiencias',
    number: '03',
    slug: 'catas-y-experiencias',
    title: 'Catas y experiencias',
    shortDescription:
      'Degustaciones, maridajes, eventos privados y experiencias corporativas.',
    fullDescription:
      'Diseño y realización de experiencias sensoriales alrededor del vino. Cada encuentro se concibe como un relato armonioso entre aromas, texturas, gastronomía e historia, adaptado a la ocasión y al perfil de los invitados.',
    focusTitle: 'Formatos de experiencia',
    focusItems: [
      'Catas guiadas',
      'Degustaciones privadas',
      'Experiencias corporativas',
      'Eventos especiales',
      'Maridajes gastronómicos',
      'Experiencias personalizadas',
    ],
    benefits: [
      'Curaduría de etiquetas pensada para sorprender sin perder accesibilidad',
      'Conducción cercana, elegante y enriquecedora para todos los niveles',
      'Integración cuidada de cristalería, ritmo de servicio y propuesta culinaria',
    ],
    image: servicioCatasOficial,
    imageAlt: 'Mauricio El Sibarita brindando con los asistentes en una cata y cena maridaje iluminada con velas',
    imagePosition: 'object-[center_65%]',
    whatsappPresetMessage:
      'Hola Mauricio, me gustaría recibir más información sobre el servicio de Catas y experiencias.',
  },
  {
    id: 'turismo-enologico',
    number: '04',
    slug: 'turismo-enologico',
    title: 'Turismo enológico',
    shortDescription:
      'Experiencias internacionales entre viñedos y bodegas',
    fullDescription:
      'Acercar a las personas a la cultura vitivinícola a través de experiencias relacionadas con los territorios, bodegas, tradiciones y procesos de elaboración del vino. Un puente directo entre el paisaje, el viticultor y la copa.',
    focusTitle: 'Propuestas enoturísticas',
    focusItems: [
      'Experiencias en regiones vinícolas',
      'Visitas a bodegas',
      'Recorridos culturales',
      'Experiencias gastronómicas',
      'Rutas del vino',
    ],
    benefits: [
      'Itinerarios diseñados con criterio cultural y respeto por los tiempos de cada región',
      'Comprensión directa de suelos, climas y oficios de bodega',
      'Acompañamiento experto para transformar el viaje en conocimiento memorable',
    ],
    image: servicioTurismoOficial,
    imageAlt: 'Mauricio El Sibarita disfrutando una copa de vino tinto entre viñedos con montañas nevadas al fondo',
    imagePosition: 'object-[center_18%]',
    whatsappPresetMessage:
      'Hola Mauricio, me gustaría recibir más información sobre el servicio de Turismo enológico.',
  },
  {
    id: 'comunicacion-y-representacion',
    number: '05',
    slug: 'comunicacion-y-representacion',
    title: 'Comunicación y representación',
    shortDescription:
      'Contenidos especializados, lanzamientos, embajador de marca y alianzas.',
    fullDescription:
      'Desarrollo de estrategias de comunicación, posicionamiento y representación relacionadas con el sector del vino. Conectamos el valor real de cada proyecto vitivinícola con audiencias exigentes, prensa y socios estratégicos.',
    focusTitle: 'Líneas de acción',
    focusItems: [
      'Comunicación especializada',
      'Representación de marcas',
      'Relaciones comerciales',
      'Presentación de productos',
      'Eventos y experiencias de marca',
    ],
    benefits: [
      'Discurso técnico y cultural alineado con códigos de prestigio internacional',
      'Presentaciones de portafolio y lanzamientos con puesta en escena impecable',
      'Representación profesional orientada a construir confianza a largo plazo',
    ],
    image: servicioComunicacionOficial,
    imageAlt: 'Mauricio El Sibarita hablando con micrófono en una presentación ejecutiva con copas de vino',
    imagePosition: 'object-[55%_20%]',
    whatsappPresetMessage:
      'Hola Mauricio, me gustaría recibir más información sobre el servicio de Comunicación y representación.',
  },
  {
    id: 'cultura-y-servicio-del-vino',
    number: '06',
    slug: 'cultura-y-servicio-del-vino',
    title: 'Cultura y servicio del vino',
    shortDescription:
      'Conservación, protocolo, servicio, evaluación sensorial y gestión de curaduría.',
    fullDescription:
      'Promover una cultura de servicio basada en el conocimiento, la excelencia y la experiencia del consumidor. Cada gesto —desde el descorche hasta la elección de la copa— honra el trabajo realizado en el viñedo y eleva la mesa.',
    focusTitle: 'Pilares del servicio',
    focusItems: [
      'Protocolo del servicio del vino',
      'Temperaturas y conservación',
      'Técnicas de servicio',
      'Copas y cristalería',
      'Maridaje',
      'Experiencia del cliente',
    ],
    benefits: [
      'Estandarización elegante de rituales de apertura, oxigenación y servicio',
      'Optimización de condiciones de guarda y temperatura para expresar cada estilo',
      'Elevación tangible de la percepción de calidad por parte del invitado',
    ],
    image: servicioCulturaOficial,
    imageAlt: 'Mauricio El Sibarita sosteniendo una copa de vino blanco junto a un decantador de cristal en cava',
    imagePosition: 'object-[center_10%]',
    whatsappPresetMessage:
      'Hola Mauricio, me gustaría recibir más información sobre el servicio de Cultura y servicio del vino.',
  },
];
