import { useCallback, useLayoutEffect, useEffect, useRef, useState } from 'react';
import { ProductEntrance, ProductHeading } from './ProductEntrance';
import { WardrobeCanvas } from './WardrobeCanvas';
import { brands, categories, conditionOf, conditions, editionOf, euros, matches, photo, pieces, viewsFor } from './wardrobe';

const emptyFilters = { brand: '', type: '', condition: '', newDrop: false };
const bagKey = 'relay-room-eyewear-bag';

function routeFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const product = pieces.find((piece) => piece.id === params.get('piece'));
  return { about: !product && params.get('view') === 'about', product };
}

function readBag() {
  try {
    const ids = JSON.parse(localStorage.getItem(bagKey) || '[]');
    return Array.isArray(ids) ? [...new Set(ids)].filter((id) => pieces.some((piece) => piece.id === id)) : [];
  } catch {
    return [];
  }
}

function isModified(event) {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}

function Icon({ name }) {
  const paths = { filter: 'M2 5h16M5 10h10m-7 5h4', close: 'm5 5 10 10M5 15 15 5' };
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"><path d={paths[name]} /></svg>;
}

function Navigation({ about, product = false, bagCount, onPage, onPanel }) {
  return <header className={`site-header${product ? ' site-header--product' : ''}`}>
    <nav aria-label="Main navigation">
      <a href="./" aria-current={!about && !product ? 'page' : undefined} onClick={(event) => onPage(event, false)}>Home</a>
      <a href="?view=about" aria-current={about ? 'page' : undefined} onClick={(event) => onPage(event, true)}>About</a>
      <button type="button" onClick={() => onPanel('drops')}>Drops</button>
      <button type="button" className="nav-bag" onClick={() => onPanel('bag')} aria-label={`Cart (${bagCount})`}>Cart<sup>({bagCount})</sup></button>
    </nav>
  </header>;
}

function Overlay({ panel, onClose, entered, children }) {
  const element = useRef(null);
  const open = Boolean(panel);
  const heading = `${panel}-title`;

  useLayoutEffect(() => {
    const dialog = element.current;
    if (!open) return;
    dialog.showModal();
    return () => dialog.close();
  }, [open]);

  return <dialog ref={element} className={`overlay overlay--${panel || 'closed'}`} data-entered={entered || undefined} aria-labelledby={heading}
    onCancel={(event) => { event.preventDefault(); onClose(); }}
    onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    {open && <div className="overlay-content" key={panel}>
      <button className="close-button" type="button" aria-label={panel === 'product' ? 'Back to the collection' : panel === 'bag' ? 'Close cart' : 'Close panel'} onClick={onClose} autoFocus>
        {panel === 'product' ? 'back' : panel === 'bag' ? 'close' : <Icon name="close" />}
      </button>
      {children}
    </div>}
  </dialog>;
}

function FilterPanel({ filters, onApply }) {
  const [activeTab, setActiveTab] = useState('brand');
  const groups = [
    { field: 'brand', title: 'Brand', options: [['', 'All'], ...brands.map((brand) => [brand, brand])] },
    { field: 'type', title: 'Type', options: [['', 'All'], ...categories.map((type) => [type, type])] },
    { field: 'condition', title: 'Condition', options: [['', 'All'], ...conditions.map((condition) => [condition, condition])] },
    { field: 'newDrop', title: 'Release', options: [[false, 'All'], [true, 'Just released']] },
  ];

  return <>
    <h2 className="sr-only" id="filter-title">Filters</h2>
    <div className="filter-tabs" role="group" aria-label="Filter categories">
      {groups.map(({ field, title }) => <button type="button" key={field} aria-pressed={field === activeTab} onClick={() => setActiveTab(field)}>{title}</button>)}
    </div>
    <div className="filter-options">
      {groups.map(({ field, title, options }) => <section className={field === activeTab ? 'filter-group is-active' : 'filter-group'} aria-label={title} key={field}>
        <h3>{title}</h3>
        <div className="filter-choices">
          {options.map(([value, label]) => {
            const next = { ...filters, [field]: value };
            const count = pieces.filter((piece) => matches(piece, next)).length;
            return <button type="button" className="filter-choice" aria-pressed={filters[field] === value} key={label} onClick={() => onApply(next)}>
              {label} <small>({count})</small>
            </button>;
          })}
        </div>
      </section>)}
    </div>
  </>;
}

function ProductAccordion({ condition }) {
  const [expanded, setExpanded] = useState({});
  const items = [
    ['condition', 'Condition', `${condition} is the example condition assigned to this piece.`],
    ['about', 'About this piece', 'Four AI-generated views show an independent design concept.'],
    ['questions', 'Questions', 'Size, colour and materials shown here are sample details for the archive.'],
  ];

  return <div className="product-accordion">
    {items.map(([id, label, description]) => <div className="accordion-row" key={id}>
      <button type="button" aria-expanded={Boolean(expanded[id])} aria-controls={`piece-${id}`}
        onClick={() => setExpanded((current) => ({ ...current, [id]: !current[id] }))}>{label}</button>
      <div className="accordion-body" id={`piece-${id}`} aria-hidden={!expanded[id]}><div><p>{description}</p></div></div>
    </div>)}
  </div>;
}

