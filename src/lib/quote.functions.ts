import { createServerFn } from "@tanstack/react-start";
import { quoteSchema, type QuoteFormValues } from "@/lib/quote-schema";

export const submitQuoteRequest = createServerFn({ method: "POST" })
  .inputValidator((data: QuoteFormValues) => quoteSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: request, error } = await supabaseAdmin
      .from("quote_requests")
      .insert({
        full_name: data.fullName,
        phone: data.phone,
        email: data.email,
        project_type: data.projectType,
        project_location: data.projectLocation,
        project_details: data.projectDetails,
        preferred_contact: data.preferredContact,
      })
      .select("id")
      .single();

    if (error) {
      console.error("Quote request could not be stored:", error.message);
      throw new Error("Your request could not be saved. Please try again or contact us directly.");
    }

    return { success: true as const, id: request.id };
  });
