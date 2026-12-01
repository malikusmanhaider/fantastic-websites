import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Menu, Plus, X } from 'lucide-react';

const mark = (className = '') => <svg className={className} width="39" height="39" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M48 15.5A25 25 0 1 0 48 48.5" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" /><path d="M48 27A13 13 0 1 0 48 37" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" /><circle cx="50.5" cy="32" r="2.5" fill="currentColor" /></svg>;

function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, []);
  return <header className="site-header">
    <a className="wordmark" href="#top" aria-label="Thera home">{mark('header-mark')}<span className="wordmark-text">thera<span>.</span></span></a>
    <nav className="desktop-nav" aria-label="Main navigation"><a href="#approach">Approach</a><a href="#features">Features</a><a href="#questions">FAQ</a></nav>
    <a className="nav-cta" href="#check-in">Take a moment <ArrowUpRight size={15} aria-hidden="true" /></a>
    <button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
    <nav id="mobile-nav" className={`mobile-nav ${open ? 'is-open' : ''}`} aria-label="Mobile navigation" inert={!open}>
      <a href="#approach" onClick={() => setOpen(false)}>Approach</a><a href="#features" onClick={() => setOpen(false)}>Features</a><a href="#check-in" onClick={() => setOpen(false)}>A moment to pause</a><a href="#questions" onClick={() => setOpen(false)}>FAQ</a>
    </nav>
  </header>;
}

function Hero() {
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => { if (media.matches) videoRef.current?.pause(); else videoRef.current?.play().catch(() => setVideoFailed(true)); };
    change(); media.addEventListener('change', change);
    return () => media.removeEventListener('change', change);
  }, []);
  return <section className="hero" id="top" aria-labelledby="hero-title">
    <img className="hero-poster" src="/media/hero-poster.jpg" alt="A person standing quietly in an open field beneath a wide sky" />
    {!videoFailed && <video ref={videoRef} className="hero-video" autoPlay muted loop playsInline preload="metadata" poster="/media/hero-poster.jpg" aria-hidden="true" onError={() => setVideoFailed(true)}><source src="/media/hero.mp4" type="video/mp4" /></video>}
    <Header />
    <div className="hero-heading">
      <h1 id="hero-title">Make room for<br /><em>what you feel</em></h1>
      <p className="hero-eyebrow">A quieter way to reflect</p>
    </div>
    <div className="hero-copy">
      <p className="hero-description">A gentle space to pause, find your words, and bring them into the conversations that matter.</p>
      <div className="hero-actions"><span>Begin wherever you are. There is no right pace.</span><a className="button button-light" href="#check-in">Take a moment <ArrowUpRight size={17} aria-hidden="true" /></a></div>
    </div>
    <a className="hero-scroll" href="#approach">Scroll to explore <ArrowDown size={15} aria-hidden="true" /></a>
  </section>;
}

function AboutSection() {
  return <section className="about" id="approach" aria-labelledby="about-title">
    <div className="about-top" data-reveal><p>Some thoughts need a little room before they make sense.</p><h2 id="about-title">A softer place to meet <em>yourself</em></h2><div className="about-actions"><a href="#check-in" className="round-link round-link-dark"><span><Plus size={16} /></span> Try a pause</a><a href="#features" className="round-link round-link-muted"><span><ArrowDown size={16} /></span> See how it works</a></div></div>
    <div className="about-divider" aria-hidden="true"><span></span></div>
    <div className="about-bottom" data-reveal><div className="about-signature">{mark('brand-mark')}<span>Thera<br />Reflection, gently</span></div><p>Thera is made for the space between feeling something and knowing what to say about it. Notice what is present. Follow a question. Carry your own words into a conversation with someone you trust.</p></div>
  </section>;
}

const features = [
  { title: 'A place to slow down', description: 'You do not have to turn every feeling into a task. Start by noticing what is here, without rushing to make it neat or productive.', video: '/media/feature-notice.mp4', poster: '/media/feature-notice-poster.jpg' },
  { title: 'Find a thread', description: 'Small, open questions can help you describe an experience in your own words. There is space for uncertainty, too.', video: '/media/feature-understand.mp4', poster: '/media/feature-understand-poster.jpg' },
  { title: 'Bring it into conversation', description: 'A thought you have named can become a question to explore with a friend or a qualified therapist. Thera is a starting point, not the conversation itself.', video: '/media/feature-carry.mp4', poster: '/media/feature-carry-poster.jpg' },
];

function FeatureVideo({ src, poster, title, className = '' }: { src: string; poster: string; title: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) video.play().catch(() => setFailed(true)); else video.pause(); }, { rootMargin: '180px' });
    observer.observe(video);
    return () => { observer.disconnect(); video.pause(); };
  }, []);
  return <div className={`feature-media ${className}`}><img src={poster} alt="" />{!failed && <video ref={ref} muted loop playsInline preload="none" poster={poster} aria-label={title} onError={() => setFailed(true)}><source src={src} type="video/mp4" /></video>}</div>;
}

const moments = [
  { title: 'When words will not come', scene: 'A quiet moment on a rain-lit ride', description: 'A question on your phone can be a gentle beginning: what feels difficult to put into words right now?', video: '/media/moment-words.mp4', poster: '/media/moment-words-poster.jpg', shape: 'portrait' },
  { title: 'Before you head in', scene: 'A pause in the car after dark', description: 'Notice one thought you are carrying. You do not need a polished answer before a conversation can begin.', video: '/media/moment-pause.mp4', poster: '/media/moment-pause-poster.jpg', shape: 'portrait' },
  { title: 'When you are together', scene: 'An evening by the water', description: 'Even among people close to you, it can help to check in with yourself first. What would you like them to understand?', video: '/media/moment-together.mp4', poster: '/media/moment-together-poster.jpg', shape: 'landscape' },
];

