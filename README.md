# App Graph Builder

A responsive ReactFlow canvas for composing and inspecting a small service graph. This was built for the Frontend Intern ReactFlow Canvas take-home assignment.

## Setup

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173/` or the local URL printed by Vite.

## Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm run typecheck
```

## What Is Included

- React + Vite + strict TypeScript.
- ReactFlow via `@xyflow/react` with draggable nodes, edges, pan, zoom, fit view, add node, and Delete/Backspace deletion.
- shadcn-style UI primitives built locally on Radix UI: buttons, inputs, tabs, slider, badge, sheet, separator, skeleton.
- TanStack Query for cached mock API calls: `GET /apps` and `GET /apps/:appId/graph`.
- Zustand for minimal UI state: selected app, selected node, mobile panel state, and active inspector tab.
- Responsive layout with top bar, left rail, dotted canvas, desktop right panel, and mobile slide-over drawer.
- Service node inspector with status pill, Config/Runtime tabs, editable name, description, status, and synced slider/numeric load controls.

## Key Decisions

- Mock APIs use in-memory data plus simulated latency in `src/mocks/api.ts`. This keeps the assignment self-contained without a backend or service worker setup.
- Server-like data lives in TanStack Query. Local UI selection and panel state live in Zustand.
- ReactFlow nodes and edges are lifted to `AppShell` so the canvas and inspector can share the selected node safely without prop drilling through unrelated components.
- Inspector edits patch the selected ReactFlow node `data`, so changes are immediately reflected on the canvas.
- The `API Error` button in the top bar toggles a forced mock graph failure to demonstrate error and retry states.

## Known Limitations

- Node edits are local to the current fetched graph state and are not persisted back into the mock data source.
- The build can report a chunk-size warning because ReactFlow and its dependencies are bundled into the main app chunk. For a larger production app, route-level code splitting would be a good next step.
- The mock API uses a simple Promise delay rather than MSW. This still satisfies the required mock endpoint behavior while keeping the project small.
