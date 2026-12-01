import { useEffect, useRef, useState, type RefObject, type CSSProperties } from 'react';
import { Menu, X } from 'lucide-react';
import { createPortraitRenderer, pointerRadius } from './portrait-renderer';

const images = {
  room: '/images/auren-operating-room.png',
  human: '/images/auren-surgeon-clean-v5.png',
  armor: '/images/auren-armor-clean-v5.png',
};
const navigation = ['The surgeon', 'Our approach', 'Patient journey'] as const;
type Panel = typeof navigation[number] | 'Consultation';
const panels: Record<Panel, { title: string; text: string; items: string[] }> = {
  'The surgeon': {
    title: 'Dr. Adrian Vale',
    text: 'A fictional consultant surgeon created for this clinic concept. A personal approach, clear conversations and care that sees the person first.',
    items: ['One familiar face, from the first conversation onward.', 'Space to ask questions and understand your options.', 'A care plan built around the individual.'],
  },
  'Our approach': {
    title: 'Care begins with listening',
    text: 'Thoughtful decisions come before any procedure. This concept puts the consultation, the conversation and the patient at the centre.',
    items: ['Listen — understand what matters to you.', 'Explain — discuss options, risks and recovery.', 'Support — make the next steps clear.'],
  },
  'Patient journey': {
    title: 'A clearer way forward',
    text: 'An example of how a surgical clinic can introduce its patient experience.',
    items: ['01 / A personal consultation', '02 / Assessment and a shared plan', '03 / Treatment and follow-up care'],
  },
  Consultation: {
    title: 'Let’s take the next step',
    text: 'A consultation is a chance to ask questions, share your concerns and understand the options that may be right for you.',
    items: ['Discuss your goals and medical history.', 'Talk through the possible next steps.', 'Leave with a clearer understanding.'],
  },
};

function Logo() {
  return <span className="brand-word" aria-hidden="true"><span className="brand-a" />UREN</span>;
}

function CountUp({ target, index, padded = false }: { target: number; index: number; padded?: boolean }) {
  const [value, setValue] = useState(0);
  const element = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, started = false;
    const finish = () => { cancelAnimationFrame(frame); setValue(target); };
    const begin = () => {
      if (started) return;
      started = true;
      if (reduced.matches) { finish(); return; }
      const start = performance.now() + 300 + index * 160;
      const tick = (now: number) => {
        const progress = Math.max(0, Math.min(1, (now - start) / 2100));
        setValue(Math.round(target * (1 - Math.pow(1 - progress, 4))));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { begin(); observer.disconnect(); }
    }, { threshold: 0.25 });
    if (element.current) observer.observe(element.current);
    const preference = () => { if (reduced.matches) finish(); };
    reduced.addEventListener('change', preference);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); reduced.removeEventListener('change', preference); };
  }, [target, index]);
  return <span ref={element} aria-hidden="true">{padded ? String(value).padStart(2, '0') : value.toLocaleString('en-US')}</span>;
}

function Stats() {
  const stats = [
    { target: 12, suffix: '+', label: 'Years of experience', readable: '12 plus years of experience' },
    { target: 2400, suffix: '+', label: 'Successful operations', readable: '2,400 plus successful operations' },
    { target: 1, suffix: '', label: 'Dedicated surgeon', readable: 'One dedicated surgeon' },
  ];
  return <aside className="clinic-stats" aria-label="Illustrative clinic statistics, demo data">
    <div className="stats-grid">
      {stats.map((stat, i) => <div key={stat.label} className="stat" style={{ '--delay': `${.45 + i * .15}s` } as CSSProperties}>
        <span className="sr-only">{stat.readable}. Demo figure.</span>
        <div className="stat-number" aria-hidden="true"><CountUp target={stat.target} index={i} padded={i === 2} /><sup>{stat.suffix}</sup></div>
        <p>{stat.label}</p>
      </div>)}
    </div>
  </aside>;
}

