import { ArrowRight, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import PublicPageIntro from '@/components/PublicPageIntro';
import ReferralSystem from '@/components/ReferralSystem';

const Refer = () => (
  <div className="relative z-10">
    <PublicPageIntro
      eyebrow="CartSwift referrals"
      title="Bring a friend along."
      description="Create a personal referral, share your link, and keep an eye on referral activity from one place."
    />
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-start gap-4 border-b border-border/40 pb-6">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Users className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-foreground">Your referral activity</h2>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Referral links and progress are connected to the account or session used to create them.
          </p>
        </div>
        <Button asChild variant="ghost" className="ml-auto hidden shrink-0 gap-2 sm:inline-flex">
          <Link to="/loyalty">Loyalty points <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </Button>
      </div>
      <ReferralSystem />
    </div>
  </div>
);

export default Refer;