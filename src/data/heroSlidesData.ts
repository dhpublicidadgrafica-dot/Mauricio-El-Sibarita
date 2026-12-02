import heroSlide1 from '../assets/images/hero_slide_new_1.jpg';
import heroSlide2 from '../assets/images/hero_slide_new_2.jpg';
import heroSlide3 from '../assets/images/hero_slide_new_3.jpg';
import heroSlide4 from '../assets/images/hero_slide_new_4.jpg';
import heroSlide5 from '../assets/images/hero_slide_new_5.jpg';
import heroSlide6 from '../assets/images/hero_slide_new_6.jpg';
import heroSlide7 from '../assets/images/hero_slide_new_7.jpg';

export interface HeroSlide {
  id: string;
  /** Fotografía unificada para escritorio, tablet y móvil */
  image: string;
  alt: string;
  /** Enfoque responsivo (móvil + tablet/escritorio) para encuadrar siempre al protagonista */
  positionClass?: string;
}

/**
 * Carrusel principal del banner de inicio.
 * Las mismas fotografías se muestran en escritorio, tablet y móvil con encuadre adaptado.
 */
export const HERO_AUTOPLAY_MS = 4000;

export const heroSlidesData: HeroSlide[] = [
  {
    id: 'hero-slide-1',
    image: heroSlide1,
    alt: 'Mauricio El Sibarita sosteniendo una copa de vino tinto en una cava de ladrillo con barricas de roble Reserva y Gran Reserva',
    positionClass: 'object-[52%_20%] md:object-[center_18%]',
  },
  {
    id: 'hero-slide-2',
    image: heroSlide2,
    alt: 'Mauricio El Sibarita brindando con una copa de vino espumoso bajo un pupitre tradicional de botellas en bodega',
    positionClass: 'object-[50%_45%] md:object-[center_35%]',
  },
  {
    id: 'hero-slide-3',
    image: heroSlide3,
    alt: 'Mauricio El Sibarita apreciando una copa de vino blanco entre barricas de roble en la cava Reserva Especial',
    positionClass: 'object-[48%_22%] md:object-[center_20%]',
  },
  {
    id: 'hero-slide-4',
    image: heroSlide4,
    alt: 'Mauricio El Sibarita con una copa de vino en una bóveda de piedra rodeada de cajas de madera y estanterías iluminadas',
    positionClass: 'object-[50%_22%] md:object-[center_22%]',
  },
  {
    id: 'hero-slide-5',
    image: heroSlide5,
    alt: 'Mauricio El Sibarita junto a barricas de Cabernet Sauvignon y cava de ladrillo iluminada sosteniendo una copa de vino tinto',
    positionClass: 'object-[52%_20%] md:object-[center_18%]',
  },
  {
    id: 'hero-slide-6',
    image: heroSlide6,
    alt: 'Mauricio El Sibarita en una cava dorada de espumosos brindando con copa y botella',
    positionClass: 'object-[52%_18%] md:object-[center_18%]',
  },
  {
    id: 'hero-slide-7',
    image: heroSlide7,
    alt: 'Mauricio El Sibarita sosteniendo una copa de vino espumoso frente a extensos viñedos y la cordillera nevada de los Andes',
    positionClass: 'object-[52%_55%] md:object-[center_45%]',
  },
];
