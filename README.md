# Moki Cakes

Moki Cakes is a bakery storefront in development. The homepage introduces the bakery and links to Shop and Custom Cakes. The other four pages still show coming-soon messages. Visitors cannot place orders yet.

## Pick up here

**Suggested next step — build the Shop preview.** [Run the app locally](#run-locally), open [Shop](http://localhost:3000/shop), and start in [app/shop/page.tsx](app/shop/page.tsx). Use sample data and the existing [design system](#design-system) so work can continue before the menu and photography are ready.

## Milestones

### 1. Project foundation — complete

- [x] Set up Next.js App Router, TypeScript, Tailwind CSS and ESLint.
- [x] Create Home, Shop, Custom Cakes, About and Contact with shared navigation and a footer in [app/layout.tsx](app/layout.tsx).
- [x] Verify lint, TypeScript and the production build.

### 2. Design system and homepage — complete

- [x] Define colours, typography, spacing, buttons and cards in [app/globals.css](app/globals.css).
- [x] Apply the shared styles to the header, footer and [page introductions](app/intro.tsx).
- [x] Build the [homepage](app/page.tsx) with a placeholder cake illustration and links to Shop and Custom Cakes.

### 3. Shop preview — proposed next

- [ ] Create a small local list of sample cakes with names, descriptions, flavours, sizes and prices. Label the menu as a preview.
- [ ] Build a reusable product card using the existing `card` class and [cake placeholder](app/cake-placeholder.tsx).
- [ ] Replace the Shop coming-soon message with a responsive grid. Keep the preview browse-only.
- [ ] Follow the homepage link to Shop and check that product details are readable without horizontal scrolling on mobile and desktop. Run `npm run lint` and `npm run build`.

### 4. Bakery content and launch checks — proposed

- [ ] Confirm the menu, sizes and prices with the bakery before replacing sample data.
- [ ] Add design options, lead times and enquiry instructions to [Custom Cakes](app/custom-cakes/page.tsx).
- [ ] Add the bakery story to [About](app/about/page.tsx) and verified contact details and hours to [Contact](app/contact/page.tsx).
- [ ] Replace the wordmark and illustration when approved branding and photography are available. Add descriptive alt text for product photos.
- [ ] Review all five pages on mobile and desktop, test keyboard navigation and check every link. Update the homepage coming-soon message when the menu is ready.

### Decisions for later

Decide whether customers will order by enquiry or through online checkout, and confirm pickup or delivery options. Authentication, a database, a cart and payment processing are outside the current scope.

## Design system

Edit the Tailwind theme in `app/globals.css` to change the shared palette, font stacks, spacing and card radius.

- Use `bg-cream` for pages, `bg-blush` for accents and `border-petal` for dividers.
- Use `text-cocoa` for headings, `text-muted` for supporting copy and `text-berry` for emphasis.
- Use `display` for page titles, `eyebrow` for short labels and `lead` for introductions. The system font stacks require no downloads.
- Apply `button` to a link or button for primary actions. Add `button-outline` for secondary actions.
- Use `shell` for page width and gutters, `py-section` between sections and `space-y-stack` within a group.
- Start a panel with `card` and override its background or radius with Tailwind utilities as needed.

The text wordmark in `app/layout.tsx` and decorative illustration in `app/cake-placeholder.tsx` are placeholders.

## Run locally

Install Node.js 24 with npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [localhost on port 3000](http://localhost:3000) in your browser.
No environment variables or external services are required.

## Other commands

- `npm run lint` checks the code with ESLint.
- `npm run build` creates a production build and checks TypeScript.
- `npm start` serves the production build locally.
