# Feature Spec: Authentication Flow

## Summary

Implement Clerk-based authentication for the IRIKA frontend with a minimal, professional, light-theme experience. The authentication experience should feel clean, modern, and focused on usability without adding heavy visuals or unnecessary layout complexity.

## Goal

Provide a polished authentication experience for sign-in, sign-up, redirects, route protection, and user account access using Clerk, while keeping the design aligned with the existing light UI system.

## Current Status

- Clerk is already installed and connected to the frontend project.
- Authentication UI should be wired into the React app using Clerk components and route-aware flows.

## Scope

This feature covers:
- Clerk provider setup at the application root
- Sign-in and sign-up pages
- Redirect behavior after authentication
- Route protection for authenticated views
- User menu and account control UI
- Light-theme Clerk styling using the app's CSS variables

## Core Requirements

### 1. App-wide Clerk Setup

Wrap the app root in ClerkProvider and apply a light Clerk theme.

Implementation requirements:
- Wrap the root application layout with ClerkProvider.
- Use the Clerk light theme.
- Override Clerk component styling with the application's CSS variables from the UI context.
- Keep the authentication experience consistent with the existing light visual system.

### 2. Sign-in and Sign-up Pages

Create dedicated authentication pages for sign-in and sign-up with a minimal two-panel layout.

Layout requirements:
- Left panel: compact brand area with logo, short tagline, and a brief feature list
- Right panel: centered Clerk form area
- On smaller screens, show the form area only with no heavy stacked hero treatment
- Avoid gradients, oversized hero sections, feature cards, and large promotional blocks
- Keep the design minimal, professional, and calm

Visual requirements:
- Light background only
- Clean spacing and restrained typography
- No dark-mode styling surprises
- No oversized illustrations or large marketing banners

### 3. Redirects and Routing

After sign-in or sign-up, redirect users to the appropriate post-auth page.

Expected behavior:
- Signed-in users should be redirected to the main app experience or dashboard area
- Guests should be sent to sign-in/sign-up when protected routes are accessed
- Redirect behavior should be predictable and consistent

### 4. Route Protection

Protect authenticated routes so guests cannot access restricted content.

Requirements:
- Guard protected routes in the frontend app
- Redirect unauthenticated users to the sign-in page
- Maintain a smooth and simple experience for authenticated users

### 5. User Menu

Provide a lightweight user account experience.

Requirements:
- Show a user menu or profile trigger for signed-in users
- Include account-related controls such as profile access and sign-out
- Keep the menu visually aligned with the light theme

### 6. Clerk UI Styling

Use Clerk's light UI appearance and override its visual tokens using the app's CSS variables.

Requirements:
- Keep Clerk styling subtle and consistent with the IRIKA interface
- Avoid heavy or dark Clerk visuals
- Match the app's current color system and spacing approach

## UI Direction

- Use a light, calm, and professional appearance
- Keep the layout minimal and structured
- Avoid oversized hero sections, gradients, feature cards, and bulky marketing layouts
- Prefer a two-panel authentication shell with a concise left-side summary and a focused right-side form
- Ensure the experience remains simple on mobile screens

## Implementation Notes

- Wrap the root layout with ClerkProvider using the existing Clerk publishable env var.
- Use Clerk's light theme and keep its default user menu/profile flows intact.
- Do not rebuild or heavily customize Clerk internals; only apply subtle styling via the app's CSS variables where needed.
- The landing page remains public and accessible without authentication.
- The doctor card "Book consult" action should redirect unauthenticated users to the sign-in page.
- There is no dashboard route; the authenticated destination should be the profile page.
- Add a Clerk UserButton to the navbar after sign-in success.
- Protect all routes except the landing page, sign-in page, and sign-up page.
- Auth pages should use the app's CSS variables and avoid hardcoded colors.
- Keep the existing light visual system and current frontend structure intact.
