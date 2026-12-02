import {useEffect, useRef, useState, type KeyboardEvent, type PointerEvent} from 'react';
import type {Photo} from '../data/portfolio';
import {withBase} from '../lib/base';
import {lockScroll} from '../lib/scroll';
import {Icon} from './ui';

/**
 * A full-screen gallery on the native <dialog>, which gives focus trapping,
 * Escape-to-close and a backdrop for free. Arrow keys and the buttons move
 * between photos; on touch a horizontal swipe does too, with the buttons
 * always there as the alternative.
 */
export function Lightbox({title, subtitle, photos, start = 0, light = false, onClose}: {title: string; subtitle?: string; photos: Photo[]; start?: number; light?: boolean; onClose: () => void}) {
  const ref = useRef<HTMLDialogElement>(null);
  const stripRef = useRef<HTMLOListElement>(null);
  const [i, setI] = useState(start);
  const swipe = useRef<number | null>(null);
  const n = photos.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);

  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    lockScroll(true);
    return () => {
      lockScroll(false);
      if (dialog.open) dialog.close();
    };
  }, []);

  // Keep the current thumbnail in view.
  useEffect(() => {
    stripRef.current?.children[i]?.scrollIntoView({block: 'nearest', inline: 'center'});
  }, [i]);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(1);
    else if (e.key === 'ArrowLeft') go(-1);
  };
  const onDown = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') swipe.current = e.clientX;
  };
  const onUp = (e: PointerEvent) => {
    if (swipe.current === null) return;
    const dx = e.clientX - swipe.current;
    swipe.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  };

  const p = photos[i];
  const arrow = 'flex size-12 shrink-0 items-center justify-center rounded-full bg-ivory/10 text-ivory ring-1 ring-ivory/20 transition-colors hover:bg-gold hover:text-ink';

  return (
    <dialog
      ref={ref}
      aria-labelledby="lb-title"
      onClose={onClose}
      onKeyDown={onKey}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink/95 p-0 text-ivory backdrop:bg-ink/80 backdrop:backdrop-blur-sm"
    >
      <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && ref.current?.close()}>
        <header className="flex items-start justify-between gap-4 px-4 pt-4 sm:px-6 md:px-8 md:pt-6">
          <div>
            {subtitle && <p className="text-label text-gold uppercase">{subtitle}</p>}
            <h2 id="lb-title" className="mt-1 font-display text-[1.5rem] leading-tight md:text-[2rem]">
              {title}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-label text-stone tabular-nums" aria-live="polite">
              {i + 1} / {n}
            </p>
            <button type="button" onClick={() => ref.current?.close()} className={arrow} aria-label="Close gallery" autoFocus>
              <Icon.Close className="size-5" />
            </button>
          </div>
        </header>

        <div className="relative flex min-h-0 flex-1 items-center justify-center gap-3 px-3 py-4 md:gap-6 md:px-8" onPointerDown={onDown} onPointerUp={onUp}>
          {n > 1 && (
            <button type="button" onClick={() => go(-1)} className={`${arrow} max-sm:absolute max-sm:left-3 max-sm:z-10`} aria-label="Previous photo">
              <Icon.Arrow className="size-5 rotate-180" />
            </button>
          )}
          <img
            key={p.src}
            src={withBase(p.src)}
            alt={`${title} — photo ${i + 1} of ${n}`}
            width={p.w}
            height={p.h}
            className={`max-h-full min-h-0 max-w-full animate-[leg-in_0.4s_cubic-bezier(0.2,0.7,0.1,1)] object-contain select-none ${light ? 'rounded-[2px] bg-ivory p-4' : ''}`}
            draggable={false}
          />
          {n > 1 && (
            <button type="button" onClick={() => go(1)} className={`${arrow} max-sm:absolute max-sm:right-3 max-sm:z-10`} aria-label="Next photo">
              <Icon.Arrow className="size-5" />
            </button>
          )}
        </div>

        {n > 1 && (
          <ol ref={stripRef} className="flex shrink-0 gap-2 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:px-6 md:pb-6 [&>li:first-child]:ms-auto [&>li:last-child]:me-auto">
            {photos.map((ph, k) => (
              <li key={ph.src} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setI(k)}
                  aria-label={`Show photo ${k + 1}`}
                  aria-current={k === i ? 'true' : undefined}
                  className={`block size-14 overflow-hidden rounded-[2px] ring-2 transition-[opacity,box-shadow] md:size-16 ${k === i ? 'opacity-100 ring-gold' : 'opacity-50 ring-transparent hover:opacity-90'} ${light ? 'bg-ivory' : ''}`}
                >
                  <img src={withBase(ph.src)} alt="" loading="lazy" className={`size-full ${light ? 'object-contain' : 'object-cover'}`} />
                </button>
              </li>
            ))}
          </ol>
        )}
      </div>
    </dialog>
  );
}
