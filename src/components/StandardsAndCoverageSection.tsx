import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { JAKARTA_ZONES, SERVICE_STANDARDS } from '../data/spaData';
import { getSelectedZone } from '../utils/catalog';

export function StandardsAndCoverageSection() {
  const [selectedZoneId, setSelectedZoneId] = useState<string>(JAKARTA_ZONES[0].id);
  const activeZone = getSelectedZone(JAKARTA_ZONES, selectedZoneId);

  return (
    <section className="bg-[#f2f1ed] py-20 lg:py-28 border-t border-b border-[#e4e2dc]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Part 1: Service Standards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 lg:pb-20 border-b border-[#e4e2dc]">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-wide text-[#4a504c] mb-3">
              Standar Layanan
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3vw,2.6rem)] font-semibold leading-[1.12] text-[#1a1f1c] text-balance">
              Kebersihan dan Kenyamanan yang Konsisten di Setiap Kunjungan
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICE_STANDARDS.map((standard) => (
              <div key={standard.index} className="space-y-3">
                <span className="block font-display text-2xl font-semibold text-[#9a7b4f] tabular-nums">
                  {standard.index}.
                </span>
                <h3 className="text-base font-semibold text-[#1a1f1c] leading-snug">
                  {standard.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4a504c]">
                  {standard.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Interactive Jakarta Coverage Selector */}
        <div id="area" className="pt-16 lg:pt-20 scroll-mt-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-wide text-[#4a504c] mb-3">
                Jangkauan Wilayah
              </p>
              <h2 className="font-display text-[clamp(1.9rem,3vw,2.6rem)] font-semibold leading-[1.12] text-[#1a1f1c] text-balance">
                Melayani Lima Wilayah Administrasi DKI Jakarta
              </h2>
            </div>
            <p className="text-sm text-[#4a504c] max-w-sm">
              Pilih wilayah Anda untuk melihat area layanan utama, jam operasional, dan estimasi kedatangan terapis.
            </p>
          </div>

          {/* Zone selector buttons */}
          <div
            role="tablist"
            aria-label="Pilih wilayah Jakarta"
            className="flex flex-wrap gap-2 mb-8"
          >
            {JAKARTA_ZONES.map((zone) => {
              const isSelected = zone.id === activeZone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedZoneId(zone.id)}
                  className={`px-4 py-2.5 text-sm font-medium rounded-sm border transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f4a37] ${
                    isSelected
                      ? 'bg-[#1f4a37] text-white border-[#1f4a37]'
                      : 'bg-white text-[#1a1f1c] border-[#e4e2dc] hover:border-[#1f4a37]/50'
                  }`}
                >
                  {zone.name}
                </button>
              );
            })}
          </div>

          {/* Active zone details panel */}
          <div
            data-testid="active-zone-panel"
            className="bg-white border border-[#e4e2dc] rounded-sm p-6 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                <h3 className="font-display text-3xl font-semibold text-[#1a1f1c]">
                  {activeZone.name}
                </h3>
                <span className="text-xs text-[#4a504c] tabular-nums">
                  Estimasi tiba {activeZone.etaRange}
                  <span aria-hidden="true" className="mx-2">·</span>
                  {activeZone.coverageHours}
                </span>
              </div>

              <p className="text-sm lg:text-[15px] leading-relaxed text-[#4a504c] max-w-2xl">
                {activeZone.note}
              </p>

              <p className="text-sm text-[#1a1f1c] leading-relaxed pt-2 border-t border-[#e4e2dc]">
                <span className="text-xs font-medium text-[#68706a] mr-2">Area utama:</span>
                {activeZone.neighborhoods.join(' · ')}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href={activeZone.backlinkUrl}
                target="_blank"
                rel="noopener"
                data-backlink="gettlife-playstore"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#1f4a37] hover:bg-[#163628] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f4a37]"
              >
                <span>Pesan di {activeZone.name}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
