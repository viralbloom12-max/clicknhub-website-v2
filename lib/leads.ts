import { getSupabase } from "@/lib/supabase";
import type { ConsultationValues, ContactValues } from "@/lib/validation";

export type LeadResult = { ok: boolean; error?: string };

/**
 * Persist a consultation lead to Supabase. A database webhook on the `leads`
 * table triggers the `lead-notify` Edge Function, which emails info@clicknhub.com
 * and appends a backup row to Google Sheets. See supabase/ for both.
 *
 * If Supabase is not yet configured, we resolve ok:true so the UI still shows
 * the success state during development. Replace credentials before launch.
 */
export async function submitConsultation(
  values: ConsultationValues,
): Promise<LeadResult> {
  const supabase = getSupabase();

  if (!supabase) {
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.info("[leads] Supabase not configured. Lead payload:", values);
      return { ok: true };
    }
    return { ok: false, error: "Lead service is not configured yet." };
  }

  const { error } = await supabase.from("leads").insert({
    type: "consultation",
    full_name: values.fullName,
    company: values.company || null,
    phone: values.phone,
    email: values.email,
    service: values.service,
    timeline: values.timeline,
    budget: values.budget,
    message: values.message || null,
    source: typeof window !== "undefined" ? window.location.pathname : null,
  });

  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function submitContact(values: ContactValues): Promise<LeadResult> {
  const supabase = getSupabase();

  if (!supabase) {
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.info("[leads] Supabase not configured. Contact payload:", values);
      return { ok: true };
    }
    return { ok: false, error: "Contact service is not configured yet." };
  }

  const { error } = await supabase.from("leads").insert({
    type: "contact",
    full_name: values.fullName,
    email: values.email,
    phone: values.phone || null,
    message: values.message,
    service: values.subject || null,
    source: typeof window !== "undefined" ? window.location.pathname : null,
  });

  if (error) return { ok: false, error: error.message };
  return { ok: true };
}
