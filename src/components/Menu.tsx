import {useEffect, useRef, useState, type CSSProperties} from 'react';
import {categories, contact, menuLinks, waLink} from '../content';
import {useReducedMotion} from '../hooks/useReducedMotion';
import {onFrame} from '../lib/scroll';
import {A, Icon} from './ui';

/**
 * The menu: three slabs wipe in from the right one after another — ink, gold,
 * then ivory paper — and the paper one stays to hold the items. Hovering an
 * item ripples it like silk caught in a breeze: an SVG turbulence +
 * displacement filter whose strength and phase move on the page's one
 * animation loop, and only while something is hovered.
 *
 * Colours on the paper are literal values, not tokens: the header re-points
 * its tokens while the veil is up, and the menu must read the same either way.
 */
export function Menu({open, path, onClose}: {open: boolean; path: string; onClose: () => void}) {
  const [hover, setHover] = useState(-1);
  const turb = useRef<SVGFETurbulenceElement>(null);
  const disp = useRef<SVGFEDisplacementMapElement>(null);
  const first = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (hover < 0 || reduced) return;
    let t = 0;
    let amp = 0;
    return onFrame(() => {
      t += 0.016;
      amp = Math.min(1, amp + 0.08);
      turb.current?.setAttribute('baseFrequency', `${(0.01 + Math.sin(t * 2.1) * 0.004).toFixed(4)} ${(0.07 + Math.cos(t * 1.7) * 0.02).toFixed(4)}`);
      turb.current?.setAttribute('seed', String(Math.floor(t * 12) % 50));
      disp.current?.setAttribute('scale', (amp * 7).toFixed(2));
    });
  }, [hover, reduced]);

  useEffect(() => {
    if (!open) {
      setHover(-1);
      return;
    }
    // Give keyboard users the first item once the paper has arrived.
    const id = window.setTimeout(() => first.current?.focus({preventScroll: true}), 420);
    return () => window.clearTimeout(id);
  }, [open]);

  const slab = (extra: string) =>
    `absolute inset-y-0 right-0 w-full md:w-[min(46vw,34rem)] transition-transform duration-[800ms] ease-wipe motion-reduce:duration-0 ${extra} ${
      open ? 'translate-x-0' : 'translate-x-[104%]'
    }`;
  // Open: ink → gold → paper, staggered. Close: the reverse, faster.
  const delay = (k: number): CSSProperties => ({transitionDelay: `${open ? k * 0.09 : (2 - k) * 0.06}s`});
  const item = (i: number): CSSProperties => ({transitionDelay: open ? `${0.42 + i * 0.05}s` : '0s'});
  const rise = `transition-[opacity,transform] duration-700 ease-silk ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`;

  return (
    <div id="menu" inert={!open} className={`fixed inset-0 z-[45] ${open ? '' : 'pointer-events-none'}`}>
      <svg aria-hidden="true" className="absolute size-0">
        <filter id="silk" x="-5%" y="-30%" width="110%" height="160%">
          <feTurbulence ref={turb} type="fractalNoise" baseFrequency="0.01 0.07" numOctaves="2" seed="2" result="n" />
          <feDisplacementMap ref={disp} in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      {/* Click-away: the page dims behind the slabs. */}
      <button
        type="button"
        aria-label="Close menu"
        tabIndex={-1}
        onClick={onClose}
        className={`absolute inset-0 cursor-default bg-[#0b0a08]/60 backdrop-blur-[2px] transition-opacity duration-500 ${open ? 'opacity-100' : 'opacity-0'}`}
      />

      <div aria-hidden="true" className={slab('bg-[#1d1914]')} style={delay(0)} />
      <div aria-hidden="true" className={slab('bg-[#c8a76a]')} style={delay(1)} />
      <nav
        aria-label="Menu"
        data-lenis-prevent
        className={slab('flex flex-col overflow-y-auto overscroll-contain bg-[#f4efe6] px-6 pt-24 pb-8 text-[#0b0a08] sm:px-10 md:pt-28')}
        style={delay(2)}
      >
        <ul onMouseLeave={() => setHover(-1)}>
          {menuLinks.map((l, i) => {
            const here = l.href === path;
            return (
              <li key={l.href} className={rise} style={item(i)}>
                <A
                  ref={i === 0 ? first : undefined}
                  href={l.href}
                  onNavigate={onClose}
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(-1)}
                  aria-current={here ? 'page' : undefined}
                  className={`relative inline-block py-1 font-display text-[clamp(1.875rem,3vw,2.625rem)] leading-[1.02] tracking-[0.02em] uppercase transition-opacity duration-300 ${
                    hover >= 0 && hover !== i ? 'opacity-35' : 'opacity-100'
                  } ${i === menuLinks.length - 1 ? 'text-[#7a5f30] italic' : ''}`}
                  style={{filter: hover === i && !reduced ? 'url(#silk)' : 'none'}}
                >
                  {l.label}
                  <sup className="absolute top-2 -right-7 font-sans text-[0.625rem] tracking-[0.1em] text-[#0b0a08]/45">0{i + 1}</sup>
                  {here && <span aria-hidden="true" className="absolute top-1/2 -left-4 size-1.5 -translate-y-1/2 rotate-45 bg-[#7a5f30]" />}
                </A>
              </li>
            );
          })}
        </ul>

        <div className={`mt-10 ${rise}`} style={item(menuLinks.length)}>
          <p className="text-label text-[#7a5f30] uppercase">Services</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-6">
            {categories.map((c) => (
              <li key={c.slug}>
                <A
                  href={c.path}
                  onNavigate={onClose}
                  aria-current={c.path === path ? 'page' : undefined}
                  className="block py-1.5 font-display text-[1.1875rem] leading-snug text-[#0b0a08]/80 transition-colors hover:text-[#7a5f30] aria-[current=page]:text-[#7a5f30]"
                >
                  {c.title}
                </A>
              </li>
            ))}
          </ul>
        </div>

        <div className={`mt-auto pt-10 ${rise}`} style={item(menuLinks.length + 1)}>
          <div className="flex flex-wrap gap-2.5">
            <a href={waLink()} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center gap-2.5 rounded-[2px] bg-[#0b0a08] px-5 text-label text-[#f4efe6] uppercase transition-colors hover:bg-[#1d1914]">
              <Icon.WhatsApp className="size-4" /> WhatsApp us
            </a>
            <a href={`tel:${contact.phone}`} className="inline-flex min-h-12 items-center gap-2.5 rounded-[2px] px-5 text-label uppercase ring-1 ring-[#0b0a08]/25 transition-colors ring-inset hover:bg-[#0b0a08]/[0.06]">
              <Icon.Phone className="size-4" /> {contact.phoneLabel}
            </a>
          </div>
          <div className="mt-6 flex items-center gap-5 text-label uppercase">
            <a href={contact.instagram} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center text-[#0b0a08]/70 transition-colors hover:text-[#7a5f30]">
              Instagram
            </a>
            <a href={contact.facebook} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center text-[#0b0a08]/70 transition-colors hover:text-[#7a5f30]">
              Facebook
            </a>
          </div>
        </div>
      </nav>
    </div>
  );
}
