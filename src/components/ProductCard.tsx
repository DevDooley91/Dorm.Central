'use client';

import Link from 'next/link';
import { Product } from '@/lib/data';
import { useCart } from '@/context/CartContext';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <div className="bg-surface border border-border rounded-md overflow-hidden hover:shadow-xl hover:-translate-y-0.5 transition-all">
      <Link href={`/products/${product.slug}`}>
        <div className="bg-[#f0ede5] h-40 flex items-center justify-center text-5xl relative overflow-hidden cursor-pointer">
          {product.emoji}
        </div>
      </Link>
      <div className="p-4">
        <Link href={`/products/${product.slug}`}>
          <div className="text-sm font-semibold mb-1 hover:text-accent transition-colors cursor-pointer">
            {product.name}
          </div>
        </Link>
        <p className="text-[11px] text-muted leading-relaxed mb-3">
          {product.description}
        </p>
        <div className="flex justify-between items-center">
          <div className="font-display text-2xl">${product.price}</div>
          <button
            onClick={() =>
              addItem({
                id: product.slug,
                type: 'product',
                name: product.name,
                price: product.price,
                emoji: product.emoji,
              })
            }
            className="bg-ink text-white text-[10px] tracking-wide uppercase px-3 py-1.5 rounded hover:bg-accent transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
