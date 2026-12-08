import { supabase } from "@/integrations/supabase/client";

export const CLAT_PAGE_KEY = "clat-air-63";
export const CLAT_PAGE_VISIBILITY_QUERY_KEY = ["site-page-visibility", CLAT_PAGE_KEY] as const;

export async function readClatPageVisibility(): Promise<boolean> {
  const { data, error } = await supabase
    .from("site_page_visibility")
    .select("is_visible")
    .eq("page_key", CLAT_PAGE_KEY)
    .maybeSingle();

  if (error) throw error;
  if (!data) throw new Error("The profile page visibility setting is unavailable.");
  return data.is_visible;
}

export async function updateClatPageVisibility(isVisible: boolean): Promise<void> {
  const { data, error } = await supabase
    .from("site_page_visibility")
    .update({ is_visible: isVisible })
    .eq("page_key", CLAT_PAGE_KEY)
    .select("page_key")
    .maybeSingle();

  if (error) throw error;
  if (!data) throw new Error("You do not have permission to change this page's visibility.");
}