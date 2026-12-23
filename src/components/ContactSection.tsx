import React, { useState } from 'react';
import { AlertCircle, ArrowUpRight } from 'lucide-react';
import { INTEREST_OPTIONS } from '../data/siteData';
import { MagneticButton } from './MagneticButton';
import { ScrollReveal } from './ScrollReveal';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  phone: '',
  interest: INTEREST_OPTIONS[0],
  message: '',
};

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [backendNoticeShown, setBackendNoticeShown] = useState(false);

  const validate = (v: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (v.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (v.phone.trim() && v.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (v.message.trim().length < 10) {
      next.message = 'Please include a short message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (backendNoticeShown) {
      setBackendNoticeShown(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setBackendNoticeShown(false);
      return;
    }
    // No backend service is connected — explicitly inform the user instead of faking success.
    setBackendNoticeShown(true);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-[#F3F0E8] text-[#101010] lg:scroll-mt-[72px]"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <ScrollReveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs tracking-wide text-[#101010]/65">
                Contact
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.4rem,4.8vw,4.5rem)] font-extrabold leading-[0.96] tracking-[-0.03em] text-[#101010] [text-wrap:balance]">
                Connect with Gleaf Enterprises.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#101010]/75 sm:text-lg">
                Share your area of interest across Electronics, Fintech, PMS, EV, or Corporate
                IT Services using the inquiry form.
              </p>
            </div>

            <div className="mt-10 border-t border-[#101010]/15 pt-6 text-sm leading-relaxed text-[#101010]/70">
              This form validates your details locally in the browser. Because no backend
              endpoint is currently connected, submissions are not transmitted or saved.
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={100} className="lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-[#101010]/75"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-2 min-h-[48px] w-full border-b border-[#101010]/30 bg-transparent px-0 py-3 text-base text-[#101010] placeholder:text-[#101010]/35 focus:border-[#101010] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-[#101010]/75"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-2 min-h-[48px] w-full border-b border-[#101010]/30 bg-transparent px-0 py-3 text-base text-[#101010] placeholder:text-[#101010]/35 focus:border-[#101010] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block font-mono text-xs uppercase tracking-wider text-[#101010]/75"
                  >
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={values.phone}
                    onChange={handleChange}
                    placeholder="Phone number"
                    aria-invalid={Boolean(errors.phone)}
                    className="mt-2 min-h-[48px] w-full border-b border-[#101010]/30 bg-transparent px-0 py-3 text-base text-[#101010] placeholder:text-[#101010]/35 focus:border-[#101010] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-interest"
                    className="block font-mono text-xs uppercase tracking-wider text-[#101010]/75"
                  >
                    Interest
                  </label>
                  <select
                    id="contact-interest"
                    name="interest"
                    value={values.interest}
                    onChange={handleChange}
                    className="mt-2 min-h-[48px] w-full border-b border-[#101010]/30 bg-transparent px-0 py-3 text-base text-[#101010] focus:border-[#101010] focus:outline-none"
                  >
                    {INTEREST_OPTIONS.map((option) => (
                      <option key={option} value={option} className="bg-[#F3F0E8] text-[#101010]">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-wider text-[#101010]/75"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Tell us about your inquiry"
                  aria-invalid={Boolean(errors.message)}
                  className="mt-2 w-full resize-y border-b border-[#101010]/30 bg-transparent px-0 py-3 text-base text-[#101010] placeholder:text-[#101010]/35 focus:border-[#101010] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-2">
                <MagneticButton
                  type="submit"
                  cursorLabel="Submit"
                  className="inline-flex min-h-[52px] items-center gap-3 bg-[#101010] px-8 py-3.5 font-mono text-xs font-medium uppercase tracking-widest text-[#F3F0E8] transition-colors hover:bg-[#D5FF3F] hover:text-[#101010]"
                >
                  Submit Inquiry
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </div>

              {backendNoticeShown && (
                <div
                  role="alert"
                  className="flex items-start gap-3 border border-[#101010] bg-[#101010] p-5 text-[#F3F0E8]"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#D5FF3F]" aria-hidden="true" />
                  <div className="space-y-1 text-sm leading-relaxed">
                    <p className="font-semibold text-[#D5FF3F]">
                      Message not sent — no backend connected
                    </p>
                    <p className="text-[#F3F0E8]/85">
                      Your form entries passed validation, but this website does not currently
                      have a backend email or form-submission service connected. Please connect
                      a backend handler before accepting live inquiries.
                    </p>
                  </div>
                </div>
              )}
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
