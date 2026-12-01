# Design System

Use semantic utilities such as `bg-background`, `bg-card`, `text-foreground`, and `text-muted-foreground`. Theme values live in `styles/tokens.css` and are exposed through the Tailwind 4 mappings in `app/globals.css`.

| Brand color | Value |
| --- | --- |
| Primary Orange | `#FF6500` |
| Primary Dark | `#C63D00` |
| Secondary Red | `#E60000` |
| Deep Navy | `#0F172A` |
| Slate Navy | `#1E293B` |
| Body Text | `#334155` |
| Muted Text | `#64748B` |
| Light Background | `#F8FAFC` |
| White | `#FFFFFF` |
| Border | `#E2E8F0` |

The brand gradient runs at 135 degrees from Primary Orange to Secondary Red. Use it for decoration. Light primary buttons pair Primary Dark with white. Use the semantic muted text token for readable secondary copy on both themes. Dark mode uses a lighter primary color with navy button text.

Body typography prefers Inter. Headings prefer Plus Jakarta Sans with a bold weight and tight line height. Use `lang="ne"` on Nepali content to prefer Noto Sans Devanagari. The CSS uses installed fonts with system fallbacks so production builds can run offline. When licensed font files are available, use `next/font/local` to serve them consistently.

Light mode is the default. The theme toggle stores the visitor's preference. Use the shared layout, native interactive controls, and visible keyboard focus styles when adding components.
