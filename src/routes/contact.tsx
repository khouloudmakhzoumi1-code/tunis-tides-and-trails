import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { submitContact } from "@/lib/contact.functions";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "Get in touch with the Bar w Bhar team."),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const save = useServerFn(submitContact);
  const mutation = useMutation({ mutationFn: save });
  const field = "mt-1 w-full rounded-xl border border-input bg-card px-4 py-3 text-sm outline-hidden focus:ring-2 focus:ring-ring";
  return (
    <div className="mx-auto max-w-6xl px-5 pt-10">
      <h1 className="font-display text-4xl text-primary md:text-5xl">Contact us</h1>
      <p className="mt-2 text-muted-foreground">Questions, partnership ideas or feedback — we'd love to hear from you.</p>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        {sent ? (
          <div className="rounded-2xl bg-secondary p-10 text-center">
            <h2 className="font-display text-2xl text-primary">Thank you!</h2>
            <p className="mt-2 text-secondary-foreground/80">Your message has been saved for the Bar w Bhar team.</p>
          </div>
        ) : (
          <form onSubmit={async (e) => { e.preventDefault(); setError(""); const fields = new FormData(e.currentTarget); try { const result = await mutation.mutateAsync({ data: { name: String(fields.get("name")), email: String(fields.get("email")), subject: String(fields.get("subject")), message: String(fields.get("message")), trap: String(fields.get("website") ?? "") } }); if(result.ok) setSent(true); else setError("Your message could not be saved. Please try again."); } catch { setError("We couldn’t send your message. Please try again."); } }} className="space-y-5 rounded-2xl border border-border bg-card p-8 shadow-card">
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-medium">Name<input required name="name" className={field} /></label>
              <label className="text-sm font-medium">Email<input required type="email" name="email" className={field} /></label>
            </div>
            <label className="block text-sm font-medium">Subject<input required name="subject" className={field} /></label>
            <label className="block text-sm font-medium">Message<textarea required name="message" rows={6} className={field} /></label>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <button disabled={mutation.isPending} type="submit" className="rounded-full bg-accent px-8 py-3 font-semibold text-accent-foreground hover:opacity-90">{mutation.isPending ? "Sending…" : "Send message"}</button>
          </form>
        )}
        <aside className="space-y-6">
          <div className="space-y-4 rounded-2xl bg-primary p-8 text-primary-foreground">
            <p className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-accent" />Tunis, Tunisia (address to be confirmed)</p>
            <p className="flex gap-3"><Mail className="h-5 w-5 shrink-0 text-accent" />hello@example.com</p>
            <p className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-accent" />+216 XX XXX XXX</p>
          </div>
          <div>
            <p className="font-semibold text-primary">Follow us</p>
            <div className="mt-3 space-y-3 rounded-xl border border-border p-4"><p className="flex items-center gap-2 text-sm"><MessageCircle className="h-5 w-5" /> WhatsApp · contact link not supplied yet</p><p className="text-sm text-muted-foreground">TikTok and social accounts will appear once the official links are provided. Use the message form in the meantime.</p></div>
          </div>
        </aside>
      </div>
    </div>
  );
}
