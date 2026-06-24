'use client';

import { useState } from 'react';
import { Product } from '@/lib/data';
import { useCart } from '@/context/CartContext';

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const [qty, setQty] = useState(1);

  const handleAdd = () => {
    addItem(
      {
        id: product.slug,
        type: 'product',
        name: product.name,
        price: product.price,
        emoji: product.emoji,
      },
      qty
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center border border-border rounded">
        <button
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="px-3 py-2 text-sm hover:bg-bg transition-colors"
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span className="px-3 text-sm font-medium w-8 text-center">{qty}</span>
        <button
          onClick={() => setQty((q) => q + 1)}
          className="px-3 py-2 text-sm hover:bg-bg transition-colors"
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>
      <button
        onClick={handleAdd}
        className="flex-1 bg-ink text-white font-display text-xl tracking-wide py-3 rounded hover:bg-accent transition-colors"
      >
        {added ? 'ADDED ✓' : 'ADD TO CART'}
      </button>
    </div>
  );
}
