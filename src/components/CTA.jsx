import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Copy, Check, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import './CTA.css';

const BACKEND_URL =
  import.meta.env.VITE_CHAT_BACKEND_URL ||
  (import.meta.env.PROD
    ? 'https://cps-chat-backend-app-fcruz.azurewebsites.net'
    : 'http://localhost:8080');

const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || '';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validateField = (name, value) => {
  const trimmed = typeof value === 'string' ? value.trim() : value;
  switch (name) {
    case 'name':
      if (!trimmed || trimmed.length < 2) return 'Please enter your full name (at least 2 characters).';
      if (trimmed.length > 80) return 'Name must be under 80 characters.';
      return '';
    case 'email':
      if (!trimmed) return 'Please enter your work email address.';
      if (!EMAIL_RE.test(trimmed)) return 'Please enter a valid email address.';
      return '';
    case 'phone': {
      const digits = (trimmed || '').replace(/[^\d]/g, '');
      if (digits.length < 7 || digits.length > 15) return 'Please enter a valid phone number (7–15 digits).';
      return '';
    }
    case 'service':
      if (!trimmed) return 'Please select a service.';
      return '';
    case 'details':
      if (!trimmed || trimmed.length < 10) return 'Please share a brief summary of the roles or timeline (min 10 characters).';
      if (trimmed.length > 1000) return 'Please keep details under 1,000 characters.';
      return '';
    case 'consent':
      if (!value) return 'Please confirm you agree to our Privacy Policy.';
      return '';
    default:
      return '';
  }
};

