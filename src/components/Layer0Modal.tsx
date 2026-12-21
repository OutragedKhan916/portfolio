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
 * plus a short connection message. Native <dialog> gives focus trap and focus restore. It can only be
 * dismissed with the "Enter portfolio" button, so nothing behind it (tabs, scrolling, links) can change page first.
 */
export function Layer0Modal({ onEnter }: { onContact?: () => void; onEnter?: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dlg = ref.current;
    // TESTING: always show on load. Restore `alreadySeen()` to show once per session.
    if (!dlg || dlg.open) return;
    try { dlg.showModal(); setOpen(true); } catch { onEnter?.(); }   // never leave the page locked if the popup can't open
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="l0"
      aria-labelledby="l0-title"
      aria-describedby="l0-body"
      // Locked until "Enter portfolio" is pressed: Esc and clicks on the backdrop do nothing.
      onCancel={(e) => e.preventDefault()}
      onClose={() => {
        setOpen(false);
        onEnter?.();
        try { sessionStorage.setItem(KEY, '1'); } catch { /* storage unavailable */ }
      }}
    >
      <div className="l0__stage">
        {open && <DotLandscape />}
        {open && <ParticleForm />}
        <p className="l0__status"><span className="dot" aria-hidden="true" />Connected</p>
      </div>
      <div className="l0__copy">
        <h2 id="l0-title">Connected to the core.</h2>
        <p id="l0-body">You’re now linked to my portfolio. Look around, and say hello when you’re ready.</p>
        <div className="actions">
          <button className="btn btn--primary" type="button" autoFocus onClick={close}>Enter portfolio</button>
        </div>
      </div>
    </dialog>
  );
}
