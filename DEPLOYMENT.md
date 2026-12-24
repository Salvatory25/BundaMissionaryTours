# Bunda Missionary Tours — Deployment, Database & Operations Guide

## 1. Architecture Summary
- **Frontend:** React 18, Vite, Strict TypeScript, Tailwind CSS, shadcn/ui primitives, Framer Motion, i18next (`/en`, `/fr`, `/de`), React Hook Form + Zod, TanStack Query.
- **Backend:** Supabase (PostgreSQL, Auth, Row Level Security, Storage, Edge Functions).
- **Hosting:** Vercel (SPA routing & security headers configured in `vercel.json`).

---

## 2. Environment Setup

Copy `.env.example` to `.env.local` for local development (always use a **development** Supabase project, never production keys):

```bash
VITE_SITE_URL=http://localhost:5173
VITE_SUPABASE_URL=https://<your-dev-project>.supabase.co
VITE_SUPABASE_ANON_KEY=<your-dev-anon-key>
VITE_WHATSAPP_NUMBER=2557XXXXXXXX
VITE_CONTACT_EMAIL=info@bundamissionarytours.com
VITE_PAYMENT_MODE=unconfigured
```

> **Security Rule:** NEVER place `SUPABASE_SERVICE_ROLE_KEY` or `PAYMENT_WEBHOOK_SECRET` in any `VITE_*` variable. Those belong exclusively in Supabase Edge Function secrets.

---

## 3. Supabase Database Migrations & Edge Functions

1. **Back up** any existing database before applying migrations.
2. Apply migrations in exact order inside `supabase/migrations/`:
   - `0001_core_rbac_and_settings.sql` — Roles, permissions, staff profiles, currencies, site settings, RBAC helpers.
   - `0002_cms_tours_destinations.sql` — Media, tour categories, tours, translations, itinerary days, destinations, activities, accommodations, pages, journal articles, FAQs, testimonials.
   - `0003_crm_bookings_quotations_payments.sql` — Customers, inquiries, bookings, travelers, versioned quotations (with immutability trigger on sent versions), payments, idempotent payment events, notifications, email logs, audit logs.
   - `0004_rls_and_storage.sql` — Deny-by-default RLS policies on all 31+ tables + `public-media` and `documents-private` Storage buckets.
3. Deploy Edge Functions (`supabase/functions/`):
   - `submit-inquiry`
   - `submit-booking`
   - `proposal-access`
   - `payment-webhook`
4. Create the initial Super Admin staff account:
   - Create user in Supabase Auth.
   - Insert matching row in `public.profiles` linked to the `super_admin` role in `public.roles`.

---

## 4. Client Assets & Pre-Launch Checklist
Before going live on production:
- [ ] Replace placeholder wordmark in `src/components/layout/BrandLogo.tsx` with the official **Bunda Missionary Tours** logo file.
- [ ] Upload original Bunda Missionary Tours photography via `/admin/media`.
- [ ] Enter official Zanzibar address, email, phone/WhatsApp, and legal entity details.
- [ ] Enter verified tour packages, inclusions/exclusions, and pricing/currencies via `/admin/tours`.
- [ ] Complete French (`fr`) and German (`de`) translations in `/admin/translations`.
- [ ] Approve only genuine guest testimonials in `/admin/testimonials`.
- [ ] Configure email provider secret (`RESEND_API_KEY`) in Supabase Edge Functions.
- [ ] Configure merchant payment gateway (`PAYMENT_PROVIDER`, `PAYMENT_WEBHOOK_SECRET`) and test in `sandbox` mode before setting `VITE_PAYMENT_MODE=live`.
- [ ] Review Privacy Policy and Terms & Conditions with legal counsel.

---

## 5. Deploying to Vercel
1. Connect the Git repository to Vercel.
2. Set production environment variables (`VITE_SITE_URL`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_WHATSAPP_NUMBER`, `VITE_CONTACT_EMAIL`, `VITE_PAYMENT_MODE`).
3. Build command: `npm run build` · Output directory: `dist`.
