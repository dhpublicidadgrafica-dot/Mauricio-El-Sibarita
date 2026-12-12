import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { useScrollPosition } from '../hooks/useScrollPosition';
import { useLanguage } from '../i18n/LanguageContext';
import { SocialLinks } from './SocialLinks';

const NAV_KEY_BY_PATH: Record<string, 'home' | 'about' | 'services' | 'glossary' | 'book' | 'blog' | 'contact'> = {
  '/': 'home',
  '/sobre-mi': 'about',
  '/servicios': 'services',
  '/glosario': 'glossary',
  '/libro': 'book',
  '/blog': 'blog',
  '/contacto': 'contact',
};

export function Header() {
  const isScrolled = useScrollPosition(40);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(t.brand.defaultWhatsAppMessage);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const getNavLabel = (path: string, fallback: string) => {
    const key = NAV_KEY_BY_PATH[path];
    return key ? t.nav[key] : fallback;
  };

  const renderLanguageSwitcher = () => (
    <div
      role="group"
      aria-label={t.nav.languageSwitcherAria}
      className="inline-flex items-center rounded-lg border border-white/20 bg-white/5 p-0.5 shrink-0"
    >
      <button
        type="button"
        onClick={() => setLanguage('es')}
        aria-pressed={language === 'es'}
        aria-label={t.nav.switchToSpanish}
        className={`px-2 py-1.5 rounded-md text-[11px] font-semibold uppercase tracking-[0.14em] leading-none cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
          language === 'es'
            ? 'bg-[#C2363C] text-white'
            : 'text-white/75 hover:text-white'
        }`}
      >
        ES
      </button>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        aria-label={t.nav.switchToEnglish}
        className={`px-2 py-1.5 rounded-md text-[11px] font-semibold uppercase tracking-[0.14em] leading-none cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
          language === 'en'
            ? 'bg-[#C2363C] text-white'
            : 'text-white/75 hover:text-white'
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          isScrolled
            ? 'bg-black border-b border-white/15'
            : 'bg-gradient-to-b from-black/75 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[92px] sm:h-[100px] md:h-[112px] flex items-center justify-between gap-4 xl:gap-8">
          {/* Zona 1: Marca (logotipo oficial) */}
          <Link
            to="/"
            aria-label={t.nav.brandHomeAriaLabel}
            className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2363C]"
          >
            <img
              src={siteConfig.images.logo}
              alt={siteConfig.brand.name}
              className="h-[74px] sm:h-[82px] md:h-[94px] w-auto object-contain"
            />
          </Link>

          {/* Zona 2: Enlaces de navegación en una sola línea */}
          <nav aria-label={t.nav.mainAriaLabel} className="hidden lg:flex items-center gap-4 xl:gap-6">
            {siteConfig.navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-xs font-medium uppercase tracking-[0.16em] xl:tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2363C] ${
                    isActive
                      ? 'text-white after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#C2363C]'
                      : 'text-white/80 hover:text-white after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#C2363C] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left'
                  }`
                }
              >
                {getNavLabel(item.path, item.label)}
              </NavLink>
            ))}
          </nav>

          {/* Zona 3: Selector de idioma + Acción primaria + botón menú móvil */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {renderLanguageSwitcher()}

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center justify-center px-4 xl:px-5 py-2.5 rounded-lg bg-[#C2363C] hover:bg-[#A12A2F] text-white text-[11px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {t.nav.ctaButton}
              </a>
            ) : (
              <Link
                to="/contacto"
                className="hidden sm:inline-flex items-center justify-center px-4 xl:px-5 py-2.5 rounded-lg bg-[#C2363C] hover:bg-[#A12A2F] text-white text-[11px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {t.nav.ctaButton}
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-white border border-white/20 hover:border-[#C2363C] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2363C]"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil desplegable */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.mobileDrawerAriaLabel}
          className="fixed inset-0 z-50 bg-black text-white flex flex-col justify-between p-6 sm:p-10 lg:hidden overflow-y-auto"
        >
          <div>
            <div className="flex items-center justify-between gap-3 pb-6 border-b border-white/15">
              <Link
                to="/"
                aria-label={t.nav.brandHomeAriaLabel}
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center shrink-0"
              >
                <img
                  src={siteConfig.images.logo}
                  alt={siteConfig.brand.name}
                  className="h-[72px] w-auto object-contain"
                />
              </Link>
              <div className="flex items-center gap-3">
                {renderLanguageSwitcher()}
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={t.nav.closeMenuShortAria}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-white border border-white/20 hover:border-[#C2363C] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>

            <nav aria-label={t.nav.mobileAriaLabel} className="mt-8 flex flex-col gap-2">
              {siteConfig.navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `py-3.5 border-b border-white/10 font-serif text-2xl tracking-wide transition-colors ${
                      isActive ? 'text-[#DF454C] font-bold' : 'text-white hover:text-[#DF454C]'
                    }`
                  }
                >
                  {getNavLabel(item.path, item.label)}
                </NavLink>
              ))}
            </nav>

            <div className="mt-8">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center min-h-[48px] px-6 py-3.5 rounded-lg bg-[#C2363C] hover:bg-[#A12A2F] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  {t.nav.ctaButton}
                </a>
              ) : (
                <Link
                  to="/contacto"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center min-h-[48px] px-6 py-3.5 rounded-lg bg-[#C2363C] hover:bg-[#A12A2F] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  {t.nav.ctaButton}
                </Link>
              )}
            </div>
          </div>

          <div className="pt-8 border-t border-white/15 mt-8">
            <p className="text-[11px] uppercase tracking-[0.2em] text-white/50 mb-4">
              {t.nav.officialSocials}
            </p>
            <SocialLinks variant="dark" />
          </div>
        </div>
      )}
    </>
  );
}
