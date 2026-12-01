import { Fragment, useLayoutEffect, useRef, useState } from 'react';
import { photo } from './wardrobe';

const positions = {
  'nike-switchback': [-5 / 12, -1],
  'bottega-groundwork': [7 / 12, -1],
  'stussy-pit-crew': [-1, 0],
  'supreme-service': [-17 / 12, -1],
  'stone-island-kiln': [-5 / 12, 1],
  'oakley-tidal': [7 / 12, 1],
  'carhartt-night-shift': [0, 2],
  'prada-orbit': [19 / 12, -1],
  'diesel-drift': [1, 2],
  'lv-cinder': [2, 0],
  'arcteryx-fieldwork': [-1, 2],
  'new-balance-nightwalk': [-2, 0],
  'ralph-lauren-touchline': [1, 0],
  'prada-traccia': [19 / 12, 1],
  'patagonia-splice': [-17 / 12, 1],
  'loewe-pool': [0, -2],
};

const repeatedPositions = [
  ['carhartt-night-shift', -2, -2], ['ralph-lauren-touchline', -1, -2], ['patagonia-splice', 1, -2], ['lv-cinder', 2, -2],
  ['stone-island-kiln', -29 / 12, -1], ['diesel-drift', -29 / 12, 1],
  ['prada-orbit', -2, 2], ['new-balance-nightwalk', 2, 2],
];
const filteredPositions = [
  [.5, 0], [-.5, 1], [.5, 1], [1.5, 1], [-.5, -1], [.5, -1], [1.5, 0], [-1.5, 0], [1.5, -1], [-1.5, -1],
  [0, 2], [1, 2], [-1, 2], [0, -2], [1, -2], [-1, -2], [-2, 2], [2, 2], [-2, -2], [2, -2], [-2.5, 0], [-1.5, 1], [-2.5, 1], [-2.5, -1],
];
const pitchesPerTile = 5;

function wrapPosition(value, center, period) {
  if (!period) return value;
  return value - Math.floor((value - center + period / 2) / period) * period;
}

function makeTile(items, filtered) {
  if (!items.length) return [];
  if (filtered) return filteredPositions.map(([x, y], index) => ({ piece: items[index % items.length], x, y, repeat: index >= items.length }));

  return [
    ...items.map((piece) => {
      const [x, y] = positions[piece.id];
      return { piece, x, y, repeat: false };
    }),
    ...repeatedPositions.map(([id, x, y]) => ({ piece: items.find((piece) => piece.id === id), x, y, repeat: true })),
  ];
}

