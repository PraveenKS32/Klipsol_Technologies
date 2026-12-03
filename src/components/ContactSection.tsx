import React, { useState, useEffect } from 'react';
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  X,
  Smartphone,
} from 'lucide-react';
import { SERVICE_DROPDOWN_OPTIONS } from '../data/klipsolData';

interface ContactSectionProps {
  selectedService: string;
}

interface FormState {
  name: string;
  email: string;
  companyOrPhone: string;
  serviceType: string;
  details: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  details?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ selectedService }) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    companyOrPhone: '',
    serviceType: selectedService || SERVICE_DROPDOWN_OPTIONS[0],
    details: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, serviceType: selectedService }));
    }
  }, [selectedService]);

  useEffect(() => {
    if (!showToast) return;
    const timer = window.setTimeout(() => setShowToast(false), 5000);
    return () => window.clearTimeout(timer);
  }, [showToast]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = 'Please enter your name';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!form.details.trim()) newErrors.details = 'Please share a few project details';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const response = await fetch('https://formsubmit.co/ajax/praveenks3299@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          Name: form.name,
          Email: form.email,
          'Company / Phone': form.companyOrPhone || 'Not provided',
          'Service Type': form.serviceType,
          'Project Details': form.details,
          _subject: `New Klipsol Inquiry: ${form.serviceType} (${form.name})`,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setShowToast(true);
      } else {
        alert('Something went wrong. Please try again or email praveenks3299@gmail.com directly.');
      }
    } catch {
      alert('Network error. Please email praveenks3299@gmail.com directly.');
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrors({});
    setForm({
      name: '',
      email: '',
      companyOrPhone: '',
      serviceType: selectedService || SERVICE_DROPDOWN_OPTIONS[0],
      details: '',
    });
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Side: Klipsol Contact Details */}
          <div className="lg:col-span-5">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#0284C7] mb-2.5">
              Start a Project
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2249] mb-4">
              Let&apos;s Build Something Reliable
            </h2>
            <p className="text-base text-[#64748B] leading-relaxed mb-8">
              <img
                  src={`${import.meta.env.BASE_URL}images/my-photo.jpg`}
                  alt="Klipsol Technologies Contact"
                  className="w-44 h-44 rounded-full object-cover border-2 border-[#0284C7] shrink-0"
                />
            </p>

            <div className="space-y-4">
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-cyan-50 border border-cyan-100 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#0284C7]" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Email Us
                  </p>
                  <a
                    href="mailto:praveenks3299@gmail.com"
                    className="text-base font-bold text-[#0B2249] hover:text-[#0284C7] transition-colors"
                  >
                    praveenks3299@gmail.com
                  </a>
                </div>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-cyan-50 border border-cyan-100 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#0284C7]" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Location
                  </p>
                  <p className="text-base font-bold text-[#0B2249]">
                    Remote-First Studio · Serving Global Clients
                  </p>
                </div>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5 shadow-sm flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-cyan-50 border border-cyan-100 flex items-center justify-center shrink-0">
                  <Smartphone className="w-5 h-5 text-[#0284C7]" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Mobile
                  </p>
                  <a
                    href="tel:+918951703299"
                    className="text-base font-bold text-[#0B2249] hover:text-[#0284C7] transition-colors"
                  >
                    +91 8951703299
                  </a>
                </div>
              </div>
              </div>

            <div className="mt-6 flex items-center gap-2 text-xs font-medium text-[#64748B]">
              <ShieldCheck className="w-4 h-4 text-[#06B6D4] shrink-0" />
              <span>NDA available upon request. No spam, ever.</span>
            </div>
          </div>

          {/* Right Side: Interactive Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 lg:p-9 shadow-sm">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-10 text-center max-w-md mx-auto"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#0B2249] mb-2">
                    Inquiry Received!
                  </h3>
                  <p className="text-sm sm:text-base text-[#64748B] leading-relaxed mb-6">
                    Thank you, <strong className="text-[#0B2249]">{form.name}</strong>. We have
                    logged your <strong className="text-[#0284C7]">{form.serviceType}</strong>{' '}
                    request and will follow up at{' '}
                    <span className="font-medium text-[#0B2249]">{form.email}</span> within 24
                    business hours.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg text-sm font-semibold text-white btn-brand-gradient shadow-sm cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#0B2249] mb-1.5"
                      >
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Alex Morgan"
                        className={`w-full px-4 py-2.5 rounded-lg border text-sm text-[#0B2249] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                          errors.name
                            ? 'border-rose-400 focus:ring-rose-200'
                            : 'border-[#E2E8F0] focus:border-[#0284C7] focus:ring-cyan-500/20'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#0B2249] mb-1.5"
                      >
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="alex@company.com"
                        className={`w-full px-4 py-2.5 rounded-lg border text-sm text-[#0B2249] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                          errors.email
                            ? 'border-rose-400 focus:ring-rose-200'
                            : 'border-[#E2E8F0] focus:border-[#0284C7] focus:ring-cyan-500/20'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-sm font-semibold text-[#0B2249] mb-1.5"
                      >
                        Company / Phone
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={form.companyOrPhone}
                        onChange={(e) => setForm({ ...form, companyOrPhone: e.target.value })}
                        placeholder="Acme Inc. or +1 (555) 012-3456"
                        className="w-full px-4 py-2.5 rounded-lg border border-[#E2E8F0] text-sm text-[#0B2249] placeholder:text-slate-400 focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-cyan-500/20 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-semibold text-[#0B2249] mb-1.5"
                      >
                        Service Type
                      </label>
                      <select
                        id="contact-service"
                        value={form.serviceType}
                        onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-[#E2E8F0] bg-white text-sm text-[#0B2249] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-cyan-500/20 transition-colors"
                      >
                        {SERVICE_DROPDOWN_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="block text-sm font-semibold text-[#0B2249] mb-1.5"
                    >
                      Project Details <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      id="contact-details"
                      rows={4}
                      value={form.details}
                      onChange={(e) => {
                        setForm({ ...form, details: e.target.value });
                        if (errors.details) setErrors({ ...errors, details: undefined });
                      }}
                      placeholder="Share your goals, key features, target timeline, or any reference links..."
                      className={`w-full px-4 py-3 rounded-lg border text-sm text-[#0B2249] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors resize-y ${
                        errors.details
                          ? 'border-rose-400 focus:ring-rose-200'
                          : 'border-[#E2E8F0] focus:border-[#0284C7] focus:ring-cyan-500/20'
                      }`}
                    />
                    {errors.details && (
                      <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.details}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg text-sm sm:text-base font-semibold text-white btn-brand-gradient shadow-sm cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notification on Successful Submit */}
      {showToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#0B2249] text-white border border-cyan-400/40 rounded-xl shadow-xl px-4 py-3.5 flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-[#22D3EE] shrink-0 mt-0.5" />
          <div className="flex-1 text-sm">
            <p className="font-bold">Inquiry submitted!</p>
            <p className="text-slate-300 text-xs mt-0.5">
              We&apos;ve received your {form.serviceType} request and will respond within 24 hours.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowToast(false)}
            aria-label="Dismiss notification"
            className="text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
};
