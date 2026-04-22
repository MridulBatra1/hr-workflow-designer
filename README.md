# HR Workflow Designer

A visual, drag-and-drop HR workflow builder built with **React**, **TypeScript**, and **React Flow**.

This prototype was built as part of the Tredence Analytics Full Stack Engineering Intern case study.

---

## Live Preview

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

---

## What It Does

HR admins can visually design internal workflows — **onboarding, leave approval, document verification** — without writing any code.

| Feature | Description |
|---|---|
| **Drag and Drop Canvas** | Five node types dragged from a sidebar onto a React Flow canvas |
| **Custom Node Forms** | Each node type has a configurable property panel that appears on click |
| **Mock API Layer** | GET /automations returns available actions; POST /simulate runs the graph |
| **Workflow Sandbox** | Validates graph structure and simulates step-by-step execution with a timeline |
| **Export / Import** | Workflow graph serialized to / from JSON |

---

## Tech Stack

- **Vite + React + TypeScript** — fast dev server, strict typing end-to-end
- **React Flow** — canvas, custom nodes, edge management, minimap, controls
- **Vanilla CSS with CSS custom properties** — design token-based dark theme, no Tailwind dependency
- **uuid** — stable node IDs

---

## Project Structure

```
src/
+-- api/                  # Mock API layer (GET /automations, POST /simulate)
|   +-- automations.ts    # Returns mock automation action list
|   +-- simulate.ts       # BFS graph traversal, step-by-step execution trace
|   +-- index.ts          # Barrel export
|
+-- components/
|   +-- Canvas/           # WorkflowCanvas, React Flow wrapper + drag-drop handler
|   +-- NodeForms/        # FormPanel + per-node-type form components
|   +-- Nodes/            # Custom React Flow node components (5 types)
|   +-- Sandbox/          # SandboxPanel, validate, simulate, export
|   +-- Sidebar/          # NodePalette, draggable node chips
|   +-- shared/           # KeyValueEditor (reusable metadata/custom-field editor)
|
+-- context/
|   +-- WorkflowContext.tsx   # React context wrapping useWorkflow hook
|
+-- hooks/
|   +-- useWorkflow.ts        # Core state: nodes, edges, selection, CRUD ops
|   +-- useAutomations.ts     # Fetches mock automation actions on mount
|
+-- types/
|   +-- workflow.ts           # All node data interfaces + SerializedWorkflow
|   +-- api.ts                # AutomationAction, SimulationResult, SimulationStep
|
+-- utils/
    +-- constants.ts          # Labels, colors, icons, default data factory
    +-- validation.ts         # Graph structural checks (DFS cycle detection)
    +-- serialization.ts      # Serialize/deserialize + JSON download helper
```

---

## Node Types

| Node | Icon | Fields |
|---|---|---|
| **Start** | Play | Title, optional metadata key-values |
| **Task** | Clipboard | Title (required), description, assignee, due date, custom fields |
| **Approval** | Checkmark | Title, approver role, auto-approve threshold |
| **Automated Step** | Gear | Title, action (fetched from API), dynamic action params |
| **End** | Stop | End message, show-summary toggle |

---

## Mock API

Implemented as local TypeScript modules. No running server needed.

### GET /automations

```json
[
  { "id": "send_email",      "label": "Send Email",          "params": ["to", "subject"] },
  { "id": "generate_doc",    "label": "Generate Document",   "params": ["template", "recipient"] },
  { "id": "send_slack",      "label": "Send Slack Message",  "params": ["channel", "message"] },
  { "id": "update_hris",     "label": "Update HRIS Record",  "params": ["employeeId", "field", "value"] },
  { "id": "create_ticket",   "label": "Create Jira Ticket",  "params": ["project", "summary"] },
  { "id": "schedule_meeting","label": "Schedule Meeting",    "params": ["attendees", "duration"] }
]
```

### POST /simulate

Accepts the serialized workflow JSON, runs a BFS traversal from the Start node, and returns a step-by-step execution trace with status and timing for each node.

---

## Validation Rules

The sandbox checks:
- At least one Start node and one End node exist
- Only one Start node is present
- Start node has no incoming edges; End node has no outgoing edges
- No disconnected nodes
- No cycles (DFS-based detection)

---

## Architecture Decisions

**Why context plus a single hook instead of Redux/Zustand?**
The workflow state is co-located. Nodes and edges live in one place, changes flow down through props or context. Zustand would be the right next step if the app grows to multi-canvas or undo-redo history.

**Why local mocks instead of JSON Server / MSW?**
Zero external server processes means the app works offline and in any CI environment with just `npm run dev`. The API interface is already abstracted behind a stable function boundary, so swapping in a real HTTP client is a one-line change per function.

**Why Vanilla CSS with custom properties?**
Design tokens defined in `:root` give us the same benefit as a CSS-in-JS theme without any runtime overhead. Every component uses `var(--accent)` and so on, so switching to light mode is a single selector override.

**Extensibility**
Adding a new node type requires:
1. A new interface in `types/workflow.ts`
2. A new case in `constants.ts` (getDefaultNodeData)
3. A new node component in `components/Nodes/`
4. A new form in `components/NodeForms/`
5. One line in `nodeTypes.ts` and one conditional in `FormPanel.tsx`

---

## Bonus Features Implemented

- Export workflow as JSON (toolbar button)
- Import workflow from JSON (file picker)
- Mini-map (React Flow built-in, styled to match dark theme)
- Zoom controls
- Validation errors shown in the Sandbox panel with node IDs
- Delete key removes selected node/edge

---

## What I Would Add With More Time

- **Undo / Redo** using a command-pattern history stack
- **Auto-layout** using dagre or elkjs to automatically arrange nodes
- **Node version history** to diff node data changes over time
- **Workflow templates** with pre-built flows selectable from a menu
- **Validation errors shown on nodes** as a red badge on the node card itself
- **Live collaboration** using Yjs and WebSocket for multi-user editing

---

*Built for the Tredence Analytics Full Stack Engineering Internship case study, April 2026.*
