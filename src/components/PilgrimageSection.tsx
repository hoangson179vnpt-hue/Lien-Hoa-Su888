import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  PILGRIM_PHOTOS,
  PILGRIM_PLACES,
  PILGRIM_VIDEOS,
  type PilgrimPhoto,
  type PilgrimPlace,
  type PilgrimVideo,
} from '../data/pilgrimage';

export function PilgrimageSection() {
  const [place, setPlace] = useState<'Tất cả' | PilgrimPlace>('Tất cả');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const photos: PilgrimPhoto[] =
    place === 'Tất cả' ? PILGRIM_PHOTOS : PILGRIM_PHOTOS.filter((p) => p.place === place);
  const videos: PilgrimVideo[] =
    place === 'Tất cả' ? PILGRIM_VIDEOS : PILGRIM_VIDEOS.filter((v) => v.place === place);

  const close = useCallback(() => setOpenIndex(null), []);
  const prev = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i - 1 + photos.length) % photos.length)),
    [photos.length],
  );
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i + 1) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIndex, close, prev, next]);

  const active = openIndex !== null ? photos[openIndex] : null;

  return (
    <section id="phat-tu-di-chua" className="border-b border-[#E6DFD3] bg-[#F4EFE6]/60 py-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 border-b border-[#E6DFD3] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#78350F]">
              05 · Phật Tử Đi Chùa
            </p>
            <h2 className="editorial-balance mt-2 font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl">
              Những Chuyến Hành Hương
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#57534E]">
              Hình ảnh và video từ Núi Bà Đen, Chùa Tam Chúc, Chùa Gò Kén và Yên Tử: những buổi đi chùa, lễ Phật và lên núi hành hương.
            </p>
          </div>

          <div
            role="group"
            aria-label="Lọc theo địa điểm"
            className="flex w-fit max-w-full flex-wrap items-center gap-1 rounded-xl bg-[#FBF9F5] p-1"
          >
            {PILGRIM_PLACES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setPlace(t)}
                aria-pressed={place === t}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  place === t
                    ? 'bg-[#78350F] text-[#FBF9F5]'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {videos.length > 0 && (
          <h3 className="mt-10 font-serif text-2xl font-semibold text-[#1C1917]">Video</h3>
        )}
        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {videos.map((v) => (
            <figure
              key={v.id}
              className="overflow-hidden rounded-xl border border-[#E6DFD3] bg-white"
            >
              <video
                controls
                playsInline
                preload="none"
                poster={v.poster}
                aria-label={v.title}
                className={`w-full bg-black object-contain ${
                  v.portrait ? 'aspect-[9/16]' : 'aspect-video'
                }`}
              >
                <source src={v.src} type="video/mp4" />
              </video>
              <figcaption className="p-4">
                <p className="font-serif text-lg font-semibold text-[#1C1917]">{v.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#57534E]">{v.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <h3 className="mt-14 font-serif text-2xl font-semibold text-[#1C1917]">Hình ảnh</h3>
        <div className="mt-5 columns-2 gap-4 md:columns-3 lg:columns-4">
          {photos.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setOpenIndex(i)}
              aria-label={`Xem ảnh: ${p.title}`}
              className="group mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl border border-[#E6DFD3] bg-white text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78350F]"
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                decoding="async"
                className="w-full transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="block p-3">
                <span className="block text-[11px] text-[#78716C]">{p.place} · {p.tag}</span>
                <span className="mt-0.5 block font-serif text-base font-semibold text-[#1C1917]">
                  {p.title}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-50 flex flex-col bg-black/90"
          onClick={close}
        >
          <div className="flex items-center justify-between px-4 py-3 text-[#FBF9F5]">
            <p className="text-xs tabular-nums">
              {(openIndex ?? 0) + 1} / {photos.length}
            </p>
            <button
              type="button"
              onClick={close}
              aria-label="Đóng ảnh"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg hover:bg-white/10 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={prev}
              aria-label="Ảnh trước"
              className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <img
              src={active.src}
              alt={active.alt}
              className="max-h-full max-w-full rounded-lg object-contain"
            />
            <button
              type="button"
              onClick={next}
              aria-label="Ảnh sau"
              className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="px-6 py-4 text-center text-[#FBF9F5]" onClick={(e) => e.stopPropagation()}>
            <p className="text-xs text-[#D6CEBE]">{active.place}</p>
            <p className="font-serif text-xl font-semibold">{active.title}</p>
            <p className="mx-auto mt-1 max-w-xl text-sm text-[#D6CEBE]">{active.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
