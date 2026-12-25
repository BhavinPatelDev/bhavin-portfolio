'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { sections, type SectionId } from '@/lib/content';
import { greet, isMobile, isReduced, stage } from '@/lib/stage';

type Story = {
  active: SectionId;
  inHero: boolean;
  chatOpen: boolean;
  openChat: () => void;
  closeChat: () => void;
  goTo: (id: SectionId) => void;
};

const Ctx = createContext<Story | null>(null);

export function useStory() {
  const story = useContext(Ctx);
  if (!story) throw new Error('useStory must be used inside StoryProvider');
  return story;
}

export function StoryProvider({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState<SectionId>('hello');
  const [atTop, setAtTop] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const pushed = useRef(false); // true while the open chat owns a history entry

  /* Scroll drives the story: active section, particle shape, headline words, pipeline line. */
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)!);
    const says = [...document.querySelectorAll<HTMLElement>('.say')];
    const steps = document.getElementById('steps')!;
    const reduce = isReduced();
    let queued = 0;

    const update = () => {
      queued = 0;
      const vh = innerHeight;
      let id: SectionId = 'hello';
      let p = -1;
      els.forEach((el, i) => {
        const top = el.getBoundingClientRect().top;
        if (top < vh * 0.55) id = sections[i].id;
        const t = (vh * 0.8 - top) / vh;
        if (i > 0 && t > 0) p = i - 2 + Math.min(1, t);
      });
      if (scrollY + vh >= document.documentElement.scrollHeight - 4 && scrollY > 0) id = 'contact';
      stage.prog = Math.max(0, p);
      stage.alpha = Math.max(0, Math.min(1, p + 1));

      for (const el of says) {
        const r = el.getBoundingClientRect();
        const done = reduce || el.tagName === 'H1' ? 1 : Math.min(1, Math.max(0, (vh * 0.92 - r.top) / (r.height + vh * 0.25)));
        const n = Math.round(done * el.children.length);
        [...el.children].forEach((w, i) => w.classList.toggle('lit', i < n));
      }

      const r = steps.getBoundingClientRect();
      const across = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.35))); // one row on desktop
      const down = Math.min(1, Math.max(0, (vh * 0.7 - r.top) / r.height)); // a column on phones
      const sp = isMobile() ? down : across;
      steps.style.setProperty('--p', `${(sp * 100).toFixed(1)}%`);
      [...steps.children].forEach((li, i) => li.classList.toggle('on', sp > 0 && sp >= i / 4));

      setActive(id);
      setAtTop(id === 'hello' && scrollY < vh * 0.35);
    };
    const queue = () => {
      queued ||= requestAnimationFrame(update);
    };
    const point = (e: PointerEvent) => {
      stage.mx = e.clientX / innerWidth - 0.5;
      stage.my = e.clientY / innerHeight - 0.5;
    };

    update();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    addEventListener('pointermove', point);
    return () => {
      cancelAnimationFrame(queued);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
      removeEventListener('pointermove', point);
    };
  }, []);

  const openChat = useCallback(() => {
    setChatOpen(true);
    greet();
    /* On phones the back gesture should close the sheet, as in an app. */
    if (isMobile() && !pushed.current) {
      history.pushState(null, '', location.href);
      pushed.current = true;
    }
  }, []);

  const closeChat = useCallback(() => {
    setChatOpen(false);
    if (pushed.current) {
      pushed.current = false;
      history.back();
    }
  }, []);

  useEffect(() => {
    const back = () => {
      if (!pushed.current) return;
      pushed.current = false;
      setChatOpen(false);
    };
    addEventListener('popstate', back);
    return () => removeEventListener('popstate', back);
  }, []);

  const goTo = useCallback((id: SectionId) => {
    document.getElementById(id)?.scrollIntoView({ behavior: isReduced() ? 'auto' : 'smooth' });
  }, []);

  const value = useMemo(
    () => ({ active, inHero: atTop && !chatOpen, chatOpen, openChat, closeChat, goTo }),
    [active, atTop, chatOpen, openChat, closeChat, goTo],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
