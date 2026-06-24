import Link from 'next/link';
import { products, bundles } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import BundleCard from '@/components/BundleCard';

export default function HomePage() {
  return (
    <main>
      {/* HERO */}
      <section className="grid md:grid-cols-2 min-h-[92vh] md:min-h-0">
        <div className="bg-ink px-6 md:px-14 py-16 md:py-20 flex flex-col justify-center relative overflow-hidden">
          <div className="text-[10px] tracking-[3px] uppercase text-accent mb-6 flex items-center gap-2.5">
            <span className="w-6 h-px bg-accent inline-block" />
            College-First Commerce
          </div>
          <h1 className="font-display text-white leading-[0.88] mb-7 text-6xl md:text-8xl lg:text-[100px]">
            YOUR DORM.
            <span className="text-accent block">THEIR</span>
            JEALOUSY.
          </h1>
          <p className="text-[15px] text-gray-500 leading-relaxed max-w-sm mb-10">
            Galaxy projectors. Smart bulbs. Mini projectors for movie nights.
            Everything your dorm needs — curated, bundled, and priced for the
            meal-plan budget.
          </p>
          <div className="flex gap-3 flex-wrap">
            <Link
              href="/bundles"
              className="bg-accent text-white font-display text-xl tracking-wide px-8 py-4 rounded hover:opacity-90 transition-opacity"
            >
              SHOP BUNDLES
            </Link>
            <Link
              href="/products"
              className="bg-transparent text-gray-400 font-display text-xl tracking-wide px-8 py-4 rounded border border-[#333] hover:border-gray-400 hover:text-white transition-all"
            >
              SEE PRODUCTS
            </Link>
          </div>
        </div>
        <div className="bg-bg flex items-center justify-center p-10 md:p-16">
          <div className="grid grid-cols-2 gap-3.5 max-w-sm w-full">
            {products.slice(0, 4).map((p, i) => (
              <div
                key={p.slug}
                className={`bg-surface border border-border rounded-lg p-6 px-4 flex flex-col items-start gap-2 hover:-translate-y-1 hover:shadow-lg transition-all ${
                  i % 2 === 1 ? 'mt-6' : ''
                }`}
              >
                <div className="text-3xl">{p.emoji}</div>
                <div className="text-xs font-semibold leading-tight">{p.name}</div>
                <div className="font-display text-2xl text-accent">${p.price}</div>
                {p.badge && (
                  <div className="text-[9px] tracking-wide uppercase bg-orange-50 text-orange-700 px-2 py-0.5 rounded font-medium">
                    {p.badge}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <div className="bg-surface border-y border-border py-5 px-6 md:px-10 flex justify-center gap-8 md:gap-12 flex-wrap text-xs text-muted font-medium">
        <span>🚚 Free Shipping on All Orders</span>
        <span>⚡ Ships Within 3 Business Days</span>
        <span>🔄 30-Day Returns, No Questions</span>
        <span>🎓 Student-Verified Products</span>
      </div>

      {/* FEATURED PRODUCTS */}
      <section className="py-16 md:py-24 px-6 md:px-10">
        <div className="flex justify-between items-end mb-10 flex-wrap gap-4">
          <div>
            <div className="text-[10px] tracking-[3px] uppercase text-accent mb-2">
              À La Carte
            </div>
            <div className="font-display text-5xl md:text-6xl leading-none">
              SHOP ALL
              <br />
              PRODUCTS
            </div>
          </div>
          <Link
            href="/products"
            className="text-xs text-muted tracking-wide uppercase border-b border-border pb-0.5 hover:text-ink hover:border-ink transition-colors"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* BUNDLES */}
      <section className="bg-ink py-16 md:py-24 px-6 md:px-10">
        <div className="text-[10px] tracking-[3px] uppercase text-accent mb-2">
          Save More, Get More
        </div>
        <div className="font-display text-5xl md:text-6xl text-white leading-none mb-10">
          BUILD YOUR
          <br />
          SETUP
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {bundles.map((b) => (
            <BundleCard key={b.slug} bundle={b} />
          ))}
        </div>
      </section>

      {/* GUARANTEE */}
      <section className="bg-accent text-white py-16 px-6 md:px-10 text-center">
        <h2 className="font-display text-5xl md:text-7xl leading-none mb-4">
          WE BACK
          <br />
          EVERY ORDER.
        </h2>
        <p className="text-sm opacity-85 max-w-md mx-auto mb-8 leading-relaxed">
          If it arrives damaged, does not work, or you just do not love it —
          we make it right. No forms, no runaround, no drama.
        </p>
        <Link
          href="/bundles"
          className="bg-white text-accent font-display text-xl px-10 py-4 rounded inline-block hover:opacity-90 transition-opacity"
        >
          SHOP DORM CENTRAL
        </Link>
      </section>
    </main>
  );
}
