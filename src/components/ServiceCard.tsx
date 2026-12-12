import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ServiceItem } from '../data/servicesData';
import { useLanguage } from '../i18n/LanguageContext';
import { EditorialImage } from './EditorialImage';

interface ServiceCardProps {
  service: ServiceItem;
  theme?: 'dark' | 'light';
}

export function ServiceCard({ service, theme = 'dark' }: ServiceCardProps) {
  const { t } = useLanguage();
  const isDark = theme === 'dark';

  return (
    <article
      className={`group flex flex-col justify-between border transition-colors duration-200 ${
        isDark
          ? 'bg-neutral-950 border-white/12 hover:border-[#C2363C]/70 text-white'
          : 'bg-white border-neutral-200 hover:border-[#C2363C] text-black'
      }`}
    >
      <div>
        <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-900">
          <EditorialImage
            src={service.image}
            alt={service.imageAlt}
            darkFallback={isDark}
            className={`w-full h-full object-cover ${service.imagePosition || 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
          />
        </div>

        <div className="p-6 sm:p-7 text-center md:text-left">
          <p
            className={`font-sans tracking-[0.2em] uppercase tabular-nums mb-2 ${
              isDark
                ? 'text-[13px] font-bold text-[#DF454C]'
                : 'text-xs font-semibold text-[#C2363C]'
            }`}
          >
            {service.number}
          </p>

          <h3 className="font-serif text-2xl sm:text-[26px] font-medium leading-snug mb-3">
            {service.title}
          </h3>

          <p
            className={`text-sm leading-relaxed text-center md:text-left lg:text-justify ${
              isDark ? 'text-white/75' : 'text-neutral-600'
            }`}
          >
            {service.shortDescription}
          </p>
        </div>
      </div>

      <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-2 text-center md:text-left">
        <Link
          to={`/servicios#${service.slug}`}
          className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2363C] ${
            isDark
              ? 'text-white hover:text-[#C2363C]'
              : 'text-black hover:text-[#C2363C]'
          }`}
        >
          <span>{t.serviceCard.learnMore}</span>
          <ArrowRight
            className="w-4 h-4 text-[#C2363C] transition-transform duration-200 group-hover:translate-x-1"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
