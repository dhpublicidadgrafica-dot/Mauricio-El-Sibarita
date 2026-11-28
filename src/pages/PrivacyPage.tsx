import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { TextReveal } from '../components/TextReveal';

export function PrivacyPage() {
  useDocumentMeta({
    title: `Política de Privacidad | ${siteConfig.brand.name}`,
    description: `Información sobre el tratamiento de datos personales y privacidad en el sitio web oficial de ${siteConfig.brand.shortName}.`,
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
            Información legal
          </TextReveal>
          <TextReveal
            as="h1"
            immediate
            delay={0.14}
            className="font-serif text-4xl sm:text-5xl font-normal text-white"
          >
            Política de Privacidad
          </TextReveal>
        </div>
      </section>

      <section className="bg-white text-black py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-base text-neutral-700 leading-relaxed text-center md:text-justify">
          <p className="text-xs uppercase tracking-[0.16em] text-[#C2363C] font-semibold">
            Documento corporativo editable para publicación en producción
          </p>

          <TextReveal delay={0.08} className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl text-black">
              1. Responsable del tratamiento
            </h2>
            <p>
              {siteConfig.brand.name} trata los datos personales proporcionados a través de los
              formularios de contacto exclusivamente para atender consultas sobre consultoría,
              formación, catas, turismo enológico y servicios profesionales.
            </p>
          </TextReveal>

          <TextReveal delay={0.14} className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl text-black">
              2. Finalidad y conservación
            </h2>
            <p>
              La información suministrada (nombre, correo electrónico, teléfono, empresa y mensaje)
              se utiliza únicamente para responder solicitudes de información y coordinar propuestas
              de colaboración, sin ceder datos a terceros ajenos al servicio solicitado.
            </p>
          </TextReveal>

          <TextReveal delay={0.2} className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl text-black">
              3. Derechos de los titulares
            </h2>
            <p>
              Puedes solicitar el acceso, rectificación o eliminación de tus datos escribiendo al
              correo corporativo configurado: {siteConfig.contact.corporateEmail}.
            </p>
          </TextReveal>

          <div className="pt-8 border-t border-neutral-200">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-black hover:text-[#C2363C] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[#C2363C]" aria-hidden="true" />
              <span>VOLVER AL INICIO</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
