(# Profile — Feature Spec)

Purpose
-------

This document defines the Profile feature: a user-facing profile view that fetches the current user's data from the backend using the shared `api` client (`src/lib/axios.ts`) and displays it using the project's UI conventions described in `ui-context.md`.

Goals
-----

- Fetch the current authenticated user's profile when the profile route or component loads.
- Display the user's avatar, name, email, and short bio in a clean, accessible card that follows `ui-context.md` styling: light theme, `--bg-surface`, `--text-primary`, `rounded-lg` cards, and shadcn primitives.
- Provide a simple edit action and a secondary details section using tabs.
- Keep the network layer reusable and testable: the UI uses `src/lib/axios.ts` (`api`) and relies on the registered token getter.

Data contract / API
-------------------

Default endpoint: `GET /api/me`

Successful response (200):

{
	"id": "string",
	"fullName": "string",
	"email": "string",
	"avatarUrl": "string | null",
	"bio": "string | null",
	"role": "string | null",
	"location": "string | null"
}

Error responses:
- 401: unauthenticated — the client should show a short message and redirect to sign-in.
- 5xx: server error — show a user-friendly error state.

UI: Structure & mapping to `ui-context.md`
----------------------------------------

- Top-level container: page with `--bg-base` background and a centered content column.
- Profile header: a `Card` (use `rounded-lg`, `--bg-surface`, subtle border `--border-default`) containing:
	- `Avatar` (avatar URL, fallback initials) left-aligned.
	- `fullName` as the prominent heading (`--text-primary`).
	- `role` and `location` as muted subtext (`--text-muted`).
	- Primary action: `Edit profile` using the primary accent color `--accent-primary`.
- Details area: `Tabs` (Profile / Activity / Settings) for grouped information (use shadcn `Tabs`).
- Accessibility: keyboard focus on interactive elements, semantic headings, and buttons.

Implementation notes
--------------------

- Use `components/ui/*` shadcn primitives (Card, Button, Avatar, Tabs, Input) and `lib/utils.ts` for `cn()` if needed.
- The shared `api` client will be used to fetch user data. The app must register Clerk's `getToken()` (or equivalent) with `registerGetToken()` exported from `src/lib/axios.ts` early in the app (for example in `App.jsx` or the top-level layout) so requests include the auth token.

Example usage: register token getter (App.jsx)
------------------------------------------------

Add this at the app root (or where `useAuth()` is available):

```jsx
import { useEffect } from 'react';
import { useAuth } from '@clerk/clerk-react';
import { registerGetToken } from '../lib/axios';

export default function AppRoot() {
	const { getToken } = useAuth();

	useEffect(() => {
		registerGetToken(getToken);
	}, [getToken]);

	return <AppShell />;
}
```

Profile component (spec-driven example)
--------------------------------------

This example is intentionally framework-conformant but minimal. Place under `src/components/profile/Profile.jsx`.

```jsx
import { useEffect, useState } from 'react';
import api from '../../lib/axios';
import { Card } from '../../components/ui/card';
import { Avatar } from '../../components/ui/avatar';
import { Button } from '../../components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../../components/ui/tabs';

export default function Profile() {
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		let mounted = true;
		setLoading(true);
		api
			.get('/api/me')
			.then(res => {
				if (!mounted) return;
				setUser(res.data);
			})
			.catch(err => {
				if (!mounted) return;
				setError(err);
			})
			.finally(() => mounted && setLoading(false));

		return () => { mounted = false };
	}, []);

	if (loading) return <div>Loading profile…</div>;
	if (error) return <div className="text-red-600">Failed to load profile.</div>;
	if (!user) return <div>No user data.</div>;

	return (
		<main className="max-w-3xl mx-auto p-6">
			<Card className="p-6 rounded-lg">
				<div className="flex items-center gap-4">
					<Avatar src={user.avatarUrl} alt={user.fullName} />
					<div className="flex-1">
						<h1 className="text-xl font-semibold text-[var(--text-primary)]">{user.fullName}</h1>
						<p className="text-sm text-[var(--text-muted)]">{user.role} • {user.location}</p>
					</div>
					<div>
						<Button className="bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)]">Edit profile</Button>
					</div>
				</div>
				<div className="mt-6">
					<p className="text-sm text-[var(--text-muted)]">{user.bio || 'No bio provided.'}</p>
				</div>

				<div className="mt-6">
					<Tabs defaultValue="profile">
						<TabsList>
							<TabsTrigger value="profile">Profile</TabsTrigger>
							<TabsTrigger value="activity">Activity</TabsTrigger>
							<TabsTrigger value="settings">Settings</TabsTrigger>
						</TabsList>
						<TabsContent value="profile">{/* Add profile details */}</TabsContent>
						<TabsContent value="activity">{/* Recent activity list */}</TabsContent>
						<TabsContent value="settings">{/* Account settings form */}</TabsContent>
					</Tabs>
				</div>
			</Card>
		</main>
	);
}
```

Notes & expectations
--------------------

- Styling: rely on CSS variables in `ui-context.md` (use `var(--text-primary)`, `var(--bg-surface)`, etc.). Avoid hardcoded hex values.
- Components: prefer `components/ui/*` shadcn primitives. If a primitive is missing, create a lightweight wrapper that follows the token rules.
- Token registration: ensure `registerGetToken()` is called before any API requests are made (top-level layout or App root). If not registered, the API client will omit auth; components should handle 401 responses gracefully.
- Endpoint: if your backend exposes a different path, update the spec and the `api.get()` call accordingly.

Test cases
----------

1. Authenticated flow — backend returns 200 with user: page shows avatar, name, email, bio, and tabs.
2. Unauthenticated — backend returns 401: UI should show a prompt to sign in or redirect.
3. Server error — backend returns 500: a user-friendly error message is displayed.

Implementation checklist
------------------------

- [ ] Add `src/components/profile/Profile.jsx` with the example above.
- [ ] Register `getToken` from Clerk in the app root using `registerGetToken(getToken)`.
- [ ] Ensure the backend endpoint `GET /api/me` returns the expected contract or update the endpoint used by the component.
- [ ] Verify `components/ui/*` primitives exist (Card, Avatar, Button, Tabs) or create lightweight fallbacks following `ui-context.md` tokens.

References
----------

- UI context: `../ui-context.md`
- Axios wrapper: `../../lib/axios.ts`

