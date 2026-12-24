import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Eye, EyeOff } from "lucide-react";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { Button } from "@/components/ui/button";
import { IMAGES } from "@/lib/activities";
import { registrationError } from "@/lib/journey-validation";
import { useAccount } from "@/hooks/use-account";
import { BrandLogo } from "./Logo";
import { LanguageSelector, useLanguage } from "./LanguageSelector";
const texts = {
  en: { title: "Welcome Back", signup: "Your adventure starts here", sub: "Sign in to continue your adventure.", email: "Email address", password: "Password", name: "Full name", confirm: "Confirm password", login: "Login", create: "Create account", remember: "Remember me", forgot: "Forgot password?" },
  fr: { title: "Bon retour", signup: "Votre aventure commence ici", sub: "Connectez-vous pour continuer votre aventure.", email: "Adresse e-mail", password: "Mot de passe", name: "Nom complet", confirm: "Confirmer le mot de passe", login: "Connexion", create: "Créer un compte", remember: "Se souvenir de moi", forgot: "Mot de passe oublié ?" },
  ar: { title: "مرحباً بعودتك", signup: "مغامرتك تبدأ هنا", sub: "سجل الدخول لمواصلة مغامرتك.", email: "البريد الإلكتروني", password: "كلمة المرور", name: "الاسم الكامل", confirm: "تأكيد كلمة المرور", login: "تسجيل الدخول", create: "إنشاء حساب", remember: "تذكرني", forgot: "نسيت كلمة المرور؟" },
};
export function AuthScreen({ mode = "login" }: { mode?: "login" | "signup" }) {
  const signup = mode === "signup";
  const navigate = useNavigate(); const { user, ready } = useAccount();
  const { language } = useLanguage(); const t = texts[language];
  const [remember, setRemember] = useState(true); const [show, setShow] = useState(false); const [busy, setBusy] = useState(false);
  const [error, setError] = useState(""); const [notice, setNotice] = useState("");
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [confirm, setConfirm] = useState(""); const [name, setName] = useState("");
  useEffect(() => { if (ready && user && !notice) void navigate({ to: "/", replace: true }); }, [ready, user, navigate, notice]);
  const field = "mt-2 h-12 w-full rounded-xl border border-input bg-card px-4 text-sm outline-hidden transition-shadow focus:ring-2 focus:ring-ring";
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setError(""); setNotice("");
    if (signup) { const validation = registrationError(password, confirm); if (validation) { setError(validation); return; } }
    localStorage.setItem("bar-w-bhar-remember", remember ? "yes" : "session");
    sessionStorage.setItem("bar-w-bhar-session", "active");
    setBusy(true);
    try {
      if (signup) {
        const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name }, emailRedirectTo: window.location.origin } });
        if (error) setError(error.message); else if (!data.session) setNotice("Check your email to confirm your account before signing in."); else await navigate({ to: "/" });
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) setError("Unable to sign in. Check your email and password, and confirm your email if you just registered."); else await navigate({ to: "/" });
      }
    } catch { setError("We couldn’t connect. Please try again."); } finally { setBusy(false); }
  }
  async function social(provider: "google" | "lovable") {
    setBusy(true); setError("");
    try { const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: window.location.origin }); if (result.error) setError(result.error.message); else if (!result.redirected) await navigate({ to: "/" }); } catch { setError("Sign-in could not open. Please try again."); } finally { setBusy(false); }
  }
  return <div className="grid min-h-svh lg:grid-cols-2">
    <aside className="relative hidden overflow-hidden bg-primary lg:block"><img src={IMAGES.heroKayak} alt="Kayaking on the Mediterranean coast" width={1672} height={941} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover cinematic-image" /><div className="absolute inset-0 bg-hero-overlay" /><div className="relative flex h-full flex-col justify-between p-12 text-primary-foreground"><Link to="/welcome" className="inline-flex items-center gap-2 text-sm"><ArrowLeft className="h-4 w-4" /> Back to the journey</Link><div className="max-w-lg"><p className="text-xs tracking-[0.25em] text-secondary">BETWEEN LAND & SEA</p><h2 className="mt-5 font-display text-6xl leading-tight">A little closer to nature.<br />A little further from ordinary.</h2><p className="mt-6 text-sm text-primary-foreground/75">Sidi Bou Said · Tunis, Tunisia</p></div></div></aside>
    <div className="flex flex-col bg-background px-6 py-7 sm:px-12"><div className="flex items-center justify-between gap-4"><Link to="/welcome" className="rounded-xl bg-card p-2"><BrandLogo className="w-28" /></Link><LanguageSelector /></div><div dir={language === "ar" ? "rtl" : "ltr"} className="motion-enter mx-auto my-auto w-full max-w-md py-10"><p className="text-xs font-semibold tracking-[0.2em] text-chocolate">BAR W BHAR · بر وبحر</p><h1 className="mt-4 font-display text-4xl text-primary md:text-5xl">{signup ? t.signup : t.title}</h1><p className="mt-3 text-muted-foreground">{t.sub}</p>
      {notice ? <div role="status" className="mt-8 rounded-2xl bg-secondary p-6"><p>{notice}</p><Link to="/auth" className="mt-4 inline-block font-semibold underline">Back to login</Link></div> : <form onSubmit={submit} className="mt-8 space-y-5">
      {signup && <label className="block text-sm font-medium">{t.name}<input aria-label="Full name" required maxLength={120} autoComplete="name" value={name} onChange={e=>setName(e.target.value)} className={field} /></label>}
      <label className="block text-sm font-medium">{t.email}<input aria-label="Email address" type="email" required autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" className={field} /></label>
      <label className="block text-sm font-medium">{t.password}<span className="relative block"><input aria-label="Password" type={show ? "text" : "password"} required autoComplete={signup ? "new-password" : "current-password"} value={password} onChange={e=>setPassword(e.target.value)} className={`${field} pr-12`} /><button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={()=>setShow(!show)} className="absolute right-3 top-5 text-muted-foreground">{show ? <EyeOff className="h-5 w-5"/> : <Eye className="h-5 w-5"/>}</button></span></label>
      {signup && <label className="block text-sm font-medium">{t.confirm}<input aria-label="Confirm password" type={show ? "text" : "password"} required autoComplete="new-password" value={confirm} onChange={e=>setConfirm(e.target.value)} className={field} /></label>}
      {!signup && <div className="flex items-center justify-between gap-3 text-sm"><label className="flex items-center gap-2"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} />{t.remember}</label><Link to="/forgot-password" className="font-medium text-primary underline-offset-4 hover:underline">{t.forgot}</Link></div>}
      <p className="text-xs text-muted-foreground">{signup ? "Use at least 8 characters. Email confirmation is required." : "Uncheck Remember me to sign out when this browser session ends."}</p>
      {error && <p role="alert" className="rounded-xl bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
      <Button type="submit" disabled={busy} className="h-12 w-full rounded-full">{busy ? "Please wait…" : signup ? t.create : t.login}<ArrowRight /></Button></form>}
      <div className="my-6 flex items-center gap-4 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border"/>or continue with<span className="h-px flex-1 bg-border"/></div><div className="grid gap-3">
      <Button variant="outline" disabled={busy} onClick={()=>social("google")} className="google-signin h-12 w-full gap-2.5 rounded-full"><svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px]"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>Continue with Google</Button>
      <Button variant="outline" disabled={busy} onClick={()=>social("lovable")} className="h-12 w-full rounded-full"><LovableMark />Continue with Lovable</Button></div>
      <p className="mt-7 text-center text-sm text-muted-foreground">{signup ? "Already have an account?" : "New to Bar w Bhar?"} <Link to={signup ? "/auth" : "/signup"} className="font-semibold text-primary underline">{signup ? "Login" : "Sign Up"}</Link></p><Link to="/" className="mt-5 block text-center text-xs text-muted-foreground underline">Explore as a guest</Link>
    </div><p className="text-center text-xs text-muted-foreground">Tunis · Arab Tourism Capital 2027</p></div>
  </div>;
}
