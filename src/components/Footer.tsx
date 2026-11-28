import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { servicesData } from '../data/servicesData';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white border-t border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 text-center md:text-left">
          {/* Columna 1: Marca */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              aria-label={`${siteConfig.brand.name} — Inicio`}
              className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2363C]"
            >
              <img
                src={siteConfig.images.logo}
                alt={siteConfig.brand.name}
                className="h-12 sm:h-14 w-auto object-contain mx-auto md:mx-0"
              />
            </Link>
            <p className="text-sm text-white/70 leading-relaxed text-center md:text-left lg:text-justify max-w-sm mx-auto md:mx-0">
              {siteConfig.brand.heroQuote}
            </p>
            <div className="pt-2">
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/50 mb-3">
                Redes sociales
              </p>
              <SocialLinks variant="dark" />
            </div>
          </div>

          {/* Columna 2: Navegación */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-[13px] font-bold uppercase tracking-[0.2em] text-[#DF454C]">
              Navegación
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-white/75 hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3: Resumen de servicios */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[13px] font-bold uppercase tracking-[0.2em] text-[#DF454C]">
              Servicios
            </h3>
            <ul className="space-y-2.5 text-sm">
              {servicesData.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/servicios#${service.slug}`}
                    className="text-white/75 hover:text-white transition-colors duration-200"
                  >
                    <span className="text-white/40 tabular-nums mr-2">{service.number}.</span>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 4: Datos de contacto */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[13px] font-bold uppercase tracking-[0.2em] text-[#DF454C]">
              Contacto
            </h3>
            <ul className="space-y-3.5 text-sm text-white/75">
              <li className="flex items-start justify-center md:justify-start gap-3">
                <Mail className="w-4 h-4 text-[#C2363C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <Link
                    to="/contacto#formulario-contacto"
                    className="block hover:text-white transition-colors break-all"
                  >
                    {siteConfig.contact.corporateEmail}
                  </Link>
                  {siteConfig.contact.isEmailPlaceholder && (
                    <span className="block text-[11px] text-white/45 mt-0.5">
                      Correo corporativo editable en configuración
                    </span>
                  )}
                </div>
              </li>
              <li className="flex items-start justify-center md:justify-start gap-3">
                <Phone className="w-4 h-4 text-[#C2363C] shrink-0 mt-0.5" aria-hidden="true" />
                {buildWhatsAppUrl() ? (
                  <a
                    href={buildWhatsAppUrl()!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    {siteConfig.contact.whatsappDisplay || siteConfig.contact.whatsappNumber}
                  </a>
                ) : (
                  <span>{siteConfig.contact.whatsappDisplayPlaceholder}</span>
                )}
              </li>
            </ul>
          </div>
        </div>

        {/* Barra inferior legal */}
        <div className="mt-14 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55 text-center md:text-left">
          <p className="tabular-nums">
            © {currentYear} {siteConfig.brand.copyrightHolder}. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacidad" className="hover:text-white transition-colors">
              Política de privacidad
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
