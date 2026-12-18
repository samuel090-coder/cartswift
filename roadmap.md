# Roadmap

- [x] Revoke direct API execution for chat commission trigger functions.
- [x] Apply the selected 10% chat commission rate, fund it from CartSwift's fee, and secure referral attribution.
- [x] Carry chat-shared seller products through checkout and show referred earnings.
- [x] Verify commission calculations, migration, and preview build.
- [ ] Run a signed-in purchase through checkout and confirm the delivered commission; blocked because this project uses external unmanaged Supabase authentication.

## Multi-page website
- [ ] Move the homepage’s shop, community feed, trending deals, loyalty rewards, and referral sections to dedicated public pages; keep `/` focused on overview and calls to action.
- [ ] Add a shared public navigation and multi-column footer, scroll-to-top behavior, and a clean unknown-route page while preserving existing app flows.
- [ ] Add route-specific titles, descriptions, Open Graph and canonical tags; refresh the public sitemap and robots files without changing the existing sitemap mechanism.
- [ ] Verify public routes, mobile layout, metadata, sitemap, robots, and the unknown-route experience in preview.
- [ ] Diagnose and fix the reported admin product creation and AI failures using current app logs and the actual failing flow.