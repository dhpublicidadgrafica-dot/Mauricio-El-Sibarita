import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { EditorialImage } from '../components/EditorialImage';
import { TextReveal } from '../components/TextReveal';
import mauricioPortraitOfficial from '../assets/images/mauricio_sobre_inicio.jpg';

export function AboutPage() {
  const whatsappUrl = buildWhatsAppUrl();
  useDocumentMeta({
    title: 'Sobre mí | MAURICIO EL SIBARITA',
    description:
      'Conoce la historia, trayectoria, filosofía profesional, misión y visión de Mauricio el Sibarita en la cultura del vino.',
    ogImage: siteConfig.images.mauricioPortrait,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: siteConfig.brand.shortName,
      description: siteConfig.aboutProfile.mission.text,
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
            SOBRE MI
          </TextReveal>
          <TextReveal
            as="h1"
            immediate
            delay={0.15}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.12] text-white max-w-4xl"
          >
            {siteConfig.aboutProfile.heroTitle}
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
                    alt="Retrato oficial de Mauricio el Sibarita sosteniendo una copa de vino tinto entre barricas"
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
                  El conocimiento se comparte. La pasión se transmite
                </TextReveal>
                <TextReveal
                  delay={0.15}
                  className="space-y-4 text-base text-neutral-700 leading-relaxed text-justify max-w-2xl"
                >
                  <p>
                    Soy Mauricio Tamayo, conocido en el mundo del vino como Mauricio El Sibarita.
                    Colombiano nacido en Medellín, Administrador de Empresas y Sommelier, con una
                    trayectoria que comenzó en 2007 y que, desde entonces, se ha convertido en una
                    apasionante aventura entre copas, viñedos, historias y culturas.
                  </p>
                  <p>
                    Como wineblogger, vino influencer, conferencista, escritor y comunicador de la
                    cultura del vino, mi propósito es compartir conocimiento, despertar curiosidad y
                    demostrar que el vino no tiene por qué ser complicado para convertirse en una
                    experiencia extraordinaria.
                  </p>
                  <p>
                    Mi recorrido por diferentes regiones vitivinícolas del mundo, el acercamiento a
                    bodegas, productores y protagonistas de la industria, así como mi participación
                    en escenarios internacionales, han enriquecido mi visión y mi manera de
                    comunicar el vino.
                  </p>
                  <p>
                    Me apasiona contar lo que otros simplemente describen, descubrir lo que muchas
                    veces pasa inadvertido y transformar conceptos especializados en historias que
                    entretienen, educan y conectan con las personas. También disfruto acompañar
                    proyectos empresariales, desarrollar experiencias enológicas, compartir
                    escenarios de formación y explorar nuevas maneras de acercar el vino a
                    diferentes públicos.
                  </p>
                  <p>
                    Estoy convencido que el vino es cultura, historia, conocimiento, territorio,
                    gastronomía, emociones y, sobre todo, una extraordinaria excusa para
                    encontrarnos.
                  </p>
                  <p>
                    No pretendo que todos sepan de vino. Me interesa que todos tengan la oportunidad
                    de descubrirlo.
                  </p>
                  <p className="font-medium text-black">
                    No solamente hablo de vino: vivo, comparto y comunico una pasión que no conoce
                    fronteras.
                  </p>
                </TextReveal>
              </div>

              {/* Bloque de reconocimientos */}
              <div className="pt-8 border-t border-neutral-200 grid grid-cols-1 gap-8 max-w-2xl">
                {siteConfig.aboutProfile.editableSections
                  .filter((section) => section.id === 'reconocimientos')
                  .map((section) => (
                  <TextReveal
                    key={section.id}
                    delay={0.15}
                    className="space-y-3 pb-6 border-b border-neutral-100"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-serif text-2xl font-medium text-black">
                        {section.title}
                      </h3>
                    </div>
                    <ul className="space-y-2 text-sm text-neutral-600 leading-relaxed text-justify">
                      {section.items.map((item, idx) => (
                        <li key={idx} className="whitespace-pre-line">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </TextReveal>
                ))}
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
                  Propósito
                </TextReveal>
                <TextReveal
                  as="h2"
                  delay={0.12}
                  className="font-serif text-3xl sm:text-4xl font-normal text-white mb-6"
                >
                  {siteConfig.aboutProfile.mission.title}
                </TextReveal>
                <TextReveal
                  as="p"
                  delay={0.2}
                  className="text-base text-white/80 leading-relaxed text-justify whitespace-pre-line"
                >
                  {siteConfig.aboutProfile.mission.text}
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
                  Horizonte
                </TextReveal>
                <TextReveal
                  as="h2"
                  delay={0.18}
                  className="font-serif text-3xl sm:text-4xl font-normal text-white mb-6"
                >
                  {siteConfig.aboutProfile.vision.title}
                </TextReveal>
                <TextReveal
                  as="p"
                  delay={0.25}
                  className="text-base text-white/80 leading-relaxed text-justify whitespace-pre-line"
                >
                  {siteConfig.aboutProfile.vision.text}
                </TextReveal>
              </div>
            </div>
          </div>

          <div className="mt-14 pt-10 border-t border-white/15 flex flex-col items-center justify-center text-center gap-6">
            <TextReveal as="p" delay={0.1} className="font-serif text-2xl sm:text-3xl text-white max-w-2xl">
              ¿Deseas colaborar o diseñar una experiencia en torno al vino?
            </TextReveal>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/servicios"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-lg border border-white/35 hover:border-white text-white text-xs font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors"
              >
                VER SERVICIOS
              </Link>
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3 rounded-lg bg-[#C2363C] hover:bg-[#A12A2F] text-white text-xs font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors"
                >
                  <span>CONTACTAR</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
              ) : (
                <Link
                  to="/contacto"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3 rounded-lg bg-[#C2363C] hover:bg-[#A12A2F] text-white text-xs font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors"
                >
                  <span>CONTACTAR</span>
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
