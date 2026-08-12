# Feature Spec: React Router DOM Migration and Modular Page Structure

## Summary

Refactor the frontend navigation model from manual pathname-based switching to React Router DOM and split the current screen logic into dedicated page files and route-level components.

## Goal

Make the IRIKA frontend easier to extend by introducing:
- a central router configuration
- route-based screen rendering
- separate page files for landing, auth, and profile experiences
- shared layout and route guard components

## Scope

This change covers the frontend structure and navigation architecture only. It does not introduce new product behavior beyond the routing and file organization improvements.

## Proposed Routing Model

### Routes

- `/` — landing page
- `/sign-in` — sign-in experience
- `/sign-up` — sign-up experience
- `/profile` — protected profile experience

### Route Strategy

- Use `BrowserRouter` or `createBrowserRouter` with `Routes` and `Route` definitions.
- Keep route definitions centralized in a dedicated router file.
- Use a protected route wrapper for authenticated screens such as the profile page.
- Keep public routes accessible without auth and redirect signed-in users away from auth pages when appropriate.

## File Structure Proposal

Introduce a more modular structure under the frontend source tree:

- `src/pages/` — route-level screens such as `LandingPage`, `SignInPage`, `SignUpPage`, and `ProfilePage`
- `src/routes/` — route definitions, route guards, and app-level router setup
- `src/layouts/` — shared shell components such as a main app layout or auth layout
- `src/components/` — reusable UI blocks that are shared across pages
- `src/lib/` — shared helpers and client utilities

## Navigation Rules

- Replace manual `window.history.pushState()` navigation with React Router DOM navigation helpers.
- Move route-specific UI and logic into dedicated page files rather than keeping everything in `App.jsx`.
- Keep redirect and auth protection logic in route wrappers or guards instead of scattering it across multiple page components.
- Preserve the existing user experience while making the app easier to scale.

## Implementation Notes

- Keep the current Clerk-based authentication flow intact.
- Preserve current page content and behavior while changing the navigation mechanism.
- Keep the implementation incremental: route setup first, then page extraction, then cleanup.

## Acceptance Criteria

- The app uses React Router DOM for page navigation.
- Route definitions are centralized and easy to review.
- Landing, sign-in, sign-up, and profile views live in separate page files.
- The main app shell is no longer responsible for all routing and screen switching logic.
- The frontend remains buildable and behaves consistently after the refactor.
