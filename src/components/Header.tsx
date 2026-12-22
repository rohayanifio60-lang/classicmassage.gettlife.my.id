import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PLAY_STORE_URL } from '../data/spaData';

const NAV_LINKS = [
  { href: '#layanan', label: 'Layanan' },
  { href: '#area', label: 'Area' },
  { href: '#artikel', label: 'Artikel' },
  { href: '#ulasan', label: 'Ulasan' },
] as const;

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#faf9f7]/95 backdrop-blur-sm border-b border-[#e4e2dc]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#beranda"
          className="font-display text-2xl font-semibold tracking-tight text-[#1a1f1c] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f4a37]"
        >
          Classic Spa
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4a504c]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#1a1f1c] underline-offset-8 hover:underline decoration-[#1f4a37]/40 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f4a37]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener"
            data-backlink="gettlife-playstore"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#1f4a37] hover:bg-[#163628] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f4a37]"
          >
            Pesan Sekarang
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#1a1f1c] hover:bg-[#f2f1ed] rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f4a37]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi seluler"
          className="md:hidden border-t border-[#e4e2dc] bg-[#faf9f7] px-6 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-3 text-base font-medium text-[#1a1f1c] border-b border-[#e4e2dc]/70 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener"
              data-backlink="gettlife-playstore"
              className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-white bg-[#1f4a37] hover:bg-[#163628] rounded-sm transition-colors whitespace-nowrap"
            >
              Pesan Sekarang di Google Play
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
