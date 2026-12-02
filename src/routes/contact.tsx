import { createFileRoute } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { useState } from "react";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "Get in touch with the Tunis Outdoor Experiences team."),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  const field = "mt-1 w-full rounded-xl border border-input bg-card px-4 py-3 text-sm outline-hidden focus:ring-2 focus:ring-ring";
  return (
    <div className="mx-auto max-w-6xl px-5 pt-10">
      <h1 className="font-display text-4xl text-primary md:text-5xl">Contact us</h1>
      <p className="mt-2 text-muted-foreground">Questions, partnership ideas or feedback — we'd love to hear from you.</p>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        {sent ? (
          <div className="rounded-2xl bg-secondary p-10 text-center">
            <h2 className="font-display text-2xl text-primary">Thank you!</h2>
            <p className="mt-2 text-secondary-foreground/80">Your message has been noted. Message sending will be connected soon.</p>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-5 rounded-2xl border border-border bg-card p-8 shadow-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-medium">Name<input required name="name" className={field} /></label>
              <label className="text-sm font-medium">Email<input required type="email" name="email" className={field} /></label>
            </div>
            <label className="block text-sm font-medium">Subject<input required name="subject" className={field} /></label>
            <label className="block text-sm font-medium">Message<textarea required name="message" rows={6} className={field} /></label>
            <button type="submit" className="rounded-full bg-accent px-8 py-3 font-semibold text-accent-foreground hover:opacity-90">Send message</button>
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
            <div className="mt-3 flex gap-3">
              {[Instagram, Facebook, Youtube].map((I, i) => (
                <a key={i} href="#" aria-label="Social media link" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border hover:bg-muted"><I className="h-5 w-5" /></a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
