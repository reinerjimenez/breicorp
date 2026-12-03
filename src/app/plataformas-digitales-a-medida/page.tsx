import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Code2,
  GitBranch,
} from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { SeoFaq } from "@/components/seo/SeoFaq";
import { PageHeader } from "@/components/shared/PageHeader";
import { createPageMetadata, getWhatsAppUrl, siteMetadata } from "@/config/company";
import { projectContact } from "@/config/projectContact";
import { DigitalCapabilities, DigitalHeroVisual } from "./DigitalCapabilities";

const path = "/plataformas-digitales-a-medida";
const title = "Desarrollo de software a medida en Perú";
const description =
  "Desarrollamos aplicaciones web y sistemas internos a medida para empresas en Perú. Cuéntanos qué proceso necesitas resolver y evaluamos tu proyecto.";
const projectContactHref = `/contacto?servicio=${projectContact.query}`;

const pageMetadata = createPageMetadata({
  title,
  description,
  path,
  keywords: [
    "plataformas digitales a medida",
    "desarrollo de aplicaciones web",
    "sistemas empresariales personalizados",
    "software a medida para empresas",
    "automatización digital",
  ],
});

const socialImage = {
  url: new URL("/images/og/Plataformas-digitales-a-medida-mejorado.webp", siteMetadata.siteUrl).toString(),
  width: 1734,
  height: 907,
  type: "image/webp",
  alt: "BREICORP — Plataformas digitales a medida: webs, aplicaciones y sistemas para empresas",
};

export const metadata = {
  ...pageMetadata,
  openGraph: { ...pageMetadata.openGraph, images: [socialImage] },
  twitter: {
    ...pageMetadata.twitter,
    card: "summary_large_image" as const,
    images: [{ url: socialImage.url, alt: socialImage.alt }],
  },
};

const stages = [
  {
    icon: GitBranch,
    title: "Entender la necesidad",
    text: "Revisamos el problema, quién utilizará la solución y cómo se realiza hoy el trabajo.",
  },
  {
    icon: Code2,
    title: "Definir el alcance",
    text: "Acordamos funciones prioritarias, información necesaria, dependencias y criterios de revisión.",
  },
  {
    icon: Bot,
    title: "Desarrollar y revisar",
    text: "El programador implementa la solución y puede apoyarse en herramientas de IA, incluido Codex, con revisión técnica humana.",
  },
];

const projectExamples = [
  {
    title: "Portal para clientes",
    text: "Reúne solicitudes, documentos y avisos de estado en un espacio al que cada cliente accede con su cuenta.",
  },
  {
    title: "Sistema de aprobaciones internas",
    text: "Define quién revisa cada solicitud, qué datos debe completar el equipo y cuándo se registra una decisión.",
  },
  {
    title: "Seguimiento de solicitudes o pedidos",
    text: "Consulta el estado de cada trámite o pedido, su responsable y las tareas pendientes desde una sola vista.",
  },
];

const faq = [
  {
    question: "¿Qué tipo de soluciones digitales puede desarrollar BREICORP?",
    answer:
      "Podemos evaluar páginas web, aplicaciones web, sistemas internos, automatizaciones e incorporación de funciones con inteligencia artificial. La solución concreta depende del objetivo, el alcance y la viabilidad técnica.",
  },
  {
    question: "¿La inteligencia artificial desarrolla el proyecto por sí sola?",
    answer:
      "No. Las herramientas de inteligencia artificial pueden apoyar ciertas tareas de desarrollo, pero el programador define la solución, revisa el código y valida el resultado dentro del alcance acordado.",
  },
  {
    question: "¿Puedo solicitar una solución aunque todavía no tenga todos los requisitos?",
    answer:
      "Sí. La conversación inicial ayuda a describir la necesidad, identificar a los usuarios y ordenar las funciones prioritarias antes de proponer un alcance.",
  },
  {
    question: "¿Cómo se determinan el costo y el plazo?",
    answer:
      "Se definen después de revisar requerimientos, integraciones, contenido, dependencias y criterios de entrega. Cada proyecto requiere una evaluación y propuesta propias.",
  },
  {
    question: "¿Las soluciones a medida son parte del ERP BREICORP?",
    answer:
      "Son una línea de desarrollo distinta de la plataforma ERP. Si la necesidad corresponde a ventas, inventario, facturación u otros módulos disponibles, primero se revisa si el producto existente ya la cubre.",
  },
];

