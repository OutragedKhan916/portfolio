export type Side = 'front' | 'right' | 'back' | 'left';

const STROKE = { stroke: 'var(--chalk)', strokeWidth: 1.5, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const SUIT = '#15171a';

/**
 * Simple line-and-fill sketch of a tall character in a dark high-collared uniform with spiky white hair and a
 * black blindfold. Four sides; "left" is the right-side view mirrored. It is a stand-in: swap it for your own art.
 */
export function GojoFigure({ side }: { side: Side }) {
  const mirror = side === 'left';
  return (
    <svg className="fig" viewBox="0 0 200 380" width="100%" height="100%" role="img" aria-label={`Character sketch, ${side} view`} fill="none" {...STROKE}>
      <g transform={mirror ? 'translate(200 0) scale(-1 1)' : undefined}>
        {side === 'front' && <Front />}
        {side === 'back' && <Back />}
        {(side === 'right' || side === 'left') && <Profile />}
      </g>
    </svg>
  );
}

function Legs() {
  return (<>
    <path d="M72 250h27l-2 108H70z" fill={SUIT} /><path d="M101 250h27l2 108h-27z" fill={SUIT} />
    <path d="M66 358h34v8H64zM100 358h34l2 8h-34z" fill="var(--chalk)" />
  </>);
}

function Front() {
  return (<>
    <Legs />
    <path d="M50 118q50-22 100 0l6 136H44z" fill={SUIT} />
    <path d="M50 120 34 236l16 6 16-100zM150 120l16 116-16 6-16-100z" fill={SUIT} />
    <path d="M100 126v128" />
    <path d="M76 90v32l24 14 24-14V90z" fill={SUIT} />
    <ellipse cx="100" cy="62" rx="27" ry="33" fill="var(--graphene)" />
    <rect x="72" y="50" width="56" height="15" rx="2" fill="var(--ink)" />
    <path d="M94 82q6 3 12 0" />
    <path d="M70 52 62 24l14 10 4-24 12 18 8-22 8 22 12-18 4 24 14-10-8 28q-8-18-30-20-22 2-30 20z" fill="var(--chalk)" />
  </>);
}

function Back() {
  return (<>
    <Legs />
    <path d="M50 118q50-22 100 0l6 136H44z" fill={SUIT} />
    <path d="M50 120 34 236l16 6 16-100zM150 120l16 116-16 6-16-100z" fill={SUIT} />
    <path d="M100 118v136" />
    <path d="M74 88v34h52V88z" fill={SUIT} />
    <ellipse cx="100" cy="62" rx="27" ry="33" fill="var(--chalk)" />
    <path d="M70 70 60 40l16 12-2-28 14 16 12-26 12 26 14-16-2 28 16-12-10 30-6 16q-24 12-48 0z" fill="var(--chalk)" />
    <path d="M86 40v30M100 34v40M114 40v30" />
  </>);
}

function Profile() {
  return (<>
    <path d="M76 250h30l-4 108H72zM98 250h28l4 108h-28z" fill={SUIT} />
    <path d="M70 358h32v8H68zM100 358h34l4 8h-36z" fill="var(--chalk)" />
    <path d="M70 118q30-16 62 0l-6 136H76z" fill={SUIT} />
    <path d="M92 124 82 236l14 6 14-104z" fill={SUIT} />
    <path d="M82 90v32l22 12 18-12V90z" fill={SUIT} />
    <path d="M78 52q0-30 26-30 22 0 24 28l8 16-8 4v10q0 20-22 24-28 0-28-26z" fill="var(--graphene)" />
    <path d="M76 48h60v14H76z" fill="var(--ink)" />
    <path d="M76 52 52 56l-2-8 26-2" fill="var(--ink)" />
    <path d="M76 52q-2-28 8-34l-2 14 10-20 4 18 10-14 2 16 16-8-8 18q-12-12-26-10-8 6-14 20z" fill="var(--chalk)" />
    <path d="M70 60 52 78l12-2 12 4z" fill="var(--chalk)" />
  </>);
}
