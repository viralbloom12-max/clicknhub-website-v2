// ==========================================================================
// Supabase Edge Function: lead-notify (Deno runtime)
// Triggered by a Database Webhook on INSERT into public.leads.
//
// It does two things, both entirely server-side (secrets never reach the
// browser or the Hostinger static bundle):
//   1. Emails the new lead to info@clicknhub.com via Resend.
//   2. Appends a backup row to a Google Sheet via a service account.
//
// Deploy:  supabase functions deploy lead-notify --no-verify-jwt
// Secrets: supabase secrets set RESEND_API_KEY=... LEAD_NOTIFY_TO=info@clicknhub.com \
//                               GOOGLE_SERVICE_ACCOUNT_JSON='...' GOOGLE_SHEETS_ID=...
// ==========================================================================

// deno-lint-ignore-file no-explicit-any
import { serve } from "https://deno.land/std@0.208.0/http/server.ts";

type Lead = {
  type?: string;
  full_name?: string;
  company?: string;
  phone?: string;
  email?: string;
  service?: string;
  timeline?: string;
  budget?: number;
  message?: string;
  source?: string;
  created_at?: string;
};

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const LEAD_NOTIFY_TO = Deno.env.get("LEAD_NOTIFY_TO") || "info@clicknhub.com";
const LEAD_NOTIFY_FROM = Deno.env.get("LEAD_NOTIFY_FROM") || "ClicknHub Website <onboarding@resend.dev>";
const GOOGLE_SERVICE_ACCOUNT_JSON = Deno.env.get("GOOGLE_SERVICE_ACCOUNT_JSON");
const GOOGLE_SHEETS_ID = Deno.env.get("GOOGLE_SHEETS_ID");

async function sendEmail(lead: Lead) {
  if (!RESEND_API_KEY) return;
  const rows = Object.entries(lead)
    .filter(([, v]) => v !== null && v !== undefined && v !== "")
    .map(([k, v]) => `<tr><td style="padding:4px 12px;font-weight:600;text-transform:capitalize">${k.replace(/_/g, " ")}</td><td style="padding:4px 12px">${v}</td></tr>`)
    .join("");

  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: LEAD_NOTIFY_FROM,
      to: [LEAD_NOTIFY_TO],
      reply_to: lead.email,
      subject: `New ${lead.type || "lead"} from ${lead.full_name || "website"}`,
      html: `<h2>New ClicknHub lead</h2><table style="border-collapse:collapse">${rows}</table>`,
    }),
  });
}

// --- Minimal Google Sheets append via service account (JWT -> access token) ---
function base64url(input: Uint8Array | string) {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : input;
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function getAccessToken(sa: any) {
  const header = { alg: "RS256", typ: "JWT" };
  const now = Math.floor(Date.now() / 1000);
  const claim = {
    iss: sa.client_email,
    scope: "https://www.googleapis.com/auth/spreadsheets",
    aud: "https://oauth2.googleapis.com/token",
    exp: now + 3600,
    iat: now,
  };
  const unsigned = `${base64url(JSON.stringify(header))}.${base64url(JSON.stringify(claim))}`;

  const pem = sa.private_key.replace(/-----[^-]+-----/g, "").replace(/\s/g, "");
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey(
    "pkcs8",
    der.buffer,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = new Uint8Array(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(unsigned)));
  const jwt = `${unsigned}.${base64url(sig)}`;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}`,
  });
  const data = await res.json();
  return data.access_token as string;
}

async function appendToSheet(lead: Lead) {
  if (!GOOGLE_SERVICE_ACCOUNT_JSON || !GOOGLE_SHEETS_ID) return;
  const sa = JSON.parse(GOOGLE_SERVICE_ACCOUNT_JSON);
  const token = await getAccessToken(sa);
  const values = [[
    lead.created_at || new Date().toISOString(),
    lead.type, lead.full_name, lead.company, lead.email, lead.phone,
    lead.service, lead.timeline, lead.budget, lead.message, lead.source,
  ]];
  await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${GOOGLE_SHEETS_ID}/values/A1:append?valueInputOption=USER_ENTERED`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ values }),
    },
  );
}

serve(async (req) => {
  try {
    const payload = await req.json();
    // Supabase webhook sends { type, table, record, ... }
    const lead: Lead = payload.record || payload;
    await Promise.allSettled([sendEmail(lead), appendToSheet(lead)]);
    return new Response(JSON.stringify({ ok: true }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: String(err) }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
});
