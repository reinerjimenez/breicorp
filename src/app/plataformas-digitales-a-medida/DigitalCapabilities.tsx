import Image, { type ImageProps } from "next/image";
import { Blocks, Code2, Globe2, Layers3, Workflow } from "lucide-react";
import type { ReactNode } from "react";
import styles from "./digital-capabilities.module.css";

type Artwork = Pick<ImageProps, "src" | "alt">;
type Visual = "hero" | "web" | "app" | "system" | "automation";

const artwork: Partial<Record<Visual, Artwork>> = {
  hero: {
    src: "/images/home/Núcleo-tecnológico-modular-en-vidrio.webp",
    alt: "Núcleo tecnológico de vidrio conectado a módulos de una plataforma digital",
  },
  web: {
    src: "/images/home/Diseño-web-adaptable-en-ventanas-flotantes.webp",
    alt: "Vista conceptual de un sitio web adaptado a dos anchos de pantalla",
  },
  app: {
    src: "/images/home/Panel-kanban-oscuro-con-flecha-naranja-сияющая.webp",
    alt: "Tablero de tareas con columnas y una flecha que indica el avance",
  },
  system: {
    src: "/images/home/Flujo-de-trabajo-inteligente-en-3D.webp",
    alt: "Módulos conectados que representan un flujo de trabajo interno",
  },
  automation: {
    src: "/images/home/Flujo-de-automatización-con-decisiones.webp",
    alt: "Diagrama de automatización con un nodo de decisión y dos rutas",
  },
};

const solutions = [
  { visual: "app", icon: Layers3, title: "Aplicaciones web", text: "Organiza tareas, información y flujos de trabajo con herramientas accesibles desde el navegador." },
  { visual: "system", icon: Blocks, title: "Sistemas internos", text: "Unifica reglas, vistas y procesos propios de tu equipo en una herramienta pensada para tu operación." },
  { visual: "web", icon: Globe2, title: "Páginas web", text: "Presenta tus servicios y facilita que tus clientes encuentren información, hagan consultas o te contacten." },
  { visual: "automation", icon: Workflow, title: "Automatización de procesos", text: "Reduce tareas repetitivas con flujos que conectan pasos, aplican reglas y avisan cuándo se necesita una revisión." },
] as const;

function VisualFrame({ visual, label, children }: { visual: Visual; label: string; children: ReactNode }) {
  const image = artwork[visual];
  return (
    <div className={visual === "hero" ? styles.heroVisual : styles.frame} aria-hidden={image ? undefined : true}>
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={visual === "hero"}
          sizes={
            visual === "hero"
              ? "(min-width: 1280px) 544px, (min-width: 1024px) 45vw, calc(100vw - 32px)"
              : visual === "app" || visual === "automation"
                ? "(min-width: 1280px) 640px, (min-width: 1024px) 52vw, (min-width: 768px) 44vw, calc(100vw - 72px)"
                : "(min-width: 1280px) 440px, (min-width: 1024px) 37vw, (min-width: 768px) 44vw, calc(100vw - 72px)"
          }
          className="object-contain"
        />
      ) : (
        <>
          <div className={styles.frameLabel}><span />{label}</div>
          {children}
        </>
      )}
    </div>
  );
}

export function DigitalHeroVisual() {
  return (
    <VisualFrame visual="hero" label="BREICORP / Desarrollo digital">
      <div className={styles.heroDiagram}>
        <svg viewBox="0 0 440 220" fill="none" className="absolute inset-0 size-full" aria-hidden="true">
          <path d="M45 30H146L220 110L294 30H395M45 190H146L220 110L294 190H395" stroke="currentColor" strokeOpacity=".55" />
          <circle cx="220" cy="110" r="62" stroke="currentColor" strokeOpacity=".4" strokeDasharray="3 5" />
          <circle cx="220" cy="110" r="85" stroke="currentColor" strokeOpacity=".23" />
          <path d="M146 30h1m148 0h1M146 190h1m146 0h1" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
        </svg>
        <span className={styles.core}><Code2 className="size-7 sm:size-9" /></span>
        <div className={styles.diagramLabels}><span>Web</span><span>Apps</span><span>Sistemas</span><span>Automatización</span></div>
      </div>
      <div className={styles.frameCaption}>Mapa conceptual de capacidades</div>
    </VisualFrame>
  );
}

