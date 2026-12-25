'use client';

import { sections } from '@/lib/content';
import Icon from './Icon';
import { useStory } from './Story';

export default function Header() {
  const { active, inHero } = useStory();
  const title = sections.find((s) => s.id === active)!.title;
  return (
    <header className={inHero ? '' : 'solid'}>
      <div className="wrap">
        <a className="logo" href="#hello">Bhavin<span>.</span></a>
        <div className="bar-title" aria-hidden="true">{active === 'hello' ? '' : title}</div>
        <nav aria-label="Main">
          <a href="#build">What I do</a>
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a className="btn main sm" href="#contact">Contact me</a>
        </nav>
        <a className={`icon-btn${active === 'contact' ? ' on' : ''}`} href="#contact" aria-label="Contact">
          <Icon name="mail" />
        </a>
      </div>
    </header>
  );
}
