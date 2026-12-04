'use client';

import { FormEvent, useEffect, useState } from 'react';
import { CookieChoice, getCookieChoice, onCookieChoiceChange, setCookieChoice } from '@/lib/cookies';

export default function CookieSettings() {
  const [choice, setChoice] = useState<CookieChoice | null>(null);
  const [note, setNote] = useState('');

  useEffect(() => {
    setChoice(getCookieChoice());
    return onCookieChoiceChange(() => setChoice(getCookieChoice()));
  }, []);

  function save(event: FormEvent) {
    event.preventDefault();
    if (!choice) {
      setNote('Choose yes or no, then save.');
      return;
    }
    setCookieChoice(choice);
    setNote('Your cookie settings have been saved.');
  }

  return (
    <form id="cookie-form" noValidate onSubmit={save}>
      <fieldset className="cookie-set">
        <legend>Do you want to accept analytics cookies?</legend>
        <label>
          <input type="radio" name="analytics" value="accepted" checked={choice === 'accepted'} onChange={() => setChoice('accepted')} /> Yes
        </label>
        <label>
          <input type="radio" name="analytics" value="rejected" checked={choice === 'rejected'} onChange={() => setChoice('rejected')} /> No
        </label>
      </fieldset>
      <button type="submit" className="btn">Save cookie settings</button>
      <p id="cookie-saved" role="status" className="note">{note}</p>
    </form>
  );
}
