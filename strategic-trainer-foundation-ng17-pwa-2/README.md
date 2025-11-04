# Strategic Trainer — Foundation (Angular 17 PWA)
- Angular 17 + Standalone
- **PWA enabled** via Service Worker
- Angular Material (prebuilt theme)
- Signals for state
- localForage (IndexedDB) persistence

## Run
```bash
npm install
npm run start
```

## Build & Serve Production
```bash
npm run build:prod
npm run serve:prod
```

## Copilot Master Prompt
You are the Angular code generator for this repo.
Rules:
- Angular 17 standalone components only.
- Use Angular Material (MatFormField, MatInput, MatButton, MatSnackBar).
- Persist via localForage helpers in src/app/core/storage/localforage.ts (kvGet/kvSet).
- Place new pages at src/app/pages/{feature}/{feature}.page.ts.
- Use Signals; call kvSet() on state changes.
- Keep PWA enabled; do not add Capacitor/Ionic.
Reply "ACK" if understood.
