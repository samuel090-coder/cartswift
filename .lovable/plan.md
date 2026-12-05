# CartSwift multi-page website

## What will change
- Keep `/` as a concise CartSwift overview with clear links into shopping and community features.
- Move the homepage’s major tabs into dedicated routes: `/shop`, `/community`, `/deals`, `/loyalty`, and `/refer`; add useful `/about` and `/contact` pages based on the existing marketplace and support experience.
- Add a shared, accessible top navigation and multi-column footer for public pages, plus scroll-to-top behavior and a clean not-found page.
- Give each public page its own heading and SEO title, description, Open Graph data, and canonical URL. Keep existing account, checkout, seller, and admin destinations working.
- Update the existing sitemap and robots files to describe the public, indexable pages only, preserving the current sitemap mechanism and valid crawler rules.

## Technical approach
- Use the existing React Router setup and CartSwift design tokens; keep current shopping, feed, rewards, and referral components and their data behavior.
- Add public pages and a shared site layout, centralize route-aware head metadata, and maintain the existing static `public/sitemap.xml` rather than introducing a generator.
- Validate navigation, top-of-page behavior, unknown routes, mobile layout, and SEO tags in the running preview.

## Not included
- No changes to checkout, payment, authentication, seller, reward, or database behavior.
- Because this project is a static React SPA, page-specific metadata updates after the page loads; social preview crawlers that do not run JavaScript still receive the sitewide tags in `index.html`.