function Scene({ heroRef, demo, paused }: { heroRef: RefObject<HTMLElement>; demo: boolean; paused: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const personRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const portraitRef = useRef<ReturnType<typeof createPortraitRenderer> | null>(null);
  const [portraitReady, setPortraitReady] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!canvasRef.current) return;
    portraitRef.current = createPortraitRenderer(canvasRef.current, images, setPortraitReady);
    return () => { portraitRef.current?.dispose(); portraitRef.current = null; };
  }, []);
  useEffect(() => {
    const hero = heroRef.current, stage = stageRef.current, person = personRef.current;
    if (!hero || !stage || !person) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const current = { x: 0, y: 0, reveal: 0, mx: 0, my: 0 };
    const target = { x: 0, y: 0, reveal: demo ? 1 : 0, mx: 0, my: 0 };
    let frame = 0, last = 0, active = true;
    let clientX = 0, clientY = 0, hovering = false;

    const paint = (now: number) => {
      frame = 0;
      if (document.hidden || !active) return;
      const rect = person.getBoundingClientRect();
      target.mx = hovering ? clientX - rect.left : rect.width * .5;
      target.my = hovering ? clientY - rect.top : rect.height * .68;
      const still = reduced.matches || paused;
      const dt = last ? Math.min(now - last, 48) : 16.7;
      last = now;
      const smooth = still ? 1 : 1 - Math.exp(-dt / 110);
      let gap = 0;
      for (const key of ['x', 'y', 'reveal', 'mx', 'my'] as const) {
        current[key] += (target[key] - current[key]) * smooth;
        gap += Math.abs(target[key] - current[key]);
      }
      stage.style.setProperty('--room-x', `${still ? 0 : current.x * -7}px`);
      stage.style.setProperty('--room-y', `${still ? 0 : current.y * -5}px`);
      stage.style.setProperty('--person-x', `${still ? 0 : current.x * 18}px`);
      stage.style.setProperty('--person-y', `${still ? 0 : current.y * 11}px`);
      portraitRef.current?.update({
        x: current.mx, y: current.my, reveal: current.reveal,
        radius: demo && !hovering ? Math.hypot(rect.width, rect.height) * 3 : pointerRadius(window.innerWidth),
      });
      if (gap > .05) frame = requestAnimationFrame(paint);
    };
    function wake() {
      if (!frame && !document.hidden && active) frame = requestAnimationFrame(paint);
    }
    const resize = () => {
      stage.style.setProperty('--scene-height', `${stage.clientHeight}px`);
      if (!hovering) {
        current.mx = target.mx = person.clientWidth * .5;
        current.my = target.my = person.clientHeight * .68;
      }
      wake();
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const rect = hero.getBoundingClientRect();
      clientX = event.clientX; clientY = event.clientY;
      if (!hovering) {
        const face = person.getBoundingClientRect();
        current.mx = clientX - face.left; current.my = clientY - face.top;
      }
      hovering = true;
      target.x = Math.max(-1, Math.min(1, (clientX - rect.left) / rect.width * 2 - 1));
      target.y = Math.max(-1, Math.min(1, (clientY - rect.top) / rect.height * 2 - 1));
      target.reveal = 1;
      wake();
    };
    const leave = () => {
      hovering = false;
      target.x = target.y = 0;
      target.reveal = demo ? 1 : 0;
      wake();
    };
    const visibility = () => {
      cancelAnimationFrame(frame); frame = 0; last = 0; wake();
    };
    const sizeObserver = new ResizeObserver(resize); sizeObserver.observe(stage);
    const intersection = new IntersectionObserver(entries => {
      active = entries[0]?.isIntersecting ?? true;
      if (!active) { cancelAnimationFrame(frame); frame = 0; last = 0; }
      else wake();
    }); intersection.observe(hero);
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', leave);
    document.addEventListener('visibilitychange', visibility);
    reduced.addEventListener('change', wake);
    resize();
    return () => {
      cancelAnimationFrame(frame); sizeObserver.disconnect(); intersection.disconnect();
      hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', leave);
      document.removeEventListener('visibilitychange', visibility); reduced.removeEventListener('change', wake);
      stage.style.removeProperty('--room-x'); stage.style.removeProperty('--room-y');
      stage.style.removeProperty('--person-x'); stage.style.removeProperty('--person-y');
    };
  }, [heroRef, demo, paused]);

  return <div ref={stageRef} className={`scene-stage ${paused ? 'motion-paused' : ''}`} aria-hidden="true">
    <div className="room-plane">
      <img src={images.room} alt="" onError={() => setFailed(true)} />
      <div className="lamp-glow lamp-left" /><div className="lamp-glow lamp-right" />
      <div className="lamp-beam beam-left" /><div className="lamp-beam beam-right" />
    </div>
    <div className="scene-shade" />
    <div className="person-entrance">
      <div ref={personRef} className={`person-plane ${portraitReady ? 'portrait-ready' : ''}`}>
        <img className="person-human" crossOrigin="anonymous" src={images.human} alt="" onError={() => setFailed(true)} />
        <canvas className="person-render" ref={canvasRef} />
      </div>
    </div>
    <div className="foreground-shade" />
    {failed && <p className="media-fallback">The portrait is unavailable. Please refresh to try again.</p>}
  </div>;
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [demo, setDemo] = useState(false);
  const [paused, setPaused] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (panel) dialogRef.current?.showModal();
    else dialogRef.current?.close();
  }, [panel]);
  useEffect(() => {
    if (!mobileOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMobileOpen(false); menuRef.current?.focus(); }
    };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [mobileOpen]);
  function openPanel(value: Panel) { setMobileOpen(false); setPanel(value); }

  return <div className="clinic">
    <a href="#clinic-content" className="skip-link">Skip to content</a>
    <main>
      <section ref={heroRef} id="home" className="clinic-hero" aria-labelledby="hero-title">
        <Scene heroRef={heroRef} demo={demo} paused={paused} />
        <header className="site-header">
          <a className="brand" href="#home" aria-label="Auren Surgical Clinic home"><Logo /></a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map(link => <button key={link} onClick={() => openPanel(link)}>{link}</button>)}
          </nav>
          <button className="header-consult" onClick={() => openPanel('Consultation')}>Let’s talk </button>
          <button ref={menuRef} className="mobile-toggle" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} aria-controls="mobile-menu" onClick={() => setMobileOpen(value => !value)}>{mobileOpen ? <X /> : <Menu />}</button>
        </header>
        {mobileOpen && <nav id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map(link => <button key={link} onClick={() => openPanel(link)}>{link}</button>)}
          <button onClick={() => openPanel('Consultation')}>Book a consultation</button>
        </nav>}

        <div id="clinic-content" className="hero-copy" tabIndex={-1}>
          <h1 id="hero-title" className="enter" style={{ '--delay': '.28s' } as CSSProperties}>Precision<br />Human care</h1>
          <p className="hero-description enter" style={{ '--delay': '.42s' } as CSSProperties}>Precision in every decision. A personal approach to surgery, with you at the heart of it.</p>
          <div className="hero-actions enter" style={{ '--delay': '.56s' } as CSSProperties}>
            <button className="primary-button" onClick={() => openPanel('Consultation')}>Book a consultation </button>
            <button className="text-button" onClick={() => openPanel('The surgeon')}>Meet your surgeon </button>
          </div>
        </div>

        <Stats />
        <div className="doctor-caption enter" style={{ '--delay': '.75s' } as CSSProperties}>
          <div><strong>Dr. Adrian Vale</strong><span>Consultant surgeon</span></div>
        </div>
        <footer className="hero-footer">
          <span className="concept-note">A fictional clinic concept. All figures are illustrative.</span>
          <div className="scene-controls">
            <button className={demo ? 'is-active' : ''} aria-pressed={demo} onClick={() => setDemo(value => !value)}>{demo ? 'Return to human view' : 'Reveal the inner hero'}</button>
            <button aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? 'Resume motion' : 'Pause motion'}</button>
          </div>
        </footer>
      </section>
    </main>
    <dialog ref={dialogRef} className="clinic-dialog" aria-labelledby="dialog-title" onClose={() => setPanel(null)} onClick={event => { if (event.target === event.currentTarget) setPanel(null); }}>
      {panel && <div className="dialog-content">
        <button className="dialog-close" aria-label="Close dialog" onClick={() => setPanel(null)}><X size={20} /></button>
        <h2 id="dialog-title">{panels[panel].title}</h2>
        <p>{panels[panel].text}</p>
        <ul>{panels[panel].items.map(item => <li key={item}>{item}</li>)}</ul>
        <p className="dialog-note">Design preview only. This is not a real clinic and no appointment is booked.</p>
        <button className="primary-button" onClick={() => setPanel(null)}>Back to the clinic </button>
      </div>}
    </dialog>
  </div>;
}