const CTA = () => {
  const [copiedField, setCopiedField] = useState(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: 'Full-Time Hiring',
    details: '',
    consent: false,
    website: '', // Honeypot
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverError, setServerError] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');

  const formStartedAtRef = useRef(Date.now());
  const turnstileRef = useRef(null);
  const widgetIdRef = useRef(null);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !turnstileRef.current) return;

    const renderWidget = () => {
      if (window.turnstile && turnstileRef.current && widgetIdRef.current === null) {
        widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme: 'light',
          callback: (token) => setTurnstileToken(token),
          'expired-callback': () => setTurnstileToken(''),
        });
      }
    };

    if (window.turnstile) {
      renderWidget();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.defer = true;
    script.onload = renderWidget;
    document.head.appendChild(script);
  }, []);

  const copyToClipboard = (type, value) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(value);
    }
    setCopiedField(type);
    trackEvent(type === 'email' ? 'copy_email' : 'copy_phone', { location: 'cta' });
    setTimeout(() => setCopiedField(null), 2200);
  };

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    const nextValue = type === 'checkbox' ? checked : value;
    setForm((prev) => ({ ...prev, [name]: nextValue }));

    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, nextValue) }));
    }
  };

  const handleBlur = (e) => {
    const { name, type, value, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, val) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const fieldsToValidate = ['name', 'email', 'phone', 'service', 'details', 'consent'];
    const nextErrors = {};
    const nextTouched = {};
    fieldsToValidate.forEach((key) => {
      nextTouched[key] = true;
      const err = validateField(key, form[key]);
      if (err) nextErrors[key] = err;
    });

    setTouched(nextTouched);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setServerError('Please complete the verification challenge before submitting.');
      return;
    }

    setStatus('submitting');
    try {
      const encodeNetlifyForm = (fields) =>
        new URLSearchParams(
          Object.entries(fields).map(([k, v]) => [k, String(v ?? '')])
        ).toString();

      const netlifyPromise = fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeNetlifyForm({
          'form-name': 'hiring-inquiry',
          website: form.website,
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          service: form.service,
          company: form.company.trim(),
          details: form.details.trim(),
          consent: form.consent ? 'Yes' : 'No',
        }),
      });

      const backendPromise = fetch(`${BACKEND_URL}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          elapsedMs: Date.now() - formStartedAtRef.current,
          turnstileToken,
        }),
      });

      const [netlifyResult, backendResult] = await Promise.allSettled([
        netlifyPromise,
        backendPromise,
      ]);

      const netlifyOk =
        netlifyResult.status === 'fulfilled' && netlifyResult.value.ok;
      const backendOk =
        backendResult.status === 'fulfilled' && backendResult.value.ok;

      if (!netlifyOk && !backendOk) {
        let errMsg =
          'Unable to submit your inquiry right now. Please try again or email us.';
        if (backendResult.status === 'fulfilled') {
          const data = await backendResult.value.json().catch(() => ({}));
          if (data.errors) setErrors(data.errors);
          if (data.error) errMsg = data.error;
        }
        throw new Error(errMsg);
      }

      setStatus('success');
      trackEvent('inquiry_form_submit', { service: form.service });
      setForm({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: 'Full-Time Hiring',
        details: '',
        consent: false,
        website: '',
      });
      setTouched({});
      setErrors({});
      formStartedAtRef.current = Date.now();
      if (window.turnstile && widgetIdRef.current !== null) {
        window.turnstile.reset(widgetIdRef.current);
        setTurnstileToken('');
      }
    } catch (err) {
      setStatus('error');
      setServerError(err.message);
    }
  };

  return (
    <section id="cta" className="cta-section section">
      <div className="container">
        <div className="cta-layout">
          <div className="cta-inner" data-aos="fade-up">
            <div className="cta-tag">Ready to Hire?</div>
            <h2 className="cta-hl">
              Request a <em>48-Hour</em>
              <br />
              Shortlist.
            </h2>
            <p className="cta-sub">
              Share your mandate and our domain recruiters will deliver a calibrated shortlist across Supply Chain, E-Commerce, or Real Estate.
            </p>

            <div className="cta-contacts">
              <div className="cta-ct">
                <Mail size={16} aria-hidden="true" />
                <a href="mailto:info@closurepointsolutions.com">info@closurepointsolutions.com</a>
                <button
                  type="button"
                  className="cta-copy-btn"
                  onClick={() => copyToClipboard('email', 'info@closurepointsolutions.com')}
                  title="Copy email address"
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? (
                    <Check size={15} className="copied-icon" aria-hidden="true" />
                  ) : (
                    <Copy size={15} aria-hidden="true" />
                  )}
                  {copiedField === 'email' && <span className="copied-tooltip">Copied!</span>}
                </button>
              </div>

              <div className="cta-ct">
                <Phone size={16} aria-hidden="true" />
                <a href="tel:+919113811578">+91 9113811578</a>
                <button
                  type="button"
                  className="cta-copy-btn"
                  onClick={() => copyToClipboard('phone', '+919113811578')}
                  title="Copy phone number"
                  aria-label="Copy phone number"
                >
                  {copiedField === 'phone' ? (
                    <Check size={15} className="copied-icon" aria-hidden="true" />
                  ) : (
                    <Copy size={15} aria-hidden="true" />
                  )}
                  {copiedField === 'phone' && <span className="copied-tooltip">Copied!</span>}
                </button>
              </div>
            </div>
          </div>

          <div className="cta-form-card" data-aos="fade-up" data-aos-delay="120">
            {status === 'success' ? (
              <div className="cta-success-box" role="status" aria-live="polite">
                <CheckCircle2 size={36} aria-hidden="true" />
                <h3>Mandate Received</h3>
                <p>
                  Thank you. Our specialist hiring team will reach out within one business day to kick off your shortlist.
                </p>
                <button
                  type="button"
                  className="cta-reset-btn"
                  onClick={() => setStatus('idle')}
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form
                name="hiring-inquiry"
                method="POST"
                data-netlify="true"
                netlify-honeypot="website"
                className="cta-form"
                onSubmit={handleSubmit}
                noValidate
              >
                <input type="hidden" name="form-name" value="hiring-inquiry" />
                <h3 className="cta-form-title">Hiring Inquiry</h3>

                {/* Honeypot anti-spam trap */}
                <div className="cta-hp-field" aria-hidden="true">
                  <label htmlFor="cta-website">Company Website</label>
                  <input
                    id="cta-website"
                    type="text"
                    name="website"
                    value={form.website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="cta-form-row">
                  <div className="cta-field">
                    <label htmlFor="cta-name">Full Name *</label>
                    <input
                      id="cta-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Aarav Mehta"
                      value={form.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'cta-name-error' : undefined}
                    />
                    {errors.name && (
                      <span id="cta-name-error" className="cta-error" role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="cta-field">
                    <label htmlFor="cta-email">Work Email *</label>
                    <input
                      id="cta-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="aarav@company.com"
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'cta-email-error' : undefined}
                    />
                    {errors.email && (
                      <span id="cta-email-error" className="cta-error" role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="cta-form-row">
                  <div className="cta-field">
                    <label htmlFor="cta-phone">Phone Number *</label>
                    <input
                      id="cta-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'cta-phone-error' : undefined}
                    />
                    {errors.phone && (
                      <span id="cta-phone-error" className="cta-error" role="alert">
                        {errors.phone}
                      </span>
                    )}
                  </div>

                  <div className="cta-field">
                    <label htmlFor="cta-service">Service Needed *</label>
                    <select
                      id="cta-service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.service)}
                    >
                      <option value="Full-Time Hiring">Full-Time Hiring</option>
                      <option value="Contract Staffing">Contract Staffing</option>
                      <option value="RPO Services">RPO Services</option>
                      <option value="Recruitment Analytics">Recruitment Analytics</option>
                    </select>
                  </div>
                </div>

                <div className="cta-field">
                  <label htmlFor="cta-company">Company (Optional)</label>
                  <input
                    id="cta-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Organization name"
                    value={form.company}
                    onChange={handleChange}
                  />
                </div>

                <div className="cta-field">
                  <label htmlFor="cta-details">Role &amp; Location Details *</label>
                  <textarea
                    id="cta-details"
                    name="details"
                    rows={3}
                    required
                    placeholder="e.g., 3 Warehouse Ops Managers in Pune & Jaipur, joining within 30 days"
                    value={form.details}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.details)}
                    aria-describedby={errors.details ? 'cta-details-error' : undefined}
                  />
                  {errors.details && (
                    <span id="cta-details-error" className="cta-error" role="alert">
                      {errors.details}
                    </span>
                  )}
                </div>

                <div className="cta-consent-wrap">
                  <label className="cta-consent-label">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={form.consent}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? 'cta-consent-error' : undefined}
                    />
                    <span>
                      I agree to the{' '}
                      <Link to="/privacy-policy">Privacy Policy</Link> and consent to Closure Point Solutions contacting me about this inquiry.
                    </span>
                  </label>
                  {errors.consent && (
                    <span id="cta-consent-error" className="cta-error" role="alert">
                      {errors.consent}
                    </span>
                  )}
                </div>

                {TURNSTILE_SITE_KEY && <div ref={turnstileRef} className="cta-turnstile" />}

                {serverError && (
                  <div className="cta-server-error" role="alert">
                    <AlertCircle size={16} aria-hidden="true" />
                    <span>{serverError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="cta-submit-btn"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? (
                    'Submitting Inquiry...'
                  ) : (
                    <>
                      Request a 48h Shortlist <Send size={16} aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
