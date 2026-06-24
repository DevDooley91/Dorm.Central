'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function Nav() {
  const { itemCount } = useCart();

  return (
    <>
      <div className="bg-accent text-white text-center text-xs font-medium py-2 px-5 tracking-wide">
        🎒 Back to School Sale — Free shipping on all orders{' '}
        <span className="opacity-80 mx-2">·</span> Use code{' '}
        <strong>DORMLIFE</strong> at checkout
      </div>
      <nav className="bg-ink sticky top-0 z-50 px-6 md:px-10 h-[60px] flex items-center justify-between">
        <Link href="/" className="font-display text-3xl text-white tracking-wide">
          DORM <span className="text-accent">CENTRAL</span>
        </Link>
        <ul className="hidden md:flex gap-7 list-none">
          <li>
            <Link
              href="/products"
              className="text-xs tracking-widest uppercase text-gray-400 hover:text-white transition-colors"
            >
              Products
            </Link>
          </li>
          <li>
            <Link
              href="/bundles"
              className="text-xs tracking-widest uppercase text-gray-400 hover:text-white transition-colors"
            >
              Bundles
            </Link>
          </li>
        </ul>
        <Link
          href="/cart"
          className="bg-accent text-white font-display text-base tracking-wide px-5 py-2 rounded hover:opacity-90 transition-opacity"
        >
          CART {itemCount > 0 && `(${itemCount})`}
        </Link>
      </nav>
    </>
  );
}
