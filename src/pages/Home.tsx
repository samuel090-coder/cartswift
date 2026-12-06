import { useQuery } from '@tanstack/react-query';
import { ArrowRight, BadgePercent, Gift, HeartHandshake, ShoppingBag, Sparkles, Users } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ProductGridSkeleton } from '@/components/BrandedSkeleton';
import WelcomePopup from '@/components/WelcomePopup';
import WelcomeVoice from '@/components/WelcomeVoice';
import VoiceAssistant from '@/components/VoiceAssistant';
import AIShoppingAssistant from '@/components/AIShoppingAssistant';
import LiveChatSupport from '@/components/LiveChatSupport';
import PWAInstallPrompt from '@/components/PWAInstallPrompt';
import AnimatedBackground from '@/components/AnimatedBackground';
import ItemCard from '@/components/ItemCard';
import { supabase } from '@/integrations/supabase/client';
import { Database } from '@/integrations/supabase/types';
import { useAutoSubscribe } from '@/hooks/useAutoSubscribe';
import usePresence from '@/hooks/usePresence';

type Item = Database['public']['Tables']['items']['Row'];

const categories = [
  { title: 'Fashion', detail: 'Style for every day', icon: Sparkles },
  { title: 'Books', detail: 'Stories and ideas', icon: ShoppingBag },
  { title: 'Tools', detail: 'Useful things that work', icon: HeartHandshake },
  { title: 'Vehicles', detail: 'Explore the unusual', icon: BadgePercent },
];

const Home = () => {
  const navigate = useNavigate();
  useAutoSubscribe();
  usePresence();

  const { data: featured = [], isLoading } = useQuery({
    queryKey: ['home-featured-items'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('items')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(4);
      if (error) throw error;
      return data as Item[];
    },
  });

  return (
    <AnimatedBackground>
      <WelcomePopup onCategorySelect={(category) => navigate(`/shop?category=${encodeURIComponent(category)}`)} />
      <WelcomeVoice />
      <VoiceAssistant />
      <AIShoppingAssistant />
      <LiveChatSupport />
      <PWAInstallPrompt />

      <div className="relative z-10">
        <section className="border-b border-border/40 bg-secondary/20">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">CartSwift marketplace</p>
            <h1 className="mt-3 max-w-4xl text-3xl font-black leading-tight text-foreground sm:text-5xl">
              Good finds. Better ways to shop.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
              Browse products, discover independent sellers, catch the latest deals, and earn as you take part in the CartSwift community.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className="gap-2">
                <Link to="/shop">Shop the marketplace <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/deals">See today’s deals</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8" aria-labelledby="category-heading">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-primary">Start with a category</p>
              <h2 id="category-heading" className="mt-1 text-xl font-bold text-foreground">Find your next favorite</h2>
            </div>
            <Link to="/shop" className="hidden items-center gap-1 text-sm font-semibold text-primary hover:underline sm:inline-flex">
              All products <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {categories.map(({ title, detail, icon: Icon }) => (
              <Link
                key={title}
                to={`/shop?category=${encodeURIComponent(title)}`}
                className="group flex min-h-28 items-center gap-3 border border-border/50 bg-card/70 p-4 transition-colors hover:border-primary/50 hover:bg-secondary/60"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-foreground group-hover:text-primary">{title}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">{detail}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8" aria-labelledby="featured-heading">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-primary">Fresh from the marketplace</p>
              <h2 id="featured-heading" className="mt-1 text-xl font-bold text-foreground">Recently added</h2>
            </div>
            <Link to="/shop" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              Browse all <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          {isLoading ? (
            <ProductGridSkeleton count={4} />
          ) : featured.length ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((item) => <ItemCard key={item.id} item={item} />)}
            </div>
          ) : (
            <p className="border border-border/40 bg-card/40 p-6 text-sm text-muted-foreground">
              New marketplace finds will appear here as they are added.
            </p>
          )}
        </section>

        <section className="border-y border-border/40 bg-card/40">
          <div className="mx-auto grid max-w-7xl gap-4 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:px-8">
            {[
              { title: 'Discover together', text: 'See what sellers and shoppers are sharing.', to: '/community', icon: Users },
              { title: 'Earn as you shop', text: 'Check loyalty points and ways to earn.', to: '/loyalty', icon: Gift },
              { title: 'Invite a friend', text: 'Share CartSwift and follow your referrals.', to: '/refer', icon: HeartHandshake },
            ].map(({ title, text, to, icon: Icon }) => (
              <Link key={to} to={to} className="group flex items-start gap-3 border-b border-border/40 py-4 last:border-b-0 sm:border-b-0 sm:border-r sm:px-4 sm:first:pl-0 sm:last:border-r-0">
                <Icon className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <span className="block font-semibold text-foreground group-hover:text-primary">{title}</span>
                  <span className="mt-1 block text-sm leading-6 text-muted-foreground">{text}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </AnimatedBackground>
  );
};

export default Home;