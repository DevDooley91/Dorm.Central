import { bundles } from '@/lib/data';
import BundleCard from '@/components/BundleCard';

export const metadata = {
  title: 'Bundles — Dorm Central',
};

export default function BundlesPage() {
  return (
    <main className="bg-ink py-16 md:py-20 px-6 md:px-10 min-h-[60vh]">
      <div className="text-[10px] tracking-[3px] uppercase text-accent mb-2">
        Save More, Get More
      </div>
      <h1 className="font-display text-5xl md:text-7xl text-white leading-none mb-10">
        BUILD YOUR SETUP
      </h1>
      <div className="grid md:grid-cols-3 gap-4">
        {bundles.map((b) => (
          <BundleCard key={b.slug} bundle={b} />
        ))}
      </div>
    </main>
  );
}
