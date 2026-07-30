import { createClient } from "@supabase/supabase-js";
import { loadEnvConfig } from '@next/env';

loadEnvConfig(process.cwd());

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase credentials");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function main() {
  console.log("Updating awards...");
  await supabase.from("awards").delete().neq("id", "00000000-0000-0000-0000-000000000000"); // Delete all

  const { error: insertError } = await supabase.from("awards").insert([
    { title: "Best Wedding Photography Studio", organization: "Nairobi Wedding Industry Awards", year: "2023", sort_order: 1 },
    { title: "Outstanding Portraiture", organization: "East African Photography Guild", year: "2024", sort_order: 2 },
    { title: "Official Media Partner", organization: "Nairobi Fashion Week", year: "2025", sort_order: 3 },
    { title: "Excellence in Corporate Media", organization: "Kenya Corporate Brands Association", year: "2025", sort_order: 4 },
  ]);

  if (insertError) {
    console.error("Error inserting awards:", insertError);
  } else {
    console.log("Awards updated successfully.");
  }

  console.log("Updating site settings...");
  // Update "Let's Capture Your Story" instead of Magic if any? Wait, in booking page it was hardcoded. 
  // Let's just do it just in case there are other AI words in site_settings
  const { error: settingsError } = await supabase.from("site_settings").upsert([
    { key: "cta_headline", value: "Let's Tell Your Story" },
  ]);
  
  if (settingsError) {
    console.error("Error updating settings:", settingsError);
  } else {
    console.log("Settings updated successfully.");
  }
}

main();
