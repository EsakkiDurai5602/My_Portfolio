import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  RotateCcw,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { BrandMark } from './TechIcons';
import { submitContactMessage, isServerlessConfigured } from '../config/api';

// RFC-friendly email check accepting '+' subaddressing and modern TLDs (.dev, .cloud, .tech, etc.)
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // Hidden honeypot field for bots
};

const Contact = () => {
  const { email, githubUrl, linkedinUrl, linkedinDisplay, leetcodeUrl, leetcodeUsername, location } =
    portfolioData.personal;

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState({
    loading: false,
    success: false,
    message: '',
    error: '',
  });
  const formStartRef = useRef(Date.now());
  const inFlightRef = useRef(false);

  const validate = (data) => {
    const nextErrors = {};
    const name = data.name.trim();
    const emailVal = data.email.trim();
    const subject = data.subject.trim();
    const message = data.message.trim();

    if (!name) nextErrors.name = 'Full name is required.';
    else if (name.length < 2) nextErrors.name = 'Please enter at least 2 characters.';
    else if (name.length > 80) nextErrors.name = 'Name must be under 80 characters.';

    if (!emailVal) nextErrors.email = 'Email address is required.';
    else if (!EMAIL_REGEX.test(emailVal)) nextErrors.email = 'Please enter a valid email address.';

    if (!subject) nextErrors.subject = 'Please add a subject line.';
    else if (subject.length < 3) nextErrors.subject = 'Subject must be at least 3 characters.';
    else if (subject.length > 120) nextErrors.subject = 'Subject must be under 120 characters.';

    if (!message) nextErrors.message = 'Please enter your message.';
    else if (message.length < 10) nextErrors.message = 'Message must be at least 10 characters.';
    else if (message.length > 3000) nextErrors.message = 'Message must be under 3,000 characters.';

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitState.error) {
      setSubmitState((prev) => ({ ...prev, error: '' }));
    }
  };

  const sendPayload = async () => {
    if (inFlightRef.current) return;

    const fieldErrors = validate(formData);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) {
      setSubmitState({
        loading: false,
        success: false,
        message: '',
        error: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    inFlightRef.current = true;
    setSubmitState({ loading: true, success: false, message: '', error: '' });

    try {
      const response = await submitContactMessage({
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
        website: formData.website, // honeypot
        elapsedMs: Date.now() - formStartRef.current,
      });

      setSubmitState({
        loading: false,
        success: true,
        message:
          response.message ||
          'Your message has been submitted successfully. Thank you for contacting me.',
        error: '',
      });
      setFormData(INITIAL_FORM);
      setErrors({});
      formStartRef.current = Date.now();
    } catch (err) {
      if (err.fieldErrors && typeof err.fieldErrors === 'object') {
        setErrors(err.fieldErrors);
      }
      setSubmitState({
        loading: false,
        success: false,
        message: '',
        error:
          err.message ||
          'We could not submit your message right now. Please retry or use the direct email link.',
      });
    } finally {
      inFlightRef.current = false;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendPayload();
  };

  const inputClass = (field) =>
    `w-full rounded-xl border px-4 py-3 text-sm sm:text-base transition-colors bg-white text-slate-900 placeholder:text-slate-400 dark:bg-slate-900/90 dark:text-slate-100 dark:placeholder:text-slate-500 ${
      errors[field]
        ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20'
        : 'border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700/80 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20'
    } outline-none`;

  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(
    formData.subject.trim() || 'Portfolio Inquiry'
  )}`;

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 relative border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-14"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow mb-4">
            <Mail className="h-3.5 w-3.5" />
            Contact Me
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#0B132B] dark:text-white tracking-tight">
            Let's build something{' '}
            <span className="text-gradient-brand">meaningful</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Open to Software Engineer, Java Backend, and Full Stack opportunities. Messages go directly to my inbox via AWS API Gateway, Lambda, and Amazon SES.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Channels Column */}
          <motion.div
            className="lg:col-span-5 space-y-4"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="surface-card rounded-3xl p-6 space-y-4">
              <h3 className="font-display font-bold text-xl text-[#0B132B] dark:text-white">
                Direct Channels
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Prefer email or social platforms? Reach out through any verified link below.
              </p>

              <div className="space-y-3 pt-1">
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white/90 p-3.5 hover:border-blue-300 hover:bg-blue-50/50 dark:border-slate-700/70 dark:bg-slate-900/70 dark:hover:border-cyan-400/40 transition-colors"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300 flex-shrink-0">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Email
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {email}
                    </p>
                  </div>
                </a>

                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white/90 p-3.5 hover:border-blue-300 hover:bg-blue-50/50 dark:border-slate-700/70 dark:bg-slate-900/70 dark:hover:border-cyan-400/40 transition-colors"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300 flex-shrink-0">
                    <Linkedin className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      LinkedIn
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {linkedinDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white/90 p-3.5 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700/70 dark:bg-slate-900/70 dark:hover:border-slate-500 transition-colors"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-white flex-shrink-0">
                    <Github className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      GitHub
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      github.com/EsakkiDurai5602
                    </p>
                  </div>
                </a>

                <a
                  href={leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white/90 p-3.5 hover:border-amber-300 hover:bg-amber-50/50 dark:border-slate-700/70 dark:bg-slate-900/70 dark:hover:border-amber-400/40 transition-colors"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300 flex-shrink-0">
                    <BrandMark name="leetcode" className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      LeetCode
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      @{leetcodeUsername} (400+ solved)
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/60 bg-slate-50/70 p-3.5 dark:border-slate-800/80 dark:bg-slate-900/40">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-300 flex-shrink-0">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-4 text-xs sm:text-sm text-emerald-900 dark:border-emerald-500/20 dark:bg-emerald-950/25 dark:text-emerald-200">
              <ShieldCheck className="h-5 w-5 flex-shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
              <p className="leading-relaxed">
                <strong>Serverless AWS Pipeline:</strong> Zero exposed API keys or always-on servers. Submissions are validated server-side by AWS Lambda and delivered through Amazon SES with Reply-To set to your email.
              </p>
            </div>
          </motion.div>

          {/* Form Column */}
          <motion.div
            className="lg:col-span-7 surface-card rounded-3xl p-6 sm:p-8"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <h3 className="font-display font-bold text-2xl text-[#0B132B] dark:text-white">
                Send a Message
              </h3>
              {!isServerlessConfigured() && (
                <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-500/15 dark:border-amber-400/25 dark:text-amber-300">
                  API endpoint pending config
                </span>
              )}
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Hidden honeypot input (must stay empty for humans) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  type="text"
                  id="contact-website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                  >
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={80}
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={inputClass('name')}
                    required
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                  >
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={120}
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={inputClass('email')}
                    required
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                >
                  Subject <span className="text-rose-500">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  maxLength={120}
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Java Backend / Full Stack Opportunity"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={inputClass('subject')}
                  required
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    Message <span className="text-rose-500">*</span>
                  </label>
                  <span className="font-mono text-[11px] text-slate-400">
                    {formData.message.length}/3000
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  maxLength={3000}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role, project, or collaboration..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`${inputClass('message')} resize-y min-h-[130px]`}
                  required
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback */}
              {submitState.error && (
                <div
                  role="alert"
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50/90 p-4 text-sm text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/30 dark:text-rose-200"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5 text-rose-500" />
                    <span>{submitState.error}</span>
                  </div>
                  <button
                    type="button"
                    onClick={sendPayload}
                    disabled={submitState.loading}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-500/40 dark:bg-slate-900 dark:text-rose-200 self-start sm:self-center flex-shrink-0"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Retry
                  </button>
                </div>
              )}

              {submitState.success && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/90 p-4 text-sm text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-950/30 dark:text-emerald-200"
                >
                  <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5 text-emerald-500" />
                  <span>{submitState.message}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitState.loading}
                  className="btn-primary min-h-[48px] flex-1 disabled:opacity-65 disabled:cursor-not-allowed"
                >
                  {submitState.loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <a
                  href={mailtoHref}
                  className="btn-secondary min-h-[48px] px-4 text-sm whitespace-nowrap"
                >
                  <Mail className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
                  <span>Email Directly</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
