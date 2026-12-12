import { MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';

interface WhatsAppButtonProps {
  message?: string;
  serviceSlug?: string;
  label?: string;
  variant?: 'primary' | 'outline-dark' | 'outline-light';
  className?: string;
}

export function WhatsAppButton({
  message,
  serviceSlug,
  label,
  variant = 'outline-light',
  className = '',
}: WhatsAppButtonProps) {
  const { t } = useLanguage();
  const resolvedLabel = label || t.whatsapp.defaultButtonLabel;
  const whatsappUrl = buildWhatsAppUrl(message || t.brand.defaultWhatsAppMessage);

  const variantClasses = {
    primary: 'bg-[#C2363C] hover:bg-[#A12A2F] text-white border border-[#C2363C]',
    'outline-dark':
      'bg-transparent hover:bg-black hover:text-white text-black border border-black/30 hover:border-black',
    'outline-light':
      'bg-transparent hover:bg-white hover:text-black text-white border border-white/35 hover:border-white',
  }[variant];

  const baseClass = `inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 rounded-lg text-xs font-medium tracking-[0.16em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2363C] ${variantClasses} ${className}`;

  if (whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClass}
      >
        <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        <span>{resolvedLabel}</span>
      </a>
    );
  }

  // Fallback limpio cuando el número corporativo aún está por configurar
  const contactTarget = serviceSlug ? `/contacto?servicio=${encodeURIComponent(serviceSlug)}` : '/contacto';

  return (
    <Link
      to={contactTarget}
      title={t.brand.whatsappDisplayPlaceholder}
      className={baseClass}
    >
      <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span>{resolvedLabel}</span>
    </Link>
  );
}
