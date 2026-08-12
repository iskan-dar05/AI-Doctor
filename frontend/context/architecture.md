# Architecture Context

## Stack

| Layer             | Technology                  | Role |
| ----------------- | --------------------------- | ---- |
| Frontend          | React + TypeScript          | Builds the IRIKA web app interface, routes, screens, and client interactions. |
| Build Tool        | Vite                        | Runs the local frontend dev server and production build pipeline. |
| Styling           | Tailwind CSS v4             | Owns responsive healthcare-focused layouts, spacing, typography, and visual polish. |
| UI Primitives     | shadcn/ui                   | Provides reusable accessible UI primitives in `components/ui/`. |
| Icons             | lucide-react                | Provides consistent stroke icons for actions, navigation, and statuses. |
| Auth UI           | Clerk                       | Provides frontend sign-in, sign-up, session display, and user controls when added. |

## System Boundaries

- `frontend/src` — Owns React components, app screens, client-side interactions, and frontend styling.
- `frontend/public` — Owns static assets served directly by the frontend app.
- `frontend/components/ui` — Owns generated shadcn/ui primitives. Do not manually edit generated files after installation.
- `frontend/lib` — Owns shared frontend utilities such as `cn()` and typed client helpers.
- `frontend/context` — Owns shared product context, feature specs, architecture guidance, and project documentation.

This architecture file describes the frontend ownership model and how the UI layer is organized.

## Frontend Responsibilities

- Render the IRIKA product experience across desktop and mobile.
- Provide authentication entry points and signed-in user UI when Clerk is configured.
- Display doctor specialty lists, doctor cards, doctor profile views, consultation chat UI, conversation history UI, profile, and settings screens.
- Manage local UI state such as open dialogs, active tabs, selected doctor, draft messages, loading states, and optimistic view state.
- Keep all medical guidance presented as assistant-generated information, not verified diagnosis or emergency care.
- Use React Router DOM for app navigation so routes remain centralized, maintainable, and easy to extend.
- Organize route-level screens into dedicated page files and shared route wrappers instead of keeping all view logic in a single entry component.

## Data and State

- Use TypeScript types in the frontend to represent doctor profiles, specialties, chat messages, session state, and UI responses.
- Keep local UI state simple and only introduce shared client state when multiple unrelated screens need it.
- Keep data fetching logic isolated behind frontend client helpers rather than embedding it directly in components.

## Auth Boundary

- The frontend may render Clerk components and read client-side session state.
- The frontend must not contain server secrets or private credentials.
- Protected UI should be gated by frontend auth state when available.

## External Integration Boundary

- API calls should be isolated behind frontend client functions instead of embedded directly throughout UI components.
- UI components handle loading, empty, error, and success states for external data.

## Invariants

1. The frontend owns the user experience, UI state, and presentation layers.
2. The frontend must not include private credentials, server secrets, or database credentials.
3. Generated `components/ui/*` files should not be modified manually after shadcn installation.
4. Medical AI responses must be presented as assistant guidance, not verified diagnosis or emergency care.
