import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';
import whatsappIcon from '../assets/images/whatsapp_icon.png';

export function FloatingWhatsAppButton() {
  const { t } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(t.brand.defaultWhatsAppMessage);

  if (!whatsappUrl) {
    return null;
  }

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t.whatsapp.floatingAriaPrefix} ${siteConfig.brand.shortName} (${siteConfig.contact.whatsappDisplay})`}
      title={`WhatsApp: ${siteConfig.contact.whatsappDisplay}`}
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-30 inline-flex items-center justify-center rounded-xl transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2363C]"
    >
      <img
        src={whatsappIcon}
        alt={t.whatsapp.floatingImgAlt}
        className="w-12 h-12 sm:w-14 sm:h-14 object-contain drop-shadow-lg"
      />
    </a>
  );
}
