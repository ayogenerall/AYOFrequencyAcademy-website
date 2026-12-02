// =====================================================================
// download — hands a signed-in buyer a 2-minute link to a blueprint PDF
// POST { "product_id": "06" }  (Authorization: Bearer <user access token>)
// The PDF lives in the PRIVATE "blueprints" bucket; nobody can reach it
// without passing the ownership check below.
// =====================================================================
import { createClient } from "npm:@supabase/supabase-js@2.49.4";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false, autoRefreshToken: false },
});

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  const { data: auth, error: authErr } = await admin.auth.getUser(token);
  const user = auth?.user;
  if (authErr || !user) return json({ error: "Please sign in again." }, 401);

  let productId = "";
  try { productId = String((await req.json()).product_id || ""); } catch { /* bad body */ }
  if (!/^[0-9a-z-]{2,24}$/.test(productId)) return json({ error: "Unknown blueprint." }, 400);

  // What does this buyer own? (direct purchases, bundle contents, Vault = everything)
  const { data: purchases, error: pErr } = await admin
    .from("purchases").select("product_id").eq("user_id", user.id).eq("status", "paid");
  if (pErr) return json({ error: "Could not check your library." }, 500);
  const ids = [...new Set((purchases || []).map((p) => p.product_id))];
  let owns = ids.includes(productId);
  if (!owns && ids.length) {
    const { data: owned } = await admin.from("products").select("id, kind, includes").in("id", ids);
    owns = (owned || []).some((p) =>
      p.kind === "membership" || (p.kind === "bundle" && (p.includes || []).includes(productId)));
  }
  if (!owns) return json({ error: "This blueprint isn't in your library yet." }, 403);

  const { data: product } = await admin
    .from("products").select("id, kind, file_path, file_name").eq("id", productId).maybeSingle();
  if (!product || product.kind !== "blueprint") return json({ error: "Unknown blueprint." }, 404);
  if (!product.file_path) return json({ error: "This blueprint is being finalized. You'll get it the moment it's released." }, 409);

  const { data: signed, error: sErr } = await admin.storage
    .from("blueprints")
    .createSignedUrl(product.file_path, 120, { download: product.file_name || true });
  if (sErr || !signed) return json({ error: "The file isn't available right now. Please try again shortly." }, 503);

  await admin.from("download_events").insert({ user_id: user.id, product_id: productId });
  return json({ url: signed.signedUrl, expires_in: 120 });
});
