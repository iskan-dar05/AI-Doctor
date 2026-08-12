# Feature Spec: Landing Page

## Summary

Create the first landing page for IRIKA, a doctor AI web app experience that introduces the product, highlights trusted medical specialists, and encourages users to sign in or create an account.

## Goal

Provide a polished first-run experience that helps new users understand the value of IRIKA, see featured doctors, and begin authentication through Clerk with Google and email/password sign-up options.

## Scope

This feature covers the initial landing experience only. It does not include the full app flow beyond the landing page entry point.

## Primary User

- New visitors who want to explore the product
- Returning users who want to log in quickly
- Users who want to browse featured specialists before signing in

## Core Experience

### 1. Navbar

The landing page includes a top navigation bar with:
- Product name/logo: IRIKA
- Navigation links such as Doctors, Specialists, About, and Contact
- Authentication actions:
  - Sign In
  - Sign Up
- A user icon or avatar area for authenticated users

### 2. Hero Section

The hero section should feel modern, trustworthy, and healthcare-focused.

Include:
- A clear headline such as: "Meet your AI healthcare companion"
- Supporting text describing how IRIKA helps users connect with AI-guided medical support and specialist doctors
- Primary CTA buttons:
  - Get Started
  - Explore Doctors
- A visual area featuring a doctor/AI-themed illustration or image
- Optional supporting badges or trust indicators such as:
  - 24/7 availability
  - Verified specialists
  - Secure experience

### 3. Authentication Entry Points

The landing page should make sign-in and sign-up easy using Clerk.

Supported auth options:
- Google sign-in
- Email/password sign-up and sign-in

Authentication UI should be presented as:
- A visible Sign In button in the navbar
- A prominent Sign Up CTA in the hero section
- A user icon or profile entry point after sign-in

### 4. Featured Specialists Slider

A horizontal slider section should showcase featured doctors and specialists.

Each card should include:
- Doctor name
- Specialist field
- Short description
- Rating or trust score
- Availability status
- A call-to-action such as "Book consult" or "View profile"

The slider should feel interactive and polished, with:
- Horizontal scrolling or swipe behavior
- Smooth transitions
- Responsive card layout for mobile and desktop

### 5. Supporting Trust Section

A short supporting section should reinforce confidence in the platform.

Possible content:
- Trusted by thousands of users
- Verified specialists
- Secure and private consultations
- Fast and intuitive interface

## UI Requirements

- Use a modern, clean, and professional visual style
- Prioritize clarity and trustworthiness
- Make the experience responsive across mobile, tablet, and desktop
- Ensure the layout feels polished and premium
- Use accessible contrast and readable typography
- Keep the design aligned with a healthcare and AI product theme

## Interaction Requirements

- Navbar actions should be visually clear and easy to use
- Hero CTAs should stand out and guide users toward sign-up or exploration
- Slider cards should be easy to browse and feel engaging
- Authentication entry points should be prominent and intuitive

## Content Requirements

- The product should be presented as IRIKA
- The messaging should emphasize doctors, specialists, AI assistance, and approachable healthcare experience
- The content should feel warm, modern, and trustworthy

## Acceptance Criteria

- A landing page is created with a navbar, hero section, authentication entry points, and a featured specialists slider
- The page clearly introduces the IRIKA product and its value proposition
- The page includes a visual treatment suitable for a healthcare-focused AI product
- The featured specialists section presents multiple doctor cards in a slider experience
- The page is ready for frontend implementation using React, Vite, and Tailwind CSS v4
