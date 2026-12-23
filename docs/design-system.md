# Design system

Inter Variable is served locally. Use a single name heading, section headings, then role and project titles. Keep body text at comfortable reading sizes and limit line lengths.

| Token | Value | Use |
| --- | --- | --- |
| Primary / Ink | `#151C22` | Headings, primary action, lead case study, contact |
| Secondary | `#303941` | Body text and dark hover states |
| Accent | `#526575` | Icons, links, process flow, navigation and focus on light surfaces |
| Muted | `#68747E` | Secondary text on soft white |
| Background | `#F1F4F5` | Hero, alternating sections and hover surfaces |
| Surface | `#FAFBFC` | Page canvas, header, menus and inputs |
| Line | `#D9DFE3` | Borders, dividers and supporting copy on charcoal |
| Inverse | `#FFFFFF` | Text and keyboard focus on charcoal |

The Tailwind theme in `app/assets/css/main.css` defines the palette and derives guide lines and shadow colors. Use accent or secondary for small text on mist gray to maintain contrast. The standalone SVG favicon mirrors the charcoal and inverse colors.

## Editorial layout

Use the shared page width (1280px), fluid section spacing (64–124px), 4px corners and thin rules. Local Inter uses separate display, page, heading and project sizes from the Tailwind theme. Use 800 upright and 320 italic weights for the two parts of the name. Limit uppercase text to small labels.

The left-aligned hero places the name on two lines above the professional headline and Explore My Work link. A faint network drawing occupies the right edge. Career figures follow in a separate strip that switches to rows below 768px. About combines the portrait and location with the biography and education.

About, How I Work, Projects and Contact show an underline on hover and keyboard focus. Below 40rem, the links collapse into a menu with Escape dismissal. Preserve section anchors, keyboard outlines and reduced motion. Check actions at 320px. Expertise uses ruled rows and leads directly into Professional Experience. The timeline alternates sides around a central axis and switches to a single column below 768px.

## Experience and projects

Each timeline marker connects to the dates. Native disclosures keep the two corporate responsibility lists available without expanding the initial page. A charcoal lead case study sits beside five compact links and stacks above them on narrow screens.

The catalog uses full-width linked rows, category links with counts, and a native select below 768px. Detail pages pair a facts list with narrative sections. Stack them on phones. Preserve readable title wrapping and avoid placeholders when project media is unavailable.
