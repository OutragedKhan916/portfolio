'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { QUESTIONS, answer } from '../lib/twin';

type Exchange = { q: string; a: string };

/** "Ask Adam" dock: suggested questions plus a free-text box. Answers are built from site data. */
export function TwinDock() {
  const [page, setPage] = useState(0);
  const [value, setValue] = useState('');
  const [log, setLog] = useState<Exchange | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const id = useId();

  const perPage = 4;
  const pages = Math.ceil(QUESTIONS.length / perPage);
  const chips = QUESTIONS.slice(page * perPage, page * perPage + perPage);

  const ask = (q: string) => {
    const text = q.trim();
    if (!text) return;
    setLog({ q: text, a: answer(text) });
    setValue('');
  };

  // Press "/" anywhere to jump to the input.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key !== '/' || t.closest('input, textarea, dialog')) return;
      if (document.querySelector('dialog[open]')) return;
      e.preventDefault();
      input.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section className="dock surface-graphene" aria-label="Ask Adam">
      <div className="dock__log" aria-live="polite">
        {log && (
          <>
            <p className="dock__q">{log.q}</p>
            <p className="dock__a">{log.a}</p>
          </>
        )}
      </div>

      <div className="dock__chips">
        {chips.map((q) => (
          <button key={q} type="button" className="chip" onClick={() => ask(q)}>{q}</button>
        ))}
        <button type="button" className="chip chip--quiet" onClick={() => setPage((page + 1) % pages)}>↻ Shuffle</button>
      </div>

      <form className="dock__form" onSubmit={(e) => { e.preventDefault(); ask(value); }}>
        <label htmlFor={id} className="dock__label">Ask Adam a question <kbd>/</kbd></label>
        <div className="dock__row">
          <input
            ref={input} id={id} className="field" type="text" value={value} autoComplete="off"
            onChange={(e) => setValue(e.target.value)} placeholder="For example: What’s your tech stack?"
          />
          <button className="btn btn--primary" type="submit">Ask</button>
        </div>
      </form>
    </section>
  );
}
