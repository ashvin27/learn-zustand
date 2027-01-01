# Learn Zustand

Code for the blog series **Learn Zustand by Building a Shopping Cart**.

We build one small shopping cart app with React, TypeScript and Zustand.
Each blog post adds one new idea to the same app.

## How to use this repo

Every part of the series has its own branch. Each branch starts from the
previous one, so you can see exactly what changed.

| Part | Topic | Branch |
|---|---|---|
| 0 | Why Zustand + project setup | [`part-00-setup`](../../tree/part-00-setup) |
| 1 | Your first Zustand store | [`part-01-first-store`](../../tree/part-01-first-store) |
| 2 | Selectors: stop extra re-renders | [`part-02-selectors`](../../tree/part-02-selectors) |
| 3 | Zustand + TypeScript: curried create and impossible states | [`part-03-typescript`](../../tree/part-03-typescript) |
| 4 | Save your cart: devtools + persist | [`part-04-persist`](../../tree/part-04-persist) |
| 5 | Write "mutating" code safely with immer | [`part-05-immer`](../../tree/part-05-immer) |

More parts are coming. `main` always has the code of the newest part.
When the series is complete, `main` has the full, final app.

```bash
git clone https://github.com/ashvin27/learn-zustand.git
cd learn-zustand
git checkout part-00-setup   # or any other part
npm install
npm run dev
```

To see what changed in one part:

```bash
git diff part-00-setup part-01-first-store
```

## Tech

- React 19 + TypeScript
- Vite
- Zustand 5
