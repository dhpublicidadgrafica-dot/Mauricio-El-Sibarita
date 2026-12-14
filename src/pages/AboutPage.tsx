import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';
import { EditorialImage } from '../components/EditorialImage';
import { TextReveal } from '../components/TextReveal';
import mauricioPortraitOfficial from '../assets/images/mauricio_sobre_inicio.jpg';
import reconocimientoVinoinfluencers from '../assets/images/reconocimiento_vinoinfluencers_v2.jpg';

export function AboutPage() {
  const { t } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(t.brand.defaultWhatsAppMessage);

  useDocumentMeta({
    title: t.aboutPage.metaTitle,
    description: t.aboutPage.metaDescription,
    ogImage: siteConfig.images.mauricioPortrait,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: siteConfig.brand.shortName,
      description: t.aboutPage.missionText,
    },
  });

  return (
    <div>
      {/* Cabecera editorial */}
      <section className="bg-black text-white pt-32 pb-20 lg:pt-40 lg:pb-24 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TextReveal
            as="p"
            immediate
            delay={0.05}
            className="font-sans text-[13px] sm:text-sm font-bold uppercase tracking-[0.22em] text-[#DF454C] mb-4"
          >
            {t.aboutPage.eyebrow}
          </TextReveal>
          <TextReveal
            as="h1"
            immediate
            delay={0.15}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.12] text-white max-w-4xl"
          >
            {t.aboutPage.heroTitle}
          </TextReveal>
        </div>
      </section>

      {/* Presentación editorial */}
      <section className="bg-white text-black py-20 lg:py-28 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <figure className="bg-neutral-100">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <EditorialImage
                    src={mauricioPortraitOfficial}
                    alt={t.aboutPage.portraitAlt}
                    darkFallback={false}
                    priority
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </figure>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div>
                <TextReveal
                  as="h2"
                  delay={0.05}
                  className="font-serif text-3xl sm:text-4xl font-normal leading-tight text-black mb-6"
                >
                  {t.aboutPage.storyHeading}
                </TextReveal>
                <TextReveal
                  delay={0.15}
                  className="space-y-4 text-base text-neutral-700 leading-relaxed text-justify max-w-2xl"
                >
                  {t.aboutPage.storyParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                  <p className="font-medium text-black">{t.aboutPage.storyHighlight}</p>
                </TextReveal>
              </div>

              {/* Bloque de reconocimientos */}
              <div className="pt-8 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-center max-w-2xl pb-6 border-b border-neutral-100">
                <TextReveal delay={0.15} className="sm:col-span-7 space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl font-medium text-black">
                      {t.aboutPage.recognitionsTitle}
                    </h3>
                  </div>
                  <ul className="space-y-2 text-sm text-neutral-600 leading-relaxed text-justify">
                    <li className="whitespace-pre-line">{t.aboutPage.recognitionsText}</li>
                  </ul>
                </TextReveal>
                <TextReveal delay={0.2} className="sm:col-span-5">
                  <figure className="overflow-hidden bg-neutral-100 max-w-[260px] sm:max-w-none mx-auto">
                    <EditorialImage
                      src={reconocimientoVinoinfluencers}
                      alt={t.aboutPage.recognitionsImageAlt}
                      darkFallback={false}
                      className="w-full h-auto object-cover"
                    />
                  </figure>
                </TextReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Misión y Visión */}
      <section className="bg-black text-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            <div className="p-8 sm:p-10 border border-white/15 bg-neutral-950 flex flex-col justify-between">
              <div>
                <TextReveal
                  as="p"
                  delay={0.05}
                  className="font-sans text-[13px] sm:text-sm font-bold uppercase tracking-[0.2em] text-[#DF454C] mb-4"
                >
                  {t.aboutPage.missionEyebrow}
                </TextReveal>
                <TextReveal
                  as="h2"
                  delay={0.12}
                  className="font-serif text-3xl sm:text-4xl font-normal text-white mb-6"
                >
                  {t.aboutPage.missionTitle}
                </TextReveal>
                <TextReveal
                  as="p"
                  delay={0.2}
                  className="text-base text-white/80 leading-relaxed text-justify whitespace-pre-line"
                >
                  {t.aboutPage.missionText}
                </TextReveal>
              </div>
            </div>

            <div className="p-8 sm:p-10 border border-white/15 bg-neutral-950 flex flex-col justify-between">
              <div>
                <TextReveal
                  as="p"
                  delay={0.1}
                  className="font-sans text-[13px] sm:text-sm font-bold uppercase tracking-[0.2em] text-[#DF454C] mb-4"
                >
                  {t.aboutPage.visionEyebrow}
                </TextReveal>
                <TextReveal
                  as="h2"
                  delay={0.18}
                  className="font-serif text-3xl sm:text-4xl font-normal text-white mb-6"
                >
                  {t.aboutPage.visionTitle}
                </TextReveal>
                <TextReveal
                  as="p"
                  delay={0.25}
                  className="text-base text-white/80 leading-relaxed text-justify whitespace-pre-line"
                >
                  {t.aboutPage.visionText}
                </TextReveal>
              </div>
            </div>
          </div>

          <div className="mt-14 pt-10 border-t border-white/15 flex flex-col items-center justify-center text-center gap-6">
            <TextReveal as="p" delay={0.1} className="font-serif text-2xl sm:text-3xl text-white max-w-2xl">
              {t.aboutPage.closingQuestion}
            </TextReveal>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/servicios"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-lg border border-white/35 hover:border-white text-white text-xs font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors"
              >
                {t.aboutPage.viewServicesCta}
              </Link>
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3 rounded-lg bg-[#C2363C] hover:bg-[#A12A2F] text-white text-xs font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors"
                >
                  <span>{t.aboutPage.contactCta}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
              ) : (
                <Link
                  to="/contacto"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3 rounded-lg bg-[#C2363C] hover:bg-[#A12A2F] text-white text-xs font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors"
                >
                  <span>{t.aboutPage.contactCta}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
