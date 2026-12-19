# Mini Super Brain V17

Interactive 42-month Cognitive Operating System (COS) manual, live H-Lab drill studio, 5-Palace builder, Tiny Brain Scorecard, Logbook, and 8-station Forge Tower v2.1 decision engine. Includes both Standard Manual and Fool Mode (plain English) reading voices, three visual themes (Cyber Blue, Ninja Black, Gilded Ronin), offline PWA support, and Capacitor Android packaging.

## Scripts

- `npm run dev` — Start the Vite development server on port `3000`.
- `npm run build` — Build the production web bundle and PWA assets into `dist/`.
- `npm run lint` — Run strict TypeScript typechecking (`tsc --noEmit`).
- `npm test` — Run lightweight unit tests with Vitest.
- `npm run cap:sync` — Build `dist/` and sync web assets into the Capacitor Android project.
- `npm run apk:debug` — Build, sync, and assemble a debug Android APK.

## Backup & Restore

All progress is stored locally in your browser/device (`localStorage`):

- Primary state: `msb_v17_cos_state_v1`
- Chapter scroll positions: `msb_v17_scroll_positions_v1`
- Selected theme: `msb_v17_theme`

To back up or move your data to another device:

1. Open the **Scorecard / Logbook** tab and use **Export Backup JSON** (downloads a timestamped JSON file) or **Copy Backup JSON**.
2. On the destination device, use **Import Backup JSON** and select/paste your backup file. Exported backups include your chapter scroll positions and preserve intentionally cleared lists (such as an empty Pattern Library).