export function WardrobeCanvas({ items, filtered, reset, openingSlot, onOpen, onClear }) {
  const stage = useRef(null);
  const plane = useRef(null);
  const layout = useRef(null);
  const pointer = useRef(null);
  const moved = useRef(false);
  const coast = useRef(0);
  const [radius, setRadius] = useState({ x: 1, y: 1 });
  const hasItems = items.length > 0;
  const tile = makeTile(items, filtered);
  const repeatX = Array.from({ length: 2 * radius.x + 1 }, (_, index) => index - radius.x);
  const repeatY = Array.from({ length: 2 * radius.y + 1 }, (_, index) => index - radius.y);

  useLayoutEffect(() => {
    const viewport = stage.current;
    if (!hasItems) {
      layout.current = null;
      return;
    }

    let previous;
    function resize() {
      const period = pitchesPerTile * Number.parseFloat(getComputedStyle(plane.current).getPropertyValue('--pitch'));
      const xRadius = Math.max(1, Math.ceil(viewport.clientWidth / (2 * period)));
      const yRadius = Math.max(1, Math.ceil(viewport.clientHeight / (2 * period)));
      if (xRadius !== radius.x || yRadius !== radius.y) setRadius({ x: xRadius, y: yRadius });

      const x = Math.round((viewport.scrollWidth - viewport.clientWidth) / 2);
      const y = Math.round((viewport.scrollHeight - viewport.clientHeight) / 2);
      const offsetX = previous ? (viewport.scrollLeft - previous.x) * period / previous.period : 0;
      const offsetY = previous ? (viewport.scrollTop - previous.y) * period / previous.period : 0;
      layout.current = { x, y, period };
      previous = layout.current;
      moveViewport(viewport, x + offsetX, y + offsetY);
    }
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(viewport);
    return () => {
      observer.disconnect();
      stopCoast();
      layout.current = null;
    };
  }, [reset, radius, hasItems]);

  function moveViewport(viewport, left, top) {
    const bounds = layout.current;
    if (!bounds) return [viewport.scrollLeft, viewport.scrollTop];
    const x = wrapPosition(left, bounds.x, bounds.period);
    const y = wrapPosition(top, bounds.y, bounds.period);
    if (Math.abs(viewport.scrollLeft - x) >= .5) viewport.scrollLeft = x;
    if (Math.abs(viewport.scrollTop - y) >= .5) viewport.scrollTop = y;
    return [x, y];
  }

  function wrapNativeScroll(event) {
    const viewport = event.currentTarget;
    moveViewport(viewport, viewport.scrollLeft, viewport.scrollTop);
  }

  function stopCoast() {
    cancelAnimationFrame(coast.current);
    coast.current = 0;
  }

  function startDrag(event) {
    stopCoast();
    moved.current = false;
    if (!hasItems || event.pointerType !== 'mouse' || event.button !== 0) return;
    const viewport = event.currentTarget;
    pointer.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop,
      lastX: event.clientX, lastY: event.clientY, lastAt: event.timeStamp, vx: 0, vy: 0,
    };
  }

  function drag(event) {
    const start = pointer.current;
    if (!start || start.id !== event.pointerId) return;
    if (!event.buttons) {
      endDrag(event);
      return;
    }
    const viewport = event.currentTarget;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!moved.current && Math.hypot(dx, dy) < 6) return;
    if (!moved.current) {
      moved.current = true;
      viewport.setPointerCapture(event.pointerId);
      viewport.classList.add('is-panning');
    }
    moveViewport(viewport, start.left - dx, start.top - dy);
    const interval = Math.max(8, event.timeStamp - start.lastAt);
    start.vx = .45 * start.vx + .55 * (start.lastX - event.clientX) / interval;
    start.vy = .45 * start.vy + .55 * (start.lastY - event.clientY) / interval;
    start.lastX = event.clientX;
    start.lastY = event.clientY;
    start.lastAt = event.timeStamp;
  }

  function endDrag(event) {
    const start = pointer.current;
    const viewport = event.currentTarget;
    pointer.current = null;
    viewport.classList.remove('is-panning');
    if (event.type !== 'pointerup' || !start || !moved.current || event.timeStamp - start.lastAt > 85
        || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const maxSpeed = 2.5;
    let vx = Math.min(maxSpeed, Math.max(-maxSpeed, start.vx));
    let vy = Math.min(maxSpeed, Math.max(-maxSpeed, start.vy));
    let left = viewport.scrollLeft;
    let top = viewport.scrollTop;
    let previous = performance.now();
    function glide(now) {
      const dt = Math.min(40, now - previous);
      const decay = Math.pow(.885, dt / 16.67);
      previous = now;
      [left, top] = moveViewport(viewport, left + vx * dt, top + vy * dt);
      vx = Math.abs(viewport.scrollLeft - left) > 1 ? 0 : vx * decay;
      vy = Math.abs(viewport.scrollTop - top) > 1 ? 0 : vy * decay;
      if (Math.hypot(vx, vy) > .045) coast.current = requestAnimationFrame(glide);
      else coast.current = 0;
    }
    coast.current = requestAnimationFrame(glide);
  }

  function stopDragClick(event) {
    if (!moved.current || event.detail === 0) return;
    moved.current = false;
    event.preventDefault();
    event.stopPropagation();
  }

  return (
    <main className="gallery-stage" data-opening={Boolean(openingSlot) || undefined} id="collection" aria-label="Clothing catalogue" tabIndex="0" ref={stage}
      onPointerDown={startDrag} onPointerMove={drag} onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag}
      onWheel={stopCoast} onScroll={wrapNativeScroll} onKeyDown={stopCoast} onClickCapture={stopDragClick}>
      <div className={`gallery-plane${hasItems ? '' : ' gallery-plane--empty'}`} ref={plane}
        style={{ '--plane-x': pitchesPerTile * repeatX.length, '--plane-y': pitchesPerTile * repeatY.length }}>
        <div className="gallery-surface">
        {hasItems ? repeatY.flatMap((row) => repeatX.map((column) => {
          const original = row === 0 && column === 0;
          const dx = column * pitchesPerTile;
          const dy = row * pitchesPerTile;
          return <Fragment key={`${column}:${row}`}>
            <div className="gallery-intro" style={{ '--x': dx - (filtered ? .5 : 0), '--y': dy }} aria-hidden={!original || undefined}>
              {original ? <h1 className="gallery-logo"><span className="sr-only">Nova Underground</span></h1> : <div className="gallery-logo" />}
              <p>Pieces with a past<br />Space for a new one</p>
            </div>
            {tile.map(({ piece, x, y, repeat }, index) => {
              const slot = `${column}:${row}:${index}`;
              const catalogued = original && !repeat;
              const priority = original && Math.abs(x) <= 1 && Math.abs(y) <= 1;
              return <a className="gallery-piece" href={`?piece=${piece.id}`} key={slot} style={{ '--x': x + dx, '--y': y + dy }}
                data-piece={piece.id} data-slot={slot} data-selected={slot === openingSlot || undefined} data-catalogued={catalogued || undefined}
                tabIndex={catalogued ? undefined : -1} aria-hidden={!catalogued || undefined}
                draggable="false" onClick={(event) => onOpen(event, piece)}>
                <img src={photo(piece.id)} alt={catalogued ? `${piece.brand} ${piece.name}` : ''} width="1000" height="1000"
                  loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" draggable="false" />
                <span className="gallery-indicator" aria-hidden="true">+</span>
              </a>;
            })}
          </Fragment>;
        })) : <>
          <h1 className="sr-only">Nova Underground</h1>
          <div className="gallery-empty"><p>No pieces match these filters</p><button type="button" className="text-button" onClick={onClear}>Clear filters</button></div>
        </>}
        </div>
      </div>
    </main>
  );
}
