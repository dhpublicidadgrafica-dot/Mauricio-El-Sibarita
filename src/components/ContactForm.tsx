import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, Send } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedServices } from '../i18n/servicesTranslations';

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

type FormErrorKey = 'fullName' | 'email' | 'phone' | 'service' | 'message';
type FormErrors = Partial<Record<FormErrorKey, boolean>>;

type StatusKind =
  | 'idle'
  | 'submitting'
  | 'success'
  | 'honeypotSuccess'
  | 'activationSent'
  | 'activationRequired'
  | 'validationError'
  | 'submitError';

interface FormSubmitResponse {
  success?: boolean | string;
  message?: string;
}

const GENERAL_SERVICE_VALUE = '__general__';

export function ContactForm({ initialServiceSlug = '' }: ContactFormProps) {
  const { language, t } = useLanguage();
  const services = getLocalizedServices(language);
  const matchedService = services.find((s) => s.slug === initialServiceSlug);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: matchedService ? matchedService.slug : '',
    message: '',
    honeypot: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [statusKind, setStatusKind] = useState<StatusKind>('idle');

  useEffect(() => {
    if (matchedService) {
      setValues((prev) => ({
        ...prev,
        service: matchedService.slug,
      }));
    }
  }, [matchedService?.slug]);

  const resolveServiceLabel = (serviceValue: string): string => {
    if (!serviceValue) return '';
    if (serviceValue === GENERAL_SERVICE_VALUE) {
      return t.contactForm.generalOption;
    }
    const found = services.find((s) => s.slug === serviceValue);
    return found ? found.title : serviceValue;
  };

  const getFieldErrorMessage = (field: FormErrorKey): string | undefined => {
    if (!errors[field]) return undefined;
    switch (field) {
      case 'fullName':
        return t.contactForm.errorFullName;
      case 'email':
        return t.contactForm.errorEmail;
      case 'phone':
        return t.contactForm.errorPhone;
      case 'service':
        return t.contactForm.errorService;
      case 'message':
        return t.contactForm.errorMessage;
    }
  };

  const getStatusMessage = (): string => {
    const email = siteConfig.contact.corporateEmail;
    switch (statusKind) {
      case 'validationError':
        return t.contactForm.errorCheckFields;
      case 'honeypotSuccess':
        return t.contactForm.honeypotSuccess.replace('{email}', email);
      case 'activationSent':
        return t.contactForm.activationSent.replace('{email}', email);
      case 'activationRequired':
        return t.contactForm.activationRequired.replace('{email}', email);
      case 'success':
        return t.contactForm.successMessage.replace('{email}', email);
      case 'submitError':
        return t.contactForm.submitError.replace('{email}', email);
      default:
        return '';
    }
  };

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = true;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
      nextErrors.email = true;
    }

    const cleanPhone = data.phone.replace(/[^\d+]/g, '');
    if (!data.phone.trim() || cleanPhone.length < 7) {
      nextErrors.phone = true;
    }

    if (!data.service.trim()) {
      nextErrors.service = true;
    }

    if (!data.message.trim() || data.message.trim().length < 15) {
      nextErrors.message = true;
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
      setStatusKind('honeypotSuccess');
      return;
    }

    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatusKind('validationError');
      return;
    }

    setStatusKind('submitting');

    const serviceLabel = resolveServiceLabel(values.service);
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
          _subject: `Nueva consulta web — ${serviceLabel} (${values.fullName.trim()})`,
          _template: 'table',
          _captcha: 'false',
          _honey: '',
          'Nombre completo': values.fullName.trim(),
          'Correo electrónico': values.email.trim(),
          'Teléfono / WhatsApp': values.phone.trim(),
          Empresa: values.company.trim() || t.contactForm.companyNotSpecified,
          'Servicio de interés': serviceLabel,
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
          setStatusKind('activationSent');
        } else {
          setStatusKind('success');
          resetForm();
        }
        return;
      }

      if (rawMessage.includes('activat') || rawMessage.includes('confirm')) {
        setStatusKind('activationRequired');
        return;
      }

      throw new Error(data.message || 'Submit failed');
    } catch {
      setStatusKind('submitError');
    }
  };

  const buildMailtoLink = () => {
    const serviceLabel = resolveServiceLabel(values.service) || t.contactForm.mailtoDefaultService;
    const subject = encodeURIComponent(`${t.contactForm.mailtoSubjectPrefix} ${serviceLabel}`);
    const body = encodeURIComponent(
      [
        `${t.contactForm.mailtoName}: ${values.fullName}`,
        `${t.contactForm.mailtoEmail}: ${values.email}`,
        `${t.contactForm.mailtoPhone}: ${values.phone}`,
        values.company ? `${t.contactForm.mailtoCompany}: ${values.company}` : null,
        `${t.contactForm.mailtoService}: ${serviceLabel}`,
        '',
        t.contactForm.mailtoMessage,
        values.message,
      ]
        .filter(Boolean)
        .join('\n')
    );
    return `mailto:${siteConfig.contact.corporateEmail}?subject=${subject}&body=${body}`;
  };

  const inputBaseClass =
    'w-full bg-white border border-neutral-300 focus:border-black focus:outline-none px-4 py-3 text-sm text-black placeholder:text-neutral-400 transition-colors';

  const statusMessage = getStatusMessage();
  const isErrorBanner = statusKind === 'validationError' || statusKind === 'submitError';
  const isActivationBanner =
    statusKind === 'activationSent' || statusKind === 'activationRequired';
  const isSuccessBanner = statusKind === 'success' || statusKind === 'honeypotSuccess';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Campo oculto antispam */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="_honey">{t.contactForm.honeypotLabel}</label>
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
            {t.contactForm.fullNameLabel}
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
            placeholder={t.contactForm.fullNamePlaceholder}
            aria-invalid={Boolean(errors.fullName)}
            className={`${inputBaseClass} ${errors.fullName ? 'border-[#C2363C]' : ''}`}
          />
          {getFieldErrorMessage('fullName') && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#C2363C]" role="alert">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{getFieldErrorMessage('fullName')}</span>
            </p>
          )}
        </div>

        {/* Correo electrónico */}
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-[0.16em] text-black mb-2"
          >
            {t.contactForm.emailLabel}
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
            placeholder={t.contactForm.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
            className={`${inputBaseClass} ${errors.email ? 'border-[#C2363C]' : ''}`}
          />
          {getFieldErrorMessage('email') && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#C2363C]" role="alert">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{getFieldErrorMessage('email')}</span>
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
            {t.contactForm.phoneLabel}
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
            placeholder={t.contactForm.phonePlaceholder}
            aria-invalid={Boolean(errors.phone)}
            className={`${inputBaseClass} ${errors.phone ? 'border-[#C2363C]' : ''}`}
          />
          {getFieldErrorMessage('phone') && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#C2363C]" role="alert">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{getFieldErrorMessage('phone')}</span>
            </p>
          )}
        </div>

        {/* Empresa (opcional) */}
        <div>
          <label
            htmlFor="company"
            className="block text-xs font-semibold uppercase tracking-[0.16em] text-black mb-2"
          >
            {t.contactForm.companyLabel}{' '}
            <span className="font-normal text-neutral-500 normal-case tracking-normal">
              {t.contactForm.optionalLabel}
            </span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => setValues({ ...values, company: e.target.value })}
            placeholder={t.contactForm.companyPlaceholder}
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
          {t.contactForm.serviceLabel}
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
          <option value="">{t.contactForm.servicePlaceholder}</option>
          {services.map((item) => (
            <option key={item.id} value={item.slug}>
              {item.title}
            </option>
          ))}
          <option value={GENERAL_SERVICE_VALUE}>{t.contactForm.generalOption}</option>
        </select>
        {getFieldErrorMessage('service') && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#C2363C]" role="alert">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{getFieldErrorMessage('service')}</span>
          </p>
        )}
      </div>

      {/* Mensaje */}
      <div>
        <label
          htmlFor="message"
          className="block text-xs font-semibold uppercase tracking-[0.16em] text-black mb-2"
        >
          {t.contactForm.messageLabel}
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
          placeholder={t.contactForm.messagePlaceholder}
          aria-invalid={Boolean(errors.message)}
          className={`${inputBaseClass} resize-y ${errors.message ? 'border-[#C2363C]' : ''}`}
        />
        {getFieldErrorMessage('message') && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#C2363C]" role="alert">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{getFieldErrorMessage('message')}</span>
          </p>
        )}
      </div>

      {/* Estado de envío: error */}
      {isErrorBanner && statusMessage && (
        <div
          role="alert"
          className="p-4 border border-[#C2363C] bg-[#C2363C]/5 space-y-3 text-sm text-black"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#C2363C] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{statusMessage}</span>
          </div>
          {statusKind === 'submitError' && (
            <div className="pl-8">
              <a
                href={buildMailtoLink()}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C2363C] hover:text-black transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{t.contactForm.fallbackSendEmail}</span>
              </a>
            </div>
          )}
        </div>
      )}

      {/* Estado de envío: activación única pendiente */}
      {isActivationBanner && (
        <div
          role="status"
          className="p-5 border border-black bg-neutral-50 space-y-3 text-sm text-black"
        >
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-[#C2363C] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">{t.contactForm.activationHeading}</p>
              <p className="text-neutral-700 mt-1 leading-relaxed">{statusMessage}</p>
            </div>
          </div>
        </div>
      )}

      {/* Estado de envío: éxito */}
      {isSuccessBanner && (
        <div
          role="status"
          className="p-5 border border-black bg-neutral-50 space-y-3 text-sm text-black"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#C2363C] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">{t.contactForm.successHeading}</p>
              <p className="text-neutral-700 mt-1 leading-relaxed">{statusMessage}</p>
            </div>
          </div>

          <div className="pt-2 border-t border-neutral-200">
            <button
              type="button"
              onClick={() => setStatusKind('idle')}
              className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-700 hover:text-[#C2363C] cursor-pointer transition-colors"
            >
              {t.contactForm.sendAnother}
            </button>
          </div>
        </div>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={statusKind === 'submitting'}
          className="inline-flex items-center justify-center gap-3 min-h-[48px] px-8 py-3.5 rounded-lg bg-[#C2363C] hover:bg-[#A12A2F] disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-[0.18em] whitespace-nowrap cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          <Send className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          <span>
            {statusKind === 'submitting'
              ? t.contactForm.submittingButton
              : t.contactForm.submitButton}
          </span>
        </button>
      </div>
    </form>
  );
}
