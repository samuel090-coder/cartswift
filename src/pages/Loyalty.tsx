import { Link } from 'react-router-dom';
import { ArrowRight, Crown, Gift, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import PublicPageIntro from '@/components/PublicPageIntro';
import LoyaltyPointsDisplay from '@/components/LoyaltyPointsDisplay';

const earnActions = [
  { action: 'Make a purchase', reward: '1 point per $1 spent', icon: ShoppingBagIcon },
  { action: 'Write a review', reward: '10 points', icon: Star },
  { action: 'Share on social media', reward: '5 points', icon: Gift },
  { action: 'Refer a friend', reward: '50 points', icon: Crown },
];

function ShoppingBagIcon() {
  return <Gift className="h-4 w-4" aria-hidden="true" />;
}

const Loyalty = () => (
  <div className="relative z-10">
    <PublicPageIntro
      eyebrow="CartSwift loyalty"
      title="Every good shopping habit can move you forward."
      description="Keep track of your points, see how they add up, and find the actions that can grow your balance."
    />
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:px-8">
      <section aria-labelledby="your-points-heading">
        <h2 id="your-points-heading" className="mb-4 text-xl font-bold text-foreground">Your points</h2>
        <LoyaltyPointsDisplay />
        <div className="mt-5 flex flex-wrap gap-3">
          <Button asChild className="gap-2">
            <Link to="/shop">Shop and earn <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/rewards">View your rewards</Link>
          </Button>
        </div>
      </section>
      <section aria-labelledby="earn-points-heading">
        <Card>
          <CardHeader>
            <CardTitle id="earn-points-heading">Ways to earn points</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {earnActions.map(({ action, reward, icon: Icon }) => (
              <div key={action} className="flex items-center justify-between gap-4 border-b border-border/40 py-3 last:border-0">
                <span className="flex items-center gap-3 text-sm font-medium text-foreground">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {action}
                </span>
                <span className="shrink-0 text-sm font-bold text-primary">{reward}</span>
              </div>
            ))}
          </CardContent>
        </Card>
        <div className="mt-5 border-l-2 border-primary/60 pl-4">
          <h2 className="font-semibold text-foreground">Keep the momentum going</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Browse current products, leave a thoughtful review, or invite someone to join you on CartSwift.
          </p>
          <Link to="/refer" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            Visit referrals <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  </div>
);

export default Loyalty;