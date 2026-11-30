import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

type DbLead = {
  lead_id: string;
  customer_name: string | null;
  customer_email: string | null;
  customer_phone: string | null;
  preferred_city: string | null;
  preferred_property_type: string | null;
  budget_min_inr: number | string | null;
  budget_max_inr: number | string | null;
  source: string | null;
  status: string | null;
  created_at: string;
  enquiry: string | null;
};

function formatBudget(min: number | string | null, max: number | string | null) {
  const format = (value: number | string) => '₹' + Number(value).toLocaleString('en-IN');
  if (min != null && max != null) return format(min) + ' – ' + format(max);
  if (min != null) return 'From ' + format(min);
  if (max != null) return 'Up to ' + format(max);
  return 'Not specified';
}

function mapLead(row: DbLead) {
  const rawStatus = (row.status || 'new').toLowerCase();
  const status = rawStatus.includes('contact') ? 'Contacted'
    : rawStatus.includes('qualif') ? 'Qualified'
    : ['won', 'lost', 'closed', 'done'].includes(rawStatus) ? 'Closed'
    : 'New';
  return {
    id: row.lead_id,
    name: row.customer_name || 'Unnamed lead',
    email: row.customer_email || 'No email',
    phone: row.customer_phone || 'No phone',
    interest: row.preferred_property_type || 'General enquiry',
    dateCaptured: row.created_at,
    status,
    budget: formatBudget(row.budget_min_inr, row.budget_max_inr),
    location: row.preferred_city || 'Not recorded',
    source: row.source || 'Not recorded',
    message: row.enquiry || '',
  };
}

export async function GET() {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const companyId = process.env.SUPABASE_COMPANY_ID;

  if (!url || !serviceRoleKey || !companyId) {
    return NextResponse.json({
      success: false,
      error: 'Supabase is not fully configured. Add SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY and SUPABASE_COMPANY_ID in Vercel Environment Variables, then redeploy.',
    }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }

  try {
    const supabase = createClient(url, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const { data, error } = await supabase
      .from('lead_overview')
      .select('*')
      .eq('company_id', companyId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('MN Signal: Supabase lead query failed', error);
      return NextResponse.json({
        success: false,
        error: 'Could not load leads from Supabase. Check the database view, company ID and server credentials.',
      }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
    }

    return NextResponse.json(
      { success: true, leads: (data as DbLead[]).map(mapLead) },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } },
    );
  } catch (error) {
    console.error('MN Signal: Supabase connection failed', error);
    return NextResponse.json({
      success: false,
      error: 'Supabase connection failed. Check the server environment variables.',
    }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
}
