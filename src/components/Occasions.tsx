import {useEffect, useRef, useState, type CSSProperties} from 'react';
import {occasions} from '../content';
import {A, Icon} from './ui';

/**
 * Three ways we celebrate: three tall panels slide in from the right one
 * after another as the hero hands over. Each panel is a room out of focus
 * (the photo, blurred full-bleed) with the photo shown sharp only inside an
 * arch window — the old site's images are small (most under 700px), so they
 * are never stretched across a full-height panel.
 *
 * The grid cells are watched, not the panels: a panel waiting off to the
 * right never intersects the viewport. On phones the panels stack, so each
 * one arrives as you reach it.
 */
export function Occasions() {
  const cells = useRef<(HTMLLIElement | null)[]>([]);
  const [shown, setShown] = useState<boolean[]>(() => occasions.items.map(() => false));

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = cells.current.indexOf(e.target as HTMLLIElement);
          io.unobserve(e.target);
          setShown((s) => s.map((v, k) => v || k === i));
        });
      },
      {threshold: 0.3},
    );
    cells.current.forEach((c) => c && io.observe(c));
    return () => io.disconnect();
  }, []);

  const total = String(occasions.items.length).padStart(2, '0');

  return (
    <section aria-labelledby="occasions-title" className="relative bg-ink">
      <h2 id="occasions-title" className="sr-only">
        {occasions.heading}
      </h2>
      <ul className="grid gap-[3px] overflow-hidden lg:h-svh lg:min-h-[640px] lg:grid-cols-3">
        {occasions.items.map((o, i) => {
          const on = shown[i];
          return (
            <li
              key={o.id}
              ref={(el) => {
                cells.current[i] = el;
              }}
              className="max-lg:h-[82svh] max-lg:min-h-[560px]"
            >
              <A
                href={o.href}
                className={`group relative flex h-full flex-col overflow-hidden bg-ink-3 transition-transform duration-[1100ms] ease-wipe motion-reduce:duration-0 ${
                  on ? 'translate-x-0' : 'translate-x-[calc(100%_+_100vw)]'
                }`}
                style={{transitionDelay: `${0.12 + i * 0.16}s`} as CSSProperties}
              >
                {/* The room, out of focus. */}
                <img
                  src={o.image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 size-full scale-125 object-cover blur-[22px] brightness-[0.42] saturate-[1.15] transition-transform duration-[1600ms] ease-silk group-hover:scale-[1.34]"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(11_10_8/0.72),transparent_42%,rgb(11_10_8/0.55))]" />

                <div className="relative flex h-full flex-col p-6 sm:p-8 lg:pt-24 xl:p-10 xl:pt-28">
                  <p className="text-label text-gold uppercase">
                    {String(i + 1).padStart(2, '0')} <span className="text-stone">/ {total}</span>
                  </p>
                  <h3 className="mt-4 font-display text-[clamp(2.375rem,3.5vw,3.875rem)] leading-[0.95] tracking-[0.01em] text-ivory uppercase">
                    <span className="block">{o.name[0]}</span>
                    <span className="block text-gold-2 italic">{o.name[1]}</span>
                  </h3>
                  <dl
                    className={`mt-6 grid grid-cols-2 gap-x-6 gap-y-3 transition-opacity duration-700 motion-reduce:delay-0 ${on ? 'opacity-100 delay-[1300ms]' : 'opacity-0'}`}
                  >
                    {o.specs.map(([k, v]) => (
                      <div key={k}>
                        <dt className="text-label text-stone uppercase">{k}</dt>
                        <dd className="mt-1 text-[0.9375rem] leading-snug text-ivory">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  {/* The sharp photo, in an arch window. */}
                  <div className="relative mt-8 flex min-h-0 flex-1 justify-center">
                    <div className="relative h-full max-h-[28rem] w-full max-w-[min(100%,22rem)]">
                      <div aria-hidden="true" className="arch absolute -inset-2.5 border border-gold/55 transition-[inset,border-color] duration-700 ease-silk group-hover:-inset-3.5 group-hover:border-gold-2" />
                      <div className="arch absolute inset-0 overflow-hidden bg-ink-2 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)]">
                        <img
                          src={o.image}
                          alt={o.alt}
                          loading="lazy"
                          decoding="async"
                          className="size-full object-cover transition-transform duration-[1400ms] ease-silk group-hover:scale-[1.06]"
                        />
                      </div>
                    </div>
                  </div>

                  <p className="mt-7 flex items-center justify-between text-label text-ivory uppercase">
                    Explore
                    <span className="flex size-11 items-center justify-center rounded-full ring-1 ring-gold/40 transition-colors duration-300 group-hover:bg-gold group-hover:text-ink">
                      <Icon.Arrow className="size-4" />
                    </span>
                  </p>
                </div>
              </A>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
