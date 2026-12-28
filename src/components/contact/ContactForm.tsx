import { useState, type FormEvent } from 'react';
import { AlertCircle, Mail, RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BRAND_CONFIG } from '../../data/brand';
import {
  buildContactFormMessage,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../../utils/whatsapp';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

interface FormValues {
  name: string;
  phone: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  phone: '',
  email: '',
  message: '',
};

export function ContactForm() {
  const { language } = useApp();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState<FormValues | null>(null);

  const validate = (draft: FormValues): FormErrors => {
    const next: FormErrors = {};
    const trimmedName = draft.name.trim();
    const digitsPhone = draft.phone.replace(/\D/g, '');
    const trimmedEmail = draft.email.trim();
    const trimmedMessage = draft.message.trim();

    if (trimmedName.length < 2) {
      next.name =
        language === 'hi'
          ? 'कृपया अपना पूरा नाम लिखें।'
          : 'Please enter your full name.';
    }

    if (digitsPhone.length < 10 || digitsPhone.length > 13) {
      next.phone =
        language === 'hi'
          ? 'कृपया मान्य फ़ोन नंबर दर्ज करें (10 से 13 अंक)।'
          : 'Please enter a valid phone number (10 to 13 digits).';
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      next.email =
        language === 'hi'
          ? 'कृपया मान्य ईमेल पता दर्ज करें या इसे खाली छोड़ दें।'
          : 'Please enter a valid email address or leave this field blank.';
    }

    if (trimmedMessage.length < 10) {
      next.message =
        language === 'hi'
          ? 'कृपया कम से कम 10 अक्षरों में अपनी पूछताछ लिखें।'
          : 'Please write a short enquiry message (at least 10 characters).';
    }

    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    const updated = { ...values, [field]: value };
    setValues(updated);
    if (errors[field]) {
      const nextErrors = { ...errors };
      delete nextErrors[field];
      setErrors(nextErrors);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPrepared(null);
      return;
    }

    setErrors({});
    // No backend email service is connected in Stage 1.
    // Present an honest handoff state rather than a fake success message.
    setPrepared({ ...values });
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setPrepared(null);
  };

  if (prepared && !BRAND_CONFIG.contactForm.backendConnected) {
    const formattedMessage = buildContactFormMessage(prepared, language);
    const whatsappHref = buildWhatsAppUrl(formattedMessage);
    const mailtoHref = buildMailtoUrl(prepared);

    return (
      <div className="rounded-lg border border-[#B08C45] bg-[#FFFFFF] p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-[#13402A]"
            aria-hidden="true"
          />
          <div>
            <h3
              className={`text-xl font-semibold text-[#13402A] ${
                language === 'hi' ? 'font-display-hi' : 'font-display-en'
              }`}
            >
              {language === 'hi'
                ? 'आपकी पूछताछ भेजने के लिए तैयार है'
                : 'Your enquiry is ready to send'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#565B53]">
              {language === 'hi'
                ? 'इस वेबसाइट में अभी लाइव ईमेल सबमिशन सर्वर जुड़ा नहीं है, इसलिए आपका संदेश स्वतः भेजा नहीं गया है। कृपया नीचे दिए गए बटन से सीधे व्हाट्सएप या ईमेल ड्राफ्ट में अपना संदेश भेजें।'
                : 'Direct server-side email submission is not connected in Stage 1, so this form has not transmitted your message automatically. Please continue using WhatsApp or your email app below to send your enquiry.'}
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-md border border-[#DDD6C4] bg-[#F8F7F2] p-4 text-sm text-[#1F2420]">
          <p className="mb-2 text-xs font-medium tracking-[0.08em] uppercase text-[#565B53]">
            {language === 'hi' ? 'तैयार संदेश सारांश' : 'Prepared message'}
          </p>
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
            {formattedMessage}
          </pre>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-[#13402A] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#0D2D1E]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>
              {language === 'hi' ? 'व्हाट्सएप पर भेजें' : 'Send via WhatsApp'}
            </span>
          </a>
          <a
            href={mailtoHref}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md border border-[#13402A] px-5 py-2.5 text-sm font-medium text-[#13402A] transition-colors hover:bg-[#13402A] hover:text-[#FFFFFF]"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {language === 'hi' ? 'ईमेल ड्राफ्ट खोलें' : 'Open Email Draft'}
            </span>
          </a>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#565B53] transition-colors hover:text-[#13402A]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {language === 'hi' ? 'संदेश बदलें या नया लिखें' : 'Edit or clear enquiry'}
          </span>
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-[#DDD6C4] bg-[#FFFFFF] p-6 sm:p-8"
    >
      <div className="space-y-5">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-sm font-medium text-[#1F2420]"
          >
            {language === 'hi' ? 'नाम' : 'Name'}{' '}
            <span className="text-[#13402A]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => handleChange('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            placeholder={
              language === 'hi' ? 'उदाहरण: राजेश शर्मा' : 'e.g. Rajesh Sharma'
            }
            className={`w-full rounded-md border bg-[#F8F7F2]/50 px-3.5 py-2.5 text-base text-[#1F2420] placeholder:text-[#565B53]/60 transition-colors focus:bg-[#FFFFFF] sm:text-sm ${
              errors.name
                ? 'border-[#8C2A24]'
                : 'border-[#DDD6C4] focus:border-[#13402A]'
            }`}
          />
          {errors.name ? (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1.5 text-xs text-[#8C2A24]"
            >
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-phone"
              className="mb-1.5 block text-sm font-medium text-[#1F2420]"
            >
              {language === 'hi' ? 'फ़ोन नंबर' : 'Phone number'}{' '}
              <span className="text-[#13402A]" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              value={values.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? 'contact-phone-error' : undefined
              }
              placeholder="+91 98XXX XXXXX"
              className={`w-full rounded-md border bg-[#F8F7F2]/50 px-3.5 py-2.5 text-base text-[#1F2420] tabular-nums placeholder:text-[#565B53]/60 transition-colors focus:bg-[#FFFFFF] sm:text-sm ${
                errors.phone
                  ? 'border-[#8C2A24]'
                  : 'border-[#DDD6C4] focus:border-[#13402A]'
              }`}
            />
            {errors.phone ? (
              <p
                id="contact-phone-error"
                role="alert"
                className="mt-1.5 text-xs text-[#8C2A24]"
              >
                {errors.phone}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block text-sm font-medium text-[#1F2420]"
            >
              {language === 'hi' ? 'ईमेल (वैकल्पिक)' : 'Email (optional)'}
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => handleChange('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? 'contact-email-error' : undefined
              }
              placeholder="name@example.com"
              className={`w-full rounded-md border bg-[#F8F7F2]/50 px-3.5 py-2.5 text-base text-[#1F2420] placeholder:text-[#565B53]/60 transition-colors focus:bg-[#FFFFFF] sm:text-sm ${
                errors.email
                  ? 'border-[#8C2A24]'
                  : 'border-[#DDD6C4] focus:border-[#13402A]'
              }`}
            />
            {errors.email ? (
              <p
                id="contact-email-error"
                role="alert"
                className="mt-1.5 text-xs text-[#8C2A24]"
              >
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-sm font-medium text-[#1F2420]"
          >
            {language === 'hi' ? 'संदेश' : 'Message'}{' '}
            <span className="text-[#13402A]" aria-hidden="true">
              *
            </span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            value={values.message}
            onChange={(e) => handleChange('message', e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? 'contact-message-error' : undefined
            }
            placeholder={
              language === 'hi'
                ? 'उत्पाद का नाम, आवश्यक मात्रा या अपने शहर की जानकारी लिखें...'
                : 'Share product names, pack size interest, or city for retail/bulk enquiry...'
            }
            className={`w-full resize-y rounded-md border bg-[#F8F7F2]/50 px-3.5 py-2.5 text-base text-[#1F2420] placeholder:text-[#565B53]/60 transition-colors focus:bg-[#FFFFFF] sm:text-sm ${
              errors.message
                ? 'border-[#8C2A24]'
                : 'border-[#DDD6C4] focus:border-[#13402A]'
            }`}
          />
          {errors.message ? (
            <p
              id="contact-message-error"
              role="alert"
              className="mt-1.5 text-xs text-[#8C2A24]"
            >
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-[#565B53]">
        {language === 'hi'
          ? 'नोट: इस चरण में ऑनलाइन ईमेल सर्वर जुड़ा नहीं है। फ़ॉर्म सत्यापित होने पर आपको व्हाट्सएप या ईमेल ड्राफ्ट के ज़रिए भेजने का विकल्प मिलेगा।'
          : 'Note: No live email server is connected in Stage 1. After validation, your message is prepared for direct WhatsApp or email handoff.'}
      </p>

      <button
        type="submit"
        className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#13402A] px-6 py-3 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#0D2D1E] sm:w-auto"
      >
        <span>
          {language === 'hi'
            ? 'पूछताछ तैयार करें'
            : 'Prepare Enquiry'}
        </span>
      </button>
    </form>
  );
}
