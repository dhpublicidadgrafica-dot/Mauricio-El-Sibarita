import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';
import { TextReveal } from '../components/TextReveal';

export function PrivacyPage() {
  const { t } = useLanguage();

  useDocumentMeta({
    title: `${t.privacyPage.metaTitle} | ${siteConfig.brand.name}`,
    description: `${t.privacyPage.metaDescriptionPrefix} ${siteConfig.brand.shortName}.`,
  });

  return (
    <div>
      <section className="bg-black text-white pt-32 pb-14 lg:pt-40 lg:pb-16 border-b border-white/15">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
          <TextReveal
            as="p"
            immediate
            delay={0.05}
            className="font-sans text-[13px] sm:text-sm font-bold uppercase tracking-[0.22em] text-[#DF454C] mb-4"
          >
            {t.privacyPage.eyebrow}
          </TextReveal>
          <TextReveal
            as="h1"
            immediate
            delay={0.14}
            className="font-serif text-4xl sm:text-5xl font-normal text-white"
          >
            {t.privacyPage.heading}
          </TextReveal>
        </div>
      </section>

      <section className="bg-white text-black py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-base text-neutral-700 leading-relaxed text-justify">
          <p className="text-xs uppercase tracking-[0.16em] text-[#C2363C] font-semibold">
            {t.privacyPage.policyLead}
          </p>

          <TextReveal delay={0.08} className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl text-black">
              {t.privacyPage.section1Heading}
            </h2>
            <p>
              {siteConfig.brand.name} {t.privacyPage.section1Body}
            </p>
          </TextReveal>

          <TextReveal delay={0.14} className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl text-black">
              {t.privacyPage.section2Heading}
            </h2>
            <p>{t.privacyPage.section2Body}</p>
          </TextReveal>

          <TextReveal delay={0.2} className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl text-black">
              {t.privacyPage.section3Heading}
            </h2>
            <p>
              {t.privacyPage.section3Body} {siteConfig.contact.corporateEmail}.
            </p>
          </TextReveal>

          <div className="pt-8 border-t border-neutral-200">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-black hover:text-[#C2363C] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[#C2363C]" aria-hidden="true" />
              <span>{t.privacyPage.backHomeCta}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
