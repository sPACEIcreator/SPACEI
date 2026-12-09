// Supabase Edge Function: ai-suggest
// Configure OPENAI_API_KEY with: supabase secrets set OPENAI_API_KEY=...
// The function returns a draft only. It NEVER sends a message automatically.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const authHeader = req.headers.get("Authorization");
  if (!authHeader) return Response.json({ error: "Sign in required" }, { status: 401 });
  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: authHeader } }
  });
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return Response.json({ error: "Invalid session" }, { status: 401 });
  const { conversation_id } = await req.json();
  if (typeof conversation_id !== "string") return Response.json({ error: "conversation_id required" }, { status: 400 });
  const { data: membership } = await supabase.from("conversation_members").select("conversation_id").eq("conversation_id", conversation_id).eq("user_id", user.id).maybeSingle();
  if (!membership) return Response.json({ error: "Not a conversation member" }, { status: 403 });
  const { data: messages, error } = await supabase.from("messages").select("sender_id,body").eq("conversation_id", conversation_id).order("created_at", { ascending: false }).limit(12);
  if (error) return Response.json({ error: "Could not load conversation" }, { status: 400 });
  const apiKey = Deno.env.get("OPENAI_API_KEY");
  if (!apiKey) return Response.json({ error: "AI provider is not configured yet" }, { status: 503 });
  const transcript = (messages || []).reverse().map(m => ({
    role: m.sender_id === user.id ? "assistant" : "user",
    content: String(m.body).slice(0, 1500)
  }));
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": "Bearer " + apiKey },
    body: JSON.stringify({
      model: "gpt-5-mini",
      instructions: "Write one short, natural reply suggestion for the signed-in user in this conversation. You are drafting text for the user to review, not speaking as the user. Never send anything. Do not invent facts, commitments, personal information, or claims. If context is unclear, suggest a brief clarifying question. Output only the suggested message text.",
      input: transcript
    })
  });
  if (!response.ok) return Response.json({ error: "AI provider request failed" }, { status: 502 });
  const result = await response.json();
  const suggestion = (result.output || []).flatMap((item: any) => item.content || []).filter((part: any) => part.type === "output_text").map((part: any) => part.text).join("\n").trim();
  if (!suggestion) return Response.json({ error: "No draft generated" }, { status: 502 });
  return Response.json({ suggestion });
});
