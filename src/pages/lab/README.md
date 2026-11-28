# Lab — design experiments

Not screens to build. Each folder here is an experiment shown on the Onlook **Playground** canvas.

- `src/pages/lab/<name>/index.jsx` (default export) appears at `/lab/<name>` automatically.
- Build labs from the real components in `src/components/`, so they look like the product.
- If an idea changes a shared component, give the lab its own copy of that piece; the real component changes only once the idea is picked.
- When a direction is picked, it's folded into the real page/component and its lab folder is deleted.