function CapabilityVisual({ visual }: { visual: Exclude<Visual, "hero"> }) {
  if (visual === "web" || visual === "app") {
    return (
      <VisualFrame visual={visual} label={visual === "web" ? "Sitio adaptable" : "Panel de trabajo"}>
        <svg viewBox="0 0 340 120" fill="none" className={styles.mockup} aria-hidden="true">
          <rect x="30" y="10" width="280" height="99" rx="8" stroke="white" strokeOpacity=".3" fill="#161616" />
          <path d="M30 29H310" stroke="white" strokeOpacity=".2" />
          <path d="M43 20h1m7 0h1m7 0h1" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          {visual === "web" ? <>
            <path d="M49 49h73m-73 12h96m-96 11h56" stroke="white" strokeOpacity=".42" strokeWidth="4" strokeLinecap="round" />
            <rect x="48" y="84" width="54" height="11" rx="4" fill="currentColor" />
            <rect x="170" y="42" width="115" height="54" rx="5" stroke="currentColor" strokeOpacity=".6" />
            <path d="m176 87 33-27 24 17 26-25 21 22" stroke="currentColor" strokeOpacity=".8" />
          </> : <>
            <path d="M44 46h39m-39 13h32m-32 13h25m-25 13h35M96 29v80" stroke="white" strokeOpacity=".24" strokeWidth="3" />
            <path d="M116 48h72m-72 46h172" stroke="white" strokeOpacity=".35" strokeWidth="3" />
            <path d="M127 84V72m31 12V63m31 21V69m31 15V54m31 30V43m31 41V51" stroke="currentColor" strokeWidth="11" strokeLinecap="round" />
          </>}
        </svg>
      </VisualFrame>
    );
  }

  return (
    <VisualFrame visual={visual} label={visual === "system" ? "Reglas de operación" : "Flujo automatizado"}>
      {visual === "system" ? (
        <div className={styles.code}>
          <span>{"// Ejemplo conceptual"}</span>
          <div><b>si</b> solicitud.completa</div>
          <div>&nbsp;&nbsp; asignar_a(equipo)</div>
          <div><b>si no</b> → solicitar_datos()</div>
        </div>
      ) : (
        <div className={styles.flow}>
          <span>Entrada</span><i /><span>Reglas</span><i /><span>Acción</span>
        </div>
      )}
    </VisualFrame>
  );
}

export function DigitalCapabilities() {
  return (
    <section className={styles.section} aria-labelledby="digital-capabilities">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-4 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Qué podemos desarrollar</p>
            <h2 id="digital-capabilities" className="mt-3 max-w-2xl text-balance text-3xl font-black tracking-tight text-black sm:text-5xl">
              La herramienta adecuada para tu operación
            </h2>
          </div>
          <p className="max-w-lg leading-7 text-slate-600">
            No todo requiere un sistema grande. Identificamos qué tarea, consulta o coordinación necesita mejorar y evaluamos la solución que mejor encaje.
          </p>
        </div>
        <div className={styles.grid}>
          {solutions.map(({ visual, icon: Icon, title, text }, index) => (
            <article key={visual} className={styles.card}>
              <div className="flex items-center justify-between">
                <Icon className="size-5 text-orange-300" aria-hidden="true" />
                <span aria-hidden="true" className="font-mono text-xs tracking-widest text-neutral-400">0{index + 1}</span>
              </div>
              <h3 className="mt-4 text-2xl font-black tracking-tight text-white">{title}</h3>
              <p className="mb-5 mt-2 max-w-md text-sm leading-6 text-neutral-300">{text}</p>
              <CapabilityVisual visual={visual} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
