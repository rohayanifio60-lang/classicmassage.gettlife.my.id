import { ArrowUpRight } from 'lucide-react';
import { NEWS_ARTICLES, PLAY_STORE_URL } from '../data/spaData';
import { splitFeaturedArticle } from '../utils/catalog';
import { SafeImage } from './SafeImage';

export function NewsSection() {
  const { featured, secondary } = splitFeaturedArticle(NEWS_ARTICLES);

  return (
    <section id="artikel" className="bg-[#faf9f7] py-20 lg:py-28 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#e4e2dc]">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-[#4a504c] mb-3">
              Berita &amp; Artikel
            </p>
            <h2 className="font-display text-[clamp(2rem,3.2vw,2.9rem)] font-semibold leading-[1.1] text-[#1a1f1c] text-balance">
              Kabar Layanan &amp; Panduan Kebugaran Gettlife Jakarta
            </h2>
          </div>

          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener"
            data-backlink="gettlife-playstore"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1f4a37] hover:text-[#163628] underline underline-offset-8 decoration-[#1f4a37]/40 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f4a37]"
          >
            <span>Lihat Semua Berita</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Asymmetric editorial news grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Featured lead story */}
          {featured && (
            <article className="lg:col-span-7 flex flex-col">
              {featured.image && (
                <a
                  href={featured.backlinkUrl}
                  target="_blank"
                  rel="noopener"
                  data-backlink="gettlife-playstore"
                  className="block aspect-[16/10] overflow-hidden rounded-sm border border-[#e4e2dc] bg-[#f2f1ed] mb-5 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f4a37]"
                >
                  <SafeImage
                    src={featured.image}
                    alt={featured.imageAlt ?? featured.title}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                </a>
              )}

              <div className="flex flex-wrap items-center gap-2 text-xs text-[#4a504c] mb-3">
                <span>{featured.category}</span>
                <span aria-hidden="true">·</span>
                <span>{featured.date}</span>
                <span aria-hidden="true">·</span>
                <span>{featured.readTime}</span>
              </div>

              <h3 className="font-display text-[clamp(1.7rem,2.6vw,2.25rem)] font-semibold leading-[1.18] text-[#1a1f1c] mb-4">
                <a
                  href={featured.backlinkUrl}
                  target="_blank"
                  rel="noopener"
                  data-backlink="gettlife-playstore"
                  className="hover:text-[#1f4a37] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f4a37]"
                >
                  {featured.title}
                </a>
              </h3>

              <p className="text-[15px] leading-relaxed text-[#4a504c] mb-6 max-w-2xl">
                {featured.excerpt}
              </p>

              <div>
                <a
                  href={featured.backlinkUrl}
                  target="_blank"
                  rel="noopener"
                  data-backlink="gettlife-playstore"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#1f4a37] hover:bg-[#163628] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f4a37]"
                >
                  <span>Baca Berita Lengkap</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </article>
          )}

          {/* Secondary news list with explicit backlink buttons */}
          <div className="lg:col-span-5 divide-y divide-[#e4e2dc] border-t border-b border-[#e4e2dc]">
            {secondary.map((article) => (
              <article key={article.id} className="py-7 first:pt-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#4a504c] mb-2">
                  <span>{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="font-display text-2xl font-semibold leading-snug text-[#1a1f1c] mb-2.5">
                  <a
                    href={article.backlinkUrl}
                    target="_blank"
                    rel="noopener"
                    data-backlink="gettlife-playstore"
                    className="hover:text-[#1f4a37] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f4a37]"
                  >
                    {article.title}
                  </a>
                </h3>

                <p className="text-sm leading-relaxed text-[#4a504c] mb-4">
                  {article.excerpt}
                </p>

                <a
                  href={article.backlinkUrl}
                  target="_blank"
                  rel="noopener"
                  data-backlink="gettlife-playstore"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1f4a37] hover:text-[#163628] underline underline-offset-4 decoration-[#1f4a37]/40 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f4a37]"
                >
                  <span>Baca Berita</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
