import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, Send } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { servicesData } from '../data/servicesData';

interface ContactFormProps {
  initialServiceSlug?: string;
}

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  honeypot: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

interface FormSubmitResponse {
  success?: boolean | string;
  message?: string;
}

export function ContactForm({ initialServiceSlug = '' }: ContactFormProps) {
  const matchedService = servicesData.find((s) => s.slug === initialServiceSlug);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: matchedService ? matchedService.title : '',
    message: '',
    honeypot: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'activation' | 'error'>(
    'idle'
  );
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (matchedService) {
      setValues((prev) => ({
        ...prev,
        service: matchedService.title,
      }));
    }
  }, [matchedService]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Por favor ingresa tu nombre completo.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
      nextErrors.email = 'Ingresa un correo electrónico válido.';
    }

    const cleanPhone = data.phone.replace(/[^\d+]/g, '');
    if (!data.phone.trim() || cleanPhone.length < 7) {
      nextErrors.phone = 'Ingresa un número de teléfono o WhatsApp válido.';
    }

    if (!data.service.trim()) {
      nextErrors.service = 'Selecciona el servicio de interés.';
    }

    if (!data.message.trim() || data.message.trim().length < 15) {
      nextErrors.message = 'Cuéntanos brevemente tu proyecto o consulta (mínimo 15 caracteres).';
    }

    return nextErrors;
  };

  const resetForm = () => {
    setValues({
      fullName: '',
      email: '',
      phone: '',
      company: '',
      service: '',
      message: '',
      honeypot: '',
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Protección antispam silenciosa
    if (values.honeypot.trim().length > 0) {
      setStatus('success');
      setStatusMessage(
        `Tu mensaje ha sido enviado a ${siteConfig.contact.corporateEmail}.`
      );
      return;
    }

    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setStatusMessage('Revisa los campos señalados antes de enviar tu mensaje.');
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    const endpoint =
      siteConfig.contact.formEndpoint ||
      `https://formsubmit.co/ajax/${encodeURIComponent(siteConfig.contact.corporateEmail)}`;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.fullName.trim(),
          email: values.email.trim(),
          _replyto: values.email.trim(),
          _subject: `Nueva consulta web — ${values.service} (${values.fullName.trim()})`,
          _template: 'table',
          _captcha: 'false',
          _honey: '',
          'Nombre completo': values.fullName.trim(),
          'Correo electrónico': values.email.trim(),
          'Teléfono / WhatsApp': values.phone.trim(),
          Empresa: values.company.trim() || 'No especificada',
          'Servicio de interés': values.service,
          Mensaje: values.message.trim(),
        }),
      });

      let data: FormSubmitResponse = {};
      try {
        data = (await response.json()) as FormSubmitResponse;
      } catch {
        // Respuesta no JSON
      }

      const rawMessage = String(data.message || '').toLowerCase();
      const isSuccess =
        response.ok &&
        (data.success === true || data.success === 'true' || data.success === undefined);

      if (isSuccess) {
        if (rawMessage.includes('activat') || rawMessage.includes('confirm')) {
          setStatus('activation');
          setStatusMessage(
            `Se envió un correo de activación única a ${siteConfig.contact.corporateEmail}. Al confirmarlo una sola vez en la bandeja de entrada, todos los mensajes del formulario llegarán automáticamente.`
          );
        } else {
          setStatus('success');
          setStatusMessage(
            `Tu mensaje fue enviado correctamente a la bandeja de entrada de ${siteConfig.contact.corporateEmail}. Te responderemos muy pronto.`
          );
          resetForm();
        }
        return;
      }

      if (rawMessage.includes('activat') || rawMessage.includes('confirm')) {
        setStatus('activation');
        setStatusMessage(
          `El buzón ${siteConfig.contact.corporateEmail} requiere confirmar el correo de activación única enviado a esa bandeja de entrada. Una vez activado, todos los mensajes llegarán directamente.`
        );
        return;
      }

      throw new Error(data.message || 'No se pudo completar el envío');
    } catch {
      setStatus('error');
      setStatusMessage(
        `No fue posible entregar el mensaje automáticamente en este momento. Puedes enviarlo directamente a ${siteConfig.contact.corporateEmail} desde tu correo.`
      );
    }
  };

  const buildMailtoLink = () => {
    const subject = encodeURIComponent(
      `Consulta web MAURICIO EL SIBARITA — ${values.service || 'Información general'}`
    );
    const body = encodeURIComponent(
      [
        `Nombre: ${values.fullName}`,
        `Correo: ${values.email}`,
        `Teléfono / WhatsApp: ${values.phone}`,
        values.company ? `Empresa: ${values.company}` : null,
        `Servicio de interés: ${values.service}`,
        '',
        'Mensaje:',
        values.message,
      ]
        .filter(Boolean)
        .join('\n')
    );
    return `mailto:${siteConfig.contact.corporateEmail}?subject=${subject}&body=${body}`;
  };

  const inputBaseClass =
    'w-full bg-white border border-neutral-300 focus:border-black focus:outline-none px-4 py-3 text-sm text-black placeholder:text-neutral-400 transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Campo oculto antispam */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="_honey">No completar este campo</label>
        <input
          id="_honey"
          name="_honey"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.honeypot}
          onChange={(e) => setValues({ ...values, honeypot: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Nombre completo */}
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-[0.16em] text-black mb-2"
          >
            Nombre completo *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={(e) => {
              setValues({ ...values, fullName: e.target.value });
              if (errors.fullName) setErrors({ ...errors, fullName: undefined });
            }}
            placeholder="Tu nombre y apellido"
            aria-invalid={Boolean(errors.fullName)}
            className={`${inputBaseClass} ${errors.fullName ? 'border-[#C2363C]' : ''}`}
          />
          {errors.fullName && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#C2363C]" role="alert">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        {/* Correo electrónico */}
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-[0.16em] text-black mb-2"
          >
            Correo electrónico *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => {
              setValues({ ...values, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            placeholder="nombre@empresa.com"
            aria-invalid={Boolean(errors.email)}
            className={`${inputBaseClass} ${errors.email ? 'border-[#C2363C]' : ''}`}
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#C2363C]" role="alert">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Teléfono / WhatsApp */}
        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-[0.16em] text-black mb-2"
          >
            Teléfono / WhatsApp *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={(e) => {
              setValues({ ...values, phone: e.target.value });
              if (errors.phone) setErrors({ ...errors, phone: undefined });
            }}
            placeholder="+57 300 000 0000"
            aria-invalid={Boolean(errors.phone)}
            className={`${inputBaseClass} ${errors.phone ? 'border-[#C2363C]' : ''}`}
          />
          {errors.phone && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#C2363C]" role="alert">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        {/* Empresa (opcional) */}
        <div>
          <label
            htmlFor="company"
            className="block text-xs font-semibold uppercase tracking-[0.16em] text-black mb-2"
          >
            Empresa{' '}
            <span className="font-normal text-neutral-500 normal-case tracking-normal">
              (opcional)
            </span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => setValues({ ...values, company: e.target.value })}
            placeholder="Restaurante, hotel, bodega u organización"
            className={inputBaseClass}
          />
        </div>
      </div>

      {/* Servicio de interés */}
      <div>
        <label
          htmlFor="service"
          className="block text-xs font-semibold uppercase tracking-[0.16em] text-black mb-2"
        >
          Servicio de interés *
        </label>
        <select
          id="service"
          name="service"
          required
          value={values.service}
          onChange={(e) => {
            setValues({ ...values, service: e.target.value });
            if (errors.service) setErrors({ ...errors, service: undefined });
          }}
          aria-invalid={Boolean(errors.service)}
          className={`${inputBaseClass} ${errors.service ? 'border-[#C2363C]' : ''}`}
        >
          <option value="">Selecciona una línea de servicio</option>
          {servicesData.map((item) => (
            <option key={item.id} value={item.title}>
              {item.title}
            </option>
          ))}
          <option value="Consulta general / Colaboración">Consulta general / Colaboración</option>
        </select>
        {errors.service && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#C2363C]" role="alert">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.service}</span>
          </p>
        )}
      </div>

      {/* Mensaje */}
      <div>
        <label
          htmlFor="message"
          className="block text-xs font-semibold uppercase tracking-[0.16em] text-black mb-2"
        >
          Mensaje *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={(e) => {
            setValues({ ...values, message: e.target.value });
            if (errors.message) setErrors({ ...errors, message: undefined });
          }}
          placeholder="Cuéntanos sobre tu proyecto, número de participantes, fechas estimadas u objetivos..."
          aria-invalid={Boolean(errors.message)}
          className={`${inputBaseClass} resize-y ${errors.message ? 'border-[#C2363C]' : ''}`}
        />
        {errors.message && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#C2363C]" role="alert">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      {/* Estado de envío: error */}
      {status === 'error' && statusMessage && (
        <div
          role="alert"
          className="p-4 border border-[#C2363C] bg-[#C2363C]/5 space-y-3 text-sm text-black"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#C2363C] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{statusMessage}</span>
          </div>
          {Object.keys(errors).length === 0 && (
            <div className="pl-8">
              <a
                href={buildMailtoLink()}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C2363C] hover:text-black transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Enviar desde tu cliente de correo</span>
              </a>
            </div>
          )}
        </div>
      )}

      {/* Estado de envío: activación única pendiente */}
      {status === 'activation' && (
        <div
          role="status"
          className="p-5 border border-black bg-neutral-50 space-y-3 text-sm text-black"
        >
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-[#C2363C] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">Activación única requerida en el buzón corporativo</p>
              <p className="text-neutral-700 mt-1 leading-relaxed">{statusMessage}</p>
            </div>
          </div>
        </div>
      )}

      {/* Estado de envío: éxito */}
      {status === 'success' && (
        <div
          role="status"
          className="p-5 border border-black bg-neutral-50 space-y-3 text-sm text-black"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#C2363C] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">Mensaje enviado correctamente</p>
              <p className="text-neutral-700 mt-1 leading-relaxed">{statusMessage}</p>
            </div>
          </div>

          <div className="pt-2 border-t border-neutral-200">
            <button
              type="button"
              onClick={() => {
                setStatus('idle');
                setStatusMessage('');
              }}
              className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-700 hover:text-[#C2363C] cursor-pointer transition-colors"
            >
              Enviar otra consulta
            </button>
          </div>
        </div>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center gap-3 min-h-[48px] px-8 py-3.5 rounded-lg bg-[#C2363C] hover:bg-[#A12A2F] disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-[0.18em] whitespace-nowrap cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          <Send className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          <span>{status === 'submitting' ? 'ENVIANDO...' : 'ENVIAR MENSAJE'}</span>
        </button>
      </div>
    </form>
  );
}
