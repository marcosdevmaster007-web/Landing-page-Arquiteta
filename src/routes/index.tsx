import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import portraitImg from "../assets/beatriz-portrait.jpg";
import livingRoomImg from "../assets/project-living-room.jpg";
import bathroomImg from "../assets/project-bathroom.jpg";
import kitchenImg from "../assets/project-kitchen.jpg";

// TODO: substituir pelo número real de WhatsApp (formato DDI + DDD + número, sem símbolos)
const WHATSAPP_NUMBER = "5511999999999";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Olá Beatriz, vim pelo site e gostaria de conversar sobre um projeto.",
)}`;

// TODO: substituir pelo handle real do Instagram (sem o @)
const INSTAGRAM_HANDLE = "beatrizmoura.arq";
const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;

const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Serviços", href: "#servicos" },
  { label: "Contato", href: "#contato" },
];

const PROJECTS = [
  {
    title: "Cobertura Pinheiros",
    category: "Interiores",
    year: "2023",
    image: livingRoomImg,
  },
  {
    title: "Office Executive",
    category: "Comercial",
    year: "2024",
    image: bathroomImg,
  },
  {
    title: "Villa Mantiqueira",
    category: "Arquitetura",
    year: "2022",
    image: kitchenImg,
  },
];

const SERVICES = [
  {
    num: "01",
    title: "Arquitetura Residencial",
    desc: "Projetos autorais de casas e apartamentos que unem conforto, luz natural e materialidade.",
  },
  {
    num: "02",
    title: "Interiores Corporativos",
    desc: "Ambientes de alto padrão que reforçam a identidade de marcas exclusivas.",
  },
  {
    num: "03",
    title: "Consultoria de Luxo",
    desc: "Curadoria de mobiliário, acabamentos e iluminação para espaços harmoniosos.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Beatriz Moura Arquitetura | Projetos de Alto Padrão" },
      {
        name: "description",
        content:
          "Beatriz Moura — arquiteta especialista em projetos residenciais e interiores de alto padrão. Luxo contemporâneo e conforto essencial.",
      },
      { property: "og:title", content: "Beatriz Moura Arquitetura" },
      {
        property: "og:description",
        content:
          "Arquitetura de alto padrão e interiores autorais que unem o luxo contemporâneo ao conforto essencial.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.89 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.743-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" strokeWidth="1.5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeWidth="1.5" d="M3 7h18M3 12h18M3 17h18" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeWidth="1.5" d="M6 6l12 12M6 18L18 6" />
    </svg>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <div className="min-h-screen bg-dark-bg font-sans text-white antialiased selection:bg-gold/30">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-dark-bg/80 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <a
            href="#inicio"
            className="font-serif text-xl uppercase tracking-[0.2em] text-gold sm:text-2xl"
          >
            Beatriz Moura
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => setMenuOpen(true)}
            className="text-gold md:hidden"
            aria-label="Abrir menu"
          >
            <MenuIcon className="h-6 w-6" />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] md:hidden ${
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMenuOpen(false)}
        />
        {/* Panel */}
        <aside
          className={`absolute right-0 top-0 flex h-full w-80 max-w-[85vw] flex-col border-l border-white/10 bg-dark-surface px-8 py-10 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-serif text-lg uppercase tracking-[0.2em] text-gold">
              Menu
            </span>
            <button
              onClick={() => setMenuOpen(false)}
              className="text-white/70 transition-colors hover:text-gold"
              aria-label="Fechar menu"
            >
              <CloseIcon className="h-6 w-6" />
            </button>
          </div>

          <nav className="mt-16 flex flex-col gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-serif text-2xl text-white/90 transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto border-t border-white/10 pt-8">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 text-gold transition-colors hover:text-gold-light"
            >
              <InstagramIcon className="h-6 w-6" />
              <span className="text-sm uppercase tracking-[0.2em]">@{INSTAGRAM_HANDLE}</span>
            </a>
          </div>
        </aside>
      </div>

      {/* Hero */}
      <section id="inicio" className="relative px-6 pb-20 pt-32 sm:pt-40">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <p className="mb-6 text-xs uppercase tracking-[0.4em] text-gold">
              Arquitetura & Interiores
            </p>
            <h1 className="font-serif text-5xl leading-tight sm:text-6xl lg:text-7xl">
              Arquitetura que <br />
              <span className="italic text-gold">conta histórias.</span>
            </h1>
            <p className="mb-10 mt-8 max-w-md text-lg leading-relaxed text-white/60">
              Especialista em interiores de alto padrão e projetos residenciais
              que unem o luxo contemporâneo ao conforto essencial.
            </p>
            <a
              href="#projetos"
              className="inline-block border border-gold px-8 py-4 text-xs uppercase tracking-[0.3em] text-gold transition-all duration-500 hover:bg-gold hover:text-dark-bg"
            >
              Conhecer Projetos
            </a>
          </div>

          <div className="order-1 lg:order-2">
            <div className="aspect-[4/5] w-full overflow-hidden bg-dark-surface">
              <img
                src={portraitImg}
                alt="Retrato da arquiteta Beatriz Moura"
                width={800}
                height={1000}
                className="h-full w-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="border-t border-white/5 px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div className="aspect-[4/5] w-full overflow-hidden bg-dark-surface">
            <img
              src={livingRoomImg}
              alt="Projeto de interiores de Beatriz Moura"
              width={800}
              height={1000}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.4em] text-gold">Sobre</p>
            <h2 className="font-serif text-3xl leading-tight sm:text-4xl">
              Silêncio, luz e a verdade dos materiais.
            </h2>
            <p className="mt-8 max-w-lg leading-relaxed text-white/60">
              Beatriz Moura acredita que o verdadeiro luxo não está no excesso,
              mas na precisão do gesto. Com mais de uma década de atuação em
              projetos residenciais e corporativos, seu estúdio cria espaços
              que dialogam com a luz natural e a essência de quem os habita.
            </p>
            <p className="mt-4 max-w-lg leading-relaxed text-white/60">
              Cada projeto é tratado como uma obra única, respeitando o contexto,
              a materialidade e o desejo silencioso de transcendência.
            </p>
            <div className="mt-10 flex gap-10">
              <div>
                <div className="font-serif text-4xl text-gold">12+</div>
                <p className="mt-1 text-xs uppercase tracking-widest text-white/40">
                  Anos de experiência
                </p>
              </div>
              <div>
                <div className="font-serif text-4xl text-gold">80+</div>
                <p className="mt-1 text-xs uppercase tracking-widest text-white/40">
                  Projetos entregues
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projetos */}
      <section id="projetos" className="bg-dark-surface px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <p className="mb-4 text-xs uppercase tracking-[0.4em] text-gold">Portfólio</p>
            <h2 className="font-serif text-3xl sm:text-4xl">Trabalhos Selecionados</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project, i) => (
              <div
                key={project.title}
                className={`group cursor-pointer ${i % 2 === 1 ? "md:mt-12" : ""}`}
              >
                <div className="mb-6 aspect-square w-full overflow-hidden bg-dark-bg">
                  <img
                    src={project.image}
                    alt={project.title}
                    width={800}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-serif text-xl transition-colors group-hover:text-gold">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm uppercase tracking-widest text-white/40">
                  {project.category} • {project.year}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <p className="mb-4 text-xs uppercase tracking-[0.4em] text-gold">Serviços</p>
            <h2 className="font-serif text-3xl sm:text-4xl">Curadoria de Espaços</h2>
          </div>

          <div className="grid gap-px bg-white/5 md:grid-cols-3">
            {SERVICES.map((service) => (
              <div
                key={service.num}
                className="bg-dark-bg p-10 transition-colors hover:bg-dark-surface"
              >
                <span className="font-serif text-3xl text-gold">{service.num}</span>
                <h3 className="mt-4 font-serif text-2xl">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/50">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimento */}
      <section className="bg-dark-surface px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-8 flex justify-center">
            <div className="h-px w-12 bg-gold" />
          </div>
          <blockquote className="font-serif text-2xl italic leading-tight text-white/90 sm:text-3xl">
            “A Beatriz conseguiu traduzir nosso desejo de silêncio e paz em uma
            estrutura física. Sua visão sobre a luz natural mudou nossa forma de
            viver.”
          </blockquote>
          <cite className="mt-8 block text-xs uppercase not-italic tracking-[0.3em] text-gold">
            Família Cavalcanti — Cobertura Pinheiros
          </cite>
        </div>
      </section>

      {/* Contato / Footer */}
      <footer id="contato" className="border-t border-white/5 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-start justify-between gap-12 md:flex-row">
            <div className="max-w-lg">
              <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
                Vamos criar o seu <span className="italic text-gold">refúgio</span>?
              </h2>
              <p className="mt-6 text-white/60">
                Atendimento exclusivo sob agendamento. Conte sobre o seu
                projeto — será um prazer ouvir.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 bg-gold px-8 py-4 text-xs uppercase tracking-[0.3em] text-dark-bg transition-colors hover:bg-gold-light"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Falar no WhatsApp
              </a>
            </div>

            <div className="flex flex-col gap-4">
              <a
                href="mailto:contato@beatrizmoura.arq"
                className="font-serif text-xl transition-colors hover:text-gold"
              >
                contato@beatrizmoura.arq
              </a>
              <p className="text-sm text-white/40">+55 11 99876-5432</p>
              <p className="text-sm text-white/40">Av. Europa, 1200 — Jardins, SP</p>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center gap-3 text-gold transition-colors hover:text-gold-light"
              >
                <InstagramIcon className="h-5 w-5" />
                <span className="text-xs uppercase tracking-[0.2em]">
                  @{INSTAGRAM_HANDLE}
                </span>
              </a>
            </div>
          </div>

          <div className="mt-20 flex flex-col justify-between border-t border-white/5 pt-8 text-[10px] uppercase tracking-[0.2em] text-white/30 md:flex-row">
            <span>© 2026 Beatriz Moura Arquitetura</span>
            <span className="mt-4 md:mt-0">Todos os direitos reservados</span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition-transform duration-300 hover:scale-110 sm:bottom-8 sm:right-8"
        aria-label="Falar no WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-gold opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-40" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </a>
    </div>
  );
}
