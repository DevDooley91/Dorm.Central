import { products } from '@/lib/data';
import ProductCard from '@/components/ProductCard';

export const metadata = {
  title: 'Shop All Products — Dorm Central',
};

export default function ProductsPage() {
  return (
    <main className="px-6 md:px-10 py-16 md:py-20">
      <div className="text-[10px] tracking-[3px] uppercase text-accent mb-2">
        À La Carte
      </div>
      <h1 className="font-display text-5xl md:text-7xl leading-none mb-10">
        ALL PRODUCTS
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </main>
  );
}
