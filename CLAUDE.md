# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start Vite dev server
- `npm run build` — type-check (`tsc -b`) then production build
- `npm run lint` — run ESLint over the repo
- `npm run preview` — preview the production build
- `npm test` — run Vitest (watch mode by default)
- `npm run test:ui` — Vitest with the interactive UI
- `npm run test:coverage` — Vitest with coverage report

Run a single test file: `npx vitest run src/components/TaskList/TaskList.test.tsx`
Run tests matching a name: `npx vitest run -t "renders empty state"`

Vitest is configured in [vite.config.ts](vite.config.ts): `environment: 'happy-dom'`, globals enabled, setup file at [src/test.setup.ts](src/test.setup.ts).

## Architecture

This is a React + TypeScript + Vite app, but the repo currently contains **two parallel, unconnected implementations of a todo app** — know which one you're editing:

1. **The "Task" architecture** (`src/context`, `src/types`, `src/components/{AddTaskForm,EditTaskForm,TaskList,TaskItem,EmptyState}`) — a fully-typed implementation built around `TaskContext`/`useTask()` ([src/context/TaskContext.tsx](src/context/TaskContext.tsx)), which owns all task CRUD operations and persists to `localStorage` (key `"tasks"`) via two `useEffect` hooks (load on mount, save on change). `App.tsx` defines a `TaskContainer` component that wires this all together with modals for add/edit/delete-confirm, but **`TaskContainer` is currently commented out** in `App.tsx`'s render — this stack is not the one currently rendered.
2. **The "Todo" prototype** (`src/todo/Todo.jsx`, `src/todo/useFetch.js`) — a plain-JS component that fetches from `https://jsonplaceholder.typicode.com/todos`, filters with `useTransition`/`useMemo`, and renders results with `react-virtualized`'s `List`/`AutoSizer`. This is what `App.tsx` currently renders.

`src/components/QueryPrep/` (`QueryExample`, `MutationExample`, `InfiniteScroll`) contains standalone `@tanstack/react-query` examples/scratch work, also commented out in `App.tsx`. `src/hooks/useCustomHooks.ts` and `src/components/customhooks/useDebounce.jsx` hold reusable hooks (`useConfirmation`, `useDebounce`, `useLocalStorage`) written for the Task architecture but not yet wired into it (`TaskContext` implements persistence and debouncing inline rather than using these).

When making changes, check which of these `App.tsx` actually renders before assuming a component is live.

### Task domain model

Types live in [src/types/Task.ts](src/types/Task.ts): `Task`, `NewTask` (create payload), `UpdateTaskPayload` (partial update payload). All task mutation goes through `TaskContext`'s `addTask`/`updateTask`/`deleteTask`/`toggleComplete`, each wrapped in try/catch that sets a context-level `error` string on failure.

### Component/test convention

Each component lives in its own folder under `src/components/<Name>/` with a co-located `.css` and `.test.tsx` (React Testing Library + Vitest). Follow this layout for new components.

### Spec source

[todo_app_features.md](todo_app_features.md) is a generated feature-story spec (UI element IDs/selectors, component props, acceptance criteria) for the full Task-based todo app — the "Task architecture" above was built against it. Consult it for expected element IDs (e.g. `task-list-container`, `add-task-form`, `edit-task-{taskId}`) and accessibility requirements when implementing or reviewing task-management UI.

There are also repo-specific agent definitions in `.github/agents/` (`reactjs-application-development.agent.md`, `reactjs_ui_user_story_generator.agent.md`) describing how feature stories and app scaffolding were expected to be generated for this project.
