'use client';

import { useState } from 'react';
import type { Dictionary } from '@/lib/content';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactForm({ dict }: { dict: Dictionary }) {
  const c = dict.contact;
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = {
      name: String(data.get('name') ?? '').trim(),
      organization: String(data.get('organization') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      interest: String(data.get('interest') ?? ''),
      message: String(data.get('message') ?? '').trim(),
    };

    const nextErrors: typeof errors = {};
    if (!values.name) nextErrors.name = c.validation.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = c.validation.email;
    if (!values.message) nextErrors.message = c.validation.message;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="form-status" role="status">
        <p className="form-status__title">{c.successTitle}</p>
        <p>{c.success}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="field-row">
        <div className="field">
          <label className="field__label" htmlFor="contact-name">
            {c.fields.name}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={errors.name ? 'true' : undefined}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
          />
          {errors.name && (
            <p className="field__error" id="contact-name-error">
              {errors.name}
            </p>
          )}
        </div>
        <div className="field">
          <label className="field__label" htmlFor="contact-organization">
            {c.fields.organization}
          </label>
          <input
            id="contact-organization"
            name="organization"
            type="text"
            autoComplete="organization"
          />
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label className="field__label" htmlFor="contact-email">
            {c.fields.email}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={errors.email ? 'true' : undefined}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
          />
          {errors.email && (
            <p className="field__error" id="contact-email-error">
              {errors.email}
            </p>
          )}
        </div>
        <div className="field">
          <label className="field__label" htmlFor="contact-interest">
            {c.fields.interest}
          </label>
          <select id="contact-interest" name="interest" defaultValue={c.interestGeneral}>
            <option value={c.interestGeneral}>{c.interestGeneral}</option>
            {dict.services4.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label className="field__label" htmlFor="contact-message">
          {c.fields.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          aria-invalid={errors.message ? 'true' : undefined}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
        />
        {errors.message && (
          <p className="field__error" id="contact-message-error">
            {errors.message}
          </p>
        )}
      </div>

      {status === 'error' && (
        <div className="form-status form-status--error" role="alert">
          <p>{c.error}</p>
        </div>
      )}

      <div>
        <button type="submit" className="btn btn-plaque" disabled={status === 'submitting'}>
          {status === 'submitting' ? c.submitting : c.submit}
        </button>
      </div>
    </form>
  );
}
