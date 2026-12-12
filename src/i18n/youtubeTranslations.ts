import { heroSlidesData, type HeroSlide } from '../data/heroSlidesData';
import { youtubeVideosData, type YouTubeVideoItem } from '../data/youtubeVideosData';
import type { Language } from './LanguageContext';

const heroSlidesAltEn: Record<string, string> = {
  'hero-slide-1':
    'Mauricio El Sibarita holding a glass of red wine inside a brick wine cellar lined with Reserva and Gran Reserva oak barrels',
  'hero-slide-2':
    'Mauricio El Sibarita toasting with a glass of sparkling wine beside a traditional riddling rack in a winery cellar',
  'hero-slide-3':
    'Mauricio El Sibarita appreciating a glass of white wine among oak barrels in the Special Reserve cellar',
  'hero-slide-4':
    'Mauricio El Sibarita holding a glass of wine inside a stone vault surrounded by wooden crates and illuminated shelves',
  'hero-slide-5':
    'Mauricio El Sibarita beside Cabernet Sauvignon oak barrels in a warm brick cellar holding a glass of red wine',
  'hero-slide-6':
    'Mauricio El Sibarita in a golden sparkling wine vault toasting with bottle and glass',
  'hero-slide-7':
    'Mauricio El Sibarita holding a glass of sparkling wine before expansive vineyards and the snow-capped Andes mountains',
};

export function getLocalizedHeroSlides(language: Language): HeroSlide[] {
  if (language === 'es') {
    return heroSlidesData;
  }
  return heroSlidesData.map((slide) => ({
    ...slide,
    alt: heroSlidesAltEn[slide.id] || slide.alt,
  }));
}

const youtubeTitlesEn: Record<string, string> = {
  'yt-01': 'The World in a Glass',
  'yt-02': 'Declining Global Wine Consumption... What Is Happening? Let’s Talk Clearly!',
  'yt-03': 'Ideal Regions for Producing Wine',
  'yt-04': 'Wine Bottle Closures & Corks',
  'yt-05': "Let's Talk About Malbec",
  'yt-06': 'Lambrusco Grasparossa di Castelvetro Grown and Produced in Argentina',
  'yt-07': 'The Aromas of Wine',
  'yt-08': 'Organoleptic Perceptions of Wine',
  'yt-09': 'The Ideal Serving Temperature for Wine',
  'yt-10': 'Pairing Colombian Christmas Gastronomy with Wine',
  'yt-11': 'Sparkling Wines',
  'yt-12': 'The Colors of Wine',
  'yt-13': 'Which Wine Should You Give as a Gift?',
  'yt-14': 'Gifting Wine to Surprise and Delight',
  'yt-15': 'Tips for Storing and Preserving Wine',
  'yt-16': 'The Wine Decanter and Its Uses',
  'yt-17': 'Young Wine vs. Oak-Aged Wine',
  'yt-18': 'Understanding Food and Wine Pairing',
  'yt-19': 'The Stages of Wine Tasting',
  'yt-20': 'Wine-Based Beverages',
  'yt-21': 'Wine Tourism Through the Vineyards',
  'yt-22': 'Visiting Underground Wine Cellars',
  'yt-23': 'Between Queens and Vineyards... How Harvest Festivals Elevate the World of Wine',
  'yt-24': 'The Mauricio El Sibarita Theme Song',
  'yt-25': 'Crossing Sibarita Borders',
};

export function getLocalizedYouTubeVideos(
  language: Language,
  source: YouTubeVideoItem[] = youtubeVideosData
): YouTubeVideoItem[] {
  if (language === 'es') {
    return source;
  }
  return source.map((video) => ({
    ...video,
    title: youtubeTitlesEn[video.id] || video.title,
  }));
}
