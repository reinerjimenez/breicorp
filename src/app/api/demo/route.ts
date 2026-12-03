import { NextResponse } from "next/server";
import { clientIp, isRateLimited, parseDemo } from "@/lib/forms";
import { sendToBreicorp } from "@/lib/email";

export async function POST(request: Request) {
  if (isRateLimited(clientIp(request.headers))) return NextResponse.json({ error: "Demasiados intentos. Inténtalo más tarde." }, { status: 429 });
  const parsed = parseDemo(await request.json().catch(() => null));
  if (parsed.errors) return NextResponse.json({ error: parsed.errors[0] }, { status: 400 });
  if (parsed.data!.website) return NextResponse.json({ ok: true });
  const d = parsed.data!;
  const title = d.service ? "Solicitud de software a medida" : "Solicitud de demostración";
  try {
    const optional = [["Empresa", d.companyName], ["RUC", d.ruc]].filter(([, value]) => value);
    await sendToBreicorp(`Nueva ${title.toLowerCase()} — BREICORP`, [title, "", `Nombre: ${d.name}`, `Celular / WhatsApp: ${d.phone}`, ...optional.map(([label, value]) => `${label}: ${value}`), `Correo: ${d.email}`, `Giro: ${d.sector}`, `Proceso a mejorar: ${d.message}`].join("\n"), d.email);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Demo email error", error);
    return NextResponse.json({ error: "No pudimos enviar tu solicitud. Prueba WhatsApp o inténtalo más tarde." }, { status: 503 });
  }
}
