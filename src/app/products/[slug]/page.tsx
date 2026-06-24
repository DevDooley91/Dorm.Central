import { notFound } from 'next/navigation';
import Link from 'next/link';
import { products, getProduct } from '@/lib/data';
import AddToCartButton from '@/components/AddToCartButton';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) return {};
  return { title: `${product.name} — Dorm Central` };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const margin = Math.round(
    ((product.price - (product.costLow + product.costHigh) / 2) / product.price) * 100
  );

  return (
    <main className="px-6 md:px-10 py-12 md:py-16">
      <Link
        href="/products"
        className="text-xs text-muted uppercase tracking-wide hover:text-ink transition-colors"
      >
        ← All Products
      </Link>

      <div className="grid md:grid-cols-2 gap-12 mt-8">
        <div className="bg-[#f0ede5] rounded-lg flex items-center justify-center text-[140px] aspect-square">
          {product.emoji}
        </div>

        <div className="flex flex-col">
          {product.badge && (
            <span className="text-[10px] tracking-widest uppercase bg-orange-50 text-orange-700 px-2.5 py-1 rounded font-medium w-fit mb-4">
              {product.badge}
            </span>
          )}
          <h1 className="font-display text-5xl md:text-6xl leading-none mb-4">
            {product.name}
          </h1>
          <p className="text-sm text-muted leading-relaxed mb-6">
            {product.longDescription}
          </p>
          <div className="font-display text-5xl text-accent mb-8">
            ${product.price}
          </div>

          <AddToCartButton product={product} />

          <div className="mt-10 pt-6 border-t border-border grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-[10px] uppercase tracking-wide text-muted mb-1">
                Shipping
              </div>
              <div className="text-sm font-semibold">3 Days</div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wide text-muted mb-1">
                Returns
              </div>
              <div className="text-sm font-semibold">30 Days</div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wide text-muted mb-1">
                Shipping Cost
              </div>
              <div className="text-sm font-semibold">Free</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
