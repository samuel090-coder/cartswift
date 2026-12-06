import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const footerGroups = [
  {
    title: 'Discover',
    links: [
      { label: 'Shop all', to: '/shop' },
      { label: 'Explore', to: '/explore' },
      { label: 'Today’s deals', to: '/deals' },
      { label: 'Community', to: '/community' },
    ],
  },
  {
    title: 'Ways to earn',
    links: [
      { label: 'Loyalty points', to: '/loyalty' },
      { label: 'Refer a friend', to: '/refer' },
      { label: 'Rewards', to: '/rewards' },
      { label: 'VIP membership', to: '/subscriptions' },
    ],
  },
  {
    title: 'CartSwift',
    links: [
      { label: 'About us', to: '/about' },
      { label: 'Contact & help', to: '/contact' },
      { label: 'Become a seller', to: '/seller' },
      { label: 'Track an order', to: '/track' },
    ],
  },
];

const SiteFooter = () => (
  <footer className="border-t border-border/50 bg-card/60">
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_2fr] lg:px-8">
      <div className="max-w-sm">
        <Link to="/" className="inline-flex items-center gap-2 text-foreground">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-black">CartSwift</span>
        </Link>
        <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">
          A marketplace for discovering everyday finds, independent sellers, fresh deals, and ways to earn as you shop.
        </p>
        <Link to="/shop" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
          Start exploring <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {footerGroups.map((group) => (
        <div key={group.title}>
          <h2 className="text-sm font-bold text-foreground">{group.title}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-2">
            {group.links.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div className="border-t border-border/40">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <span>© {new Date().getFullYear()} CartSwift</span>
        <span>Discover more. Shop with confidence.</span>
      </div>
    </div>
  </footer>
);

export default SiteFooter;