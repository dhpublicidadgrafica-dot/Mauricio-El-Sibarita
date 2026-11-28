import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { servicesData } from '../data/servicesData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { EditorialImage } from '../components/EditorialImage';
import { TextReveal } from '../components/TextReveal';

export function ServicesPage() {
  useDocumentMeta({
    title: 'Servicios | MAURICIO EL SIBARITA',
    description:
      'Asesoría profesional, formación enológica, catas y experiencias, turismo enológico, comunicación y cultura del servicio del vino.',
    ogImage: servicesData[0].image,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Servicios de Mauricio el Sibarita',
      itemListElement: servicesData.map((s, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: s.title,
        description: s.shortDescription,
      })),
    },
  });

  return (
    <div>
      {/* Cabecera de servicios */}
      <section className="bg-black text-white pt-32 pb-16 lg:pt-40 lg:pb-20 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TextReveal
            as="p"
            immediate
            delay={0.05}
            className="font-sans text-[13px] sm:text-sm font-bold uppercase tracking-[0.22em] text-[#DF454C] mb-4"
          >
            Líneas de trabajo
          </TextReveal>
          <TextReveal
            as="h1"
            immediate
            delay={0.12}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.12] text-white max-w-4xl mb-6"
          >
            UN UNIVERSO DE POSIBILIDADES
          </TextReveal>
          <TextReveal
            as="p"
            immediate
            delay={0.22}
            className="text-base sm:text-lg text-white/80 leading-relaxed text-justify max-w-2xl"
          >
            Seis líneas de servicio especializadas para empresas, establecimientos gastronómicos,
            bodegas y personas que buscan excelencia y autenticidad alrededor del vino.
          </TextReveal>
        </div>
      </section>

      {/* Secciones independientes de los 6 servicios */}
      <div>
        {servicesData.map((service, index) => {
          const isDarkSection = index % 2 === 1;
          const imageOnRight = index % 2 === 1;
          const serviceWhatsAppUrl = buildWhatsAppUrl(service.whatsappPresetMessage);

          return (
            <section
              key={service.id}
              id={service.slug}
              className={`scroll-mt-20 py-20 lg:py-28 border-b ${
                isDarkSection
                  ? 'bg-black text-white border-white/15'
                  : 'bg-white text-black border-neutral-200'
              }`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
                  {/* Columna de fotografía */}
                  <div
                    className={`lg:col-span-6 ${
                      imageOnRight ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div
                      className={`h-full min-h-[320px] lg:min-h-[460px] overflow-hidden ${
                        isDarkSection ? 'bg-neutral-900' : 'bg-neutral-100'
                      }`}
                    >
                      <EditorialImage
                        src={service.image}
                        alt={service.imageAlt}
                        darkFallback={isDarkSection}
                        className={`w-full h-full object-cover ${service.imagePosition || 'object-center'}`}
                      />
                    </div>
                  </div>

                  {/* Columna de contenido */}
                  <div
                    className={`lg:col-span-6 flex flex-col justify-center ${
                      imageOnRight ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <TextReveal
                      as="h2"
                      delay={0.08}
                      className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal leading-[1.15] mb-5"
                    >
                      {service.title}
                    </TextReveal>
                    <TextReveal
                      as="p"
                      delay={0.16}
                      className={`text-base leading-relaxed text-justify mb-8 ${
                        isDarkSection ? 'text-white/80' : 'text-neutral-700'
                      }`}
                    >
                      {service.fullDescription}
                    </TextReveal>

                    <TextReveal delay={0.24} className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-9">
                      <div>
                        <h3
                          className={`font-sans uppercase tracking-[0.18em] mb-3.5 ${
                            isDarkSection
                              ? 'text-[13px] font-bold text-[#DF454C]'
                              : 'text-xs font-semibold text-[#C2363C]'
                          }`}
                        >
                          {service.focusTitle}
                        </h3>
                        <ul
                          className={`space-y-2 text-sm ${
                            isDarkSection ? 'text-white/80' : 'text-neutral-700'
                          }`}
                        >
                          {service.focusItems.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className={
                                  isDarkSection
                                    ? 'text-[#DF454C] font-bold leading-5'
                                    : 'text-[#C2363C] font-semibold leading-5'
                                }
                              >
                                —
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3
                          className={`font-sans uppercase tracking-[0.18em] mb-3.5 ${
                            isDarkSection
                              ? 'text-[13px] font-bold text-[#DF454C]'
                              : 'text-xs font-semibold text-[#C2363C]'
                          }`}
                        >
                          Beneficios clave
                        </h3>
                        <ul
                          className={`space-y-2.5 text-sm ${
                            isDarkSection ? 'text-white/80' : 'text-neutral-700'
                          }`}
                        >
                          {service.benefits.map((benefit) => (
                            <li key={benefit} className="flex items-start gap-2.5">
                              <Check
                                className="w-4 h-4 text-[#C2363C] shrink-0 mt-0.5"
                                strokeWidth={2}
                                aria-hidden="true"
                              />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </TextReveal>

                    <TextReveal
                      delay={0.3}
                      y={16}
                      className="flex flex-wrap items-center gap-4 pt-4 border-t border-current/15"
                    >
                      {serviceWhatsAppUrl ? (
                        <a
                          href={serviceWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-7 py-3 rounded-lg bg-[#C2363C] hover:bg-[#A12A2F] text-white text-xs font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors duration-200"
                        >
                          <span>SOLICITAR INFORMACIÓN</span>
                          <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                        </a>
                      ) : (
                        <Link
                          to={`/contacto?servicio=${encodeURIComponent(service.slug)}`}
                          className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-7 py-3 rounded-lg bg-[#C2363C] hover:bg-[#A12A2F] text-white text-xs font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors duration-200"
                        >
                          <span>SOLICITAR INFORMACIÓN</span>
                          <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                        </Link>
                      )}
                    </TextReveal>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
