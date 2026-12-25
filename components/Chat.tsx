'use client';

import { useEffect, useRef, useState } from 'react';
import { answer, greeting, questions, sections, type SectionId } from '@/lib/content';
import { isMobile, stage } from '@/lib/stage';
import Icon from './Icon';
import { useStory } from './Story';

type Message = { from: 'kubo' | 'me'; text: string; section?: SectionId };

/** A floating panel on desktop, a draggable bottom sheet on phones. */
export default function Chat() {
  const { chatOpen, closeChat, goTo } = useStory();
  const [msgs, setMsgs] = useState<Message[]>([{ from: 'kubo', text: greeting }]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const drag = useRef<{ y: number; t: number } | null>(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [msgs, busy, chatOpen]);

  useEffect(() => {
    if (!chatOpen) return;
    const before = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    /* On phones, focusing the field would throw the keyboard up straight away. */
    (isMobile() ? panel.current : input.current)?.focus({ preventScroll: true });
    root.classList.add('chatting');

    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeChat();
    };
    /* iOS lays the keyboard over the page, so lift the sheet above it. */
    const vv = window.visualViewport;
    const fit = () => {
      if (!vv) return;
      root.style.setProperty('--kb', `${Math.max(0, innerHeight - vv.height - vv.offsetTop)}px`);
      root.style.setProperty('--vh', `${vv.height}px`);
    };
    fit();
    vv?.addEventListener('resize', fit);
    vv?.addEventListener('scroll', fit);
    addEventListener('keydown', key);
    return () => {
      root.classList.remove('chatting');
      vv?.removeEventListener('resize', fit);
      vv?.removeEventListener('scroll', fit);
      removeEventListener('keydown', key);
      before?.focus({ preventScroll: true });
    };
  }, [chatOpen, closeChat]);

  const ask = (text: string) => {
    const q = text.trim();
    if (!q || busy) return;
    setMsgs((m) => [...m, { from: 'me', text: q }]);
    setDraft('');
    setBusy(true);
    stage.think = true;
    timer.current = setTimeout(() => {
      const a = answer(q);
      setMsgs((m) => [...m, { from: 'kubo', ...a }]);
      setBusy(false);
      stage.think = false;
      stage.talk = 2;
      /* The sheet covers the page on phones, so there the visitor taps the link instead. */
      if (a.section && !isMobile()) goTo(a.section);
    }, 700);
  };

  const visit = (id: SectionId) => {
    if (!isMobile()) return goTo(id);
    closeChat();
    /* Wait for the sheet to unlock the page and the back entry to pop. */
    setTimeout(() => goTo(id), 120);
  };

  const move = (e: React.PointerEvent) => {
    if (drag.current) panel.current!.style.transform = `translateY(${Math.max(0, e.clientY - drag.current.y)}px)`;
  };
  const drop = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dy = e.clientY - drag.current.y;
    const speed = dy / Math.max(1, e.timeStamp - drag.current.t);
    drag.current = null;
    panel.current!.style.transition = panel.current!.style.transform = '';
    if (dy > 140 || (dy > 30 && speed > 0.6)) closeChat();
  };

  return (
    <>
      <div className={`scrim${chatOpen ? ' open' : ''}`} onClick={closeChat} />
      <div id="panel" ref={panel} className={chatOpen ? 'open' : ''} role="dialog" aria-label="Chat with Kubo" tabIndex={-1} inert={!chatOpen}>
        <div
          className="ph"
          onPointerDown={(e) => {
            if (!isMobile() || (e.target as HTMLElement).closest('button')) return;
            drag.current = { y: e.clientY, t: e.timeStamp };
            panel.current!.style.transition = 'none';
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={move}
          onPointerUp={drop}
          onPointerCancel={drop}
        >
          <div><b>Kubo</b><small>Answers from Bhavin&apos;s resume</small></div>
          <button type="button" aria-label="Close chat" onClick={closeChat}><Icon name="close" /></button>
        </div>
        <div className="msgs" ref={list} aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={`m ${m.from}`}>
              {m.text}
              {m.section && (
                <button type="button" onClick={() => visit(m.section!)}>
                  Go to {sections.find((s) => s.id === m.section)!.title}
                </button>
              )}
            </div>
          ))}
          {busy && <div className="m kubo"><span className="dots"><i /><i /><i /></span></div>}
        </div>
        <div className={`chips${msgs.length > 1 ? ' compact' : ''}`}>
          {questions.map((q) => <button type="button" key={q} onClick={() => ask(q)}>{q}</button>)}
        </div>
        <form className="askbar" onSubmit={(e) => { e.preventDefault(); ask(draft); }}>
          <label htmlFor="q" className="sr">Ask Kubo</label>
          <input id="q" ref={input} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Ask about projects, tools…" autoComplete="off" enterKeyHint="send" />
          <button aria-label="Send" disabled={!draft.trim() || busy}><Icon name="send" /></button>
        </form>
      </div>
    </>
  );
}
