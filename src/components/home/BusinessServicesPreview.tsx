import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, CheckCircle2, MonitorCog } from "lucide-react";

export function BusinessServicesPreview() {
  return (
    <section className="border-b border-slate-200 bg-white py-12 sm:py-20" aria-labelledby="business-lines-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Más que software</p>
          <h2 id="business-lines-title" className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Tecnología y asesoría para empresas
          </h2>
          <p className="mt-4 leading-8 text-slate-600">
            BREICORP mantiene el software empresarial como su plataforma tecnológica y suma servicios profesionales para ayudar a micro y medianas empresas a ordenar decisiones, procesos e información.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-2">
          <article className="rounded-3xl bg-black p-7 text-white sm:p-9 border border-neutral-850">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/15 text-orange-500">
              <MonitorCog className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="mt-5 text-xs font-bold uppercase tracking-widest text-orange-500">Pilar tecnológico</p>
            <h3 className="mt-2 text-2xl font-black">Software y automatización</h3>
            <p className="mt-4 text-sm leading-7 text-neutral-300">
              Ventas, facturación electrónica, inventario, Kardex, caja, logística y procesos conectados en una plataforma empresarial.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-neutral-300">
              {["Información compartida entre áreas", "Menos digitación repetitiva", "Control operativo y reportes"].map((item) => (
                <li key={item} className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/software-empresarial" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl border border-neutral-700 px-5 py-3 text-sm font-bold transition-colors hover:border-orange-500 hover:text-orange-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300">
              Conocer la plataforma <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <p className="mt-5 text-sm leading-7 text-neutral-300">
              Si necesitas una aplicación web o un sistema interno propio, conoce nuestro{" "}
              <Link href="/plataformas-digitales-a-medida" className="rounded-sm font-bold text-orange-300 underline underline-offset-4 hover:text-orange-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300">
                desarrollo de software a medida
              </Link>.
            </p>
          </article>

          <article className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm">
            <div className="flex h-full flex-col">
              <div className="p-7 sm:p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                  <BriefcaseBusiness className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-5 text-xs font-bold uppercase tracking-widest text-orange-700">Pilar profesional</p>
                <h3 className="mt-2 text-2xl font-black text-slate-950">Servicios empresariales</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Finanzas, análisis, planificación, consultoría, contabilidad, orientación legal y formalización para empresas.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-slate-700">
                  {["Alcance definido según la necesidad", "Acompañamiento para MYPE", "Alcance claro y recomendaciones responsables"].map((item) => (
                    <li key={item} className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/servicios-empresariales" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600">
                  Conocer servicios empresariales <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="relative min-h-[260px] w-full shrink-0 bg-white lg:min-h-[300px]">
                <Image
                  src="/images/home/breicorp-asesoria-empresarial-mypes.webp"
                  alt="Asesoría empresarial para micro y medianas empresas de BREICORP"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1023px) 92vw, (max-width: 1535px) 45vw, 620px"
                  className="object-contain object-center p-2"
                />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
