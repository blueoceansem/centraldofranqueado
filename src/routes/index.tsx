import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitDemo } from "@/lib/demo.functions";
import {
  Calendar, MessageSquareOff, Files, Search, BellRing, FolderSync, Headset, Rocket, Video, Plug, HeartHandshake,
  Code2, LayoutGrid, Scale, Star, MessageCircle, FileText, Users, CheckCircle2,
} from "lucide-react";
import logoDark from "@/assets/logo-dark.svg";
import logoLight from "@/assets/logo-light.svg";
import hero from "@/assets/hero-gestora.png";
import studioLogo from "@/assets/studio-meus-cilios.png.asset.json";
import patagoniaLogo from "@/assets/patagonia.png.asset.json";
import luganoLogo from "@/assets/lugano.png.asset.json";
import futuroLogo from "@/assets/franquias-do-futuro.png.asset.json";
import barLogo from "@/assets/bar-do.png.asset.json";
import bellaLogo from "@/assets/bella-gula.png.asset.json";
import balanceadoLogo from "@/assets/balanceado.png.asset.json";
import bancaLogo from "@/assets/banca-40.png.asset.json";
import doffeeLogo from "@/assets/doffee.png.asset.json";
import bubbleLogo from "@/assets/bubble-mix.png.asset.json";
import connectLogo from "@/assets/connect-serasa-experian.png.asset.json";
import saudeLogo from "@/assets/saude-no-copo.png.asset.json";
import zappimLogo from "@/assets/zappim.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Central do Franqueado — Comunicação da rede em um só lugar" },
      { name: "description", content: "Comunicados, arquivos, artes e suporte às unidades em um só lugar, sabendo quem enviou e quem visualizou." },
      { property: "og:title", content: "Central do Franqueado — Comunicação da rede em um só lugar" },
      { property: "og:description", content: "Pare de perder a comunicação da sua rede em grupos de WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.15 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function R({ children, d = 0, className = "" }: { children: ReactNode; d?: number; className?: string }) {
  return <div className={`reveal ${className}`} style={{ transitionDelay: `${d}ms` }}>{children}</div>;
}

function CTA({ children, variant = "lime" }: { children: ReactNode; variant?: "lime" | "brand" }) {
  const v = variant === "lime" ? "bg-lime text-navy hover:brightness-95" : "bg-brand text-primary-foreground hover:brightness-110";
  return (
    <a href="#demo" className={`inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold shadow-soft transition hover:-translate-y-0.5 ${v}`}>
      <Calendar className="h-5 w-5" /> {children}
    </a>
  );
}

function FloatIcon({ icon: I, className, delay = 0 }: { icon: typeof Star; className: string; delay?: number }) {
  return (
    <div className={`absolute animate-floaty ${className}`} style={{ animationDelay: `${delay}s` }}>
      <div className="relative">
        <div className="absolute left-2 -top-2 h-16 w-16 rounded-2xl bg-periwinkle/50" />
        <div className="relative grid h-16 w-16 place-items-center rounded-2xl bg-periwinkle text-primary-foreground shadow-soft">
          <I className="h-7 w-7" />
        </div>
      </div>
    </div>
  );
}

const Eyebrow = ({ children, dark }: { children: ReactNode; dark?: boolean }) => (
  <span className={`mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest ${dark ? "bg-lime text-navy" : "bg-lilac text-brand"}`}>{children}</span>
);

