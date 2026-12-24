import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
export const submitContact = createServerFn({ method: "POST" })
.inputValidator(z.object({ name: z.string().trim().min(1).max(120), email: z.email().max(254), subject: z.string().trim().min(1).max(200), message: z.string().trim().min(1).max(5000), trap: z.string().max(200).default("") }))
.handler(async ({ data }) => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { notifyOwner } = await import("@lovable.dev/email-js");
  const id=crypto.randomUUID();
  const { error }=await supabaseAdmin.from("contact_submissions").insert({id,name:data.name,email:data.email,subject:data.subject,message:data.message});
  if(error) return {ok:false, notified:false};
  if(data.trap) return {ok:true, notified:false};
  const result=await notifyOwner({subject:"New Bar w Bhar contact message",text:`Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`,replyTo:data.email},{apiKey:process.env["LOVABLE_API_KEY"],idempotencyKey:`contact-${id}`});
  return {ok:true,notified:result.sent};
});
