# Progress Tracker

Update this file after every meaningful implementation change.

## Current Phase

- Authentication flow implementation

## Current Goal

- Implement Clerk-based authentication flows for the IRIKA frontend, including public landing and auth routes, protected profile access, and a Clerk user menu in the navbar.
- Complete the React Router DOM migration and move route-level screens into separate page files.
- Implement the doctors listing and doctor detail experience with Axios-based fetching and mock fallback data.

## Completed

- Set up the Vite + React frontend with Tailwind CSS v4.
- Added a basic project overview context file for IRIKA.
- Installed and configured the light-theme UI primitive setup for the frontend.
- Added reusable components for Button, Card, Dialog, Input, Tabs, Textarea, and ScrollArea.
- Created a shared `cn()` helper for Tailwind class merging.
- Implemented a polished landing page with a navbar, hero section, auth entry points, a featured specialist slider, trust section, and footer.
- Wrapped the app with ClerkProvider using the existing publishable environment variable.
- Added dedicated sign-in and sign-up pages with a minimal light-themed two-panel layout.
- Added route protection for the profile page and public access for the landing page plus auth pages.
- Added a Clerk UserButton to the navbar for signed-in users.
- Updated the doctor card consultation action to redirect unauthenticated users to the sign-in page and signed-in users to the profile page.
- Migrated the app to React Router DOM with centralized route definitions for `/`, `/sign-in`, `/sign-up`, and `/profile`.
- Split the landing, auth, and profile experiences into dedicated page components under `src/pages/`.
- Added a protected route wrapper to guard authenticated access to the profile experience.
- Implemented a doctors listing page with responsive doctor cards and navigation to doctor detail routes.
- Added a doctor detail page that uses the doctor ID route and renders professional profile information, including rating, specialty, availability, and care focus.
- Added a shared doctors data helper that uses Axios for backend requests and mock data as a fallback when the request fails.
- Implemented a protected doctor chat route at `/doctors/:id/chat` with doctor lookup, patient history, doctor context, ChatGPT-style message history, and a persistent composer.
- Updated doctor card and doctor detail consultation actions to open the selected doctor's chat page.
- Verified the frontend source files are free of editor-reported errors.

## In Progress

- None.

## Next Up

- Continue refining the authentication experience if additional Clerk flows are requested.
- Refine the doctors UI further with richer filters, search, or a fuller profile experience if needed.
- Connect the doctor chat page to a real consultation backend when the API is ready.

## Open Questions

- None at the moment.

## Architecture Decisions

- Keep the frontend context separated from the implementation files for easier spec-driven development.
- Use a simple reusable component structure for the landing page and auth screens to support future expansion.

## Session Notes

- The project now has a clean frontend foundation with reusable UI primitives and a working Clerk-based authentication flow.
- The routing layer has been refactored to use React Router DOM and now follows a modular page-based structure.
- The landing page, auth experience, profile experience, doctors listing, and doctor detail views are implemented as separate route-level components.
- The doctors experience now supports Axios-backed data loading with mock fallback behavior for offline or failed requests.
- The doctor chat experience now uses the route doctor ID, mock patient history, and local message state to support the first consultation workflow.
