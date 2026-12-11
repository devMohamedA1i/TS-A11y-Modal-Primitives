# ts-a11y-modal-primitives

Accessible dialog, drawer, and popover primitives with focus trapping, scroll lock, Escape handling, and backdrop dismissal.

Built in TypeScript for React and local-first web applications—lightweight, strictly typed, and verified with Vitest.

## Problem

Hand-rolled modals often strand keyboard users and leave the page scrollable behind overlays. These primitives centralise focus trapping and dismissal behaviour.

## Quickstart

1. Install:

```bash
npm install
```

2. Render a dialog:

```tsx
import { Dialog } from 'ts-a11y-modal-primitives';

<Dialog open={open} onClose={() => setOpen(false)} label="Settings">
  <button>Save</button>
</Dialog>
```

3. Run checks:

```bash
npm run lint && npm test && npm run build
```

## Architecture

`useModalBehavior` locks body scroll, focuses the first element, traps Tab within focusable descendants, closes on Escape, and restores focus to the previously focused element. `Dialog` and `Drawer` render through a portal; `Popover` is non-modal but still closes on Escape.

## Usage

```tsx
<Drawer open={open} onClose={close} side="right" label="Filters">...</Drawer>
<Popover open={open} onClose={close} label="Options">...</Popover>
```

Exports are `Dialog`, `Drawer`, `Popover`, `trapTab`, `collectFocusable`, `lockScroll`, `isEscapeKey`, and `shouldCloseOnBackdropClick`.

## License

Apache-2.0. See [LICENSE](LICENSE).
