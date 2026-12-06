import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface PageMeta {
  title: string;
  description: string;
  indexable: boolean;
}

const publicPages: Record<string, PageMeta> = {
  '/': {
    title: 'CartSwift — Shop, Discover & Earn',
    description: 'Shop useful finds, discover independent sellers, explore fresh deals, and earn rewards with CartSwift.',
    indexable: true,
  },
  '/shop': {
    title: 'Shop Products & Seller Finds | CartSwift',
    description: 'Browse CartSwift products by category, shop seller finds, and discover something new for your day.',
    indexable: true,
  },
  '/explore': {
    title: 'Explore Products & Discover Finds | CartSwift',
    description: 'Search products, browse categories, and find new items from the CartSwift marketplace.',
    indexable: true,
  },
  '/deals': {
    title: 'Deals & Trending Products | CartSwift',
    description: 'See current CartSwift flash sales and discover products shoppers are watching.',
    indexable: true,
  },
  '/community': {
    title: 'CartSwift Community & Seller Stories',
    description: 'Discover products shared by CartSwift sellers and shoppers in the marketplace community.',
    indexable: true,
  },
  '/loyalty': {
    title: 'Loyalty Points & Rewards | CartSwift',
    description: 'See your CartSwift loyalty points and learn how shopping, reviews, sharing, and referrals can earn more.',
    indexable: true,
  },
  '/refer': {
    title: 'Refer a Friend & Earn | CartSwift',
    description: 'Invite friends to CartSwift and follow your referral activity and rewards.',
    indexable: true,
  },
  '/about': {
    title: 'About CartSwift | A Marketplace for Everyday Finds',
    description: 'Learn about CartSwift, a marketplace connecting shoppers with products, independent sellers, and community discovery.',
    indexable: true,
  },
  '/contact': {
    title: 'Contact & Help | CartSwift',
    description: 'Find CartSwift support, order tracking, and account help in one place.',
    indexable: true,
  },
  '/subscriptions': {
    title: 'VIP Membership Plans | CartSwift',
    description: 'Compare CartSwift membership tiers and explore shipping, deal, and loyalty benefits.',
    indexable: true,
  },
};

const privatePageTitles: Record<string, string> = {
  '/cart': 'Shopping Cart',
  '/checkout': 'Checkout',
  '/payment/return': 'Payment Return',
  '/auth': 'Sign In or Create an Account',
  '/reset-password': 'Reset Password',
  '/profile': 'Your Profile',
  '/status-management': 'Status Management',
  '/seller': 'Seller Dashboard',
  '/affiliate': 'Affiliate Program',
  '/ambassador': 'Ambassador Program',
  '/messages': 'Messages',
  '/orders': 'Your Orders',
  '/track': 'Track an Order',
  '/reward/claim': 'Claim Your Reward',
  '/reward/checkout': 'Reward Checkout',
  '/reward/celebration': 'Reward Celebration',
  '/reward/bonus': 'Bonus Rewards',
  '/reward/bonus/checkout': 'Bonus Reward Checkout',
  '/rewards': 'Your Rewards',
};

const setMeta = (kind: 'name' | 'property', key: string, value: string) => {
  const selector = `meta[${kind}="${key}"]`;
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(kind, key);
    document.head.appendChild(tag);
  }
  tag.content = value;
};

const setCanonical = (url: string) => {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = url;
};

const routeMetaFor = (pathname: string): PageMeta => {
  const publicPage = publicPages[pathname];
  if (publicPage) return publicPage;

  if (/^\/share\/[^/]+$/.test(pathname)) {
    return {
      title: 'Shared Product | CartSwift',
      description: 'View a product shared from the CartSwift marketplace.',
      indexable: true,
    };
  }
  if (/^\/seller-profile\/[^/]+$/.test(pathname)) {
    return {
      title: 'Seller Storefront | CartSwift',
      description: 'Explore products and details from a CartSwift seller.',
      indexable: true,
    };
  }
  if (/^\/(profile|user)\/[^/]+$/.test(pathname)) {
    return { title: 'User Profile | CartSwift', description: 'CartSwift member profile.', indexable: false };
  }
  if (/^\/download\//.test(pathname) || /^\/download-payment\//.test(pathname)) {
    return { title: 'Digital Order | CartSwift', description: 'Manage your CartSwift digital order.', indexable: false };
  }
  if (/^\/admin(?:\/|$)/.test(pathname)) {
    return { title: 'Administration | CartSwift', description: 'CartSwift administration.', indexable: false };
  }
  const privateTitle = privatePageTitles[pathname];
  if (privateTitle) {
    return { title: `${privateTitle} | CartSwift`, description: `${privateTitle} on CartSwift.`, indexable: false };
  }
  return { title: 'Page Not Found | CartSwift', description: 'This CartSwift page could not be found.', indexable: false };
};

export const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const RouteEffects = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = routeMetaFor(pathname);
    const canonical = `https://cartswift.lovable.app${pathname}`;

    document.title = meta.title;
    setMeta('name', 'description', meta.description);
    setMeta('name', 'robots', meta.indexable ? 'index, follow, max-image-preview:large' : 'noindex, nofollow');
    setMeta('property', 'og:title', meta.title);
    setMeta('property', 'og:description', meta.description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:url', canonical);
    setMeta('name', 'twitter:card', 'summary');
    setMeta('name', 'twitter:title', meta.title);
    setMeta('name', 'twitter:description', meta.description);
    setCanonical(canonical);
  }, [pathname]);

  return null;
};

export default RouteEffects;