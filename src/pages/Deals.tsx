import { BadgePercent, Sparkles } from 'lucide-react';
import PublicPageIntro from '@/components/PublicPageIntro';
import FlashSalesBanner from '@/components/FlashSalesBanner';
import TrendingItems from '@/components/TrendingItems';

const Deals = () => (
  <div className="relative z-10">
    <PublicPageIntro
      eyebrow="CartSwift deals"
      title="Find a good deal while it’s here."
      description="See active flash sales, compare current prices, and browse the products gaining attention across CartSwift."
    />
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      <section aria-labelledby="flash-sales-heading">
        <div className="mb-4 flex items-center gap-2">
          <BadgePercent className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2 id="flash-sales-heading" className="text-xl font-bold text-foreground">Active flash sales</h2>
        </div>
        <FlashSalesBanner />
      </section>
      <section aria-labelledby="trending-heading">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2 id="trending-heading" className="text-xl font-bold text-foreground">Trending across CartSwift</h2>
        </div>
        <TrendingItems />
      </section>
    </div>
  </div>
);

export default Deals;