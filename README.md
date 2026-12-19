# Rural Telemedicine · Workflow Prototype

React/Vite interface prototype derived from the original [Telemedicine App Workflow Figma design](https://www.figma.com/design/vUBIHujc6amOgOxpOFafo5/Telemedicine-App-Workflow). It explores navigation and healthcare service journeys; it is not a validated clinical or telemedicine service.

`TypeScript` · `React` · `Vite` · `Radix UI`

## Engineering map

| Path | Responsibility |
| --- | --- |
| [`src/App.tsx`](src/App.tsx) | Application composition |
| [`src/components`](src/components) | Workflow components |
| [`src/services`](src/services) | Service integration modules |
| [`src/hooks`](src/hooks) | Reusable state/behavior |
| [`src/Attributions.md`](src/Attributions.md) | Original design and asset acknowledgements |

## Local development

Install Node.js and npm, then from the repository root:

```bash
npm install
npm run dev
```

Open the local address printed by the development server. Verify the production bundle with `npm run build`.

Use the prototype with sample information, never patient records.

## Contributing

Review the implementation before proposing changes. Keep changes scoped to the UI, state management, or build configuration, include a reproducible example or validation step, and submit a pull request against the default branch. Never commit credentials or real user data.
