# Moki Cakes

Bakery storefront built with Next.js App Router, TypeScript, Tailwind CSS and ESLint.
Home, Shop, Custom Cakes, About and Contact are placeholder pages with shared navigation and a footer.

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
