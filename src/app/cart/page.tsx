'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const { lines, removeItem, updateQuantity, subtotal, clearCart } = useCart();

  const shipping = 0; // free shipping always
  const total = subtotal + shipping;

  if (lines.length === 0) {
    return (
      <main className="px-6 md:px-10 py-20 text-center min-h-[50vh] flex flex-col items-center justify-center">
        <div className="text-5xl mb-4">🛒</div>
        <h1 className="font-display text-4xl mb-3">YOUR CART IS EMPTY</h1>
        <p className="text-sm text-muted mb-8 max-w-xs">
          Add a bundle or a few products to get your dorm started.
        </p>
        <Link
          href="/bundles"
          className="bg-accent text-white font-display text-xl px-8 py-3.5 rounded hover:opacity-90 transition-opacity"
        >
          SHOP BUNDLES
        </Link>
      </main>
    );
  }

  return (
    <main className="px-6 md:px-10 py-12 md:py-16">
      <h1 className="font-display text-5xl md:text-6xl leading-none mb-10">
        YOUR CART
      </h1>

      <div className="grid md:grid-cols-[1fr_320px] gap-10">
        {/* LINE ITEMS */}
        <div className="flex flex-col gap-3">
          {lines.map((line) => (
            <div
              key={line.id}
              className="bg-surface border border-border rounded-md p-4 flex items-center gap-4"
            >
              <div className="bg-[#f0ede5] w-16 h-16 rounded flex items-center justify-center text-3xl flex-shrink-0">
                {line.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold truncate">{line.name}</div>
                <div className="text-[10px] uppercase tracking-wide text-muted">
                  {line.type === 'bundle' ? 'Bundle' : 'Product'}
                </div>
              </div>
              <div className="flex items-center border border-border rounded">
                <button
                  onClick={() => updateQuantity(line.id, line.quantity - 1)}
                  className="px-2.5 py-1.5 text-sm hover:bg-bg transition-colors"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="px-2.5 text-sm font-medium w-7 text-center">
                  {line.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(line.id, line.quantity + 1)}
                  className="px-2.5 py-1.5 text-sm hover:bg-bg transition-colors"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <div className="font-display text-xl w-16 text-right flex-shrink-0">
                ${(line.price * line.quantity).toFixed(0)}
              </div>
              <button
                onClick={() => removeItem(line.id)}
                className="text-muted hover:text-accent transition-colors text-lg flex-shrink-0"
                aria-label="Remove item"
              >
                ×
              </button>
            </div>
          ))}
          <button
            onClick={clearCart}
            className="text-xs text-muted hover:text-accent transition-colors uppercase tracking-wide mt-2 self-start"
          >
            Clear cart
          </button>
        </div>

        {/* SUMMARY */}
        <div className="bg-surface border border-border rounded-md p-6 h-fit">
          <h2 className="font-display text-2xl mb-5">ORDER SUMMARY</h2>
          <div className="flex justify-between text-sm mb-2.5">
            <span className="text-muted">Subtotal</span>
            <span className="font-medium">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm mb-4 pb-4 border-b border-border">
            <span className="text-muted">Shipping</span>
            <span className="font-medium text-green">Free</span>
          </div>
          <div className="flex justify-between text-base mb-6">
            <span className="font-semibold">Total</span>
            <span className="font-display text-2xl">${total.toFixed(2)}</span>
          </div>
          <button className="w-full bg-accent text-white font-display text-xl py-3.5 rounded hover:opacity-90 transition-opacity">
            CHECKOUT
          </button>
          <p className="text-[10px] text-muted text-center mt-3 leading-relaxed">
            Checkout is not yet connected to a payment processor.
            <br />
            Wire up Stripe or TikTok Shop here.
          </p>
        </div>
      </div>
    </main>
  );
}
