'use client';

import { useState } from 'react';
import { person } from '@/lib/content';
import { useStory } from './Story';

export function AskButton({ children }: { children: React.ReactNode }) {
  const { openChat } = useStory();
  return <button type="button" className="btn line" onClick={openChat}>{children}</button>;
}

export function CopyEmail() {
  const [label, setLabel] = useState('Copy address');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setLabel('Copied');
    } catch {
      setLabel('Select it above');
    }
    setTimeout(() => setLabel('Copy address'), 2000);
  };
  return <button type="button" className="btn line" onClick={copy}>{label}</button>;
}