export default function PlataformasDigitalesAMedidaPage() {
  return (
    <>
      <JsonLd
        type="Service"
        data={{
          name: "Desarrollo de software a medida para empresas",
          description,
          url: `${siteMetadata.siteUrl}${path}`,
          areaServed: { "@type": "Country", name: "Perú" },
          serviceType: [
            "Desarrollo de aplicaciones web",
            "Sistemas internos personalizados",
            "Desarrollo de páginas web",
            "Automatización digital",
          ],
        }}
      />

      <PageHeader
        path={path}
        badge="Desarrollo digital personalizado"
        title="Desarrollo de software a medida para empresas"
        description="Creamos aplicaciones web y sistemas internos para empresas peruanas que necesitan una herramienta adaptada a su forma de trabajar. También evaluamos páginas web, integraciones y automatizaciones cuando el proyecto las requiere."
        breadcrumbs={[
          { label: "Servicios empresariales", href: "/servicios-empresariales" },
          { label: "Plataformas digitales a medida" },
        ]}
        visual={<DigitalHeroVisual />}
        actions={
          <>
            <Link
              href={projectContactHref}
              data-analytics-event="contact_click"
              data-analytics-service={projectContact.analytics}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300"
            >
              Cuéntanos tu proyecto
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={getWhatsAppUrl(projectContact.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-event="whatsapp_click"
              data-analytics-service={projectContact.analytics}
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-neutral-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:border-emerald-400 hover:bg-emerald-400/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
            >
              Consultar por WhatsApp
            </a>
          </>
        }
      />

      <DigitalCapabilities />

      <section aria-labelledby="project-examples" className="border-b border-slate-200 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Ejemplos ilustrativos</p>
          <h2 id="project-examples" className="mt-3 text-3xl font-black tracking-tight text-slate-950">
            ¿Qué problema puede resolver un sistema a medida?
          </h2>
          <p className="mt-4 max-w-3xl leading-8 text-slate-600">
            Estos escenarios ilustran el tipo de proyecto que podemos evaluar. No son casos de clientes ni funcionalidades incluidas por defecto.
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {projectExamples.map((example) => (
              <li key={example.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="text-lg font-black text-slate-950">{example.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{example.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-neutral-800 bg-black py-14 text-white sm:py-18">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-400">Tecnología con revisión humana</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight">IA como apoyo al desarrollo, con criterio de programación</h2>
            <p className="mt-5 leading-8 text-neutral-300">
              El programador puede utilizar herramientas de inteligencia artificial, incluido Codex, para apoyar tareas del proceso. La IA no sustituye la definición del proyecto ni la revisión técnica, y su uso no garantiza un plazo ni amplía el alcance acordado.
            </p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
            {stages.map(({ icon: Icon, title: stageTitle, text }, index) => (
              <li key={stageTitle} className="rounded-2xl border border-neutral-800 bg-neutral-950 p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-5 text-xs font-bold uppercase tracking-widest text-orange-400">Etapa {index + 1}</p>
                <h3 className="mt-2 font-black text-white">{stageTitle}</h3>
                <p className="mt-2 text-sm leading-6 text-neutral-400">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-18">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <article>
            <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Alcance claro</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">Primero entendemos; luego estimamos</h2>
            <p className="mt-4 leading-8 text-slate-600">
              Antes de proponer un desarrollo, revisamos usuarios, tareas, datos, integraciones y prioridades. Con esa información se puede determinar si la idea es viable, qué conviene incluir primero y qué condiciones tendría el proyecto.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              La propuesta define las funciones incluidas, los criterios para probarlas, qué se entrega y en qué condiciones se ofrece soporte. El costo y el plazo se confirman después de revisar los requisitos y las dependencias.
            </p>
          </article>
          <aside className="rounded-2xl border border-orange-200 bg-white p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-950">¿Tu necesidad corresponde al ERP existente?</h3>
            <p className="mt-3 leading-7 text-slate-600">
              Si necesitas gestionar ventas, inventario y facturación y nuestro ERP ya cubre ese trabajo, conviene evaluar primero la plataforma existente. Si tu equipo requiere un flujo propio o una herramienta que el ERP no cubre, evaluamos un desarrollo a medida.
            </p>
            <Link href="/software-empresarial" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg font-bold text-orange-700 hover:text-orange-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600">
              Conocer el software empresarial <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </section>

      <SeoFaq title="Preguntas sobre plataformas digitales a medida" items={faq} />

      <section className="bg-black py-14 text-white sm:py-16">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-400">Siguiente paso</p>
            <h2 className="mt-2 text-2xl font-black sm:text-3xl">Cuéntanos qué necesitas resolver</h2>
            <p className="mt-3 leading-7 text-neutral-300">Revisaremos tu idea para definir si corresponde a una solución a medida y qué información hace falta para estimarla.</p>
          </div>
          <Link href={projectContactHref} data-analytics-event="contact_click" data-analytics-service={projectContact.analytics} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300">
            Cuéntanos tu proyecto <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
