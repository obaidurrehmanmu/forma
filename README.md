# Forma — document conversion website starter

This is the first frontend milestone for Forma. It includes a responsive minimal-premium homepage, navigation, animated sections, file picker, drag-and-drop upload UI, file size validation (25 MB), output-format selector, popular tool cards, and SEO metadata.

**Important:** the conversion action is deliberately not mocked. The upload interface does not convert files yet. The next milestone is wiring each supported conversion to a real browser library or a server-side conversion API.

## Requirements

- Node.js 20.9 or newer (use the current LTS release)
- npm
- Git

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before publishing

1. Replace `https://example.com` in `src/app/layout.tsx` with your real domain.
2. Replace `hello@example.com` in `src/components/home-page.tsx` with a real contact address.
3. Add real privacy and terms pages.
4. Connect working conversion engines before advertising any tool as functional.
5. Configure upload limits, MIME/signature validation, rate limits, processing timeouts, and automatic file cleanup on the server.
6. Test keyboard navigation, mobile layouts, and representative office documents.

## Project structure

- `src/app`: Next.js routes, layout, global styles
- `src/components/home-page.tsx`: homepage and upload UI
- `public`: static assets

## Next milestones

1. Add `/tools/[tool]` pages with real, tool-specific workflows.
2. Implement client-side image-to-PDF and PDF merge/split.
3. Add a protected server conversion API for Office formats using LibreOffice/Gotenberg.
4. Add sitemap, robots.txt, canonical URLs, Search Console, and analytics.
