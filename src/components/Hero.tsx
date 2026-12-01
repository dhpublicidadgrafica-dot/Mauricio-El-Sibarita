import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { HERO_AUTOPLAY_MS, heroSlidesData } from '../data/heroSlidesData';

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalSlides = heroSlidesData.length;

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Desplazamiento automático cada 4 segundos; se reinicia cuando el usuario cambia manualmente
  useEffect(() => {
    if (totalSlides <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, HERO_AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [activeIndex, totalSlides]);

  return (
    <section
      aria-label="Presentación principal de Mauricio el Sibarita"
      className="relative min-h-screen w-full flex items-center bg-black text-white overflow-hidden"
    >
      {/* Carrusel de imágenes cinematográficas de fondo (Escritorio + Móvil independientes) */}
      <div className="absolute inset-0">
        {heroSlidesData.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {/* Imagen para escritorio (md y superiores) */}
              <img
                src={slide.desktopImage}
                alt={isActive ? slide.alt : ''}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className={`hidden md:block w-full h-full object-cover ${
                  slide.desktopPosition || 'object-center'
                } transition-transform duration-[4500ms] ease-out ${
                  isActive ? 'scale-[1.03]' : 'scale-100'
                }`}
              />
              {/* Imagen para móvil (menores a md) */}
              <img
                src={slide.mobileImage}
                alt={isActive ? slide.alt : ''}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className={`block md:hidden w-full h-full object-cover ${
                  slide.mobilePosition || 'object-center'
                } transition-transform duration-[4500ms] ease-out ${
                  isActive ? 'scale-[1.03]' : 'scale-100'
                }`}
              />
            </div>
          );
        })}

        {/* Scrim medido para contraste WCAG AA superior a 4.5:1 sobre cualquier fotografía */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[2] bg-gradient-to-t from-black/90 via-black/60 to-black/55"
        />
      </div>

      {/* Flechas laterales de navegación manual */}
      {totalSlides > 1 && (
        <>
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Imagen anterior del banner"
            className="absolute left-2.5 sm:left-5 lg:left-7 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-lg bg-black/45 hover:bg-[#C2363C] text-white border border-white/25 hover:border-[#C2363C] backdrop-blur-xs cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goToNext}
            aria-label="Siguiente imagen del banner"
            className="absolute right-2.5 sm:right-5 lg:right-7 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-lg bg-black/45 hover:bg-[#C2363C] text-white border border-white/25 hover:border-[#C2363C] backdrop-blur-xs cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </>
      )}

      {/* Contenido editorial principal */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-14 sm:px-20 lg:px-24 xl:px-8 pt-28 pb-24 md:pt-32 md:pb-28">
        <div className="max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.12] tracking-tight text-white text-center md:text-left mb-6"
          >
            “{siteConfig.brand.heroQuote}”
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans text-base sm:text-lg text-white/85 leading-relaxed text-center md:text-justify max-w-2xl mx-auto md:mx-0 mb-10"
          >
            {siteConfig.brand.heroSubcopy}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <Link
              to="/servicios"
              className="inline-flex items-center justify-center gap-3 min-h-[48px] px-8 py-3.5 rounded-lg bg-[#C2363C] hover:bg-[#A12A2F] text-white text-xs font-semibold uppercase tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>DESCUBRE MIS SERVICIOS</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>

            <Link
              to="/sobre-mi"
              className="inline-flex items-center justify-center min-h-[48px] px-8 py-3.5 rounded-lg bg-transparent hover:bg-white hover:text-black text-white border border-white/45 hover:border-white text-xs font-semibold uppercase tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2363C]"
            >
              CONOCE MI HISTORIA
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Indicadores inferiores de diapositiva */}
      {totalSlides > 1 && (
        <div
          role="tablist"
          aria-label="Seleccionar imagen de fondo"
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5"
        >
          {heroSlidesData.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Ir a la imagen ${index + 1} de ${totalSlides}`}
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 rounded-full cursor-pointer transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  isActive
                    ? 'w-10 bg-[#DF454C]'
                    : 'w-5 bg-white/40 hover:bg-white/75'
                }`}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
