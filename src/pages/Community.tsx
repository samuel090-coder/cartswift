import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PublicPageIntro from '@/components/PublicPageIntro';
import SocialFeed from '@/components/SocialFeed';

const Community = () => (
  <div className="relative z-10">
    <PublicPageIntro
      eyebrow="CartSwift community"
      title="Discover what the marketplace is sharing."
      description="Browse product posts from CartSwift and independent sellers, and explore the people and finds behind the marketplace."
    />
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section aria-labelledby="community-feed-heading">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-primary">From sellers and shoppers</p>
            <h2 id="community-feed-heading" className="mt-1 text-xl font-bold text-foreground">Latest marketplace posts</h2>
          </div>
          <Button asChild variant="outline" className="gap-2">
            <Link to="/messages">Open messages <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </Button>
        </div>
        <SocialFeed />
      </section>
    </div>
  </div>
);

export default Community;