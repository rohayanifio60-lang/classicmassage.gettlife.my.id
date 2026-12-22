import { TESTIMONIALS } from '../data/spaData';

export function TestimonialsSection() {
  return (
    <section
      id="ulasan"
      className="bg-white py-20 lg:py-24 border-t border-[#e4e2dc] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-xl mb-12">
          <p className="text-xs font-medium tracking-wide text-[#4a504c] mb-3">
            Ulasan Pelanggan
          </p>
          <h2 className="font-display text-[clamp(1.9rem,3vw,2.6rem)] font-semibold leading-[1.12] text-[#1a1f1c] text-balance">
            Cerita dari Kediaman &amp; Apartemen di Jakarta
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 md:divide-x md:divide-[#e4e2dc]">
          {TESTIMONIALS.map((item, idx) => (
            <figure
              key={item.id}
              className={`flex flex-col justify-between ${idx > 0 ? 'md:pl-10 lg:pl-12' : ''}`}
            >
              <blockquote className="font-display text-[21px] leading-[1.45] text-[#1a1f1c] mb-8">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <figcaption className="pt-4 border-t border-[#e4e2dc] space-y-1">
                <p className="text-sm font-semibold text-[#1a1f1c]">{item.name}</p>
                <p className="text-xs text-[#4a504c]">
                  {item.role} <span aria-hidden="true">·</span> {item.area}
                </p>
                <p className="text-xs text-[#68706a]">{item.treatment}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
