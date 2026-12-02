import {useEffect, useState} from 'react';
import {cakes, OCCASIONS, setups, type Setup} from '../data/portfolio';
import {cakesPage, workPage} from '../content';
import {useReveals} from '../hooks/useReveals';
import {withBase} from '../lib/base';
import {Lightbox} from '../components/Lightbox';
import {CtaBand, PageHero} from '../components/PageParts';
import {A, Eyebrow, Icon} from '../components/ui';

const ALL = 'All';
const photoCount = setups.reduce((n, s) => n + s.photos.length, 0);

/**
 * Our Work: every named setup from the old site's portfolio, filterable by
 * occasion. A card opens that setup's whole gallery; the address carries
 * #<slug>, so a gallery can be linked to directly.
 */
export function Work() {
  const ref = useReveals<HTMLElement>();
  const [filter, setFilter] = useState<string>(ALL);
  const [open, setOpen] = useState<Setup | null>(null);

  // Open a gallery straight from a shared link (#opulent-splendor).
  useEffect(() => {
    const fromHash = () => {
      const found = setups.find((s) => s.slug === window.location.hash.slice(1));
      if (found) setOpen(found);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const show = (s: Setup | null) => {
    setOpen(s);
    history.replaceState(null, '', s ? `#${s.slug}` : window.location.pathname);
  };

  const list = filter === ALL ? setups : setups.filter((s) => s.occasion === filter);

  return (
    <>
      <section ref={ref} aria-labelledby="work-page-title" className="bg-ink px-4 pt-32 pb-24 sm:px-6 md:px-[6vw] md:pt-40 md:pb-32">
        <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div>
            <Eyebrow>{workPage.eyebrow}</Eyebrow>
            <h1 id="work-page-title" tabIndex={-1} className="mt-6 font-display text-[clamp(2.5rem,6vw,5.75rem)] leading-[1] text-ivory">
              {setups.length} celebrations, <em className="text-gold-2">styled by our team.</em>
            </h1>
          </div>
          <div>
            <p className="text-lead text-linen">{workPage.lead}</p>
            <p className="mt-4 text-label text-stone uppercase">
              {setups.length} setups · {photoCount} photographs
            </p>
          </div>
        </div>

        <div role="group" aria-label="Filter by occasion" className="-mx-4 mt-14 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {[ALL, ...OCCASIONS].map((o) => {
            const count = o === ALL ? setups.length : setups.filter((s) => s.occasion === o).length;
            return (
              <button
                key={o}
                type="button"
                aria-pressed={filter === o}
                onClick={() => setFilter(o)}
                className={`min-h-11 shrink-0 rounded-full px-4 text-[0.875rem] whitespace-nowrap ring-1 transition-colors ${filter === o ? 'bg-gold text-ink ring-gold' : 'text-linen ring-ivory/15 hover:ring-gold/60'}`}
              >
                {o}
                <span className={`ml-1.5 tabular-nums ${filter === o ? 'text-ink/60' : 'text-stone'}`}>{count}</span>
              </button>
            );
          })}
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
          {list.map((s) => (
            <li key={s.slug} data-reveal>
              <button type="button" onClick={() => show(s)} aria-haspopup="dialog" className="group block w-full text-left">
                <span className="relative block aspect-[4/5] overflow-hidden rounded-[2px] bg-ink-3">
                  <img src={withBase(s.cover)} alt="" loading="lazy" decoding="async" width={640} height={800} className="size-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-silk)] group-hover:scale-[1.05]" />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-ink/70 px-3 py-1.5 text-[0.75rem] tracking-[0.12em] text-ivory uppercase backdrop-blur">
                    {s.photos.length} photo{s.photos.length === 1 ? '' : 's'}
                  </span>
                </span>
                <span className="mt-3 block text-[0.75rem] tracking-[0.16em] text-gold uppercase">{s.occasion}</span>
                <span className="mt-1 block font-display text-[1.375rem] leading-tight text-ivory transition-colors group-hover:text-gold-2 md:text-[1.5rem]">{s.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
      {open && <Lightbox title={open.title} subtitle={open.occasion} photos={open.photos} onClose={() => show(null)} />}
      <CtaBand />
    </>
  );
}

/** Cakes: the old Cakes page's advice and every cake it showed. */
export function Cakes() {
  const ref = useReveals<HTMLElement>();
  const [start, setStart] = useState<number | null>(null);
  return (
    <>
      <PageHero eyebrow={cakesPage.eyebrow} title={cakesPage.title} lead={cakesPage.lead} image={withBase('/media/photos/monogram-cake-backdrop.webp')} alt="A white wedding cake with a sugar-feather topper before a monogrammed backdrop." />

      <section ref={ref} aria-labelledby="cake-advice" className="bg-ink-2 px-4 py-24 sm:px-6 md:px-[6vw] md:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div data-reveal>
            <h2 id="cake-advice" className="font-display text-[clamp(2rem,3.6vw,3.25rem)] text-ivory">
              Beautiful, and <em className="text-gold-2">practical.</em>
            </h2>
            {cakesPage.intro.map((p) => (
              <p key={p} className="mt-5 max-w-[36rem] text-lead text-linen">
                {p}
              </p>
            ))}
          </div>
          <ol className="grid gap-px self-start overflow-hidden bg-gold/15 ring-1 ring-gold/15 sm:grid-cols-2">
            {cakesPage.tips.map((t, i) => (
              <li key={t.title} data-reveal style={{transitionDelay: `${i * 90}ms`}} className="bg-ink-2 p-7">
                <span className="text-label text-gold">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-5 font-display text-[1.5rem] leading-tight text-ivory">{t.title}</h3>
                <p className="mt-2 text-body text-linen">{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="cake-gallery" className="bg-ink px-4 py-24 sm:px-6 md:px-[6vw] md:py-32">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>Cakes we’ve made</Eyebrow>
            <h2 id="cake-gallery" className="mt-5 font-display text-[clamp(2rem,3.6vw,3.25rem)] text-ivory">
              A few from the past.
            </h2>
          </div>
          <A href="/start-planning/" className="flex min-h-11 items-center gap-2 text-label text-gold-2 uppercase hover:text-ivory">
            Ask about a cake <Icon.Arrow className="size-4" />
          </A>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {cakes.map((c, i) => (
            <li key={c.src}>
              <button type="button" onClick={() => setStart(i)} aria-haspopup="dialog" aria-label={`Open cake photo ${i + 1} of ${cakes.length}`} className="group block w-full overflow-hidden rounded-[2px] bg-ivory p-3">
                <img src={withBase(c.src)} alt="" loading="lazy" decoding="async" width={c.w} height={c.h} className="aspect-square w-full object-contain transition-transform duration-700 group-hover:scale-[1.04]" />
              </button>
            </li>
          ))}
        </ul>
      </section>
      {start !== null && <Lightbox title="Cakes we’ve made" subtitle="Cakes" photos={cakes} start={start} light onClose={() => setStart(null)} />}
      <CtaBand />
    </>
  );
}
