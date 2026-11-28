import { useState } from 'react';
import { Instagram, Facebook, Youtube } from 'lucide-react';
import { siteConfig, type SocialProfileConfig } from '../config/siteConfig';

interface SocialLinksProps {
  variant?: 'light' | 'dark';
  showLabels?: boolean;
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
  className = '',
}: SocialLinksProps) {
  const [pendingNotice, setPendingNotice] = useState<string | null>(null);

  const baseColor =
    variant === 'dark'
      ? 'text-white/80 hover:text-white border-white/15 hover:border-[#C2363C]'
      : 'text-black/80 hover:text-black border-black/15 hover:border-[#C2363C]';

  const handleUnconfiguredClick = (profile: SocialProfileConfig) => {
    setPendingNotice(
      `Perfil oficial de ${profile.label} pendiente de configurar en siteConfig.ts (${profile.handlePlaceholder}).`
    );
  };

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center gap-3">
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
                aria-label={`${profile.label} oficial de ${siteConfig.brand.shortName}`}
                className={`inline-flex items-center justify-center gap-2 min-h-[40px] rounded-lg ${
                  showLabels ? 'px-4 py-2' : 'w-10 h-10'
                } border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2363C] ${baseColor}`}
              >
                <Icon className="w-4 h-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                {showLabels && (
                  <span className="text-xs font-medium tracking-[0.14em] uppercase whitespace-nowrap">
                    {profile.label}
                  </span>
                )}
              </a>
            );
          }

          return (
            <button
              key={profile.id}
              type="button"
              onClick={() => handleUnconfiguredClick(profile)}
              aria-label={`${profile.label} (configurable)`}
              title={`${profile.label}: ${profile.handlePlaceholder}`}
              className={`inline-flex items-center justify-center gap-2 min-h-[40px] rounded-lg cursor-pointer ${
                showLabels ? 'px-4 py-2' : 'w-10 h-10'
              } border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2363C] ${baseColor}`}
            >
              <Icon className="w-4 h-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
              {showLabels && (
                <span className="text-xs font-medium tracking-[0.14em] uppercase whitespace-nowrap">
                  {profile.label}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {pendingNotice && (
        <p
          role="status"
          className={`mt-3 text-xs leading-relaxed ${
            variant === 'dark' ? 'text-white/70' : 'text-neutral-600'
          }`}
        >
          {pendingNotice}
        </p>
      )}
    </div>
  );
}
