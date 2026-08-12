# Feature Spec: Doctor Profile Detail Page

## Summary

Create a dedicated doctor profile page for the IRIKA frontend that presents a single doctor in a polished, professional layout. This page should support the doctor detail experience introduced by the doctors listing feature and provide richer profile information for a selected doctor.

## Goal

Provide a clear and trustworthy doctor profile experience that highlights the doctor’s professional identity, specialty, and profile summary in a calm healthcare-focused interface.

## Scope

This feature covers:
- a doctor profile detail page
- display of doctor identity information such as name, professional title, specialty, and rating
- supporting profile content such as biography, focus areas, experience, and availability
- route-based access using a doctor ID
- reuse of the same design language and architecture as the doctors listing experience

This feature does not cover booking, appointment scheduling, payment, or chat functionality.

## Functional Requirements

### 1. Doctor Profile Layout

Create a dedicated page that displays a single doctor’s profile in a structured layout.

The page should include:
- doctor name
- professional title or role
- specialty or area of practice
- rating or trust indicator
- short biography or professional summary
- availability or current status
- supporting details such as experience, focus areas, or location

### 2. Route-Based Access

The doctor profile should be reachable from the doctors listing experience through a route that uses the doctor ID.

Example route pattern:
- `/doctors/:id`

### 3. Data Source

Doctor profile data should be requested through the same Axios-based frontend data layer used for the doctors listing feature.

Implementation expectations:
- keep data fetching logic separated from the UI
- support the same mock fallback behavior when the backend request fails
- keep the profile page ready for backend integration without coupling it tightly to a specific API schema

### 4. Content Structure

The profile page should present the doctor in a way that feels clear and trustworthy.

Recommended content sections:
- profile header with doctor name, role, specialty, and rating
- summary block with short biography
- supporting details section with availability, experience, focus, and location
- optional action area such as a primary button for consultation or return navigation

### 5. Loading and Empty States

The profile page should handle:
- loading state while the doctor profile is being fetched
- empty state when no valid doctor profile is found
- fallback behavior if the requested doctor is unavailable

## UI Requirements

The doctor profile page should follow the existing IRIKA design language and visual system.

### Design Guidance

- Use the same light, calm, healthcare-focused styling as the doctors listing experience.
- Keep content structured, readable, and trustworthy.
- Use soft surfaces, subtle borders, and accessible typography.
- Highlight the doctor’s identity with clear hierarchy and restrained visual emphasis.
- Keep spacing and component usage consistent with the current frontend standards.

### Visual Expectations

- The header should feel professional and clear.
- The layout should feel polished and calm rather than overly promotional.
- The page should feel like a focused medical professional profile rather than a generic card detail view.
- Use the same UI patterns introduced in the landing, auth, and doctors pages for consistency.

## Architecture and Implementation Expectations

Before implementing, review and follow the relevant context documents:
- `context/progress-tracker.md`
- `context/code-standards.md`
- `context/ui-context.md`
- `context/architecture.md`
- `context/feature-specs/05-routing-structure.md`
- `context/feature-specs/06-doctors.md`

### Implementation Notes

- Keep the feature aligned with the current React Router DOM structure.
- Place the doctor profile page in the dedicated page folder under `src/pages/`.
- Reuse the shared doctor data helper introduced for the doctors listing feature.
- Prefer reusable UI composition and simple layout sections rather than ad hoc markup.
- Preserve the current medical assistant tone and avoid unsupported claims.

## Acceptance Criteria

- A doctor profile page exists for a single doctor.
- The page displays the doctor’s name, professional role, specialty, rating, and supporting profile details.
- The page is reachable through the doctor detail route using the doctor ID.
- The page uses the same Axios-backed data approach and mock fallback behavior as the doctors listing experience.
- The implementation follows the IRIKA design language and shared frontend standards.
