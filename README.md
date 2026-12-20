# Snow UI Pro sampler

Run locally with Node.js 24 and npm. From this folder run `npm ci`, then `npm run dev`. For a production build run `npm run build` and `npm run preview`. No licence key, private registry, account or backend is needed. All sample state resets on refresh.

- **StagePath** — select Won or move the deal back to Proposal. The parent component owns the stage.
- **OrderSummary** — change the discount and total in src/main.tsx. Amounts are integer cents. The caller supplies the total.
- **UsageMeters** — add three seats to exceed the limit of ten. Reset returns to eight.

To reuse one block in a React 19 project with Tailwind CSS 4, keep its directory under src/blocks and copy src/lib/class-names.ts alongside the blocks directory under src/lib. Use the runtime dependencies from package.json, import src/style.css once and follow the example in src/main.tsx. StagePath needs a client component. The amounts and limits are examples only.

[Explore the full Snow UI Pro collection](https://pro.snow-ui.holakirr.com/).

Use these blocks free in personal and commercial end products, including client work. Keep the notice with the source. Standalone redistribution and resale are excluded. See [the sampler licence](LICENSE).
