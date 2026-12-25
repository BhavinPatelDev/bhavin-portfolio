'use client';

import { useEffect, useState } from 'react';
import { sections } from '@/lib/content';
import { isReduced, stage } from '@/lib/stage';
import { useStory } from './Story';

/** Kubo's speech bubble: types one line per section, then gets out of the way. */
export default function Bubble() {
  const { active, inHero, chatOpen, openChat } = useStory();
  const line = sections.find((s) => s.id === active)!.line;
  const [shown, setShown] = useState('');
  const [off, setOff] = useState(false);

  useEffect(() => {
    if (chatOpen) return;
    stage.talk = Math.min(3, line.length / 28);
    if (active === 'contact') stage.wave = 1.6;
    let n = isReduced() ? line.length : 0;
    const tick = () => {
      n += 2;
      setShown(line.slice(0, n));
      if (n >= line.length) clearInterval(typer);
    };
    const typer = setInterval(tick, 18);
    const show = setTimeout(() => setOff(!line), 0);
    const hide = active === 'hello' ? undefined : setTimeout(() => setOff(true), 5000);
    return () => {
      clearInterval(typer);
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [active, chatOpen, line]);

  return (
    <button id="bubble" type="button" className={`${inHero ? 'hero' : ''}${off || chatOpen ? ' off' : ''}`} onClick={openChat}>
      <b>Kubo, your guide</b>
      <span>{shown}</span>
    </button>
  );
}
