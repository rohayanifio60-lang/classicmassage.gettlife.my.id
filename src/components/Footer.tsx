import { ArrowUpRight } from 'lucide-react';
import { PLAY_STORE_URL, SITE_SUBDOMAIN } from '../data/spaData';

export function Footer() {
  return (
    <footer className="bg-[#faf9f7] border-t border-[#e4e2dc] py-14">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#e4e2dc]">
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-2xl font-semibold text-[#1a1f1c]">
              Classic Spa &amp; Massage Jakarta
            </p>
            <p className="text-sm leading-relaxed text-[#4a504c] max-w-sm">
              Layanan pijat dan spa klasik panggilan ke rumah, apartemen, dan hotel di DKI Jakarta. Dikelola secara resmi untuk portal {SITE_SUBDOMAIN}.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold text-[#1a1f1c]">Navigasi</p>
            <ul className="space-y-2 text-sm text-[#4a504c]">
              <li>
                <a href="#layanan" className="hover:text-[#1a1f1c] transition-colors">
                  Daftar Layanan
                </a>
              </li>
              <li>
                <a href="#area" className="hover:text-[#1a1f1c] transition-colors">
                  Area Jangkauan
                </a>
              </li>
              <li>
                <a href="#artikel" className="hover:text-[#1a1f1c] transition-colors">
                  Berita &amp; Artikel
                </a>
              </li>
              <li>
                <a href="#ulasan" className="hover:text-[#1a1f1c] transition-colors">
                  Ulasan Pelanggan
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold text-[#1a1f1c]">Aplikasi Pemesanan</p>
            <p className="text-sm text-[#4a504c] leading-relaxed">
              Buka 24 jam setiap hari. Seluruh pemesanan, artikel terbaru, dan pembaruan jadwal tersedia melalui aplikasi Gettlife.
            </p>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener"
              data-backlink="gettlife-playstore"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1f4a37] hover:text-[#163628] underline underline-offset-4 decoration-[#1f4a37]/40 whitespace-nowrap"
            >
              <span>Buka Gettlife di Google Play</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#68706a]">
          <p>&copy; 2026 Classic Spa &amp; Massage Home Service Jakarta · {SITE_SUBDOMAIN}</p>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener"
            data-backlink="gettlife-playstore"
            className="hover:text-[#1a1f1c] transition-colors"
          >
            Aplikasi Gettlife di Google Play
          </a>
        </div>
      </div>
    </footer>
  );
}
