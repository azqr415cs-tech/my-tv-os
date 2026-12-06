# Project memory

## Product intent & audience

- Smart TV OS launcher web app: landscape TV-style UI for browsing apps, live TV channels, and system settings via remote/D-pad navigation.
- Audience: users interacting with a TV interface (keyboard arrows = remote control; Enter = select; Esc = back).
- Key surfaces: status bar (live clock, date, weather), hero featured banner, favorite apps row (YouTube, Netflix, browser, Live TV, files, store), live channel previews row, All Apps screen with search + category filters, settings side panel (Wi-Fi with password modal, Bluetooth, brightness/volume/picture modes, storage/cleanup/update, kids PIN with numeric pad).

## Brand personality & voice

- Modern, polished, production-quality TV OS feel; not cookie-cutter.
- Bilingual English/Arabic with automatic RTL/LTR direction switching via a quick toggle in the status bar.

## Visual design & UX direction

- Dark mode with glassmorphism surfaces; blue glowing focus ring highlights the currently selected element.
- Landscape/TV-first layout; horizontal rows, sliding side panels (settings slides from the right).
- Focus-driven navigation pattern: visible focus state on every interactive element, spatial arrow-key movement, full keyboard operability.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind, lucide-react icons; `@/` path alias for imports (per `.bolt/prompt`).
- Arabic UI uses RTL layout applied automatically on language switch — translations and direction are wired into the whole interface, not per-component.
- Remote navigation implemented via a dedicated hook (previously caused a transient "missing file" build error that was resolved; builds cleanly now).
- Prefer in-repo solutions over adding UI/icon packages beyond the defaults.

## Open questions & assumptions

- Actual remote hardware mapping (vs. keyboard simulation) untested; assumed keyboard arrows/Enter/Esc suffice.
- Weather data source/currency of the status bar weather widget is assumed static or mocked.
- Whether app tiles (YouTube, Netflix, etc.) should deep-link to real services or remain visual stubs is unresolved.
- Storage/cleanup and PIN-lock features are UI-simulated; real system integration is out of scope.