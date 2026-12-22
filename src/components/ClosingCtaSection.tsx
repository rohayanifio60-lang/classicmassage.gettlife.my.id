import { ArrowUpRight } from 'lucide-react';
import { PLAY_STORE_URL, SITE_SUBDOMAIN } from '../data/spaData';

export function ClosingCtaSection() {
  return (
    <section className="bg-[#141e18] text-[#faf9f7] py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#c8cec9] mb-4">
              Pemesanan Resmi <span aria-hidden="true">·</span> {SITE_SUBDOMAIN}
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.2rem)] font-semibold leading-[1.1] tracking-[0.005em] text-white text-balance mb-4">
              Jadwalkan Sesi Classic Spa Hari Ini Lewat Aplikasi Gettlife
            </h2>
            <p className="text-[15px] leading-relaxed text-[#d7ddd8] max-w-xl">
              Unduh aplikasi Gettlife di Google Play untuk memilih terapis, durasi perawatan, serta alamat kunjungan di seluruh wilayah Jakarta secara cepat dan transparan.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener"
              data-backlink="gettlife-playstore"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 text-sm font-semibold text-[#141e18] bg-[#faf9f7] hover:bg-white rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Unduh di Google Play</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
