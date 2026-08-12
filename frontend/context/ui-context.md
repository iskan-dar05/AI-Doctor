# UI Context

## Theme

Doctor AI uses a light-only healthcare interface. The visual language should feel clean, calm, clinical, and modern: white and soft blue-tinted backgrounds, subtle borders, accessible contrast, and restrained medical accents for primary actions and interactive states.

No default dark styling should appear. Do not add dark-mode variants unless the project explicitly adds a dark theme later.

## Colors

Define shared color tokens as CSS custom properties in the global stylesheet. Components should use these tokens through Tailwind utilities or theme mappings instead of hardcoded hex values.

| Role            | CSS Variable       | Value     |
| --------------- | ------------------ | --------- |
| Page background | `--bg-base`        | `#f8fbfd` |
| Surface         | `--bg-surface`     | `#ffffff` |
| Subtle surface  | `--bg-muted`       | `#eef7fb` |
| Primary text    | `--text-primary`   | `#10202b` |
| Muted text      | `--text-muted`     | `#667985` |
| Primary accent  | `--accent-primary` | `#0f9fba` |
| Accent hover    | `--accent-hover`   | `#0b8097` |
| Border          | `--border-default` | `#d8e7ee` |
| Error           | `--state-error`    | `#dc2626` |
| Success         | `--state-success`  | `#16a34a` |
| Warning         | `--state-warning`  | `#d97706` |

Use the primary accent for consultation actions, selected tabs, active controls, and important links. Use success, warning, and error only for state feedback.

## Typography

| Role      | Font                                      | Variable      |
| --------- | ----------------------------------------- | ------------- |
| UI text   | System sans-serif stack                   | `--font-sans` |
| Code/mono | System monospace stack                    | `--font-mono` |

Use clear, readable type with generous line height for medical guidance and chat responses. Headings should be confident but not oversized; Doctor AI is an application interface, not a marketing landing page.

## Border Radius

| Context           | Class          |
| ----------------- | -------------- |
| Inline / small UI | `rounded-md`   |
| Cards / panels    | `rounded-lg`   |
| Modals / overlays | `rounded-lg`   |
| Full chat bubbles | `rounded-2xl`  |

Keep cards and controls crisp. Avoid pill shapes unless the element is a badge, status indicator, or compact filter chip.

## Component Library

Use `shadcn/ui` on top of Tailwind for UI primitives. Generated components live in `components/ui/`.

Install or add shadcn components with the CLI, then leave generated `components/ui/*` files unmodified. App-specific styling should happen through composition, class names, wrapper components, or theme tokens.

Required primitive set:

- Button
- Card
- Dialog
- Input
- Tabs
- Textarea
- ScrollArea

Use `lib/utils.ts` for the shared `cn()` helper that merges Tailwind classes.

## Layout Patterns

- App shell: light page background with a fixed or sticky top navigation bar and subtle bottom border.
- Home page: specialty sections and doctor cards in responsive grids.
- Doctor cards: surface background, subtle border, avatar, name, specialty, short description, and availability status.
- Doctor profile: profile summary at the top, consultation actions nearby, supporting details below.
- Chat: full-height consultation workspace with scrollable message history, clear user/assistant message alignment, and a persistent composer.
- Dialogs: centered overlays with a soft backdrop, clear title, concise body content, and primary/secondary actions.
- Tabs: use for switching profile details, consultation history, settings sections, or grouped doctor information.

## Icons

Use `lucide-react` for icons. Prefer stroke-based icons with consistent sizing:

- Inline icons: `h-4 w-4`
- Button icons: `h-4 w-4` or `h-5 w-5`
- Empty states and section headers: `h-6 w-6`

Icons should support recognition, not decoration. Pair unfamiliar icons with accessible labels or visible text.

## Accessibility

- Maintain visible focus states on all interactive controls.
- Preserve shadcn keyboard behavior for dialogs, tabs, scroll areas, and form primitives.
- Use semantic buttons, labels, headings, and form controls.
- Keep medical text readable with strong contrast and comfortable spacing.
- Never rely on color alone for critical health, error, or availability states.
