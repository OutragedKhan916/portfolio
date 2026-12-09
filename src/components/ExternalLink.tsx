import type { ReactNode } from 'react';

type Props = { href: string; className?: string; children: ReactNode };

/** Link that opens in a new tab and tells screen readers so. */
export function ExternalLink({ href, className, children }: Props) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr"> (opens in a new tab)</span>
    </a>
  );
}