function ProductDetails({ piece, inBag, onAdd, preview = false }) {
  const condition = conditionOf(piece);
  const attributes = [['Brand', piece.brand], ['Edition', editionOf(piece)], ['Size', piece.size], ['Color', piece.color], ['Material', piece.material], ['Condition', condition]];

  return <div className="product-info">
    <ProductHeading piece={piece} id={preview ? undefined : 'product-title'} />
    <p className="product-story">{piece.story}</p>
    <dl>{attributes.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
    <ProductAccordion condition={condition} />
    <button type="button" className="primary-button product-buy" onClick={onAdd}><span>{euros(piece.price)}</span><span>{inBag ? 'view cart' : 'add to cart'}</span></button>
  </div>;
}

function ProductPanel({ piece, inBag, onAdd, navigation }) {
  const views = viewsFor(piece);
  const [activeIndex, setActiveIndex] = useState(0);
  const photos = useRef(null);

  function syncView(event) {
    const gallery = event.currentTarget;
    const horizontal = gallery.scrollWidth > gallery.clientWidth;
    const midpoint = horizontal ? gallery.scrollLeft + gallery.clientWidth / 2 : gallery.scrollTop + gallery.clientHeight / 2;
    const nextIndex = [...gallery.children].findIndex((frame) => midpoint < (horizontal
      ? frame.offsetLeft + frame.offsetWidth
      : frame.offsetTop + frame.offsetHeight));
    if (nextIndex >= 0) setActiveIndex(nextIndex);
  }

  function goToView(index) {
    const gallery = photos.current;
    const frame = gallery.children[index];
    gallery.scrollTo({ left: frame.offsetLeft, top: index === 0 ? 0 : frame.offsetTop });
  }

  return <>
    {navigation}
    <div className="product-visual">
      <div className="photo-scroll" ref={photos} onScroll={syncView} tabIndex="0" role="region" aria-label="Product photos">
        {views.map((view, index) => <figure className="product-photo" key={view.id}>
          <img src={photo(piece.id, view.id)} alt={`${piece.brand} ${piece.name}, ${view.label.toLowerCase()} view`} width="1000" height={index === 0 ? '1000' : '1250'} loading={index ? 'lazy' : 'eager'} decoding="async" />
        </figure>)}
      </div>
      <div className="view-controls" role="group" aria-label="Photo angles">
        {views.map((view, index) => <button key={view.id} type="button" aria-pressed={index === activeIndex} aria-label={`Show ${view.label.toLowerCase()} photo`} onClick={() => goToView(index)}>
          <img src={photo(piece.id, view.id)} alt="" width="44" height="44" decoding="async" />
          <span aria-hidden="true" />
        </button>)}
      </div>
    </div>
    <ProductDetails piece={piece} inBag={inBag} onAdd={onAdd} />
  </>;
}

function BagPanel({ bag, onRemove }) {
  const selected = bag.map((id) => pieces.find((piece) => piece.id === id));
  const subtotal = selected.reduce((total, piece) => total + piece.price, 0);
  return <>
    <h2 id="bag-title" className="sr-only">Cart</h2>
    {selected.length ? <ul className="bag-list">
      {selected.map((piece) => <li key={piece.id}>
        <img src={photo(piece.id, 'cover')} alt="" width="84" height="56" />
        <div><strong>{piece.brand} {piece.name}</strong><span>{piece.size}</span><button type="button" className="text-button" aria-label={`Remove ${piece.name}`} onClick={() => onRemove(piece.id)}>Remove</button></div>
        <span>{euros(piece.price)}</span>
      </li>)}
    </ul> : <p className="bag-note">Your cart is empty</p>}
    <div className="cart-footer">
      <button className="primary-button" type="button" disabled><span>checkout</span><span>{euros(subtotal)}</span></button>
      <p>Demo archive. Checkout is unavailable.</p>
    </div>
  </>;
}

function DropPanel() {
  const [submitted, setSubmitted] = useState(false);
  return <>
    <h2 id="drops-title">New drop alerts</h2>
    <p>Get a note when a new piece joins the archive.</p>
    {submitted ? <p className="drop-status" role="status">Form preview complete. This archive is a demo.</p> :
      <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
        <label className="sr-only" htmlFor="drop-email">Your email address</label>
        <input type="email" id="drop-email" placeholder="your email address" autoComplete="email" required />
        <button type="submit">subscribe</button>
      </form>}
  </>;
}

function AboutPage() {
  return <main className="about-page" id="collection">
    <h1><span>Good pieces</span><span>keep moving</span></h1>
    <div className="about-copy">
      <p>Nova Underground is a wardrobe in circulation. It brings together streetwear, footwear and accessories from different eras.</p>
      <p>Open a piece to look closer at its shape, stitching and details.</p>
      <p>The photos are independent design studies created for this archive.</p>
    </div>
    <img className="about-portrait" src={`/media/about-portrait.webp`} alt="Woman wearing black wraparound sunglasses and a striped jersey" width="1024" height="1536" />
  </main>;
}

export function App() {
  const [route, setRoute] = useState(routeFromUrl);
  const [panel, setPanel] = useState(null);
  const [filters, setFilters] = useState(emptyFilters);
  const [reset, setReset] = useState(0);
  const [bag, setBag] = useState(readBag);
  const [entry, setEntry] = useState(null);
  const activeFilters = Object.values(filters).filter(Boolean);
  const filterLabel = activeFilters.map((value) => value === true ? 'just released' : value).join(', ');
  const filtered = pieces.filter((piece) => matches(piece, filters));
  const { about, product, entered } = route;

  useEffect(() => {
    function syncRoute() {
      setEntry(null);
      setRoute(routeFromUrl());
      setPanel(null);
    }
    window.addEventListener('popstate', syncRoute);
    return () => window.removeEventListener('popstate', syncRoute);
  }, []);

  useEffect(() => {
    try { localStorage.setItem(bagKey, JSON.stringify(bag)); } catch { /* The cart still works for this visit. */ }
  }, [bag]);

  useEffect(() => {
    if (!entry) return;
    function cancelEntry(event) {
      if (event.key === 'Escape') setEntry(null);
    }
    window.addEventListener('keydown', cancelEntry);
    return () => window.removeEventListener('keydown', cancelEntry);
  }, [entry]);

  const finishOpening = useCallback((piece, animated = false) => {
    const url = new URL(window.location.href);
    url.searchParams.set('piece', piece.id);
    window.history.pushState({ relayPiece: true }, '', url);
    setEntry(null);
    setRoute({ about: false, product: piece, entered: animated });
  }, []);

  function openPiece(event, piece) {
    if (isModified(event)) return;
    event.preventDefault();
    if (entry) return;
    const image = event.currentTarget.querySelector('img');
    const from = image?.getBoundingClientRect();
    const visible = from?.width > 0 && from.right > 0 && from.bottom > 0
      && from.left < window.innerWidth && from.top < window.innerHeight;
    if (!visible || !image.naturalWidth || !image.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finishOpening(piece);
      return;
    }
    setEntry({ piece, from, slot: event.currentTarget.dataset.slot });
  }

  function closeProduct() {
    if (window.history.state?.relayPiece) {
      window.history.back();
    } else {
      const url = new URL(window.location.href);
      url.searchParams.delete('piece');
      window.history.replaceState(null, '', url);
    }
    setRoute({ about: false, product: undefined });
  }

  function applyFilters(next) {
    setFilters(next);
    setPanel(null);
    setReset((value) => value + 1);
  }

  function navigatePage(event, showAbout) {
    if (isModified(event)) return;
    event.preventDefault();
    setEntry(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('piece');
    if (showAbout) url.searchParams.set('view', 'about');
    else url.searchParams.delete('view');
    if (url.href !== window.location.href) window.history[product ? 'replaceState' : 'pushState'](null, '', url);
    setRoute({ about: showAbout, product: undefined });
    if (!showAbout) applyFilters(emptyFilters);
  }

  function addToBag() {
    setBag((current) => current.includes(product.id) ? current : [...current, product.id]);
    setPanel('bag');
  }

  function openPanel(next) {
    setEntry(null);
    setPanel(next);
  }

  const headerProps = { bagCount: bag.length, onPage: navigatePage, onPanel: openPanel };
  return <>
    <a className="skip-link" href="#collection">Skip to the collection</a>
    <Navigation about={about} {...headerProps} />
    {about ? <AboutPage /> : <>
      <WardrobeCanvas items={filtered} filtered={activeFilters.length > 0} reset={reset} openingSlot={entry?.slot} onOpen={openPiece} onClear={() => applyFilters(emptyFilters)} />
      <div className="filter-controls" data-opening={Boolean(entry) || undefined}>
        <button className="filter-trigger" type="button" onClick={() => setPanel('filter')} aria-haspopup="dialog" aria-expanded={panel === 'filter'} aria-label={filterLabel ? `Filters: ${filterLabel}` : 'Open filters'}><Icon name="filter" />{filterLabel || 'filter'}</button>
        {filterLabel && <button type="button" className="filter-clear" onClick={() => applyFilters(emptyFilters)} aria-label="Clear filters"><Icon name="close" /></button>}
      </div>
    </>}

    {entry && <ProductEntrance entry={entry} onFinish={finishOpening}
      details={<ProductDetails piece={entry.piece} inBag={bag.includes(entry.piece.id)} preview />} />}
    <Overlay panel={product ? 'product' : null} onClose={closeProduct} entered={entered}>
      {product && <ProductPanel key={product.id} piece={product} inBag={bag.includes(product.id)} onAdd={addToBag}
        navigation={<Navigation product {...headerProps} />} />}
    </Overlay>
    <Overlay panel={panel} onClose={() => setPanel(null)}>
      {panel === 'filter' && <FilterPanel filters={filters} onApply={applyFilters} />}
      {panel === 'bag' && <BagPanel bag={bag} onRemove={(id) => setBag((current) => current.filter((item) => item !== id))} />}
      {panel === 'drops' && <DropPanel />}
    </Overlay>
  </>;
}
