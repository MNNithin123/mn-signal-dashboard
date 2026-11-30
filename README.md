# MN Signal LeadOS

A Next.js dashboard for the Aarav Estates demo, using Supabase as its primary data store.

## Dashboard
- `/` redirects to `/crm`.
- `/crm` provides overview metrics, searchable leads, profiles, pipeline and automation blueprint.
- Demo mode uses fictional sample records.
- Supabase mode reads the `public.lead_overview` view for the configured company.
- Supabase access runs through a server-side API route. The service-role key is never sent to browser code.

## Architecture
- **Next.js 15 / React 19:** dashboard and server API.
- **Supabase:** primary PostgreSQL database and relational CRM data.
- **n8n:** workflow orchestration for lead intake, qualification and follow-up.
- **Notion:** documentation and SOPs only; it is no longer connected to the application.
- **GitHub:** source control.
- **Vercel:** hosting.

## Environment variables
Configure these in Vercel Project Settings → Environment Variables:
- `SUPABASE_URL`: Supabase project URL.
- `SUPABASE_SERVICE_ROLE_KEY`: Supabase service-role key (server-only secret).
- `SUPABASE_COMPANY_ID`: UUID of the company whose leads this dashboard displays.
- `DASHBOARD_USERNAME` and `DASHBOARD_PASSWORD`: unique Basic Auth credentials.

The service-role key bypasses Row Level Security. The current MVP therefore protects the dashboard with a single-workspace Basic Auth gate and filters every lead query by `SUPABASE_COMPANY_ID`. This is not production-grade multi-user or multi-tenant authentication. Do not use real customer data until per-user authentication and tenant-aware RLS policies are implemented.

Never put the service-role key in a `NEXT_PUBLIC_...` variable, commit it, or share it in chat.

## Local development
1. Install Node.js LTS.
2. Copy `.env.example` to `.env.local` and fill the required variables.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open `http://localhost:3000/crm`.

Run `npm run typecheck` and `npm run build` before deployment.

## Data model
Supabase contains `companies`, `employees`, `customers`, `leads`, `properties`, `interactions` and the `lead_overview` view. The dashboard reads from the view and filters by company ID.

## Safety
- Keep outbound email and WhatsApp messages behind human approval.
- Use fictional data for the demo.
- Do not create permissive public policies for customer or lead tables.
- Do not expose service-role credentials to the browser.
- Add per-user authentication and tenant-scoped RLS before onboarding another business.
