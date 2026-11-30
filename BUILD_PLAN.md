# MN Signal LeadOS — Build Plan

## Completed foundation
- [x] Existing Next.js dashboard retained.
- [x] Supabase selected as primary CRM database.
- [x] Existing Supabase schema inspected.
- [x] Aarav Estates demo company record created.
- [x] Dashboard API changed to read Supabase `lead_overview`.
- [x] Company ID filter added to the server query.

## Remaining setup
- [ ] Add the Supabase service-role key to Vercel as an encrypted server-only environment variable.
- [ ] Set a unique dashboard username and password in Vercel.
- [ ] Redeploy after environment variables are configured.
- [ ] Test Supabase mode with an empty lead list.
- [ ] Add a fictional test customer and lead through n8n.
- [ ] Verify the lead appears in the dashboard.
- [ ] Add authenticated write operations and tenant-aware RLS before real customer use.

## Next workflow
Website/Tally form → n8n webhook → validate → duplicate check → Supabase customer + lead → internal notification → human-owned follow-up.

Outbound messages remain behind human approval.

## Security caveat
The current read API uses the service-role key and is protected by single-workspace Basic Auth. This is MVP-only, not multi-user authentication or production-grade tenant isolation. Do not onboard real customers until Supabase Auth and tenant-aware RLS are implemented.
