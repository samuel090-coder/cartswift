import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Gift, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PublicPageIntro from '@/components/PublicPageIntro';

const About = () => (
  <div className="relative z-10">
    <PublicPageIntro
      eyebrow="About CartSwift"
      title="A marketplace built around discovery."
      description="CartSwift brings product browsing, seller storefronts, social discovery, and shopping rewards into one place."
    />
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="max-w-3xl" aria-labelledby="our-purpose-heading">
        <h2 id="our-purpose-heading" className="text-2xl font-bold text-foreground">Shopping can be more than a search bar.</h2>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          CartSwift is designed to make it easier to find products, explore independent sellers, and see what is gaining attention. Shoppers can browse the marketplace, follow seller posts, and take part in loyalty and referral programs.
        </p>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          Whether you arrive with a particular item in mind or are simply looking around, the marketplace connects product discovery with the people and stores behind each find.
        </p>
      </section>

      <section className="mt-10 grid gap-6 border-y border-border/40 py-8 md:grid-cols-3" aria-label="CartSwift marketplace pillars">
        {[
          { title: 'Explore', text: 'Search products and move through categories to find what fits.', to: '/explore', icon: Compass },
          { title: 'Meet sellers', text: 'Browse approved seller products and storefronts across CartSwift.', to: '/shop', icon: Store },
          { title: 'Earn rewards', text: 'Follow points, referrals, and account rewards as you take part.', to: '/loyalty', icon: Gift },
        ].map(({ title, text, to, icon: Icon }) => (
          <Link key={title} to={to} className="group border-b border-border/40 pb-5 last:border-0 md:border-b-0 md:border-r md:pb-0 md:pr-5 md:last:border-0">
            <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
            <h3 className="mt-4 font-bold text-foreground group-hover:text-primary">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
          </Link>
        ))}
      </section>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild className="gap-2">
          <Link to="/shop">Explore CartSwift <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/contact">Contact & help</Link>
        </Button>
      </div>
    </div>
  </div>
);

export default About;