# Code Standards

## General

- [Principle — e.g. Keep modules small and single-purpose]
- [Principle — e.g. Fix root causes, do not layer workarounds]
- [Principle — e.g. Do not mix unrelated concerns in one
  component or route]

## TypeScript

- [Rule — e.g. Strict mode is required throughout the project]
- [Rule — e.g. Avoid any — use explicit interfaces or narrowly
  scoped types]
- [Rule — e.g. Validate unknown external input at system
  boundaries before trusting it]

## React

- Keep components focused on one responsibility.
- Use hooks for reusable stateful logic instead of duplicating behavior across
  components.
- Keep API calls in shared service functions or hooks, not scattered directly
  through UI components.
- Use React Router DOM for page navigation and keep route configuration separate from page UI implementation.
- Prefer page components in dedicated files over large monolithic screen components in `App.jsx`.

## Styling

- [Rule — e.g. Use CSS custom property tokens — no
  hardcoded hex values]
- [Rule — e.g. Follow the border radius scale defined
  in ui-context.md]

## API Requests

- Use a shared Axios instance for all backend requests.
- Use Clerk for authentication and session state.
- Attach Clerk-issued auth tokens to Axios requests when the backend requires
  authenticated calls.
- Let Clerk handle sign-in, sign-out, session expiration, and token refresh
  behavior.
- Keep request and response shapes predictable, and handle API errors in one
  shared place before showing user-facing messages.



## File Organization

- `[folder]/` — [What belongs here]
- `[folder]/` — [What belongs here]
- `[folder]/` — [What belongs here]
- `[folder]/` — [What belongs here]s
