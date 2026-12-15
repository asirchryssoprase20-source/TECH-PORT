// Uploads seed-assets/certificates/* to the PRIVATE "certificates" bucket using the service-role key (server-side only).
import { createClient } from "@supabase/supabase-js";
import { readdirSync, readFileSync } from "fs";
import { join } from "path";
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
(async () => {
  const dir = join(process.cwd(), "seed-assets", "certificates");
  for (const f of readdirSync(dir)) {
    const { error } = await sb.storage.from("certificates").upload(f, readFileSync(join(dir, f)), { contentType: "application/pdf", upsert: true });
    console.log(error ? `FAIL ${f}: ${error.message}` : `ok   ${f}`);
  }
})();
