import { siteConfig } from '../config/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';
import { EditorialImage } from '../components/EditorialImage';
import { TextReveal } from '../components/TextReveal';

export function BookPage() {
  const { t } = useLanguage();

  useDocumentMeta({
    title: t.bookPage.metaTitle,
    description: t.bookPage.metaDescription,
    ogImage: siteConfig.images.bookEditorial,
  });

  return (
    <div>
      {/* Cabecera editorial */}
      <section className="bg-black text-white pt-32 pb-16 lg:pt-40 lg:pb-20 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <TextReveal
            as="p"
            immediate
            delay={0.05}
            className="font-sans text-[13px] sm:text-sm font-bold uppercase tracking-[0.22em] text-[#DF454C] text-left mb-4"
          >
            {t.bookPage.eyebrow}
          </TextReveal>
          <TextReveal
            as="h1"
            immediate
            delay={0.12}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.12] text-white text-left max-w-4xl mb-6"
          >
            {t.bookPage.heading}
          </TextReveal>
        </div>
      </section>

      {/* Presentación principal del libro */}
      <section className="bg-white text-black py-20 lg:py-28 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Imagen editorial del libro */}
            <div className="lg:col-span-5">
              <figure className="space-y-3">
                <div className="aspect-[9/10] w-full overflow-hidden bg-neutral-100">
                  <EditorialImage
                    src={siteConfig.images.bookEditorial}
                    alt={t.bookPage.imageAlt}
                    darkFallback={false}
                    priority
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="text-xs font-serif italic text-neutral-500 text-center md:text-left">
                  {t.bookPage.caption}
                </figcaption>
              </figure>
            </div>

            {/* Sinopsis y ficha editorial */}
            <div className="lg:col-span-7 space-y-8 text-center md:text-left">
              <div>
                <TextReveal
                  as="p"
                  delay={0.05}
                  className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#C2363C] mb-3"
                >
                  {t.bookPage.fromAuthorEyebrow}
                </TextReveal>
                <TextReveal
                  as="h2"
                  delay={0.12}
                  className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.14] text-black mb-6"
                >
                  {t.bookPage.subtitle}
                </TextReveal>
                <TextReveal
                  delay={0.18}
                  className="space-y-4 text-base text-neutral-700 leading-[1.8] text-center md:text-justify max-w-2xl mx-auto md:mx-0"
                >
                  <p>{t.bookPage.paragraph1}</p>
                  <p className="font-medium text-black">{t.bookPage.paragraph2}</p>
                </TextReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cita editorial */}
      <section className="bg-white text-black py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <TextReveal
            as="blockquote"
            delay={0.08}
            className="py-10 border-y border-neutral-200"
          >
            <p className="font-serif italic text-2xl sm:text-3xl lg:text-4xl leading-snug text-black">
              {t.bookPage.quote}
            </p>
            <footer className="mt-5 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#C2363C]">
              Mauricio El Sibarita
            </footer>
          </TextReveal>
        </div>
      </section>
    </div>
  );
}
