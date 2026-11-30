# MN Signal LeadOS — Architecture

**Status:** Supabase-first demo implementation  
**Initial demonstration business:** Aarav Estates (fictional)

## System responsibilities
| Layer | Choice | Responsibility |
| --- | --- | --- |
| User interface | Next.js 15 / React 19 | Overview, lead directory, pipeline |
| Primary database | Supabase PostgreSQL | Companies, employees, customers, leads, properties, interactions |
| Read API | Next.js server route | Read company-scoped lead overview |
| Workflow orchestration | n8n | Lead capture, validation, qualification, follow-up |
| Documentation | Notion | SOPs, research, decisions and architecture only |
| Source control | GitHub | Application code and change history |
| Hosting | Vercel | Dashboard hosting |

Notion is no longer connected to the Next.js application and is not a CRM data store.

## Existing Supabase schema
`companies`, `employees`, `customers`, `leads`, `properties`, `interactions`, and the `lead_overview` view.

The demo company is Aarav Estates, Hyderabad. The dashboard reads `lead_overview` filtered by `SUPABASE_COMPANY_ID`.

## Lead intake flow
1. A prospect submits an enquiry.
2. n8n receives and validates the payload.
3. n8n checks for likely duplicates.
4. Customer and lead records are written to Supabase.
5. The dashboard reads the company-scoped lead overview.
6. AI may suggest a summary, priority and next action.
7. A human reviews and approves outbound communication.
8. Interactions and follow-up outcomes are recorded.

## Security — current MVP limitation
The API uses a server-only Supabase service-role key, which bypasses RLS:
- Never expose the key to browser code or commit it.
- The Next.js app applies a single-workspace Basic Auth gate when the key is configured.
- Every lead query filters by the configured company UUID.
- This is temporary demo protection, not proper multi-user or multi-tenant isolation.
- Do not create permissive anonymous policies for customer or lead tables.
- Before real client data or multiple businesses, implement Supabase Auth, user-to-company membership and tenant-aware RLS.

## Deferred
Per-user login and roles, tenant-aware RLS, dashboard lead editing, automated outbound messaging, billing and usage metering.
