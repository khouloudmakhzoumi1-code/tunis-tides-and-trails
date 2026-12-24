import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Pause, Play, Waves } from "lucide-react";
import { IMAGES } from "@/lib/activities";
import { BrandLogo, LogoMark } from "./Logo";
import { LanguageSelector, useLanguage } from "./LanguageSelector";
const slides = [
  { image: IMAGES.heroKayak, label: "Sidi Bou Said · Sea kayaking" },
  { image: IMAGES.campingPines, label: "Gammarth · Under the pines" },
  { image: IMAGES.diving, label: "Carthage · Beneath the surface" },
  { image: IMAGES.paddle, label: "La Marsa · Slow mornings" },
];
const copy = {
  en: { tag: "LAND. SEA. A LITTLE MORE FREEDOM.", title: "Where the land meets your next adventure.", text: "Discover the coast, escape into nature, and experience a different side of Tunis. Your journey begins with Bar w Bhar.", start: "Login / Get Started", browse: "Explore as a guest" },
  fr: { tag: "LA TERRE. LA MER. LA LIBERTÉ.", title: "Entre terre et mer, l’aventure vous attend.", text: "Découvrez la côte, évadez-vous en pleine nature et explorez Tunis autrement. Votre voyage commence avec Bar w Bhar.", start: "Connexion / Commencer", browse: "Explorer sans compte" },
  ar: { tag: "البر. البحر. الحرية.", title: "بين البر والبحر، تبدأ مغامرتك.", text: "اكتشف الساحل واستمتع بالطبيعة وعش تجربة مختلفة في تونس العاصمة مع بر وبحر.", start: "تسجيل الدخول / ابدأ", browse: "استكشف كضيف" },
};
export function WelcomeExperience() {
  const [intro, setIntro] = useState(true);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const { language } = useLanguage();
  const t = copy[language];
  useEffect(() => {
    sessionStorage.setItem("bar-w-bhar-welcome", "seen");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPlaying(!reduce);
    if (reduce) { setIntro(false); return; }
    const timer = window.setTimeout(() => setIntro(false), 2200);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (!playing || intro) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % slides.length), 6500);
    return () => clearInterval(timer);
  }, [playing, intro]);
  return <section className="relative min-h-svh overflow-hidden bg-primary text-primary-foreground" aria-label="Welcome to Bar w Bhar">
    {slides.map((s, i) => <img key={s.label} src={s.image} alt="" width={1672} height={941} fetchPriority={i === 0 ? "high" : "low"} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"} ${playing && i === index ? "cinematic-image" : ""}`} />)}
    <div className="absolute inset-0 bg-hero-overlay" />
    <div className="relative mx-auto flex min-h-svh max-w-7xl flex-col px-6 py-6 md:px-12 md:py-9">
      <header className="flex items-center justify-between gap-4"><Link to="/" aria-label="Bar w Bhar home" className="rounded-xl bg-card p-2"><BrandLogo className="w-28" /></Link><LanguageSelector /></header>
      <div dir={language === "ar" ? "rtl" : "ltr"} className="my-auto max-w-3xl py-16 motion-enter">
        <p className="mb-6 flex items-center gap-3 text-xs font-semibold tracking-[0.24em] text-secondary"><span className="h-px w-10 bg-secondary" />{t.tag}</p>
        <h1 className="font-display text-5xl leading-[1.05] md:text-7xl lg:text-8xl">{t.title}</h1>
        <p className="mt-7 max-w-lg text-base leading-relaxed text-primary-foreground/85 md:text-lg">{t.text}</p>
        <div className="mt-9 flex flex-wrap items-center gap-5"><Link to="/auth" className="inline-flex items-center gap-4 rounded-full bg-secondary px-7 py-4 font-semibold text-secondary-foreground transition-transform hover:-translate-y-1">{t.start}<ArrowRight className="h-5 w-5" /></Link><Link to="/" className="text-sm underline underline-offset-8">{t.browse}</Link></div>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-5 border-t border-primary-foreground/25 pt-6">
        <div><p className="text-xs tracking-[0.18em] text-secondary">TUNIS · ARAB TOURISM CAPITAL 2027</p><p className="mt-2 text-sm">{slides[index]?.label}</p><p className="mt-1 text-xs text-primary-foreground/60">Illustrative photography</p></div>
        <div className="flex items-center gap-3">{slides.map((s,i) => <button key={s.label} aria-label={`Show photo ${i + 1}`} aria-pressed={index === i} onClick={() => { setIndex(i); setPlaying(false); }} className={`h-2 rounded-full transition-all ${index === i ? "w-9 bg-secondary" : "w-3 bg-primary-foreground/50"}`} />)}<button aria-label={playing ? "Pause photos" : "Play photos"} onClick={() => setPlaying(!playing)} className="ml-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary-foreground/40">{playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</button></div>
      </div>
    </div>
    {intro && <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-background text-primary" aria-label="Brand introduction"><div className="logo-reveal rounded-3xl bg-card p-8"><LogoMark className="h-40 w-44" /></div><p className="motion-enter mt-8 font-display text-4xl tracking-widest">BAR W BHAR</p><p className="mt-4 flex items-center gap-3 text-sm tracking-widest text-chocolate"><Waves className="h-4 w-4" /> LAND & SEA</p><button onClick={() => setIntro(false)} className="absolute bottom-10 rounded-full border border-border px-5 py-2 text-sm">Skip intro</button></div>}
  </section>;
}
