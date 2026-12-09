'use client';

import { useEffect, useRef, useState } from 'react';
import { ParticleForm } from './ParticleForm';
import { DotLandscape } from './DotLandscape';

const KEY = 'layer0-seen';

function alreadySeen() {
  try { return sessionStorage.getItem(KEY) === '1'; } catch { return false; }
}

/**
 * Layer-0 onboarding: a particle-built form over a monochrome grid and dotted landscape,
 * plus a short connection message. Native <dialog> gives focus trap, Esc to close and focus restore.
 */
export function Layer0Modal({ onContact }: { onContact: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg || alreadySeen() || dlg.open) return;
    dlg.showModal();
    setOpen(true);
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="l0"
      aria-labelledby="l0-title"
      aria-describedby="l0-body"
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      onClose={() => {
        setOpen(false);
        try { sessionStorage.setItem(KEY, '1'); } catch { /* storage unavailable */ }
      }}
    >
      <div className="l0__stage">
        {open && <DotLandscape />}
        {open && <ParticleForm />}
        <p className="l0__status"><span className="dot" aria-hidden="true" />Connected</p>
      </div>
      <div className="l0__copy surface-chalk">
        <p className="eyebrow">Layer 0</p>
        <h2 id="l0-title">Connection established.</h2>
        <p id="l0-body">You’re now linked to my portfolio. Look around, and say hello when you’re ready.</p>
        <div className="actions">
          <button className="btn btn--primary" type="button" autoFocus onClick={close}>Enter portfolio</button>
          <button className="btn btn--ghost" type="button" onClick={() => { close(); onContact(); }}>Say hello</button>
        </div>
      </div>
    </dialog>
  );
}
