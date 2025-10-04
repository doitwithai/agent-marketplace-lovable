# MindStudio Market — React + Vite Demo

Client-only prototype of your marketplace using **React + Vite** (Lovable-friendly).

## Run locally
```
npm i
npm run dev
```

## Routes
- `/` home
- `/market` catalog
- `/listings/:id` listing detail + chat redaction
- `/checkout` demo checkout page (use a Stripe **Payment Link** or your backend later)
- `/orders/:id` order summary
- `/dashboard` builder hub
- `/dashboard/listings/new` new listing form
- `/admin` trust & ops
- `/admin/kyc`, `/admin/disputes`, `/admin/config`
- `/account/orders`, `/account/subscriptions`

## Notes
- This version is **client-only**; payments are placeholders. Configure a **Stripe Payment Link** or add a tiny backend later.
- Styling is simple CSS (no Tailwind dependency) for portability in Lovable.
