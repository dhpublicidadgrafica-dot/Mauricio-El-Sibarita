import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  extractYouTubeId,
  youtubeVideosData,
  type YouTubeVideoItem,
} from '../data/youtubeVideosData';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedYouTubeVideos } from '../i18n/youtubeTranslations';
import { TextReveal } from './TextReveal';

function YouTubeThumbnail({ youtubeId, title }: { youtubeId: string; title: string }) {
  const cleanId = extractYouTubeId(youtubeId);
  const [src, setSrc] = useState(`https://i.ytimg.com/vi/${cleanId}/maxresdefault.jpg`);
  const [fallbackUsed, setFallbackUsed] = useState(false);

  const handleFallback = () => {
    if (!fallbackUsed) {
      setFallbackUsed(true);
      setSrc(`https://i.ytimg.com/vi/${cleanId}/hqdefault.jpg`);
    }
  };

  return (
    <img
      src={src}
      alt={title}
      loading="lazy"
      onError={handleFallback}
      onLoad={(e) => {
        // YouTube devuelve una imagen gris de 120x90 cuando maxresdefault no existe
        if (!fallbackUsed && e.currentTarget.naturalWidth <= 120) {
          handleFallback();
        }
      }}
      className="w-full h-full object-cover scale-[1.03] transition-transform duration-500 ease-out group-hover:scale-[1.08]"
    />
  );
}

interface YouTubeCarouselProps {
  videos?: YouTubeVideoItem[];
}

export function YouTubeCarousel({ videos = youtubeVideosData }: YouTubeCarouselProps) {
  const { language, t } = useLanguage();
  const localizedVideos = getLocalizedYouTubeVideos(language, videos);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const youtubeChannelUrl =
    siteConfig.socialLinks.find((link) => link.id === 'youtube')?.url ||
    'https://www.youtube.com/@mauricioelsibarita';

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft < maxScroll - 8);
    setScrollProgress(maxScroll > 0 ? Math.min(100, Math.max(0, (el.scrollLeft / maxScroll) * 100)) : 100);

    const firstCard = el.firstElementChild as HTMLElement | null;
    if (firstCard) {
      const cardStep = firstCard.offsetWidth + 24;
      const idx = Math.round(el.scrollLeft / cardStep);
      setActiveIndex(Math.max(0, Math.min(localizedVideos.length - 1, idx)));
    }
  }, [localizedVideos.length]);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollByDirection = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 28 : el.clientWidth * 0.85;
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  if (localizedVideos.length === 0) return null;

  const formattedCurrent = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(localizedVideos.length).padStart(2, '0');

  return (
    <section
      aria-label={t.youtube.sectionAria}
      className="bg-white text-black py-20 lg:py-28 border-b border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabecera editorial y controles */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-neutral-200">
          <div className="max-w-2xl">
            <TextReveal
              as="p"
              delay={0.05}
              className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#C2363C] mb-3"
            >
              {t.youtube.eyebrow}
            </TextReveal>
            <TextReveal
              as="h2"
              delay={0.12}
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-black"
            >
              {t.youtube.heading}
            </TextReveal>
          </div>

          <div className="flex flex-wrap items-center justify-between md:justify-end gap-5 shrink-0">
            <a
              href={youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-black hover:text-[#C2363C] whitespace-nowrap transition-colors"
            >
              <span>{t.youtube.channelCta}</span>
              <ArrowRight className="w-4 h-4 text-[#C2363C]" strokeWidth={1.75} aria-hidden="true" />
            </a>

            <div className="flex items-center gap-2" role="group" aria-label={t.youtube.controlsAria}>
              <button
                type="button"
                onClick={() => scrollByDirection('prev')}
                disabled={!canScrollPrev}
                aria-label={t.youtube.prevAria}
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-neutral-300 text-black hover:border-black hover:bg-black hover:text-white disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-black disabled:hover:border-neutral-300 disabled:cursor-not-allowed cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByDirection('next')}
                disabled={!canScrollNext}
                aria-label={t.youtube.nextAria}
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-neutral-300 text-black hover:border-black hover:bg-black hover:text-white disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-black disabled:hover:border-neutral-300 disabled:cursor-not-allowed cursor-pointer transition-colors"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Pista horizontal del carrusel */}
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="flex gap-6 lg:gap-7 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {localizedVideos.map((video, index) => (
            <a
              key={video.id}
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.youtube.watchAriaPrefix} ${video.title}`}
              className="group snap-start shrink-0 w-[85%] sm:w-[68%] md:w-[calc(50%-12px)] lg:w-[calc(33.333%-19px)] flex flex-col border border-neutral-200 hover:border-[#C2363C] bg-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2363C]"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-black">
                <YouTubeThumbnail youtubeId={video.youtubeId} title={video.title} />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors duration-300"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <span className="w-14 h-14 rounded-full bg-[#C2363C] group-hover:bg-[#A12A2F] group-hover:scale-105 text-white flex items-center justify-center shadow-lg transition-all duration-300">
                    <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C2363C] tabular-nums mb-2">
                    {video.category === 'Canción'
                      ? `${String(index + 1).padStart(2, '0')} · ${t.youtube.songCategoryLabel}`
                      : String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium leading-snug text-black group-hover:text-[#C2363C] transition-colors line-clamp-3 mb-5">
                    {video.title}
                  </h3>
                </div>

                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-black group-hover:text-[#C2363C] transition-colors">
                  <span>{t.youtube.watchCta}</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#C2363C] transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Barra de progreso editorial y contador */}
        <div className="mt-8 flex items-center justify-between gap-6">
          <div className="flex-1 h-[2px] bg-neutral-200 overflow-hidden" aria-hidden="true">
            <div
              className="h-full bg-[#C2363C] transition-[width] duration-200"
              style={{ width: `${Math.max(8, scrollProgress)}%` }}
            />
          </div>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600 tabular-nums shrink-0">
            <span className="text-black">{formattedCurrent}</span> / {formattedTotal} {t.youtube.videosLabel}
          </p>
        </div>
      </div>
    </section>
  );
}
