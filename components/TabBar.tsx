'use client';

import type { SectionId } from '@/lib/content';
import Icon, { type IconName } from './Icon';
import { useStory } from './Story';

const tabs: { id: SectionId; label: string; icon: IconName; covers: SectionId[] }[] = [
  { id: 'hello', label: 'Home', icon: 'home', covers: ['hello', 'problem'] },
  { id: 'build', label: 'Services', icon: 'services', covers: ['build', 'process'] },
  { id: 'work', label: 'Work', icon: 'work', covers: ['work'] },
  { id: 'experience', label: 'Career', icon: 'career', covers: ['experience', 'skills'] },
];

/** Bottom navigation, phones only. Kubo docks into the middle slot. */
export default function TabBar() {
  const { active, inHero, goTo, openChat } = useStory();
  const tab = (t: (typeof tabs)[number]) => {
    const on = t.covers.includes(active);
    return (
      <a
        key={t.id}
        href={`#${t.id}`}
        className={on ? 'on' : ''}
        aria-current={on ? 'true' : undefined}
        onClick={(e) => {
          e.preventDefault(); // tabs should not fill up the back button
          goTo(t.id);
        }}
      >
        <Icon name={t.icon} />
        {t.label}
      </a>
    );
  };
  return (
    <nav className="tabs" aria-label="Sections">
      {tabs.slice(0, 2).map(tab)}
      <button type="button" className={inHero ? 'ask' : 'ask docked'} onClick={openChat}>
        <i><Icon name="chat" /></i>
        Ask Kubo
      </button>
      {tabs.slice(2).map(tab)}
    </nav>
  );
}
