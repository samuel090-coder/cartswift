import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, PackageSearch, ShoppingBag, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PublicPageIntro from '@/components/PublicPageIntro';

const Contact = () => (
  <div className="relative z-10">
    <PublicPageIntro
      eyebrow="CartSwift support"
      title="How can we help?"
      description="Choose the CartSwift area that best matches what you need, from an order update to a seller question."
    />
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="grid gap-0 border-y border-border/40 md:grid-cols-2" aria-label="Contact and support options">
        {[
          { title: 'Order updates', description: 'Check an order or review your recent purchases.', to: '/track', action: 'Track an order', icon: PackageSearch },
          { title: 'Shopping help', description: 'Browse products and find answers related to your cart.', to: '/shop', action: 'Visit the shop', icon: ShoppingBag },
          { title: 'Seller questions', description: 'Find seller services and account information.', to: '/seller', action: 'Seller services', icon: Store },
          { title: 'Support messages', description: 'Continue a conversation with the CartSwift support team.', to: '/messages', action: 'Open messages', icon: MessageCircle },
        ].map(({ title, description, to, action, icon: Icon }) => (
          <div key={title} className="flex gap-4 border-b border-border/40 py-6 md:odd:pr-8 md:even:pl-8 md:even:border-l md:last:border-b-0 md:nth-last-child(2):border-b-0">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-bold text-foreground">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
              <Button asChild variant="link" className="mt-2 h-auto p-0 text-primary">
                <Link to={to} className="inline-flex items-center gap-2">{action} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </Button>
            </div>
          </div>
        ))}
      </section>
      <p className="mt-8 max-w-2xl text-sm leading-6 text-muted-foreground">
        For order-specific help, keep your order details available when you contact the team.
      </p>
    </div>
  </div>
);

export default Contact;