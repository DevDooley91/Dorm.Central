import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-ink text-white px-6 md:px-10 pt-12 pb-7">
      <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-8 pb-10 border-b border-[#222]">
        <div>
          <div className="font-display text-3xl mb-2">
            DORM <span className="text-accent">CENTRAL</span>
          </div>
          <p className="text-xs text-[#555] leading-relaxed max-w-[220px]">
            The one-stop shop for dorm upgrades. Entertainment, lifestyle, and
            quality of life — all in one place.
          </p>
        </div>
        <div>
          <h4 className="text-[10px] tracking-widest uppercase text-[#555] mb-4">
            Shop
          </h4>
          <ul className="flex flex-col gap-2.5 list-none">
            <li><Link href="/products" className="text-xs text-gray-400 hover:text-white transition-colors">All Products</Link></li>
            <li><Link href="/bundles" className="text-xs text-gray-400 hover:text-white transition-colors">Bundles</Link></li>
            <li><Link href="/cart" className="text-xs text-gray-400 hover:text-white transition-colors">Cart</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-[10px] tracking-widest uppercase text-[#555] mb-4">
            Info
          </h4>
          <ul className="flex flex-col gap-2.5 list-none">
            <li><a href="#" className="text-xs text-gray-400 hover:text-white transition-colors">Shipping Policy</a></li>
            <li><a href="#" className="text-xs text-gray-400 hover:text-white transition-colors">Returns</a></li>
            <li><a href="#" className="text-xs text-gray-400 hover:text-white transition-colors">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-[10px] tracking-widest uppercase text-[#555] mb-4">
            Follow
          </h4>
          <ul className="flex flex-col gap-2.5 list-none">
            <li><a href="#" className="text-xs text-gray-400 hover:text-white transition-colors">TikTok</a></li>
            <li><a href="#" className="text-xs text-gray-400 hover:text-white transition-colors">Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="flex justify-between items-center pt-6 text-[11px] text-[#444]">
        <span>© 2026 Dorm Central. All rights reserved.</span>
        <span>Made for dorm life.</span>
      </div>
    </footer>
  );
}
