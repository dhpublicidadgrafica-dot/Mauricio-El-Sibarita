import { useSearchParams } from 'react-router-dom';
import { Mail, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';
import { ContactForm } from '../components/ContactForm';
import { SocialLinks } from '../components/SocialLinks';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { TextReveal } from '../components/TextReveal';

export function ContactPage() {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const initialServiceSlug = searchParams.get('servicio') || '';
  const whatsappUrl = buildWhatsAppUrl(t.brand.defaultWhatsAppMessage);

  useDocumentMeta({
    title: t.contactPage.metaTitle,
    description: t.contactPage.metaDescription,
  });

  return (
    <div>
      {/* Cabecera */}
      <section className="bg-black text-white pt-32 pb-16 lg:pt-40 lg:pb-20 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
          <TextReveal
            as="p"
            immediate
            delay={0.05}
            className="font-sans text-[13px] sm:text-sm font-bold uppercase tracking-[0.22em] text-[#DF454C] mb-4"
          >
            {t.contactPage.eyebrow}
          </TextReveal>
          <TextReveal
            as="h1"
            immediate
            delay={0.12}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.12] text-white max-w-4xl mx-auto md:mx-0 mb-6"
          >
            {t.contactPage.heading}
          </TextReveal>
          <TextReveal
            as="p"
            immediate
            delay={0.22}
            className="text-base sm:text-lg text-white/80 leading-relaxed text-center md:text-justify max-w-2xl mx-auto md:mx-0"
          >
            {t.contactPage.intro}
          </TextReveal>
        </div>
      </section>

      {/* Formulario e información de contacto */}
      <section className="bg-white text-black py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Columna izquierda: Canales directos */}
            <aside className="lg:col-span-5 space-y-10">
              <div className="p-8 bg-black text-white space-y-7 text-center md:text-left">
                <TextReveal delay={0.08}>
                  <p className="font-sans text-[13px] sm:text-sm font-bold uppercase tracking-[0.2em] text-[#DF454C] mb-2">
                    {t.contactPage.channelsEyebrow}
                  </p>
                  <h2 className="font-serif text-3xl font-normal text-white">
                    {t.contactPage.channelsHeading}
                  </h2>
                </TextReveal>

                <div className="space-y-5 pt-4 border-t border-white/15 text-sm">
                  <div className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-3.5">
                    <Mail className="w-5 h-5 text-[#C2363C] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.16em] text-white/55 mb-1">
                        {t.contactPage.emailLabel}
                      </p>
                      <a
                        href={`mailto:${siteConfig.contact.corporateEmail}`}
                        className="text-white hover:text-[#C2363C] transition-colors break-all"
                      >
                        {siteConfig.contact.corporateEmail}
                      </a>
                      {siteConfig.contact.isEmailPlaceholder && (
                        <p className="text-[11px] text-white/50 mt-1">
                          {t.contactPage.emailPlaceholderNote}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-3.5">
                    <MessageCircle
                      className="w-5 h-5 text-[#C2363C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs uppercase tracking-[0.16em] text-white/55 mb-1">
                        {t.contactPage.whatsappLabel}
                      </p>
                      {whatsappUrl ? (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white hover:text-[#C2363C] transition-colors tabular-nums"
                        >
                          {siteConfig.contact.whatsappDisplay || siteConfig.contact.whatsappNumber}
                        </a>
                      ) : (
                        <p className="text-white/85">
                          {t.brand.whatsappDisplayPlaceholder}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex justify-center md:justify-start">
                  <WhatsAppButton
                    label={t.contactPage.whatsappButtonLabel}
                    variant="primary"
                  />
                </div>
              </div>

              <div className="p-8 border border-neutral-200 space-y-4 text-center md:text-left">
                <h3 className="font-serif text-2xl font-normal text-black">
                  {t.contactPage.socialsHeading}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed text-center md:text-justify">
                  {t.contactPage.socialsBody}
                </p>
                <SocialLinks variant="light" showLabels size="compact" />
              </div>
            </aside>

            {/* Columna derecha: Formulario */}
            <div id="formulario-contacto" className="lg:col-span-7 scroll-mt-28">
              <div className="pb-6 mb-8 border-b border-neutral-200 text-center md:text-left">
                <TextReveal
                  as="h2"
                  delay={0.08}
                  className="font-serif text-3xl sm:text-4xl font-normal text-black mb-2"
                >
                  {t.contactPage.formHeading}
                </TextReveal>
                <TextReveal as="p" delay={0.16} className="text-sm text-neutral-600 text-center md:text-justify">
                  {t.contactPage.formSubtitle}
                </TextReveal>
              </div>
              <ContactForm initialServiceSlug={initialServiceSlug} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
