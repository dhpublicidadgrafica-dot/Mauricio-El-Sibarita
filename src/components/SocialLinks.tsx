import { useState } from 'react';
import { Instagram, Facebook, Youtube } from 'lucide-react';
import { siteConfig, type SocialProfileConfig } from '../config/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';

interface SocialLinksProps {
  variant?: 'light' | 'dark';
  showLabels?: boolean;
  size?: 'default' | 'compact';
  className?: string;
}

function getSocialIcon(id: SocialProfileConfig['id']) {
  switch (id) {
    case 'instagram':
      return Instagram;
    case 'facebook':
      return Facebook;
    case 'youtube':
      return Youtube;
  }
}

export function SocialLinks({
  variant = 'dark',
  showLabels = false,
  size = 'default',
  className = '',
}: SocialLinksProps) {
  const { t } = useLanguage();
  const [pendingProfile, setPendingProfile] = useState<SocialProfileConfig | null>(null);

  const isCompact = size === 'compact';

  const baseColor =
    variant === 'dark'
      ? 'text-white/80 hover:text-white border-white/15 hover:border-[#C2363C]'
      : 'text-black/80 hover:text-black border-black/15 hover:border-[#C2363C]';

  const itemSizeClass = isCompact
    ? `gap-1.5 min-h-[32px] rounded-md ${showLabels ? 'px-2.5 py-1.5' : 'w-8 h-8'}`
    : `gap-2 min-h-[40px] rounded-lg ${showLabels ? 'px-4 py-2' : 'w-10 h-10'}`;

  const iconSizeClass = isCompact ? 'w-3.5 h-3.5 shrink-0' : 'w-4 h-4 shrink-0';
  const labelSizeClass = isCompact
    ? 'text-[10px] font-medium tracking-[0.12em] uppercase whitespace-nowrap'
    : 'text-xs font-medium tracking-[0.14em] uppercase whitespace-nowrap';

  const handleUnconfiguredClick = (profile: SocialProfileConfig) => {
    setPendingProfile(profile);
  };

  return (
    <div className={className}>
      <div className={`flex flex-wrap items-center ${isCompact ? 'gap-2' : 'gap-3'}`}>
        {siteConfig.socialLinks.map((profile) => {
          const Icon = getSocialIcon(profile.id);
          const isConfigured = Boolean(profile.url && profile.url.trim().length > 0);

          if (isConfigured) {
            return (
              <a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${profile.label} ${t.social.officialSuffix} ${siteConfig.brand.shortName}`}
                className={`inline-flex items-center justify-center ${itemSizeClass} border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2363C] ${baseColor}`}
              >
                <Icon className={iconSizeClass} strokeWidth={1.6} aria-hidden="true" />
                {showLabels && <span className={labelSizeClass}>{profile.label}</span>}
              </a>
            );
          }

          return (
            <button
              key={profile.id}
              type="button"
              onClick={() => handleUnconfiguredClick(profile)}
              aria-label={`${profile.label} ${t.social.configurableSuffix}`}
              title={`${profile.label}: ${profile.handlePlaceholder}`}
              className={`inline-flex items-center justify-center cursor-pointer ${itemSizeClass} border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2363C] ${baseColor}`}
            >
              <Icon className={iconSizeClass} strokeWidth={1.6} aria-hidden="true" />
              {showLabels && <span className={labelSizeClass}>{profile.label}</span>}
            </button>
          );
        })}
      </div>

      {pendingProfile && (
        <p
          role="status"
          className={`mt-3 text-xs leading-relaxed ${
            variant === 'dark' ? 'text-white/70' : 'text-neutral-600'
          }`}
        >
          {t.social.pendingNoticeTemplate
            .replace('{label}', pendingProfile.label)
            .replace('{handle}', pendingProfile.handlePlaceholder)}
        </p>
      )}
    </div>
  );
}
