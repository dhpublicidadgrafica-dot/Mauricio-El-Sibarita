import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedServices } from '../i18n/servicesTranslations';
import { getLocalizedBlogArticles } from '../i18n/blogTranslations';
import { Hero } from '../components/Hero';
import { EditorialImage } from '../components/EditorialImage';
import { ServiceCard } from '../components/ServiceCard';
import { BlogCard } from '../components/BlogCard';
import { TextReveal } from '../components/TextReveal';
import { YouTubeCarousel } from '../components/YouTubeCarousel';
import mauricioSobreInicio from '../assets/images/mauricio_sobre_inicio.jpg';
import logoAsociacion from '../assets/images/logo_asociacion.png';

export function HomePage() {
  const { language, t } = useLanguage();
  const services = useMemo(() => getLocalizedServices(language), [language]);
  const allBlogArticles = useMemo(() => getLocalizedBlogArticles(language), [language]);
  const featuredIds = ['cultura-1', 'gastronomia-3', 'enoturismo-1'];
  const featuredSelection = featuredIds
    .map((id) => allBlogArticles.find((article) => article.id === id))
    .filter((article): article is (typeof allBlogArticles)[number] => Boolean(article));
  const recentArticles =
    allBlogArticles[0]?.id.startsWith('cms-') || featuredSelection.length < 3
      ? allBlogArticles.slice(0, 3)
      : featuredSelection;
  const whatsappUrl = buildWhatsAppUrl(t.brand.defaultWhatsAppMessage);

  useDocumentMeta({
    title: t.home.metaTitle,
    description: t.home.metaDescription,
    ogImage: siteConfig.images.hero,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: siteConfig.brand.name,
      description: t.brand.heroSubcopy,
      areaServed: t.home.schemaAreaServed,
    },
  });

  return (
    <div>
      {/* SECCIÓN 1: HERO PRINCIPAL */}
      <Hero />

      {/* SECCIÓN 2: PRESENTACIÓN DE MARCA */}
      <section className="bg-white text-black py-20 lg:py-28 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[340px] lg:min-h-[480px] overflow-hidden bg-neutral-100">
                <EditorialImage
                  src={siteConfig.images.brandCulture}
                  alt={t.home.brandCultureImgAlt}
                  darkFallback={false}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <TextReveal
                as="p"
                delay={0.05}
                className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#C2363C] mb-4"
              >
                {t.home.identityEyebrow}
              </TextReveal>
              <TextReveal
                as="h2"
                delay={0.12}
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.15] text-black mb-6"
              >
                {t.home.identityHeading}
              </TextReveal>
              <TextReveal
                as="p"
                delay={0.2}
                className="text-base sm:text-lg text-neutral-700 leading-relaxed text-justify mb-8 whitespace-pre-line"
              >
                {t.home.identityBody}
                <strong className="font-bold text-black">
                  {t.home.identityMotto}
                </strong>
              </TextReveal>
              <TextReveal
                delay={0.28}
                y={16}
                className="pt-4 border-t border-neutral-200 flex flex-wrap items-center gap-8"
              >
                <Link
                  to="/sobre-mi"
                  className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-black hover:text-[#C2363C] transition-colors"
                >
                  <span>{t.home.identityCta}</span>
                  <ArrowRight className="w-4 h-4 text-[#C2363C]" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </TextReveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 3: SERVICIOS DESTACADOS */}
      <section className="bg-black text-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-white/15">
            <div className="max-w-2xl">
              <TextReveal
                as="p"
                delay={0.05}
                className="font-sans text-[13px] sm:text-sm font-bold uppercase tracking-[0.2em] text-[#DF454C] mb-3"
              >
                {t.home.servicesEyebrow}
              </TextReveal>
              <TextReveal
                as="h2"
                delay={0.14}
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-white"
              >
                {t.home.servicesHeading}
              </TextReveal>
            </div>
            <Link
              to="/servicios"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/80 hover:text-white whitespace-nowrap shrink-0 transition-colors"
            >
              <span>{t.home.servicesViewAll}</span>
              <ArrowRight className="w-4 h-4 text-[#C2363C]" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} theme="dark" />
            ))}
          </div>
        </div>
      </section>

      {/* SECCIÓN 4: EXPERIENCIAS */}
      <section className="relative bg-black text-white py-28 lg:py-36 overflow-hidden">
        <div className="absolute inset-0">
          <EditorialImage
            src={siteConfig.images.experiencesBanner}
            alt={t.home.experiencesImgAlt}
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/45"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <TextReveal
              as="p"
              delay={0.05}
              className="font-sans text-[13px] sm:text-sm font-bold uppercase tracking-[0.2em] text-[#DF454C] mb-4"
            >
              {t.home.experiencesEyebrow}
            </TextReveal>
            <TextReveal
              as="h2"
              delay={0.12}
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.15] text-white mb-6"
            >
              {t.home.experiencesHeading}
            </TextReveal>
            <TextReveal
              as="p"
              delay={0.2}
              className="text-base sm:text-lg text-white/85 leading-relaxed text-justify mb-9"
            >
              {t.home.experiencesBody}
            </TextReveal>
            <TextReveal delay={0.28} y={16}>
              <Link
                to="/servicios#catas-y-experiencias"
                className="inline-flex items-center justify-center gap-3 min-h-[48px] px-8 py-3.5 rounded-lg bg-[#C2363C] hover:bg-[#A12A2F] text-white text-xs font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors duration-200"
              >
                <span>{t.home.experiencesCta}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </TextReveal>
          </div>
        </div>
      </section>

      {/* SECCIÓN 5: SOBRE MAURICIO */}
      <section className="bg-white text-black py-20 lg:py-28 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <figure className="overflow-hidden bg-neutral-100">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <EditorialImage
                    src={mauricioSobreInicio}
                    alt={t.home.aboutImgAlt}
                    darkFallback={false}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </figure>
            </div>

            <div className="lg:col-span-7">
              <TextReveal
                as="p"
                delay={0.05}
                className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#C2363C] mb-4"
              >
                {t.home.aboutEyebrow}
              </TextReveal>
              <TextReveal
                as="h2"
                delay={0.12}
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.15] text-black mb-6"
              >
                {t.home.aboutHeading}
              </TextReveal>
              <TextReveal
                delay={0.2}
                className="space-y-4 text-base text-neutral-700 leading-relaxed text-justify mb-9 max-w-2xl"
              >
                <p>{t.home.aboutP1}</p>
                <p>{t.home.aboutP2}</p>
              </TextReveal>
              <TextReveal delay={0.28} y={16}>
                <Link
                  to="/sobre-mi"
                  className="inline-flex items-center justify-center gap-3 min-h-[48px] px-8 py-3.5 rounded-lg bg-black hover:bg-[#C2363C] text-white text-xs font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors duration-200"
                >
                  <span>{t.home.aboutCta}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </TextReveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN: MIEMBRO DE ASOCIACIÓN */}
      <section
        aria-label={t.home.associationSectionAria}
        className="bg-black text-white py-16 lg:py-20 border-b border-white/15"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-12 h-px bg-[#DF454C] mx-auto mb-6" aria-hidden="true" />
          <TextReveal
            as="h2"
            delay={0.06}
            className="font-sans text-[13px] sm:text-sm font-bold uppercase tracking-[0.24em] text-[#DF454C] mb-8"
          >
            {t.home.associationHeading}
          </TextReveal>
          <TextReveal delay={0.14} y={14} className="flex justify-center">
            <a
              href="https://www.instagram.com/sommeliersdecolombia?cnvx=YmZvdm9jMGNrYWxm"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.home.associationLinkAria}
              className="inline-block transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DF454C]"
            >
              <img
                src={logoAsociacion}
                alt={t.home.associationImgAlt}
                className="w-40 sm:w-48 h-auto object-contain"
                loading="lazy"
              />
            </a>
          </TextReveal>
        </div>
      </section>

      {/* SECCIÓN: CARRUSEL DE VIDEOS DE YOUTUBE */}
      <YouTubeCarousel />

      {/* SECCIÓN 6: BLOG */}
      <section className="bg-neutral-50 text-black py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-neutral-200">
            <div className="max-w-2xl">
              <TextReveal
                as="p"
                delay={0.05}
                className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#C2363C] mb-3"
              >
                {t.home.blogEyebrow}
              </TextReveal>
              <TextReveal
                as="h2"
                delay={0.14}
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-black"
              >
                {t.home.blogHeading}
              </TextReveal>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-black hover:text-[#C2363C] whitespace-nowrap shrink-0 transition-colors"
            >
              <span>{t.home.blogCta}</span>
              <ArrowRight className="w-4 h-4 text-[#C2363C]" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {recentArticles.map((article) => (
              <BlogCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* SECCIÓN 7: LLAMADO A LA ACCIÓN */}
      <section className="relative bg-black text-white py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <EditorialImage
            src={siteConfig.images.ctaBanner}
            alt={t.home.ctaImgAlt}
            className="w-full h-full object-cover object-center opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/80"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <TextReveal
            as="h2"
            delay={0.08}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.15] text-white mb-6 mx-auto max-w-3xl"
          >
            {t.home.ctaHeading}
          </TextReveal>
          <TextReveal
            as="p"
            delay={0.18}
            className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl mx-auto mb-10"
          >
            {t.home.ctaBody}
          </TextReveal>
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 min-h-[48px] px-10 py-4 rounded-lg bg-[#C2363C] hover:bg-[#A12A2F] text-white text-xs font-semibold uppercase tracking-[0.2em] whitespace-nowrap transition-colors duration-200"
            >
              <span>{t.home.ctaButton}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          ) : (
            <Link
              to="/contacto"
              className="inline-flex items-center justify-center gap-3 min-h-[48px] px-10 py-4 rounded-lg bg-[#C2363C] hover:bg-[#A12A2F] text-white text-xs font-semibold uppercase tracking-[0.2em] whitespace-nowrap transition-colors duration-200"
            >
              <span>{t.home.ctaButton}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
