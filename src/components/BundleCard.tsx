'use client';

import { Bundle, products } from '@/lib/data';
import { useCart } from '@/context/CartContext';

export default function BundleCard({ bundle }: { bundle: Bundle }) {
  const { addItem } = useCart();
  const items = bundle.productSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter(Boolean);
  const savings = bundle.retailValue - bundle.price;
  const savingsPct = Math.round((savings / bundle.retailValue) * 100);

  return (
    <div
      className={`rounded-md overflow-hidden border flex flex-col relative bg-[#141418] ${
        bundle.featured ? 'border-accent' : 'border-[#222]'
      }`}
    >
      {bundle.featured && (
        <div className="absolute top-4 right-4 bg-accent text-white text-[9px] tracking-widest uppercase px-2.5 py-1 rounded font-semibold">
          Most Popular
        </div>
      )}
      <div
        className={`p-6 pb-5 border-b ${
          bundle.featured ? 'border-[#2a1a08]' : 'border-[#222]'
        }`}
      >
        <div className="text-[9px] tracking-widest uppercase text-[#555] mb-2">
          {bundle.tier}
        </div>
        <div
          className={`font-display text-3xl mb-2 ${
            bundle.featured ? 'text-accent' : 'text-white'
          }`}
        >
          {bundle.name.toUpperCase()}
        </div>
        <div className="text-xs text-[#555] leading-relaxed">{bundle.tagline}</div>
      </div>
      <div
        className={`p-5 border-b ${
          bundle.featured ? 'border-[#2a1a08]' : 'border-[#222]'
        }`}
      >
        <div className="font-display text-5xl text-white leading-none mb-1">
          ${bundle.price}
        </div>
        <div className="text-[11px] text-[#444] line-through">
          Retail value: ${bundle.retailValue}
        </div>
        <div className="text-[11px] text-green font-semibold">
          You save ${savings} ({savingsPct}%)
        </div>
      </div>
      <div className="p-4 px-6 flex-1">
        {items.map(
          (item) =>
            item && (
              <div
                key={item.slug}
                className="flex items-center gap-2 py-1.5 text-xs text-gray-400 border-b border-[#1a1a1a] last:border-b-0"
              >
                <span className="text-sm w-5 text-center">{item.emoji}</span>
                {item.name}
              </div>
            )
        )}
      </div>
      <div className="p-4 px-6">
        <button
          onClick={() =>
            addItem({
              id: bundle.slug,
              type: 'bundle',
              name: bundle.name,
              price: bundle.price,
              emoji: '📦',
            })
          }
          className={`w-full font-display text-xl tracking-wide py-3.5 rounded transition-opacity hover:opacity-85 ${
            bundle.featured ? 'bg-accent text-white' : 'bg-[#222] text-white'
          }`}
        >
          ADD TO CART — ${bundle.price}
        </button>
      </div>
    </div>
  );
}
