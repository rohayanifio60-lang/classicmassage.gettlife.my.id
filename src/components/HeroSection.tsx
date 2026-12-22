import { ArrowUpRight } from 'lucide-react';
import {
  IMAGE_ASSETS,
  PLAY_STORE_URL,
  SITE_SUBDOMAIN,
  TRUST_HIGHLIGHTS,
} from '../data/spaData';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section id="beranda" className="bg-[#faf9f7] pt-10 pb-0 lg:pt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial copy column */}
          <div className="lg:col-span-5 flex flex-col justify-center py-2 lg:py-8">
            <p className="text-xs font-medium tracking-wide text-[#4a504c] mb-4">
              Home Service Jakarta <span aria-hidden="true">·</span> {SITE_SUBDOMAIN}
            </p>

            <h1 className="font-display text-[clamp(2.2rem,3.7vw,3.45rem)] font-semibold leading-[1.07] tracking-[-0.015em] text-[#1a1f1c] text-balance mb-5">
              Ketenangan Spa Klasik, Hadir Langsung di Rumah Anda
            </h1>

            <p className="text-[15px] leading-[1.68] text-[#4a504c] max-w-md mb-7">
              Layanan pijat tradisional Jawa, aromaterapi, dan lulur rempah panggilan ke rumah, apartemen, maupun hotel di seluruh Jakarta. Dipesan dengan aman melalui aplikasi Gettlife di Google Play.
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener"
                data-backlink="gettlife-playstore"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 text-sm font-medium text-white bg-[#1f4a37] hover:bg-[#163628] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f4a37]"
              >
                <span>Pesan via Google Play</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#layanan"
                className="text-sm font-medium text-[#1a1f1c] underline underline-offset-8 decoration-[#9a7b4f] hover:text-[#1f4a37] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f4a37]"
              >
                Lihat Layanan
              </a>
            </div>
          </div>

          {/* Dominant 16:9 focal photograph */}
          <div className="lg:col-span-7 flex">
            <div className="w-full aspect-[16/10] lg:aspect-auto lg:min-h-[460px] lg:h-full overflow-hidden rounded-sm border border-[#e4e2dc] bg-[#f2f1ed]">
              <SafeImage
                src={IMAGE_ASSETS.hero}
                alt="Persiapan tempat tidur pijat linen putih dengan minyak esensial hangat dan batu basal di kediaman modern Jakarta"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column trust strip directly below hero split */}
        <div className="mt-12 lg:mt-16 border-t border-b border-[#e4e2dc] py-7 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          {TRUST_HIGHLIGHTS.map((item) => (
            <div key={item.value}>
              <p className="font-display text-2xl lg:text-[26px] font-semibold text-[#1a1f1c] tabular-nums leading-tight">
                {item.value}
              </p>
              <p className="mt-1 text-xs lg:text-[13px] text-[#4a504c] leading-relaxed">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
