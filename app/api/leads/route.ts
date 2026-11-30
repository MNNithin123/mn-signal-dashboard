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
  status: string | null;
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
    dbStatus: row.status || 'new',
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


const allowedStatuses = ['new', 'contacted', 'qualified', 'visit_scheduled', 'negotiation', 'won', 'lost'] as const;

function configuredClient() {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const companyId = process.env.SUPABASE_COMPANY_ID;
  if (!url || !serviceRoleKey || !companyId) return null;
  return {
    companyId,
    supabase: createClient(url, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    }),
  };
}

export async function POST(request: Request) {
  const config = configuredClient();
  if (!config) return NextResponse.json({ success: false, error: 'Supabase is not fully configured.' }, { status: 503 });

  try {
    const body = await request.json();
    const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase().slice(0, 254) : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 30) : '';
    const location = typeof body.location === 'string' ? body.location.trim().slice(0, 120) : '';
    const interest = typeof body.interest === 'string' ? body.interest.trim().slice(0, 120) : '';
    const source = typeof body.source === 'string' ? body.source.trim().slice(0, 60) : 'dashboard';
    const message = typeof body.message === 'string' ? body.message.trim().slice(0, 2000) : '';
    const minBudget = body.budgetMin === '' || body.budgetMin == null ? null : Number(body.budgetMin);
    const maxBudget = body.budgetMax === '' || body.budgetMax == null ? null : Number(body.budgetMax);

    if (!name) return NextResponse.json({ success: false, error: 'Name is required.' }, { status: 400 });
    if (!email && !phone) return NextResponse.json({ success: false, error: 'Add an email address or phone number.' }, { status: 400 });
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ success: false, error: 'Enter a valid email address.' }, { status: 400 });
    if (minBudget !== null && (!Number.isFinite(minBudget) || minBudget < 0)) return NextResponse.json({ success: false, error: 'Minimum budget must be a valid non-negative number.' }, { status: 400 });
    if (maxBudget !== null && (!Number.isFinite(maxBudget) || maxBudget < 0)) return NextResponse.json({ success: false, error: 'Maximum budget must be a valid non-negative number.' }, { status: 400 });
    if (minBudget !== null && maxBudget !== null && minBudget > maxBudget) return NextResponse.json({ success: false, error: 'Minimum budget cannot exceed maximum budget.' }, { status: 400 });

    const { supabase, companyId } = config;
    let customerId: string | null = null;
    if (email) {
      const { data } = await supabase.from('customers').select('id').eq('company_id', companyId).ilike('email', email).limit(1).maybeSingle();
      customerId = data?.id ?? null;
    }
    if (!customerId && phone) {
      const { data } = await supabase.from('customers').select('id').eq('company_id', companyId).eq('phone', phone).limit(1).maybeSingle();
      customerId = data?.id ?? null;
    }

    let createdCustomerId: string | null = null;
    if (!customerId) {
      const { data: customer, error: customerError } = await supabase.from('customers').insert({
        company_id: companyId,
        full_name: name,
        email: email || null,
        phone: phone || null,
        preferred_city: location || null,
        preferred_property_type: interest || null,
        budget_min_inr: minBudget,
        budget_max_inr: maxBudget,
        consent_to_contact: false,
      }).select('id').single();
      if (customerError || !customer) {
        console.error('MN Signal: customer creation failed', customerError);
        return NextResponse.json({ success: false, error: 'Could not create the customer record.' }, { status: 502 });
      }
      customerId = customer.id;
      createdCustomerId = customer.id;
    }

    const { data: lead, error: leadError } = await supabase.from('leads').insert({
      company_id: companyId,
      customer_id: customerId,
      source: source || 'dashboard',
      status: 'new',
      priority: 'normal',
      enquiry: message || null,
    }).select('id').single();

    if (leadError || !lead) {
      if (createdCustomerId) await supabase.from('customers').delete().eq('id', createdCustomerId).eq('company_id', companyId);
      console.error('MN Signal: lead creation failed', leadError);
      return NextResponse.json({ success: false, error: 'Could not create the lead record.' }, { status: 502 });
    }

    return NextResponse.json({ success: true, leadId: lead.id }, { status: 201, headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('MN Signal: invalid lead creation request', error);
    return NextResponse.json({ success: false, error: 'Could not process this lead. Check the form and try again.' }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  const config = configuredClient();
  if (!config) return NextResponse.json({ success: false, error: 'Supabase is not fully configured.' }, { status: 503 });

  try {
    const body = await request.json();
    const leadId = typeof body.leadId === 'string' ? body.leadId : '';
    const nextStatus = typeof body.status === 'string' ? body.status : '';
    if (!leadId || !/^[0-9a-f-]{36}$/i.test(leadId)) return NextResponse.json({ success: false, error: 'A valid lead ID is required.' }, { status: 400 });
    if (!allowedStatuses.includes(nextStatus as typeof allowedStatuses[number])) return NextResponse.json({ success: false, error: 'Choose a valid pipeline status.' }, { status: 400 });

    const { data, error } = await config.supabase.from('leads')
      .update({ status: nextStatus, updated_at: new Date().toISOString() })
      .eq('id', leadId)
      .eq('company_id', config.companyId)
      .select('id')
      .maybeSingle();

    if (error) {
      console.error('MN Signal: lead status update failed', error);
      return NextResponse.json({ success: false, error: 'Could not update this lead status.' }, { status: 502 });
    }
    if (!data) return NextResponse.json({ success: false, error: 'Lead not found in this workspace.' }, { status: 404 });

    return NextResponse.json({ success: true, leadId: data.id, status: nextStatus }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('MN Signal: invalid lead status request', error);
    return NextResponse.json({ success: false, error: 'Could not process the status update.' }, { status: 400 });
  }
}
