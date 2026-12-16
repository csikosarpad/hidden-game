# Project Rules

## Project and Current Implementation

- Hidden Game is a browser-based hidden-object game, extracted from `mono-game` and developed independently. Do not introduce dependencies on the old monorepo.
- The current stack is React, TypeScript, Vite, Tailwind CSS 3 and SCSS. Node.js 24 and pnpm 12 are documented prerequisites; use the version pinned in `package.json` and the committed pnpm lockfile.
- `src/App.tsx` currently owns the game state, input, timer and rendering. Configuration, object definitions and Hungarian messages are in `src/config/config.ts`; interfaces are in `src/config/types.ts`.
- Each new game chooses a scene and randomizes the positions of 12 objects. Hit detection uses normalized image coordinates and the configured distance tolerance. Preserve these rules unless a gameplay change is explicitly requested.
- Keep pause, completion and restart distinct: completion must leave the scene and victory message visible and permit a new game. Clear stale message timers when appropriate.
- The current pause stops timer updates, but elapsed time includes the paused interval after resuming. Do not describe the timer as excluding paused time until that behavior is fixed and tested.
- Theme and audio are managed separately in `src/theme/` and `src/audio/`; their current preferences use localStorage. Game progress itself is not currently persisted.
- UI text is currently primarily Hungarian; preserve existing wording and accessibility labels unless changing them is part of the task. Do not claim multilingual support that has not been implemented.

## Engineering Quality

- Read the existing code and configuration before changing behavior. Make focused changes, preserve unrelated work and keep TypeScript strict without unnecessary casts.
- `pnpm build` runs TypeScript checking followed by the production Vite build. `pnpm test` runs Vitest; use focused tests while iterating and report any failed or skipped checks.
- Add regression tests for changed behavior against the real application where practical. `src/standalone.test.tsx` tests the real game; `src/App.test.tsx` mainly tests mock components and includes a skipped test, so it is not sufficient evidence of gameplay correctness.
- Test pause, completion, restart, hit detection, messages and cleanup when relevant. Avoid relying on nondeterministic object positions in tests.
- No separate lint or formatting command is currently configured. Update `README.md` when setup, commands or directly documented behavior changes.
- Preserve `vite.config.mts`'s relative base and relative asset paths so production builds can be served from a subdirectory. Assets live under `public/images/` and `public/audio/`; retain source assets and attribution/license information when adding or replacing assets.
- Surface loading and runtime errors rather than silently substituting content. Clean up timers, listeners and resources when their owner is disposed.

## Future Direction — Not Yet Implemented

- The desired direction is a more visually rich hidden-object experience: a larger scrollable, explorable world divided into zones, with zoom and subtle motion.
- Explore drag/pan and zoom for mouse and touch, while keeping object selection accurate at every camera position and scale. Distinguish dragging from selecting an object, and keep camera movement bounded to the world.
- Consider ambient motion and sound, such as gently moving water, vegetation or leaves, without obscuring objects or distracting from gameplay. Respect pause and provide appropriate accessibility and motion controls when those features are designed.
- Develop incrementally: first validate one small zone with camera movement, zoom and object selection before expanding to a larger world. Preserve the existing playable experience unless an intentional replacement is approved.
- PixiJS is a possible rendering approach, not a current dependency or an approved migration. If chosen, keep rendering and per-frame updates separate from React UI state, use delta time for animation and dispose render resources correctly.
- Zone unlocking, saved progress, hints, visual style, world layout and progression rules are open design decisions. Confirm them before implementing; do not treat suggestions as existing functionality or approved specifications.
