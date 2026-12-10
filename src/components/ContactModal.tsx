'use client';

import { useEffect, useRef, useState } from 'react';
import { site } from '../data/site';

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: '', email: '', subject: '', message: '' };

function check(key: keyof Fields, v: string): string | undefined {
  const t = v.trim();
  if (key === 'name' && !t) return 'Add your name so I know who’s writing.';
  if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t)) return 'Enter an email like name@example.com so I can reply.';
  if (key === 'message' && t.length < 5) return 'Write a short message, at least a few words.';
  return undefined;
}

function useDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return {
    ref,
    onClose,
    onClick: (e: React.MouseEvent<HTMLDialogElement>) => { if (e.target === e.currentTarget) e.currentTarget.close(); },
  };
}

/** Contact form (opens your email app with the message filled in) and a confirmation dialog. */
export function ContactModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [vals, setVals] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const form = useDialog(open, onClose);
  const success = useDialog(done, () => setDone(false));

  const set = (k: keyof Fields, v: string) => {
    setVals((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));   // clear as soon as they edit
  };
  const blur = (k: keyof Fields) => setErrors((e) => ({ ...e, [k]: check(k, vals[k]) }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    (['name', 'email', 'message'] as const).forEach((k) => { const m = check(k, vals[k]); if (m) next[k] = m; });
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) { form.ref.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }

    const subject = vals.subject.trim() || `Hello from ${vals.name.trim()}`;
    const body = `${vals.message.trim()}\n\n${vals.name.trim()} (${vals.email.trim()})`;
    window.location.href = `mailto:${site.links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setVals(EMPTY);
    form.ref.current?.close();
    setDone(true);
  };

  const field = (k: keyof Fields, label: string, opts: { type?: string; area?: boolean; optional?: boolean; auto?: string } = {}) => {
    const id = `cf-${k}`;
    const err = errors[k];
    const common = {
      id, name: k, value: vals[k], className: 'field', 'aria-invalid': err ? true : undefined,
      'aria-describedby': err ? `${id}-err` : undefined, autoComplete: opts.auto,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(k, e.target.value),
      onBlur: () => blur(k),
    };
    return (
      <div className="form__group">
        <label htmlFor={id}>{label}{opts.optional && <span className="meta"> (optional)</span>}</label>
        {opts.area ? <textarea rows={5} {...common} /> : <input type={opts.type ?? 'text'} {...common} />}
        {err && <p className="form__err" id={`${id}-err`}>{err}</p>}
      </div>
    );
  };

  return (
    <>
      <dialog ref={form.ref} className="dialog surface-chalk" aria-labelledby="cf-title" onClose={form.onClose} onClick={form.onClick}>
        <form className="form" onSubmit={submit} noValidate>
          <div className="form__head">
            <div>
              <p className="eyebrow">Terminal</p>
              <h2 id="cf-title">Contact</h2>
            </div>
            <button className="icon-btn icon-btn--dark" type="button" onClick={() => form.ref.current?.close()} aria-label="Close contact form" data-tip="Close contact form">
              <span aria-hidden="true">×</span>
            </button>
          </div>
          {field('name', 'Name', { auto: 'name' })}
          {field('email', 'Email', { type: 'email', auto: 'email' })}
          {field('subject', 'Subject', { optional: true })}
          {field('message', 'Message', { area: true })}
          <button className="btn btn--primary" type="submit">Send message <span aria-hidden="true">→</span></button>
        </form>
      </dialog>

      <dialog ref={success.ref} className="dialog dialog--small surface-chalk" aria-labelledby="ok-title" onClose={success.onClose} onClick={success.onClick}>
        <div className="form">
          <h2 id="ok-title">Message ready</h2>
          <p className="muted">Your email app should open with your message filled in. If nothing opened, write to <a className="link" href={`mailto:${site.links.email}`}>{site.links.email}</a>.</p>
          <button className="btn btn--primary" type="button" autoFocus onClick={() => success.ref.current?.close()}>Done</button>
        </div>
      </dialog>
    </>
  );
}
