import heroDesktop1 from '../assets/images/hero_desktop_1.png';
import heroDesktop2 from '../assets/images/hero_desktop_2.png';
import heroDesktop3 from '../assets/images/hero_desktop_3.png';
import heroDesktop4 from '../assets/images/hero_desktop_4.png';
import heroMobile1 from '../assets/images/hero_mobile_1.png';
import heroMobile2 from '../assets/images/hero_mobile_2.png';
import heroMobile3 from '../assets/images/hero_mobile_3.png';
import heroMobile4 from '../assets/images/hero_mobile_4.png';

export interface HeroSlide {
  id: string;
  /** Imagen optimizada para escritorio (1920x1080 / 16:9) */
  desktopImage: string;
  /** Imagen optimizada para móvil (1080x1920 / 9:16) */
  mobileImage: string;
  alt: string;
  desktopPosition?: string;
  mobilePosition?: string;
}

/**
 * Carrusel principal del banner de inicio (4 imágenes).
 * Cada slide cuenta con fotografía independiente para escritorio (16:9) y móvil (9:16).
 */
export const HERO_AUTOPLAY_MS = 4000;

export const heroSlidesData: HeroSlide[] = [
  {
    id: 'hero-slide-1',
    desktopImage: heroDesktop1,
    mobileImage: heroMobile1,
    alt: 'Mauricio El Sibarita sosteniendo una copa de vino tinto en una cava rodeada de barricas de roble y estanterías iluminadas',
    desktopPosition: 'object-[center_20%]',
    mobilePosition: 'object-[center_18%]',
  },
  {
    id: 'hero-slide-2',
    desktopImage: heroDesktop2,
    mobileImage: heroMobile2,
    alt: 'Mauricio El Sibarita brindando con una copa de vino espumoso bajo un pupitre tradicional de botellas en bodega',
    desktopPosition: 'object-[center_35%]',
    mobilePosition: 'object-center',
  },
  {
    id: 'hero-slide-3',
    desktopImage: heroDesktop3,
    mobileImage: heroMobile3,
    alt: 'Mauricio El Sibarita apreciando cuatro copas de vino espumoso, blanco, rosado y tinto junto a un candelabro en cava de piedra',
    desktopPosition: 'object-[center_25%]',
    mobilePosition: 'object-center',
  },
  {
    id: 'hero-slide-4',
    desktopImage: heroDesktop4,
    mobileImage: heroMobile4,
    alt: 'Mauricio El Sibarita recorriendo un viñedo soleado entre montañas y racimos de uvas blancas',
    desktopPosition: 'object-[center_22%]',
    mobilePosition: 'object-[center_45%]',
  },
];
