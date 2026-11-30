# MN Signal LeadOS — Supabase Data Contract

Supabase is the primary CRM data store. Notion is documentation-only.

## Existing tables
| Table | Purpose |
| --- | --- |
| companies | Business/workspace |
| employees | Owner and sales agents |
| customers | Enquiring people and their requirements |
| leads | Enquiry pipeline, assignment and follow-up |
| properties | Property inventory |
| interactions | Calls, messages, notes and visits |

The `lead_overview` view joins leads to customers and optionally employees and properties. The dashboard reads this view, filtered by `company_id`.

## Dashboard mapping
| Dashboard field | Supabase view field |
| --- | --- |
| id | lead_id |
| name | customer_name |
| email | customer_email |
| phone | customer_phone |
| interest | preferred_property_type |
| dateCaptured | created_at |
| status | status |
| budget | budget_min_inr / budget_max_inr |
| location | preferred_city |
| source | source |
| message | enquiry |

Status mapping: new → New; contacted → Contacted; qualified → Qualified; won/lost/closed → Closed. Unknown values display as New.

## Validation and privacy
- Require a name and at least one contact method.
- Preserve phone numbers as text.
- Keep budgets numeric in INR.
- Require explicit consent before outbound contact.
- Duplicate detection should warn, not silently delete.
- Never expose service-role credentials to the browser.
- Do not make customer or lead tables publicly readable.
- Implement tenant-aware RLS before using real client records.

All demo records must be fictional.
