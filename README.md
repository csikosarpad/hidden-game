# Hidden Game

Önálló React/Vite játék, a `mono-game` projektből kiemelve.

## Indítás

Node.js 24 és pnpm 12 szükséges.

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

## Ellenőrzés és build

```powershell
pnpm test
pnpm build
pnpm preview
```

A build típusellenőrzést is futtat, és a `dist` mappába kerül;
a képek és hangok a `public` mappából másolódnak.
A forrásprojekt a kiemeléstől függetlenül a monorepóban marad.
