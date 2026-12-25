'use client';

import { Children, useRef, useState } from 'react';

/** A plain list on desktop; on phones CSS turns it into swipeable, snapping cards with dots. */
export default function Carousel({ className, label, children }: { className: string; label: string; children: React.ReactNode }) {
  const [at, setAt] = useState(0);
  const ref = useRef<HTMLUListElement>(null);
  const count = Children.count(children);

  const onScroll = () => {
    const el = ref.current!;
    const max = el.scrollWidth - el.clientWidth;
    if (max > 0) setAt(Math.round((el.scrollLeft / max) * (count - 1)));
  };
  return (
    <div className="carousel">
      <ul ref={ref} className={`${className} cards`} aria-label={label} onScroll={onScroll}>{children}</ul>
      <div className="pager" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => <i key={i} className={i === at ? 'on' : ''} />)}
      </div>
    </div>
  );
}
