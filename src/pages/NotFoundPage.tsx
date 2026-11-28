import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { TextReveal } from '../components/TextReveal';

export function NotFoundPage() {
  useDocumentMeta({
    title: `Página no encontrada | ${siteConfig.brand.name}`,
    description: 'La página solicitada no existe o ha sido trasladada dentro de Mauricio el Sibarita.',
  });

  return (
    <section className="bg-black text-white min-h-[82vh] flex items-center justify-center pt-28 pb-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <TextReveal
          as="p"
          immediate
          delay={0.05}
          className="font-sans text-[13px] sm:text-sm font-bold uppercase tracking-[0.24em] text-[#DF454C] tabular-nums mb-4"
        >
          Error 404
        </TextReveal>
        <TextReveal
          as="h1"
          immediate
          delay={0.12}
          className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-white mb-6"
        >
          Esta copa aún no ha sido servida
        </TextReveal>
        <TextReveal
          as="p"
          immediate
          delay={0.22}
          className="text-base text-white/75 leading-relaxed mb-10 max-w-lg mx-auto"
        >
          La dirección que buscas no se encuentra disponible. Te invitamos a regresar al inicio o
          explorar nuestras líneas de servicio alrededor de la cultura del vino.
        </TextReveal>
        <TextReveal
          immediate
          delay={0.3}
          y={16}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3 rounded-lg bg-[#C2363C] hover:bg-[#A12A2F] text-white text-xs font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>VOLVER AL INICIO</span>
          </Link>
          <Link
            to="/servicios"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3 rounded-lg border border-white/35 hover:border-white text-white text-xs font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors"
          >
            <span>VER SERVICIOS</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </TextReveal>
      </div>
    </section>
  );
}
