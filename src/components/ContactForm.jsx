import { useState } from 'react';
import { Send, CheckCircle2, RotateCcw } from 'lucide-react';

const initial = { name: '', email: '', subject: '', message: '' };
// Web3Forms access key (sends submissions to the church email).
const WEB3FORMS_KEY = 'f19d8ac9-7106-467d-b856-d7678b67aa99';

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  else if (values.name.trim().length < 2) errors.name = 'Name must be at least 2 characters.';

  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.';

  if (!values.subject.trim()) errors.subject = 'Please add a subject.';

  if (!values.message.trim()) errors.message = 'Please write a message.';
  else if (values.message.trim().length < 10) errors.message = 'Please write at least 10 characters.';

  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const update = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const first = document.querySelector('[aria-invalid="true"]');
      first?.focus();
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: values.name,
          email: values.email,
          subject: values.subject,
          message: values.message,
          from_name: 'Jesus Glory Centre Ministries Website',
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Submission failed');
      }
      setSent(true);
    } catch {
      setSubmitError('Sorry, your message could not be sent right now. Please try again or email us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setValues(initial);
    setErrors({});
    setSent(false);
  };

  if (sent) {
    return (
      <div className="form-success" role="status">
        <CheckCircle2 size={42} />
        <h3>Thank you — your message was sent.</h3>
        <p>
          We have received your message, <strong>{values.name}</strong>. We’ll get back to you at <strong>{values.email}</strong> as soon as we can.
        </p>
        <button type="button" className="btn btn--outline-dark btn--small" onClick={reset}>
          <RotateCcw size={15} /> Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <div className="field">
          <label htmlFor="name">Full name *</label>
          <input
            id="name"
            name="name"
            type="text"
            value={values.name}
            onChange={update}
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && <p className="field-error" id="name-error">{errors.name}</p>}
        </div>
        <div className="field">
          <label htmlFor="email">Email address *</label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={update}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && <p className="field-error" id="email-error">{errors.email}</p>}
        </div>
      </div>
      <div className="field">
        <label htmlFor="subject">Subject *</label>
        <input
          id="subject"
          name="subject"
          type="text"
          value={values.subject}
          onChange={update}
          placeholder="How can we help?"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'subject-error' : undefined}
        />
        {errors.subject && <p className="field-error" id="subject-error">{errors.subject}</p>}
      </div>
      <div className="field">
        <label htmlFor="message">Message *</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          value={values.message}
          onChange={update}
          placeholder="Write your message, prayer request or question…"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && <p className="field-error" id="message-error">{errors.message}</p>}
      </div>
      {submitError && <p className="field-error" role="alert">{submitError}</p>}
      <button className="btn btn--gold" type="submit" disabled={submitting}>
        {submitting ? 'Sending…' : 'Send Message'} <Send size={16} />
      </button>
      <p className="form-hint">* Required. Your message is sent securely to the church office.</p>
    </form>
  );
}
