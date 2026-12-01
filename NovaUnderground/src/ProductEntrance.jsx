import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { editionOf } from './wardrobe';

export function ProductHeading({ piece, id, headingRef }) {
  return <h2 className="product-heading" id={id} ref={headingRef}>
    <span>{`${piece.brand} ${piece.name}`}</span><em>{editionOf(piece)}</em>
  </h2>;
}

function intoBox(from, target) {
  return `translate(${from.left - target.left}px, ${from.top - target.top}px) scale(${from.width / target.width})`;
}

function revealLines(heading, layer, duration) {
  const range = document.createRange();
  const lines = [...heading.children].flatMap((part) => {
    const text = part.firstChild;
    const rows = [];
    let lastTop = null;
    let offset = 0;
    for (const letter of text.data) {
      range.setStart(text, offset);
      offset += letter.length;
      range.setEnd(text, offset);
      const { top } = range.getBoundingClientRect();
      if (top !== lastTop) rows.push('');
      rows[rows.length - 1] += letter;
      lastTop = top;
    }
    return rows.filter((row) => row.trim()).map((row) => {
      const mask = document.createElement('div');
      const line = part.cloneNode(false);
      mask.className = 'product-entry-line-mask';
      line.textContent = row.trim();
      mask.append(line);
      return mask;
    });
  });

  layer.replaceChildren(...lines);
  const stagger = Math.min(.075, .15 / Math.max(1, lines.length - 1));
  return lines.map((mask, index) => mask.firstChild.animate([
    { transform: 'translateY(110%)' },
    { transform: 'translateY(0)' },
  ], { delay: duration * (.25 + index * stagger), duration: duration * .21, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' }));
}

export function ProductEntrance({ entry, details, onFinish }) {
  const image = useRef(null);
  const title = useRef(null);
  const heading = useRef(null);
  const lines = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    image.current.decode().then(() => {
      if (active) setReady(true);
    }, () => {
      if (active) onFinish(entry.piece, false);
    });
    return () => { active = false; };
  }, [entry, onFinish]);

  useLayoutEffect(() => {
    if (!ready) return;
    const element = image.current;
    const target = element.getBoundingClientRect();
    const titleTarget = title.current.getBoundingClientRect();
    const surface = document.querySelector('.gallery-surface');
    const surfaceBox = surface.getBoundingClientRect();
    const { from, piece } = entry;
    const duration = Number.parseFloat(getComputedStyle(element).getPropertyValue('--product-travel'));
    const width = window.innerWidth;
    const height = window.innerHeight;
    const centerPhotoWidth = Math.min(target.width * .84, height * .74);
    const centerTitleWidth = Math.min(titleTarget.width * 1.88, width * .88, height * .68 * titleTarget.width / titleTarget.height);
    const centerTitleHeight = titleTarget.height * centerTitleWidth / titleTarget.width;
    const centerPhoto = { left: (width - centerPhotoWidth) / 2, top: height * .48 - centerPhotoWidth / 2, width: centerPhotoWidth };
    const centeredTitle = intoBox({ left: (width - centerTitleWidth) / 2, top: height * .48 - centerTitleHeight / 2, width: centerTitleWidth }, titleTarget);
    const slide = 'cubic-bezier(.45, .04, .2, 1)';
    let settled = false;

    function finish() {
      if (settled) return;
      settled = true;
      onFinish(piece, true);
    }

    const cameraStops = [
      { box: from, offset: 0 },
      { box: from, offset: .21, easing: slide },
      { box: centerPhoto, offset: .53 },
      { box: centerPhoto, offset: .61, easing: slide },
      { box: target, offset: 1 },
    ];
    const playback = { duration, fill: 'both' };
    const animation = element.animate(cameraStops.map(({ box, ...stop }) => ({ ...stop, transform: intoBox(box, target) })), playback);
    const camera = surface.animate(cameraStops.map(({ box, ...stop }) => {
      const scale = box.width / from.width;
      const x = box.left - surfaceBox.left - (from.left - surfaceBox.left) * scale;
      const y = box.top - surfaceBox.top - (from.top - surfaceBox.top) * scale;
      return { ...stop, transform: `translate(${x}px, ${y}px) scale(${scale})` };
    }), playback);
    const titleAnimation = title.current.animate([
      { transform: centeredTitle, offset: 0 },
      { transform: centeredTitle, offset: .61, easing: slide },
      { transform: 'none', offset: 1 },
    ], playback);
    const motions = [animation, camera, titleAnimation, ...revealLines(heading.current, lines.current, duration)];
    const start = document.timeline.currentTime;
    for (const motion of motions) motion.startTime = start;

    animation.finished.then(finish, () => {});
    window.addEventListener('resize', finish, { once: true });
    return () => {
      settled = true;
      for (const motion of motions) motion.cancel();
      window.removeEventListener('resize', finish);
    };
  }, [entry, onFinish, ready]);

  return <>
    {ready && <>
      <div className="product-entry-curtain" aria-hidden="true" />
      <div className="product-entry-details" aria-hidden="true" inert>{details}</div>
      <div className="product-entry-title" aria-hidden="true">
        <div className="product-entry-heading" ref={title}>
          <ProductHeading piece={entry.piece} headingRef={heading} />
          <div className="product-heading product-entry-lines" ref={lines} />
        </div>
      </div>
    </>}
    <div className="product-entry-photo" data-ready={ready || undefined} aria-hidden="true">
      <img ref={image} src={`/media/entrance/${entry.piece.id}-front.webp`} width="1000" height="1000" alt="" />
    </div>
  </>;
}
