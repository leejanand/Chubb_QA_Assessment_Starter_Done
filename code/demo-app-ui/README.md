This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Playwright UI Automation

The Playwright suite uses Page Objects and shared fixtures.

1. Start the application infrastructure and services:
   ```bash
   ./start-infra.sh
   ./start-app.sh
   ```
2. Configure Playwright credentials if you need to override the seeded test accounts:
   ```bash
   cp .env.playwright.example .env.playwright
   ```
   Playwright loads `.env.playwright` when present; otherwise, it loads `.env.playwright.example`.
   Set `TEST_CLAIMANT_EMAIL`, `TEST_CLAIMANT_PASSWORD`, `TEST_ADMIN_EMAIL`, and `TEST_ADMIN_PASSWORD` in `.env.playwright`.
   Do not commit private credentials.
3. Execute the suite:
   ```bash
   cd code/demo-app-ui
   npx playwright test
   ```

Failure evidence is stored in `test-results/` and the HTML report in `playwright-report/`.
Configured evidence includes screenshots, videos, traces, and JUnit HTML/report output.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
