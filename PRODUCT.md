# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Friends, family, followers and the wider community in Malta who hear about a Lewz in Motion campaign on Instagram, TikTok, Facebook or Linktree. Most open the site on a phone. They want to find out what the campaign is, see how it is going, and donate or share.

## Product Purpose
Lewz in Motion runs charity campaigns. The site has a home page (index.html) that links to one page per campaign:
- **Forward For Men** (forward-for-men.html): a 28-day team running challenge, 1–28 June 2026, that raised €5,417 against a €4,000 target for the Richmond Foundation (men's mental health, Malta). Completed.
- **Lewz Beyond Borders** (beyond-borders.html): a journey Malta → Philippines → World Youth Day Seoul 2027 (South Korea), with the Missionary Society of Saint Paul (MSSP, Maltese, founded 1910). Donations go to the MSSP and send Filipino youths to World Youth Day; the more raised, the more youths supported. Upcoming.

Success is donations, follows and shares.

## Positioning
A small group of friends aged 19–20, not professionals, doing something hard for causes they care about. Each campaign earns its money in a visible, personal way.

## Capabilities and Constraints
- Static HTML/CSS/JS, one self-contained file per page. Hosted on Cloudflare Workers (static assets): pushes to master on GitHub build with build.sh into dist/ and deploy via wrangler.jsonc. New pages or assets must be added to build.sh. Netlify only keeps the old lewzforwardformen.com domain redirecting to lewzinmotion.com.
- Forward For Men reads live stats from Supabase (`stats` table, row id 1) and has a hidden admin panel (Ctrl+Shift+A).
- Every page carries a shared top switcher bar linking Home / Forward For Men / Beyond Borders.
- Beyond Borders donations: Revolut pocket of Fr Giovann Tabone (MSSP), https://revolut.me/giovann_tab/pocket/SL0E8BDluI, confirmed by the user. Raised so far: €3,125 (orange sale €1,170 + orange marmalade sale €1,955). Update BB.raised in beyond-borders.html and the home page panel figure together.
- Beyond Borders has no fundraising target (user decision): the meter shows only the total raised, with no progress bar. Keep BB.target null.
- Open decisions for Beyond Borders: dates, cost per youth (the MSSP link uses the MSSP Oratory site, oratorjumssp.org, as the user asked). These stay as placeholders in the BB settings block until the user supplies them.

## Brand Commitments
- Name: Lewz in Motion. Socials: instagram.com/lewzinmotion, tiktok.com/@l.e.w.z, Facebook, linktr.ee/Lewzinmotion.
- Montserrat (display, heavy uppercase) and Poppins (small text) across all pages.
- Forward For Men: cream and deep green palette, textured background.
- Beyond Borders: white, blue, red with a gold accent, matching the Philippine flag (user requirement).

## Evidence on Hand
- Logos and imagery: `Temporary Screenshots/` (Lewz logo, Richmond Foundation logo, Nif's Strips, QR code), `Lewz Forward for men icon.jpg`.
- No photos, target, dates, donation link or per-youth cost exist yet for Beyond Borders. Do not invent them, or claims about the youths or MSSP beyond what the user stated.

## Product Principles
- Real numbers only. Never show made-up totals or claims.
- Donating is always one tap away.
- Mobile first: most visitors arrive from social media.
