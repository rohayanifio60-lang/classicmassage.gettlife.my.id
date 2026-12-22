import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  TREATMENT_CATEGORIES,
  TREATMENTS,
  type TreatmentCategory,
} from '../data/spaData';
import { filterTreatments, formatRupiah } from '../utils/catalog';
import { SafeImage } from './SafeImage';

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<TreatmentCategory>('Semua');

  const visibleTreatments = filterTreatments(TREATMENTS, activeCategory);
  const visualTreatments = visibleTreatments.filter((t) => Boolean(t.image));
  const listTreatments = visibleTreatments.filter((t) => !t.image);

  return (
    <section id="layanan" className="bg-[#faf9f7] py-20 lg:py-28 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section header & interactive filter tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#e4e2dc]">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-[#4a504c] mb-3">
              Menu Perawatan
            </p>
            <h2 className="font-display text-[clamp(2rem,3.2vw,2.9rem)] font-semibold leading-[1.1] text-[#1a1f1c] text-balance">
              Pilihan Pijat &amp; Spa Klasik untuk Pemulihan Tubuh
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori layanan"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#f2f1ed] rounded-sm w-fit"
          >
            {TREATMENT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f4a37] ${
                    isSelected
                      ? 'bg-white text-[#1a1f1c] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                      : 'text-[#4a504c] hover:text-[#1a1f1c]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual cards for featured treatments */}
        {visualTreatments.length > 0 && (
          <div
            data-testid="featured-treatments"
            className={`mt-12 grid grid-cols-1 gap-x-8 gap-y-12 ${
              visualTreatments.length === 1
                ? 'md:grid-cols-1 max-w-2xl'
                : visualTreatments.length === 2
                  ? 'md:grid-cols-2'
                  : 'md:grid-cols-3'
            }`}
          >
            {visualTreatments.map((item) => (
              <article
                key={item.id}
                className="flex flex-col h-full group"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-sm border border-[#e4e2dc] bg-[#f2f1ed] mb-5">
                  <SafeImage
                    src={item.image!}
                    alt={item.imageAlt ?? item.name}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex items-center gap-2 text-xs text-[#4a504c] mb-2">
                  <span className="tabular-nums">{item.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{item.durationMinutes} menit</span>
                </div>

                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <h3 className="font-display text-2xl font-semibold text-[#1a1f1c] leading-snug">
                    {item.name}
                  </h3>
                  <span className="text-sm font-semibold text-[#1f4a37] tabular-nums whitespace-nowrap shrink-0">
                    {formatRupiah(item.priceIdr)}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-[#4a504c] mb-5 flex-1">
                  {item.summary}
                </p>

                <div className="pt-4 border-t border-[#e4e2dc] flex items-center justify-between gap-4">
                  <span className="text-xs text-[#68706a] truncate">
                    {item.highlights[0]}
                  </span>
                  <a
                    href={item.backlinkUrl}
                    target="_blank"
                    rel="noopener"
                    data-backlink="gettlife-playstore"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1f4a37] hover:text-[#163628] underline-offset-4 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f4a37]"
                  >
                    <span>Pesan</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Hairline editorial list for secondary treatments */}
        {listTreatments.length > 0 && (
          <div
            data-testid="additional-treatments"
            className={`${visualTreatments.length > 0 ? 'mt-16 pt-12 border-t border-[#e4e2dc]' : 'mt-12'}`}
          >
            {visualTreatments.length > 0 && (
              <p className="text-xs font-medium tracking-wide text-[#4a504c] mb-6">
                Perawatan Tambahan &amp; Sesi Singkat
              </p>
            )}

            <div className="divide-y divide-[#e4e2dc] border-t border-b border-[#e4e2dc]">
              {listTreatments.map((item) => (
                <article
                  key={item.id}
                  className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start md:items-center"
                >
                  <div className="md:col-span-5">
                    <div className="flex items-center gap-2 text-xs text-[#4a504c] mb-1.5">
                      <span className="tabular-nums">{item.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.durationMinutes} menit</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#1a1f1c] leading-snug">
                      {item.name}
                    </h3>
                  </div>

                  <p className="md:col-span-4 text-sm leading-relaxed text-[#4a504c]">
                    {item.summary}
                  </p>

                  <div className="md:col-span-3 flex md:flex-col md:items-end justify-between items-center gap-2 pt-1 md:pt-0">
                    <span className="text-base font-semibold text-[#1a1f1c] tabular-nums">
                      {formatRupiah(item.priceIdr)}
                    </span>
                    <a
                      href={item.backlinkUrl}
                      target="_blank"
                      rel="noopener"
                      data-backlink="gettlife-playstore"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1f4a37] hover:text-[#163628] underline underline-offset-4 decoration-[#1f4a37]/40 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f4a37]"
                    >
                      <span>Pesan di Aplikasi</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
