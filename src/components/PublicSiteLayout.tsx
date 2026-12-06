import { Outlet } from 'react-router-dom';
import BottomNavigation from '@/components/BottomNavigation';
import Header from '@/components/Header';
import SiteFooter from '@/components/SiteFooter';

const PublicSiteLayout = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Header />
    <main id="main-content">
      <Outlet />
    </main>
    <SiteFooter />
    <BottomNavigation />
  </div>
);

export default PublicSiteLayout;