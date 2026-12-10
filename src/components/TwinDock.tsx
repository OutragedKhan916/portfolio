'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { QUESTIONS, answer } from '../lib/twin';
import { useReducedMotion } from '../hooks/useReducedMotion';

type Exchange = { id: number; q: string; a: string };

/** Streams text out like a terminal. Instant when the user prefers reduced motion. */
function Typed({ text, onTick }: { text: string; onTick: () => void }) {
  const reduced = useReducedMotion();
  const [n, setN] = useState(0);
  const shown = reduced ? text.length : n;

  useEffect(() => {
    if (reduced) return;
    const t = window.setInterval(() => {
      setN((v) => {
        if (v >= text.length) { window.clearInterval(t); return v; }
        return Math.min(text.length, v + 4);
      });
    }, 16);
    return () => window.clearInterval(t);
  }, [text, reduced]);

  useEffect(onTick, [shown, onTick]);

  const typing = shown < text.length;
  return (
    <pre className="term__out">
      {text.slice(0, shown)}
      {typing && <span className="term__cursor" aria-hidden="true">▌</span>}
    </pre>
  );
}

/** "Ask Adam" terminal: suggested commands plus a free-text prompt. Answers are built from site data. */
export function TwinDock() {
  const [page, setPage] = useState(0);
  const [value, setValue] = useState('');
  const [log, setLog] = useState<Exchange[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const seq = useRef(0);
  const id = useId();

  const perPage = 4;
  const pages = Math.ceil(QUESTIONS.length / perPage);
  const chips = QUESTIONS.slice(page * perPage, page * perPage + perPage);

  const ask = (q: string) => {
    const text = q.trim();
    if (!text) return;
    seq.current += 1;
    setLog((l) => [...l.slice(-4), { id: seq.current, q: text, a: answer(text) }]);
    setValue('');
  };

  const stick = useRef(() => { body.current?.scrollTo({ top: body.current.scrollHeight }); }).current;

  // Press "/" anywhere to jump to the prompt.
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

  const last = log[log.length - 1];

  return (
    <section className="dock term" aria-label="Ask Adam">
      <header className="term__bar">
        <span className="term__title">adam@portfolio — zsh</span>
        <span className="term__hint">press <kbd>/</kbd> to focus</span>
      </header>

      {log.length > 0 && (
        <div className="term__body" ref={body} aria-live="off">
          {log.map((x) => (
            <div key={x.id} className="term__entry">
              <p className="term__cmd"><span className="term__prompt">❯</span> <span className="term__q">{x.q}</span></p>
              <Typed text={x.a} onTick={stick} />
            </div>
          ))}
        </div>
      )}
      <p className="sr" aria-live="polite">{last ? `${last.q}: ${last.a}` : ''}</p>

      <div className="term__chips" role="group" aria-label="Suggested commands">
        {chips.map((q, i) => (
          <button key={q} type="button" className="chip" onClick={() => ask(q)}>
            <span className="term__idx" aria-hidden="true">{i + 1}</span>{q}
          </button>
        ))}
        <button type="button" className="chip chip--quiet" onClick={() => setPage((page + 1) % pages)}>↻ Shuffle</button>
      </div>

      <form className="term__form" onSubmit={(e) => { e.preventDefault(); ask(value); }}>
        <label htmlFor={id} className="term__label">
          <span className="term__user">adam</span><span className="term__at">@</span><span className="term__host">portfolio</span>
          <span className="term__path">~</span><span className="term__prompt">❯</span>
          <span className="sr">Ask Adam a question</span>
        </label>
        <input
          ref={input} id={id} className="term__input" type="text" value={value} autoComplete="off" spellCheck={false}
          onChange={(e) => setValue(e.target.value)} placeholder="ask --anything  (e.g. what’s your tech stack?)"
        />
        <button className="term__run" type="submit">Run <kbd>↵</kbd></button>
      </form>
    </section>
  );
}
