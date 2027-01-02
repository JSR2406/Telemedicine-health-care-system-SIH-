# Gramin Swasthya Connect — fictional reviewer preview

A local, single-page SIH concept exercise, not healthcare, diagnosis, triage, real appointment booking or telemedicine. The active entry point `src/main.tsx` imports only `ReviewerApp`, a finite local-state model and CSS. No personal data fields, free text, provider calls, camera/microphone, communications, telemetry, persistence, clinical information or real doctors. Production HTML uses a restrictive CSP with no data connections. Local browser reload clears the exercise.

Choose a fictional station, fixed sample slot and audio/video interface mockup; create a draft, mark UI reviewed, remove or reset. Only finite fixture values accepted, no duplicate active station-slot selections, history bounded at 12. Status does not signify a real appointment, clinical assessment or consent.

The older detailed screens and API integration sources remain as unmounted historical design artifacts; App.tsx retains only legacy type declarations and forwards its default export to the fictional reviewer; not part of the built active entry. Do not use those as an alternate health intake route. No backend/service, identity, actual clinical safety, appointment inventory, persistence, device access, data security/compliance, accessibility certification, load handling or provider integration is proven. Before any production health feature, qualified clinical and privacy reviews, verified service ownership, authenticated tenant-scoped storage, consent, audit and security/load validation are required.

Run `npm ci --ignore-scripts`, `npm test`, `npm run build`, then `npm run test:bundle`. Use `npm run preview` locally to inspect built static HTML. No external provider or patient data was used.

## January 2, 2027 implementation and verification handoff

- The user-facing flow is deterministic (finite local reducer), not an agent or diagnostic model. Keep the reviewer-only entry point and CSP boundary intact; no LLM, retrieval, MCP, A2A, identity or appointment provider is necessary for this scope.
- The previous draft #1 had no exact-head hosted Actions run. `.github/workflows/reviewer.yml` now runs the same locked install, five reducer cases, Vite build, compiled bundle inspection and npm advisory check on pull requests without secrets, providers, devices or patient data. Its first exact-head result must be checked; prior local passes do not establish CI or deployment.
- To demonstrate: choose the fixed fictional station, slot and interface mockup, create a local draft, review it, remove/reset, and show that arbitrary or duplicate values are rejected. Status is never a real booking or clinical consent. Browser hydration, comprehensive accessibility and verified clinical/privacy architecture remain outside the current test scope.