function Index() {
  useReveal();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);

  const pains = [
    { i: MessageSquareOff, t: "O comunicado some no grupo e ninguém sabe quem leu." },
    { i: Files, t: "Manuais e artes circulam em versões diferentes." },
    { i: Search, t: "O suporte vira caça a mensagens em vários canais." },
  ];
  const feats = [
    { i: BellRing, t: "Comunicados com confirmação de leitura" },
    { i: FolderSync, t: "Arquivos, artes e mídias sempre atualizados" },
    { i: Headset, t: "Suporte com responsável e histórico" },
    { i: Rocket, t: "Implantação de novas unidades com etapas e responsáveis" },
    { i: Video, t: "Videoconferência nativa com gravação" },
    { i: Plug, t: "Integração via API com o ERP da rede" },
    { i: HeartHandshake, t: "Atendimento humano na implantação e no suporte" },
  ];
  const logos = [
    { name: "Studio Meus Cílios", asset: studioLogo },
    { name: "Patagonia", asset: patagoniaLogo },
    { name: "Lugano", asset: luganoLogo },
    { name: "Franquias do Futuro", asset: futuroLogo },
    { name: "Bar do", asset: barLogo },
    { name: "Bella Gula", asset: bellaLogo },
    { name: "Balanceado", asset: balanceadoLogo },
    { name: "Banca 40", asset: bancaLogo },
    { name: "Doffee", asset: doffeeLogo },
    { name: "Bubble Mix", asset: bubbleLogo },
    { name: "Connect Serasa Experian", asset: connectLogo },
    { name: "Saúde no Copo", asset: saudeLogo },
    { name: "Zappim", asset: zappimLogo },
  ];

  return (
    <div className="overflow-x-hidden bg-background font-sans text-foreground">
      {/* Header */}
      <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "bg-card/90 shadow-soft backdrop-blur" : "bg-transparent"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <img src={scrolled ? logoDark : logoLight} alt="Central do Franqueado" className="h-12 w-auto" />
          <a href="#demo" className={`hidden items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 sm:inline-flex ${scrolled ? "bg-brand text-primary-foreground" : "bg-card text-navy"}`}>
            <Calendar className="h-4 w-4" /> Agende sua demonstração!
          </a>
        </div>
      </header>

      {/* 1 Hero */}
      <section className="relative overflow-hidden bg-brand pt-28">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 lg:grid-cols-2">
          <div className="pb-16 lg:pb-28">
            <R><h1 className="text-4xl font-extrabold italic leading-[1.05] tracking-tight text-lime sm:text-5xl lg:text-6xl">Pare de perder a comunicação da sua rede em grupos de WhatsApp.</h1></R>
            <R d={150}><p className="mt-6 max-w-xl text-lg text-primary-foreground/85">Comunicados, arquivos, artes e suporte às unidades em um só lugar, sabendo quem enviou e quem visualizou. Ideal para redes de alimentação que precisam manter o padrão em cada loja.</p></R>
            <R d={300} className="mt-8"><CTA>Agende sua demonstração!</CTA></R>
          </div>
          <div className="relative h-[460px] self-end sm:h-[560px]">
            <div className="absolute -right-24 bottom-0 h-[62%] w-[115%] rounded-t-[5rem] bg-brand-soft/70" style={{ clipPath: "polygon(10% 0, 100% 0, 100% 100%, 0 100%)" }} />
            <div className="absolute -right-10 bottom-0 h-[48%] w-[100%] rounded-t-[4rem] bg-periwinkle/60" />
            <img src={hero} alt="Gestora de franquia sorrindo com tablet" width={1024} height={1152} className="reveal absolute bottom-0 left-1/2 h-full w-auto -translate-x-1/2 object-contain object-bottom" />
            <FloatIcon icon={MessageCircle} className="left-4 top-10" />
            <FloatIcon icon={FileText} className="right-6 top-2" delay={1} />
            <FloatIcon icon={Star} className="right-0 top-44" delay={2} />
            <FloatIcon icon={Users} className="left-0 top-56" delay={1.5} />
          </div>
        </div>
      </section>

      {/* 2 Pains */}
      <section className="bg-lilac py-24">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <R><Eyebrow>O problema</Eyebrow><h2 className="mx-auto max-w-3xl text-3xl font-bold text-navy sm:text-4xl">Quanto mais unidades, mais informação se perde.</h2></R>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {pains.map((p, k) => (
              <R key={k} d={k * 120}>
                <div className="group h-full rounded-3xl bg-card p-8 text-left shadow-soft transition hover:-translate-y-2">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-destructive/10 text-destructive"><p.i className="icon-wiggle h-7 w-7" /></div>
                  <p className="mt-6 text-lg font-medium text-navy">{p.t}</p>
                </div>
              </R>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Features */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <R className="text-center"><Eyebrow>A solução</Eyebrow><h2 className="mx-auto max-w-3xl text-3xl font-bold text-navy sm:text-4xl">Toda a comunicação com as unidades em uma plataforma.</h2></R>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {feats.map((f, k) => (
              <R key={k} d={(k % 4) * 100} className={k === 6 ? "sm:col-span-2 lg:col-span-2" : ""}>
                <div className={`group relative h-full overflow-hidden rounded-3xl p-7 transition hover:-translate-y-2 ${k === 6 ? "bg-brand text-primary-foreground" : "border border-border bg-card shadow-soft"}`}>
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-lime/30 transition group-hover:scale-150" />
                  <div className={`relative grid h-14 w-14 place-items-center rounded-2xl ${k === 6 ? "bg-lime text-navy" : "bg-brand text-primary-foreground"}`}><f.i className="icon-wiggle h-7 w-7" /></div>
                  <p className={`relative mt-6 text-lg font-semibold ${k === 6 ? "" : "text-navy"}`}>{f.t}</p>
                </div>
              </R>
            ))}
          </div>
          <R className="mt-12 text-center"><CTA variant="brand">Agende sua demonstração!</CTA></R>
        </div>
      </section>

      {/* 4 Social proof - break section */}
      <section className="relative overflow-hidden bg-brand py-24">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-[4rem] bg-brand-soft/40 rotate-12" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-[5rem] bg-periwinkle/30 -rotate-12" />
        <div className="relative mx-auto max-w-6xl px-6">
          <R className="text-center"><Eyebrow dark>Cases</Eyebrow><h2 className="text-3xl font-bold italic text-lime sm:text-4xl">Franqueadoras que já organizaram sua rede.</h2></R>
          <div className="mx-auto mt-14 max-w-4xl">
            <R>
              <div className="relative aspect-video overflow-hidden rounded-3xl bg-navy shadow-soft">
                <iframe
                  src="https://www.youtube.com/embed/cMBifgVLxBI"
                  title="Central do Franqueado — vídeo"
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </R>
          </div>
          <div className="mt-16 overflow-hidden">
            <div className="client-logo-track flex w-max animate-marquee" aria-label="Logos das redes">
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 items-center gap-6 pr-6" aria-hidden={copy === 1 ? true : undefined}>
                  {logos.map((logo) => (
                    <div key={logo.name} className="flex h-28 w-48 shrink-0 items-center justify-center rounded-lg bg-card px-5 py-4">
                      <img src={logo.asset.url} alt={copy === 0 ? logo.name : ""} className="max-h-20 max-w-full object-contain" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5 Pricing */}
      <section className="bg-lilac py-24">
        <div className="mx-auto max-w-6xl px-6">
          <R className="text-center"><Eyebrow>Investimento</Eyebrow><h2 className="mx-auto max-w-3xl text-3xl font-bold text-navy sm:text-4xl">Mais completo que montar internamente. Mais acessível do que você imagina.</h2></R>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[{ i: Code2, t: "Sem custo de desenvolvimento e manutenção" }, { i: LayoutGrid, t: "Planos modulares conforme o tamanho da rede" }, { i: Scale, t: "Já usa outra plataforma? Compare na demonstração." }].map((p, k) => (
              <R key={k} d={k * 120}>
                <div className="group flex h-full items-start gap-4 rounded-3xl bg-card p-7 shadow-soft transition hover:-translate-y-2">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-lime text-navy"><p.i className="icon-wiggle h-6 w-6" /></div>
                  <p className="text-lg font-semibold text-navy">{p.t}</p>
                </div>
              </R>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Form */}
      <section id="demo" className="relative overflow-hidden bg-brand py-24">
        <div className="absolute -right-40 -top-20 h-[30rem] w-[30rem] rounded-[6rem] bg-brand-soft/40 rotate-12" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
          <R>
            <h2 className="text-4xl font-extrabold italic leading-tight text-lime sm:text-5xl">Veja como funciona na sua rede.</h2>
            <ul className="mt-8 space-y-3 text-primary-foreground/90">
              {feats.slice(0, 4).map((f) => <li key={f.t} className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-lime" />{f.t}</li>)}
            </ul>
          </R>
          <R d={150}><DemoForm /></R>
        </div>
      </section>

      <footer className="bg-navy py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <img src={logoLight} alt="Central do Franqueado" className="h-10 w-auto" />
          <p className="text-sm text-primary-foreground/60">© {new Date().getFullYear()} Central do Franqueado</p>
        </div>
      </footer>
    </div>
  );
}

function DemoForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const sendDemo = useServerFn(submitDemo);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const fields = new FormData(event.currentTarget);
    const params = new URLSearchParams(window.location.search);
    const field = (name: string) => String(fields.get(name) ?? "").trim();
    setSending(true);
    setError(false);

    try {
      await sendDemo({
        data: {
          nome: field("nome"),
          email: field("email"),
          whatsapp: field("whatsapp"),
          rede: field("rede"),
          cargo: field("cargo"),
          unidades: field("unidades"),
          comunicacao: field("comunicacao"),
          utm_source: params.get("utm_source") ?? "",
          utm_medium: params.get("utm_medium") ?? "",
          utm_campaign: params.get("utm_campaign") ?? "",
          utm_content: params.get("utm_content") ?? "",
          utm_term: params.get("utm_term") ?? "",
        },
      });
    } catch {
      setError(true);
      setSending(false);
      return;
    }

    try {
      (window as Window & { fbq?: (command: string, event: string) => void }).fbq?.("track", "Lead");
    } catch {
      // A tracking error must not hide a successful submission.
    }
    setSent(true);
  }

  const input = "w-full rounded-xl border border-input bg-background px-4 py-3 text-navy outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/30";
  const Chips = ({ name, opts }: { name: string; opts: string[] }) => (
    <div className="flex flex-wrap gap-2">
      {opts.map((o) => (
        <label key={o} className="cursor-pointer">
          <input type="radio" name={name} value={o} required className="peer sr-only" />
          <span className="inline-block rounded-full border border-input px-4 py-2 text-sm text-navy transition peer-checked:border-brand peer-checked:bg-brand peer-checked:text-primary-foreground">{o}</span>
        </label>
      ))}
    </div>
  );
  if (sent) return (
    <div className="rounded-3xl bg-card p-10 text-center shadow-soft">
      <CheckCircle2 className="mx-auto h-14 w-14 text-brand" />
      <p className="mt-4 text-xl font-semibold text-navy">Recebemos seus dados! Em breve entraremos em contato.</p>
    </div>
  );
  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl bg-card p-8 shadow-soft">
      <input required name="nome" placeholder="Nome" className={input} />
      <input required name="email" type="email" placeholder="E-mail" className={input} />
      <input required name="whatsapp" type="tel" placeholder="WhatsApp" className={input} />
      <input required name="rede" placeholder="Nome da rede" className={input} />
      <div><p className="mb-2 text-sm font-semibold text-navy">Cargo</p><Chips name="cargo" opts={["Sócio/Fundador", "Diretor", "Gerente", "Outro"]} /></div>
      <div><p className="mb-2 text-sm font-semibold text-navy">Nº de unidades</p><Chips name="unidades" opts={["Até 9", "10-49", "50-149", "150+"]} /></div>
      <textarea required name="comunicacao" rows={3} placeholder="Como sua rede se comunica com os franqueados hoje?" className={input} />
      {error && <p role="alert" className="text-sm text-destructive">Não foi possível enviar seus dados. Tente novamente.</p>}
      <button type="submit" disabled={sending} className="w-full rounded-full bg-lime py-4 font-semibold text-navy transition hover:-translate-y-0.5 hover:brightness-95 disabled:opacity-70">
        {sending ? "Enviando…" : "Agendar minha demonstração!"}
      </button>
    </form>
  );
}
