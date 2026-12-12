import { servicesData, type ServiceItem } from '../data/servicesData';
import type { Language } from './LanguageContext';

interface ServiceTranslation {
  title: string;
  shortDescription: string;
  fullDescription: string;
  focusTitle: string;
  focusItems: string[];
  benefits: string[];
  imageAlt: string;
  whatsappPresetMessage: string;
}

const servicesEn: Record<string, ServiceTranslation> = {
  'consultoria-profesional': {
    title: 'Professional Consulting',
    shortDescription:
      'Advisory services, wine lists, label curation, cellar inventory, and commercial wine projects.',
    fullDescription:
      'Specialized consulting for businesses, culinary venues, restaurants, hotels, distributors, and wine-related ventures. Every project is approached by balancing culinary identity, cellar profitability, and guest experience.',
    focusTitle: 'Areas of Focus',
    focusItems: [
      'Wine selection advisory',
      'Wine list design and optimization',
      'Portfolio recommendations',
      'Commercial strategies',
      'Wine service experience consulting',
    ],
    benefits: [
      'Wine lists aligned with your culinary concept and real cellar turnover',
      'Clear purchasing, storage, and margin criteria by the glass or bottle',
      'End-to-end guidance tailored to each venue’s identity and audience',
    ],
    imageAlt: 'Mauricio El Sibarita offering professional wine consulting with a glass in hand',
    whatsappPresetMessage:
      'Hello Mauricio, I would like more information about your Professional Consulting service.',
  },
  'formacion-y-conocimiento': {
    title: 'Education & Knowledge',
    shortDescription: 'Workshops, training programs, keynote talks, and hospitality team coaching.',
    fullDescription:
      'Educational experiences designed for anyone wishing to deepen their understanding and sharpen their skills in the world of wine. Sessions are delivered with pedagogical clarity to build personal discernment and confidence when speaking about, selecting, or serving wine.',
    focusTitle: 'Training Areas',
    focusItems: [
      'Wine culture education',
      'Introduction to oenology',
      'Grape varieties',
      'Wine regions of the world',
      'Tasting techniques',
      'Hospitality & sales team training',
    ],
    benefits: [
      'Practical methodology centered on sensory perception and geographic context',
      'Programs tailored equally to wine enthusiasts, floor staff, and sales teams',
      'Structured learning materials to reinforce lasting knowledge',
    ],
    imageAlt: 'Mauricio El Sibarita leading a wine education talk and tasting session',
    whatsappPresetMessage:
      'Hello Mauricio, I would like more information about your Education & Knowledge service.',
  },
  'catas-y-experiencias': {
    title: 'Tastings & Experiences',
    shortDescription: 'Guided tastings, food pairings, private events, and corporate gatherings.',
    fullDescription:
      'Design and hosting of bespoke sensory experiences centered on wine. Every gathering is crafted as a harmonious narrative weaving together aromas, textures, gastronomy, and history—tailored to the occasion and your guests.',
    focusTitle: 'Experience Formats',
    focusItems: [
      'Guided wine tastings',
      'Private tastings',
      'Corporate experiences',
      'Special events',
      'Gastronomic pairings',
      'Bespoke wine experiences',
    ],
    benefits: [
      'Curated bottle selections chosen to delight while remaining approachable',
      'Warm, refined, and enriching hosting suited to every level of wine knowledge',
      'Thoughtful coordination of glassware, service pacing, and culinary pairings',
    ],
    imageAlt: 'Mauricio El Sibarita raising a toast with guests during a candlelit wine pairing dinner',
    whatsappPresetMessage:
      'Hello Mauricio, I would like more information about your Tastings & Experiences service.',
  },
  'turismo-enologico': {
    title: 'Wine Tourism',
    shortDescription: 'International journeys through vineyards, wine estates, and historic cellars.',
    fullDescription:
      'Bringing people closer to winemaking culture through immersive experiences centered on wine territories, wineries, traditions, and winemaking craft. A direct bridge connecting landscape, winemaker, and glass.',
    focusTitle: 'Wine Travel Proposals',
    focusItems: [
      'Wine region experiences',
      'Winery visits',
      'Cultural wine journeys',
      'Culinary experiences',
      'Curated wine routes',
    ],
    benefits: [
      'Itineraries crafted with cultural insight and respect for each region’s rhythm',
      'Firsthand understanding of soils, climates, and cellar craftsmanship',
      'Expert accompaniment that turns every trip into memorable wine knowledge',
    ],
    imageAlt: 'Mauricio El Sibarita enjoying a glass of red wine among vineyards with snow-capped mountains behind',
    whatsappPresetMessage:
      'Hello Mauricio, I would like more information about your Wine Tourism service.',
  },
  'comunicacion-y-representacion': {
    title: 'Communication & Representation',
    shortDescription: 'Specialized wine content, product launches, brand ambassadorship, and partnerships.',
    fullDescription:
      'Development of communication, positioning, and representation strategies tailored to the wine industry. Connecting the true value of every winemaking project with discerning audiences, press, and strategic partners.',
    focusTitle: 'Lines of Action',
    focusItems: [
      'Specialized wine communication',
      'Brand representation',
      'Commercial relations',
      'Product presentations & launches',
      'Brand events and activations',
    ],
    benefits: [
      'Technical and cultural messaging aligned with international prestige standards',
      'Portfolio presentations and launches executed with impeccable staging',
      'Professional representation focused on building lasting trust',
    ],
    imageAlt: 'Mauricio El Sibarita speaking with a microphone at an executive wine presentation',
    whatsappPresetMessage:
      'Hello Mauricio, I would like more information about your Communication & Representation service.',
  },
  'cultura-y-servicio-del-vino': {
    title: 'Wine Culture & Service',
    shortDescription: 'Cellar storage, service protocol, pouring standards, sensory evaluation, and curation.',
    fullDescription:
      'Promoting a wine service culture grounded in knowledge, excellence, and guest enjoyment. Every gesture—from uncorking the bottle to selecting the ideal glass—honors the work done in the vineyard and elevates the table.',
    focusTitle: 'Pillars of Service',
    focusItems: [
      'Wine service protocol',
      'Serving temperatures & storage',
      'Pouring and decanting techniques',
      'Glassware selection',
      'Food and wine pairing',
      'Guest experience excellence',
    ],
    benefits: [
      'Refined standardization of opening, aeration, and table service rituals',
      'Optimized storage and serving temperatures to showcase every wine style',
      'Tangible elevation of perceived quality for every guest at the table',
    ],
    imageAlt: 'Mauricio El Sibarita holding a glass of white wine beside a crystal decanter in a cellar',
    whatsappPresetMessage:
      'Hello Mauricio, I would like more information about your Wine Culture & Service consulting.',
  },
};

export function getLocalizedServices(language: Language): ServiceItem[] {
  if (language === 'es') {
    return servicesData;
  }
  return servicesData.map((service) => {
    const en = servicesEn[service.id];
    if (!en) return service;
    return {
      ...service,
      ...en,
    };
  });
}

export function getLocalizedServiceBySlug(slug: string, language: Language): ServiceItem | undefined {
  return getLocalizedServices(language).find((service) => service.slug === slug);
}
