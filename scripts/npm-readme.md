# @reactedge/usp

Install with `npm install @reactedge/usp`. The host supplies React and React DOM.

```tsx
import { WidgetComponent } from "@reactedge/usp/ssr";
```

Pass the store contract. Keep the existing interactive root component where the host relies on its behaviour. See the exported declarations for the exact props.
Use the package component for initial HTML and retain the existing client handoff.
Load `@reactedge/usp/styles.css` through the host stylesheet pipeline.

## Existing adapter installations

Use with an existing ReactEdge Next.js adapter installation. Next.js supplies
React and React DOM. The adapter loads the named Widget export. WidgetComponent
remains available for server rendering.

Install the tarball with `pnpm add ./reactedge-usp-<version>.tgz`.
Before starting Next.js or building the app, run this from the frontend
in a Node ESM preparation script with STORE_NAME set to your store name.

```js
import { copyFile, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
const resolve = createRequire(import.meta.url).resolve;
const store = process.env.STORE_NAME;
if (!store || !/^[a-zA-Z0-9_-]+$/.test(store)) throw new Error("Set STORE_NAME");
const dir = `../reactedge/${store}/release/source/usp`;
await mkdir(dir, { recursive: true });
await copyFile(resolve("@reactedge/usp"), dir + "/index.js");
await copyFile(resolve("@reactedge/usp/styles.css"), dir + "/widget-usp.css");
```

Use the matching store manifest, contract and SSR output. Keep the existing
adapter CSS publishing step and Usp component. Installation runs no scripts.

## Building from the platform checkout

From `widgets/usp`, run `npm run test:package` to build in `dist/npm`
and check the exports and npm file list. Run `npm pack ./dist/npm`
to create the tarball. The source project remains private.

## Typed imports

Use the named `Widget` export from `@reactedge/usp` for mounting and `WidgetComponent` from `@reactedge/usp/ssr` for the preview. Both entries include TypeScript declarations. Build from the platform checkout with the shared npm package preset.
