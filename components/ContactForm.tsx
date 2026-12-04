'use client';

import { FormEvent, useRef, useState } from 'react';

type Field = 'name' | 'email' | 'message';
type Errors = Partial<Record<Field, string>>;

const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// Formspree form ID: the code at the end of the form's endpoint,
// https://formspree.io/f/<this part>. Messages go to the email address set in Formspree.
const FORMSPREE_ID = 'xqpbzgyw';

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [note, setNote] = useState('');
  const [sending, setSending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const name = nameRef.current?.value.trim() ?? '';
    const email = emailRef.current?.value.trim() ?? '';
    const message = messageRef.current?.value.trim() ?? '';

    const found: Errors = {};
    if (!name) found.name = 'Enter your name';
    if (!email || !emailPattern.test(email)) found.email = 'Enter an email address in the correct format, like name@example.com';
    if (!message) found.message = 'Enter your message';
    setErrors(found);

    // Send keyboard and screen reader users to the first field that needs fixing.
    if (found.name) { setNote(''); nameRef.current?.focus(); return; }
    if (found.email) { setNote(''); emailRef.current?.focus(); return; }
    if (found.message) { setNote(''); messageRef.current?.focus(); return; }

    if (sending) return;
    setSending(true);
    setNote('Sending your message…');
    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(formRef.current!),
      });
      if (!response.ok) throw new Error(`Formspree returned ${response.status}`);
      formRef.current?.reset();
      setNote('Thank you. Your message has been sent and we will reply by email.');
    } catch {
      setNote('Sorry, your message could not be sent. Please try again, or email us at hello@herwebimpact.org.uk.');
    } finally {
      setSending(false);
    }
  }

  return (
    <form id="contact-form" ref={formRef} noValidate aria-labelledby="form-h" onSubmit={submit}>
      <h2 id="form-h" style={{ margin: 0 }}>Send us a message</h2>
      <p style={{ margin: 0 }}>All three fields are required.</p>
      <div>
        <label htmlFor="f-name">Your name <span className="req">(required)</span></label>
        <input id="f-name" name="name" type="text" autoComplete="name" required ref={nameRef} aria-describedby="e-name" aria-invalid={errors.name ? true : undefined} />
        <p className="err" id="e-name" hidden={!errors.name}>{errors.name ? `Error: ${errors.name}` : ''}</p>
      </div>
      <div>
        <label htmlFor="f-email">Email address <span className="req">(required)</span></label>
        <input id="f-email" name="email" type="email" autoComplete="email" required ref={emailRef} aria-describedby="e-email" aria-invalid={errors.email ? true : undefined} />
        <p className="err" id="e-email" hidden={!errors.email}>{errors.email ? `Error: ${errors.email}` : ''}</p>
      </div>
      <div>
        <label htmlFor="f-msg">Your message <span className="req">(required)</span></label>
        <textarea id="f-msg" name="message" rows={6} required ref={messageRef} aria-describedby="e-msg" aria-invalid={errors.message ? true : undefined} />
        <p className="err" id="e-msg" hidden={!errors.message}>{errors.message ? `Error: ${errors.message}` : ''}</p>
      </div>
      {/* Spam trap: people never see or fill this in, so Formspree discards anything that does. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
      <input type="hidden" name="_subject" value="New message from the Her Web Impact website" />
      <button className="btn" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
      <p className="formnote" id="form-note" role="status">{note}</p>
    </form>
  );
}