function MomentsSection() {
  return <div className="moments" aria-labelledby="moments-title"><div className="moments-heading" data-reveal><p className="section-kicker">In real life</p><h2 id="moments-title">A little space, wherever you are</h2><p>Three ordinary moments. Three ways to begin finding your own words.</p></div><div className="moments-grid">{moments.map((moment, index) => <article className={`moment-card moment-${moment.shape}`} key={moment.title} data-reveal><div className="moment-media-wrap"><FeatureVideo src={moment.video} poster={moment.poster} title={moment.scene} className={`moment-media moment-media-${moment.shape}`} /></div><div className="moment-copy"><span>0{index + 1} / 03</span><h3>{moment.title}</h3><p>{moment.description}</p><small>{moment.scene}</small></div></article>)}</div></div>;
}

function FeaturesSection() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>('.feature-card');
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index)); }); }, { rootMargin: '-22% 0px -32% 0px', threshold: 0.12 });
    cards.forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, []);
  return <section className="features" id="features" aria-labelledby="features-title"><div className="features-layout">
    <div className="features-side"><div><p className="section-kicker">The approach</p><h2 id="features-title">Move with your mind, not against it</h2></div><nav className="feature-nav" aria-label="Feature sections">{features.map((feature, index) => <button key={feature.title} type="button" className={active === index ? 'active' : ''} onClick={() => document.getElementById(`feature-${index + 1}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}><span>0{index + 1}</span>{feature.title}</button>)}</nav><div className="feature-side-bottom"><p>A little room to notice can change what you bring to the next conversation.</p><a href="#check-in" className="button button-light">Take a moment <ArrowUpRight size={17} /></a></div></div>
    <div className="feature-list">{features.map((feature, index) => <article className="feature-card" id={`feature-${index + 1}`} key={feature.title} data-index={index} data-reveal><div className="feature-card-top">{mark('feature-mark')}<span>0{index + 1} / 03</span></div><h3>{feature.title}</h3><FeatureVideo src={feature.video} poster={feature.poster} title={feature.title} /><p>{feature.description}</p></article>)}</div>
  </div><MomentsSection /></section>;
}

const checkIns = [
  { word: 'Tense', prompt: 'Where do you notice tension right now? You can name a place without needing to explain it.' },
  { word: 'Scattered', prompt: 'What keeps returning to your attention today? One small thread is enough to begin.' },
  { word: 'Not sure', prompt: 'If words are hard to find, what is one thing you can notice around you right now?' },
];

function CheckInSection() {
  const [choice, setChoice] = useState<number | null>(null);
  return <section className="check-in" id="check-in" aria-labelledby="check-title"><div className="check-in-copy" data-reveal><p className="section-kicker">A moment to pause</p><h2 id="check-title">How are you arriving today?</h2><p>You can begin without a plan. Choose the closest word and sit with one small question.</p><p className="check-note">Your choice stays in this page only. Nothing is submitted or saved.</p></div><div className="check-panel" data-reveal><span className="check-panel-label">Right now, I feel...</span><div className="check-options" role="group" aria-label="Choose a feeling">{checkIns.map((item, index) => <button className={choice === index ? 'selected' : ''} type="button" key={item.word} aria-pressed={choice === index} onClick={() => setChoice(index)}>{item.word}</button>)}</div><div className="check-response" aria-live="polite">{choice === null ? <p>No need to be exact. Pick the word that feels closest.</p> : <><span>A question to keep nearby</span><p>{checkIns[choice].prompt}</p><button type="button" onClick={() => setChoice(null)}>Start again</button></>}</div></div></section>;
}

const faqs = [
  { q: 'Is Thera psychotherapy?', a: 'No. Thera is a reflection concept. Psychotherapy is care provided by a trained professional, and a page like this cannot replace that relationship.' },
  { q: 'Do I need to know what I want to say?', a: 'No. The check-in begins with ordinary words and open questions. It is fine not to be sure yet.' },
  { q: 'Does this page save my answers?', a: 'No. The small check-in on this page is only a demonstration. Your choice is not sent or stored.' },
];

function QuestionsSection() {
  return <section className="questions" id="questions" aria-labelledby="questions-title"><div className="questions-heading" data-reveal><p className="section-kicker">Questions, without pressure</p><h2 id="questions-title">The things you might ask first</h2></div><div className="question-list" data-reveal>{faqs.map(item => <details key={item.q}><summary>{item.q}<Plus size={19} aria-hidden="true" /></summary><p>{item.a}</p></details>)}</div></section>;
}

function ClosingSection() {
  return <section className="closing" aria-labelledby="closing-title"><div><p className="section-kicker">At your pace</p><h2 id="closing-title">You do not have to have it all figured out to <em>begin</em></h2></div><a href="#check-in" className="button button-light">Take a moment <ArrowUpRight size={17} aria-hidden="true" /></a></section>;
}

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); } }); }, { threshold: 0.13 });
    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return <><main><Hero /><AboutSection /><FeaturesSection /><CheckInSection /><QuestionsSection /><ClosingSection /></main><footer className="site-footer"><div className="footer-top"><a className="footer-brand" href="#top" aria-label="Thera home">{mark('footer-mark')}<span>thera<span>.</span></span></a><p>A little room for what you feel.</p><nav aria-label="Footer navigation"><a href="#approach">Approach</a><a href="#features">Features</a><a href="#questions">FAQ</a></nav></div><div className="footer-bottom"><span>Reflection is not a replacement for care from a qualified professional.</span><a href="https://www.apa.org/topics/psychotherapy/understanding" target="_blank" rel="noopener noreferrer">About psychotherapy <ArrowUpRight size={14} aria-hidden="true" /></a></div></footer></>;
}

