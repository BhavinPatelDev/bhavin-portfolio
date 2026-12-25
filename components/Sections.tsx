import type { CSSProperties } from 'react';
import { facts, jobs, learning, person, projects, services, skills, steps } from '@/lib/content';
import { AskButton, CopyEmail } from './Buttons';
import Carousel from './Carousel';

/** A headline whose words light up as it scrolls into view. */
function Say({ as: Tag = 'h2', children }: { as?: 'h1' | 'h2'; children: string }) {
  return (
    <Tag className="say">
      {children.split(' ').flatMap((word, i) => [i ? ' ' : '', <span key={i} className="lit">{word}</span>])}
    </Tag>
  );
}

function Chapter({ id, label, title, children }: { id: string; label: string; title: string; children: React.ReactNode }) {
  return (
    <section className="ch" id={id}>
      <div className="wrap">
        <div className="col">
          <div className="label">{label}</div>
          <Say>{title}</Say>
          {children}
        </div>
      </div>
    </section>
  );
}

const tel = `tel:${person.phone.replace(/\s/g, '')}`;

export default function Sections() {
  return (
    <>
      <main>
        <section id="hello">
          <div className="wrap">
            <div className="hero-txt">
              <div className="label">{person.role} in {person.place}</div>
              <Say as="h1">I build the pipelines and cloud your product ships on.</Say>
              <p>I&apos;m {person.name}. I automate deployments, write infrastructure as code and run secure cloud workloads on Azure, AWS and GCP.</p>
              <div className="row">
                <a className="btn main" href="#work">See my work</a>
                <AskButton>Ask Kubo, my guide</AskButton>
              </div>
              <div className="facts">
                {facts.map((f) => <span key={f.value}><b>{f.value}</b>{f.label}</span>)}
              </div>
            </div>
          </div>
        </section>

        <Chapter id="problem" label="The problem" title="Shipping gets scary when every release is a manual job.">
          <p className="lead">Servers set up by hand, environments that don&apos;t match, slow deployments, and problems that users notice before the team does.</p>
        </Chapter>

        <Chapter id="build" label="What I do" title="I turn it into code: repeatable, reviewed and monitored.">
          <Carousel className="svc" label="Services">
            {services.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p><span>{s.tools}</span></li>)}
          </Carousel>
        </Chapter>

        <Chapter id="process" label="How I ship" title="One loop takes every change from commit to production.">
          <ol className="steps" id="steps">
            {steps.map((s) => <li key={s.title}><b>{s.title}</b><p>{s.text}</p><small>{s.tools}</small></li>)}
          </ol>
        </Chapter>

        <Chapter id="work" label="Key projects" title="Production systems, designed and moved with care.">
          <Carousel className="work" label="Projects">
            {projects.map((p) => (
              <li key={p.title} className="proj" style={{ '--c': p.color } as CSSProperties}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <ol className="flow" aria-label={p.flowLabel}>{p.flow.map((f) => <li key={f}>{f}</li>)}</ol>
                <ul className="points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </li>
            ))}
          </Carousel>
        </Chapter>

        <Chapter id="experience" label="Experience" title="From writing front ends to running what's under them.">
          {jobs.map((j) => (
            <div className="job" key={j.title}>
              <h3>{j.title}</h3>
              <small>{j.when}</small>
              {j.points.length > 0 && <ul>{j.points.map((x) => <li key={x}>{x}</li>)}</ul>}
            </div>
          ))}
        </Chapter>

        <Chapter id="skills" label="Skills" title="The tools I reach for.">
          <dl className="kit">
            {skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items.map((x) => <span key={x}>{x}</span>)}</dd>
              </div>
            ))}
          </dl>
          <p className="note">{learning}</p>
        </Chapter>

        <section id="contact">
          <div className="wrap">
            <div className="label">Get in touch</div>
            <Say>Let&apos;s make your next release a quiet one.</Say>
            <p><a href={`mailto:${person.email}`}>{person.email}</a><a href={tel}>{person.phone}</a></p>
            <div className="row">
              <a className="btn main" href={`mailto:${person.email}`}>Email me</a>
              <a className="btn line" href={tel}>Call me</a>
              <CopyEmail />
              <a className="btn line" href={person.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <AskButton>Ask Kubo first</AskButton>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap"><span>© 2026 {person.fullName}</span><span>{person.languages}</span></div>
      </footer>
    </>
  );
}
