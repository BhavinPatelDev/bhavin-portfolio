'use client';

import { useEffect, useRef, useState } from 'react';
import { useStory } from './Story';

/** Kubo's button. The 3D code loads after the page, so the text is never held up. */
export default function Robot() {
  const { inHero, chatOpen, openChat, closeChat } = useStory();
  const ref = useRef<HTMLButtonElement>(null);
  const [plain, setPlain] = useState(false);

  useEffect(() => {
    let gone = false;
    let dispose: (() => void) | undefined;
    import('@/lib/kubo')
      .then(({ mountKubo }) => {
        if (!gone) dispose = mountKubo(ref.current!);
      })
      .catch(() => {
        if (!gone) setPlain(true); // no WebGL: a normal button still opens the chat
      });
    return () => {
      gone = true;
      dispose?.();
    };
  }, []);

  return (
    <button id="bot" ref={ref} type="button" className={`${inHero ? 'hero' : 'dock'}${plain ? ' plain' : ''}`} aria-label="Chat with Kubo, the guide" onClick={chatOpen ? closeChat : openChat}>
      {plain && 'Ask Kubo'}
    </button>
  );
}
