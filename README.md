# DONIX Tech website

**Think. Build. Innovate.** A robotics, engineering and technology platform.

Live: https://donix-tech.vercel.app/

This version is a static site (HTML, CSS and JavaScript). There is no build step and nothing to install.

## Files

| Path | What it is |
|---|---|
| `index.html` | Layout, styles, pages, carousel and footer |
| `store.js` | Products, cart and WhatsApp checkout |
| `supabase.sql` | Creates and fills the `products` table |
| `assets/home/` | Logos, robot, cards, icons and footer art |
| `assets/store/` | Product photos |

## Run it locally

    python3 -m http.server 8000

Then open http://localhost:8000.

## Deploy

Upload the whole folder to the repository or project that Vercel deploys. No framework preset or build command is needed.

## Common edits

- **Products and prices:** edit `PRODUCTS` in `store.js`, or use Supabase (below). Put photos in `assets/store/`.
- **Pictures:** replace a file and keep the same name.
- **News carousel:** edit `SLIDES` in `index.html`. Add pictures to `assets/home/news/` and set `image`.
- **Contacts:** WhatsApp numbers are in `WA` in `index.html`. Phone and email text also appears on the Contact page.

## Connect Supabase

1. Create a Supabase project.
2. Run `supabase.sql` once in the SQL Editor.
3. Put the project URL and anon key at the top of `store.js`.

Never put the service role key in these files. After connecting, edit products in the Supabase table. The built-in list stays as a fallback, so keep its prices current too.

## What works

- Home page and division pages
- Store: categories, search, sorting and cart
- Orders sent through WhatsApp; payment is confirmed manually

## Not built yet

- Accounts, sign-in and dashboards
- Saved orders, inventory and payment records
- Academy lessons, Design Studio, Virtual Lab, Simulator and community features
- Email sign-up
- Content for FAQs, policies and the other "coming soon" pages

## Planned stack

Next.js, TypeScript, Tailwind, Supabase, Three.js, Cloudflare R2 and Vercel.

---

Psalm 87:7
