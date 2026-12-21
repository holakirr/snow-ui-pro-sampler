# Snow UI Pro Sampler

Three free React 19 components for a CRM, a store and a SaaS dashboard. Copy the TypeScript source into your own app, including commercial client projects. Keep the [licence notice](LICENSE) with the source.

[Download the ZIP](https://github.com/holakirr/snow-ui-pro-sampler/archive/refs/heads/main.zip) · [Explore all Snow UI Pro blocks and templates](https://pro.snow-ui.holakirr.com/#via-sampler)

![Deal stages, a $54 order after shipping and a team using eight of ten seats](preview.png)

## Run the demo

With Node.js 24 installed, unpack the ZIP and open the project directory, or clone the repository.

```sh
git clone https://github.com/holakirr/snow-ui-pro-sampler.git
cd snow-ui-pro-sampler
npm ci
npm run dev
```

If you downloaded the ZIP, run only the two npm commands. Open the local URL printed by Vite. Refresh to reset the examples. No account or licence key is required.

## Try the components

- **StagePath** — select Won or move the deal back to Proposal. The parent component owns the stage.
- **OrderSummary** — change the discount and total in src/main.tsx. Amounts are integer cents. The caller supplies the total.
- **UsageMeters** — add three seats to exceed the limit of ten. Reset returns to eight.

To reuse one block in a React 19 project with Tailwind CSS 4, keep its directory under src/blocks and copy src/lib/class-names.ts alongside the blocks directory under src/lib. Use the runtime dependencies from package.json, import src/style.css once and follow the example in src/main.tsx. StagePath needs a client component. The amounts and limits are examples only.

For a production build run `npm run build` and `npm run preview`. Standalone redistribution and resale of the components are excluded.

[Read the walkthrough on DEV](https://dev.to/holakirr/three-free-react-components-from-snow-ui-pro-and-what-to-test-in-each-4gl8).
