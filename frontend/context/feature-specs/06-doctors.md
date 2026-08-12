# Feature Spec: Doctors Listing and Doctor Detail Entry

## Summary

Create a doctors experience for the IRIKA frontend where patients can browse available doctors using responsive cards. Each doctor card should show key professional information and include a button that routes the user to a doctor detail page by doctor ID.

## Goal

Provide a polished doctors listing experience that is ready for future backend integration while staying consistent with the existing IRIKA design language and frontend architecture.

## Scope

This feature covers:
- a doctors listing page
- doctor cards with professional information
- a doctor detail route that uses the doctor ID
- data fetching from the backend using Axios
- mock fallback data when the network request is unavailable or fails

This feature does not cover full booking flow, backend schema changes, or real appointment logic.

## Functional Requirements

### 1. Doctors Listing Page

Create a page that displays a list of doctors in a responsive card layout.

Each doctor card should include:
- doctor name
- professional title or specialty
- short professional description
- availability or status label
- a button to view the doctor profile by ID

### 2. Doctor Detail Route

When the user clicks the action button on a doctor card, the app should navigate to a doctor detail route using the doctor ID.

Example route pattern:
- `/doctors`
- `/doctors/:id`

### 3. Data Source

Doctor data should be fetched from the backend using Axios.

Implementation expectations:
- Use a shared Axios client or dedicated frontend service layer.
- Keep the data-fetching logic separate from UI components.
- Support a graceful fallback when the backend request fails.

### 4. Mock Data Fallback

When network access is disabled or the request fails, the app should use mock doctor data so the UI can still render a useful experience.

The mock data should include:
- doctor id
- name
- specialty or profession
- short bio/description
- status or availability
- image placeholder or avatar placeholder

### 5. Loading and Error States

The doctors experience should handle:
- loading state while doctors are being fetched
- empty state when no doctors are returned
- error state when the request fails and mock data is used

## UI Requirements

The doctors experience must follow the existing IRIKA UI direction and design conventions.

### Design Guidance

- Use the existing light, calm, healthcare-focused style.
- Keep the interface clean, modern, and trustworthy.
- Use soft surfaces, subtle borders, and accessible contrast.
- Use the established IRIKA accent color for primary actions.
- Keep card spacing and typography consistent with the current frontend system.

### Visual Expectations

- Doctor cards should feel polished and structured.
- Each card should have a clear hierarchy for name, specialty, description, and action button.
- The detail page should feel like a focused professional profile rather than a generic content page.
- Use the same design language as the landing and auth pages for consistency.

## Architecture and Implementation Expectations

Before implementing, review and follow the relevant context documents:
- `context/progress-tracker.md`
- `context/code-standards.md`
- `context/ui-context.md`
- `context/architecture.md`
- `context/feature-specs/05-routing-structure.md`

### Implementation Notes

- Keep the feature aligned with the current React Router DOM structure.
- Place route-level doctors views in dedicated page files under `src/pages/`.
- Keep data fetching in a shared frontend service or helper module.
- Prefer reusable UI composition over one-off inline layout logic.
- Preserve the current medical assistant tone and avoid making unsupported medical claims.

## Acceptance Criteria

- A doctors listing page exists and displays doctors in cards.
- Each card includes professional information and a button to navigate to a doctor detail page.
- The app uses Axios for backend requests.
- The app supports mock data when the network is unavailable or the request fails.
- The implementation follows the IRIKA design language and the shared frontend standards.
- The experience is structured in a way that fits the current modular React architecture.
