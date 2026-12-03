// ============================================================
// CreceYa · abogados — Llamada comercial y presentación (03/12/2026)
// 1) Llamada: diagnóstico paso a paso que se rellena MIENTRAS hablas con el abogado.
//    Se guarda solo (creceya_leads.diagnostico) y va sacando el perfil del cliente,
//    el plan recomendado, lo que le cuesta no tener consultas y cómo responder sus objeciones.
// 2) Presentación: diapositivas a pantalla completa hechas con ese diagnóstico, para
//    compartir pantalla en la videollamada (o imprimir en PDF). Cambian según el perfil,
//    la especialidad, los dolores que marcaste y el plan.
// ============================================================
import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { C, F, eur, digitos } from "./apUi";

// ── Datos fijos de la oferta (cámbialos aquí) ───────────────
export const PLANES = {
  Presencia: {
    precio: 290,
    lema: "Para empezar a tener presencia",
    items: ["8 reels al mes", "1 carrusel y 8 historias", "Creación de marca del despacho", "Grabación en tu despacho y edición", "Comentarios y mensajes", "Informe mensual"],
  },
  Completo: {
    precio: 450,
    lema: "Para llenar la agenda de consultas",
    items: ["15 reels al mes", "2 carruseles y 15 historias", "Creación de marca del despacho", "Grabación en tu despacho y edición", "Comentarios y mensajes", "Informe mensual con datos", "CRM de consultas con datos de ventas cada semana", "Garantía de resultados"],
  },
} as const;
export type PlanId = keyof typeof PLANES;
export const GARANTIA = { consultas: 30, dias: 60 };           // solo en el plan Completo
// Caso real (Andrés, 03/12/2026): antes les llegaba un cliente cada tres meses; hoy, unas 80 reuniones al mes
export const CASO = { cifra: "80", cifraTexto: "unas 80 reuniones", que: "reuniones al mes con potenciales clientes", antes: "un cliente cada tres meses", quien: "Expediente 360", sector: "consultoría de derecho penitenciario" };

export const ESPECIALIDADES = [
  "Familia y divorcios", "Penal", "Laboral", "Civil, herencias y contratos", "Extranjería", "Tráfico y accidentes",
  "Mercantil y empresa", "Segunda oportunidad y deudas", "Penitenciario", "Varias especialidades", "Otra",
];

const CANALES: [string, string][] = [
  ["boca", "Boca a boca"], ["derivaciones", "Derivaciones de compañeros"], ["google", "Google o su web"],
  ["redes", "Redes sociales"], ["portales", "Portales y directorios"], ["turno", "Turno de oficio"],
  ["plataformas", "Aseguradoras o plataformas"], ["anuncios", "Publicidad pagada"],
];
const REDES: [string, string][] = [["instagram", "Instagram"], ["tiktok", "TikTok"], ["facebook", "Facebook"], ["linkedin", "LinkedIn"], ["youtube", "YouTube"], ["ninguna", "Ninguna"]];
const QUIEN: [string, string][] = [["nadie", "Nadie"], ["el", "Él mismo"], ["equipo", "Alguien del despacho"], ["agencia", "Agencia o freelance"]];
const FRECUENCIA: [string, string][] = [["nunca", "Paradas o nunca"], ["aveces", "De vez en cuando"], ["semanal", "Cada semana"]];

export const DOLORES: { id: string; l: string; p: string; s: [string, string] }[] = [
  { id: "rachas", l: "Vive del boca a boca: meses buenos y meses flojos", p: "Hay meses llenos y meses flojos: dependes del boca a boca.", s: ["Consultas todos los meses", "Contenido constante que trae consultas nuevas cada semana, no solo cuando alguien te recomienda."] },
  { id: "origen", l: "No sabe de dónde vienen sus clientes", p: "No sabes de dónde viene cada cliente ni qué te funciona.", s: ["Sabrás qué funciona", "CRM de consultas: cada consulta con su origen y si acaba siendo cliente."] },
  { id: "tiempo", l: "No tiene tiempo para redes ni para grabar", p: "Entre juicios y clientes, no queda tiempo para las redes.", s: ["Una mañana al mes", "Grabamos en tu despacho, editamos, publicamos y respondemos. Tú solo revisas."] },
  { id: "serio", l: "Miedo a quedar poco serio (deontología, Colegio)", p: "Te preocupa que las redes le resten seriedad al despacho.", s: ["Serio y dentro de las normas", "Tono profesional y contenido informativo, respetando las normas de publicidad de la abogacía."] },
  { id: "agencia", l: "Pagó a una agencia y no vio consultas", p: "Ya pagaste por redes y no viste consultas.", s: ["Datos claros, sin adornos", "Cada mes, un informe con lo que se ha publicado, cuánta gente lo ha visto y cuántas consultas han entrado."] },
  { id: "competencia", l: "La competencia se ve más que él", p: "Otros despachos, con menos experiencia, se ven más que tú.", s: ["Que piensen en ti primero", "Una marca de despacho reconocible para que, cuando alguien necesite abogado, te tenga en mente."] },
  { id: "malas", l: "Le llegan consultas que no le interesan", p: "Te llegan consultas que no son de lo tuyo o no salen rentables.", s: ["Los casos que te interesan", "Contenido enfocado al tipo de caso que quieres atraer, para que las consultas encajen."] },
  { id: "crecer", l: "Quiere crecer, contratar o abrir otra área", p: "Quieres crecer y te falta volumen para dar el paso.", s: ["Volumen para crecer", "Un flujo estable de consultas que te permita contratar o abrir otra área."] },
];
const DOLOR: Record<string, (typeof DOLORES)[number]> = Object.fromEntries(DOLORES.map((d) => [d.id, d]));

export const OBJECIONES: { id: string; l: string; r: (x: Calc) => string }[] = [
  { id: "precio", l: "Le parece caro", r: (x) => x.pagaCon ? `Con ${x.pagaCon} cliente${x.pagaCon === 1 ? "" : "s"} nuevo${x.pagaCon === 1 ? "" : "s"} al mes el plan está pagado. Pregúntale: «¿cuánto te deja un cliente?»` : "Pregúntale cuánto le deja un cliente de media: casi siempre con uno nuevo al mes el plan está pagado." },
  { id: "tiempo", l: "No tiene tiempo", r: () => "Solo le pedimos una mañana al mes para grabar en su despacho. Guion, edición, publicación y mensajes los hacemos nosotros." },
  { id: "intento", l: "Ya lo intentó y no funcionó", r: (x) => x.plan === "Completo" ? `Por eso lleva el CRM con los datos de ventas cada semana y la garantía: si en los ${GARANTIA.dias} días desde su primer vídeo publicado no le llegan ${GARANTIA.consultas} consultas, el mes siguiente es gratis.` : "Por eso cada mes le enseñamos con datos qué ha funcionado. Y si quiere garantía, el plan Completo la lleva." },
  { id: "serio", l: "Deontología o el Colegio", r: () => "El contenido es informativo y profesional: sin promesas de resultados ni captación agresiva. Lo revisa antes de que se publique." },
  { id: "pensar", l: "Lo tiene que pensar", r: () => "«Claro. Para pensarlo bien, ¿qué te falta ver: el precio, el tiempo que te va a llevar o si va a funcionar?» Resuelve eso y vuelve a cerrar." },
  { id: "socio", l: "Lo tiene que hablar con su socio", r: () => "Propón 15 minutos con el socio esta misma semana y preséntaselo tú. Deja la fecha puesta antes de colgar." },
  { id: "fiar", l: "No se fía de los resultados", r: () => `Enséñale el caso real: ${CASO.quien} pasó de ${CASO.antes} a ${CASO.cifraTexto} al mes.` },
];

export const PERFILES: Record<string, { nombre: string; titulo: [string, string]; sub: string; base: string[] }> = {
  arranque: { nombre: "Empieza a construir", titulo: ["Que te conozcan", "antes de que te necesiten."], sub: "Construimos tu marca desde cero para que las primeras consultas lleguen solas.", base: ["competencia", "tiempo", "serio", "rachas"] },
  boca: { nombre: "Vive del boca a boca", titulo: ["Que tu agenda no dependa", "de las rachas."], sub: "Tu boca a boca funciona. Ahora hace falta que funcione todos los meses.", base: ["rachas", "tiempo", "origen", "serio"] },
  quemado: { nombre: "Ya lo intentó con una agencia", titulo: ["Esta vez,", "con datos claros."], sub: "Nada de publicaciones bonitas sin consultas: sabrás qué entra y de dónde viene.", base: ["agencia", "origen", "tiempo", "malas"] },
  publica: { nombre: "Publica, pero no le escriben", titulo: ["De publicar", "a recibir consultas."], sub: "Contenido pensado para que te escriban, no solo para que te den «me gusta».", base: ["malas", "origen", "tiempo", "competencia"] },
  escala: { nombre: "Ya capta y quiere crecer", titulo: ["Más consultas,", "sin quitarte más tiempo."], sub: "Ordenamos lo que ya te funciona y lo multiplicamos.", base: ["crecer", "origen", "tiempo", "malas"] },
};

const IDEAS: Record<string, string[]> = {
  "Familia y divorcios": ["Lo que nadie te cuenta antes de pedir el divorcio", "¿Quién se queda con la casa?", "Custodia compartida: 3 mitos", "Pensión de alimentos: cuándo se puede revisar", "Qué traer a tu primera consulta"],
  "Penal": ["Te citan como investigado: qué hacer y qué no", "Qué pasa en un juicio rápido", "Tus derechos si te detienen", "Antecedentes penales: cuándo se cancelan", "Errores que empeoran un caso penal"],
  "Laboral": ["Te han despedido: el plazo que no puedes dejar pasar", "Despido improcedente o nulo: la diferencia", "Revisa el finiquito antes de firmar", "Horas extra que no te pagan", "Baja médica y despido: lo que dice la ley"],
  "Civil, herencias y contratos": ["Fallece un familiar: primeros pasos con la herencia", "¿Se puede renunciar a una herencia con deudas?", "Errores comunes en un testamento", "Tu inquilino no paga: qué hacer", "Contratos que conviene revisar antes de firmar"],
  "Extranjería": ["Arraigo: tipos y requisitos", "Reagrupación familiar paso a paso", "Nacionalidad española: plazos reales", "Te deniegan un permiso: qué hacer", "Los documentos que más se olvidan"],
  "Tráfico y accidentes": ["Accidente de tráfico: qué hacer en las primeras 24 horas", "Cuánto te puede corresponder de indemnización", "La aseguradora te ofrece poco: qué hacer", "Multas: cuándo merece la pena recurrir", "Lesiones que aparecen días después"],
  "Mercantil y empresa": ["Errores al montar una sociedad", "Socios que discuten: cómo prevenirlo", "Contratos que todo negocio necesita", "Un cliente no te paga: tus opciones", "Autónomo o sociedad: cuándo cambiar"],
  "Segunda oportunidad y deudas": ["Ley de Segunda Oportunidad: quién puede acogerse", "Qué deudas se pueden cancelar", "Mitos sobre declararse en concurso", "Embargos: qué te pueden quitar y qué no", "Primeros pasos si no puedes pagar"],
  "Penitenciario": ["Permisos de salida: requisitos", "Tercer grado: cómo se consigue", "Qué puede hacer la familia de un interno", "Traslados de centro penitenciario", "Libertad condicional: plazos"],
  "_": ["Qué traer a tu primera consulta", "Cuánto cuesta un abogado y por qué", "3 mitos de tu especialidad", "Un día en el despacho", "La pregunta que más nos han hecho esta semana"],
};

// ── Diagnóstico ─────────────────────────────────────────────
export interface Diag {
  apertura?: boolean;
  tipo?: string; especialidad?: string; anios?: string; abogados?: string; casos?: string;
  canales?: string[]; origen?: string; consultas?: string; cierre?: string; honorario?: string;
  redes?: string[]; quien?: string; frecuencia?: string; clientesRedes?: string; agencia?: string;
  objetivo?: string; cuando?: string;
  dolores?: string[]; palabras?: string;
  casoVisto?: boolean; ofertaVista?: boolean; sinObjeciones?: boolean; objeciones?: string[];
  resultado?: string; grabar?: string; decide?: string;
  destacar?: string; comentarios?: string;
  perfil?: string; plan?: PlanId | ""; exclusividad?: boolean;
  actualizado?: string;
}
export interface LeadBase { id: string; nombre: string; negocio: string | null; telefono: string; especialidad?: string | null; plan_recomendado?: string | null; diagnostico?: Diag | null; }

const n = (s: any) => { const v = Number(String(s ?? "").replace(/\s|€/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".")); return isFinite(v) ? v : 0; };
const lista = (a: string[] | undefined) => a || [];
const primerNombre = (s: string) => (s || "").trim().split(/\s+/)[0] || "";

export interface Calc { perfil: string; plan: PlanId; coste: { extra: number; clientes: number; mes: number; anio: number } | null; pagaCon: number | null; }
export function calcular(d: Diag, lead?: LeadBase | null): Calc {
  const dol = lista(d.dolores);
  const act = n(d.consultas), obj = n(d.objetivo), cierre = n(d.cierre), hon = n(d.honorario);
  // Tipo de cliente: decide el enfoque de la presentación
  let perfil = d.perfil || "";
  if (!perfil) {
    if (d.agencia === "mala" || dol.includes("agencia")) perfil = "quemado";
    else if (d.clientesRedes === "si" || act >= 20 || dol.includes("crecer")) perfil = "escala";
    else if ((d.frecuencia === "aveces" || d.frecuencia === "semanal") && d.clientesRedes !== "si") perfil = "publica";
    else if (d.anios === "menos3" || (d.tipo === "independiente" && (!lista(d.redes).length || lista(d.redes).includes("ninguna") || d.frecuencia === "nunca"))) perfil = "arranque";
    else perfil = "boca";
  }
  // Plan: Completo si quiere volumen, necesita saber qué funciona o ya se quemó; si no, Presencia
  let plan = (d.plan || "") as PlanId;
  if (!plan) {
    const hayDatos = !!(d.objetivo || d.consultas || dol.length);
    if (!hayDatos) plan = lead?.plan_recomendado === "Presencia" ? "Presencia" : "Completo";
    else plan = obj >= 20 || act >= 15 || dol.includes("origen") || dol.includes("agencia") || dol.includes("crecer") || perfil === "quemado" || perfil === "escala" ? "Completo" : "Presencia";
  }
  let coste: Calc["coste"] = null;
  if (obj > act && cierre > 0 && hon > 0) {
    const extra = obj - act; const clientes = (extra * Math.min(cierre, 10)) / 10; const mes = clientes * hon;
    coste = { extra, clientes, mes, anio: mes * 12 };
  }
  const pagaCon = hon > 0 ? Math.max(1, Math.ceil(PLANES[plan].precio / hon)) : null;
  return { perfil, plan, coste, pagaCon };
}

// Las 7 partes del guion de la llamada
type Guion = (d: Diag, x: Calc, lead: LeadBase) => string[];
const PASOS: { id: string; t: string; guion: Guion }[] = [
  { id: "apertura", t: "Apertura", guion: (_d, _x, l) => [
    `«Gracias por tu tiempo${primerNombre(l.nombre) ? ", " + primerNombre(l.nombre) : ""}. En estos 30 minutos vemos cómo captas clientes hoy y si te podemos ayudar. Si no lo vemos para ti, te lo decimos sin rodeos.»`,
    "«¿Tienes los 30 minutos libres?»",
  ] },
  { id: "diagnostico", t: "Diagnóstico", guion: () => ["Haz las seis preguntas en orden y apunta lo que diga. Con esto sale el plan que le encaja y el dinero que está perdiendo."] },
  { id: "dolor", t: "Dolor", guion: (d) => [
    "Pregunta y deja que lo diga él. Después de cada respuesta, calla y deja que siga hablando.",
    d.palabras ? `Luego repíteselo con sus palabras: «O sea, que ${d.palabras.replace(/^[«"“\s]+|[»"”.\s]+$/g, "").replace(/^./, (c) => c.toLowerCase())}». Y pregunta: «¿Y si sigues igual un año más?»` : "Luego repíteselo con sus palabras («O sea, que…») y pregunta: «¿Y si sigues igual un año más?»",
    "Puente al caso: «Eso mismo le pasaba a un despacho con el que trabajamos. Te cuento qué hicimos.»",
  ] },
  { id: "caso", t: "Caso de éxito", guion: () => [
    `«Trabajamos con un despacho especializado al que le llegaba ${CASO.antes}.`,
    "Empezamos con vídeos explicando su especialidad de forma clara, atendiendo cada comentario y cada mensaje, y con un sistema para no perder ninguna consulta.",
    `Desde el primer mes empezaron a llegar reuniones, y hoy tienen ${CASO.cifraTexto} al mes.»`,
    "«¿Te imaginas eso en tu despacho?»",
  ] },
  { id: "oferta", t: "Oferta", guion: (d, x) => {
    const quiere = n(d.objetivo) ? `quieres llegar a unas ${n(d.objetivo)} consultas al mes de forma constante` : "quieres más clientes de forma constante";
    const p = PLANES[x.plan];
    return x.plan === "Completo"
      ? [`«Por lo que me dices, ${quiere}. Para eso te recomiendo el plan Completo, de ${p.precio} € más IVA: el doble de contenido, la grabación, el CRM con los datos de ventas cada semana, el informe cada mes y la garantía: si en los ${GARANTIA.dias} días desde tu primer vídeo publicado no te llegan ${GARANTIA.consultas} consultas, el mes siguiente es gratis.`, `Si prefieres empezar más tranquilo, tienes el de ${PLANES.Presencia.precio}, pero ese no lleva ni el CRM ni la garantía.»`, "Y te callas: espera a que hable él."]
      : [`«Por lo que me dices, ${quiere}. Para empezar te recomiendo el plan Presencia, de ${p.precio} € más IVA: 8 reels al mes, la grabación en tu despacho, comentarios y mensajes e informe cada mes.`, `Si quieres ir a por más consultas, el Completo, de ${PLANES.Completo.precio}, lleva el doble de contenido, el CRM y la garantía.»`, "Y te callas: espera a que hable él."];
  } },
  { id: "objeciones", t: "Objeciones", guion: () => ["Si duda, pregunta directamente: «¿Qué te frena?». Marca lo que diga y usa la respuesta."] },
  { id: "cierre", t: "Cierre", guion: (d, x) => [
    `«Por lo que me cuentas, el plan que te encaja es el de ${PLANES[x.plan].precio}. Si te parece, te mando ahora el contrato y lo dejamos firmado${d.exclusividad ? ", y así te reservo tu especialidad en exclusiva" : ""}.»`,
    "Mándale el contrato mientras sigue conectado. Si duda: «¿Qué te frena?», y lo resuelves ahí mismo.",
  ] },
];

export function pasoHecho(id: string, d: Diag): boolean {
  switch (id) {
    case "apertura": return !!d.apertura;
    case "diagnostico": return !!(d.especialidad && lista(d.canales).length && d.consultas && d.objetivo);
    case "dolor": return lista(d.dolores).length > 0;
    case "caso": return !!d.casoVisto;
    case "oferta": return !!d.ofertaVista;
    case "objeciones": return !!d.sinObjeciones || lista(d.objeciones).length > 0;
    case "cierre": return !!d.resultado;
  }
  return false;
}
export const progreso = (d: Diag | null | undefined) => (d ? PASOS.filter((p) => pasoHecho(p.id, d)).length : 0);
export const TOTAL_PASOS = PASOS.length;

// ── Piezas del formulario ───────────────────────────────────
function Chips({ opciones, valor, multi = false, onChange }: { opciones: [string, string][]; valor: string | string[] | undefined; multi?: boolean; onChange: (v: any) => void }) {
  const sel = (v: string) => (multi ? lista(valor as string[]).includes(v) : valor === v);
  const pulsar = (v: string) => {
    if (multi) { const a = lista(valor as string[]); onChange(a.includes(v) ? a.filter((x) => x !== v) : [...a, v]); }
    else onChange(valor === v ? "" : v);
  };
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {opciones.map(([v, l]) => {
        const s = sel(v);
        return (
          <button key={v} type="button" onClick={() => pulsar(v)} style={{
            fontFamily: F, fontSize: 14, fontWeight: 700, padding: "9px 13px", borderRadius: 10, cursor: "pointer", textAlign: "left",
            border: "1px solid " + (s ? C.accent : C.border), background: s ? C.accent + "1F" : C.bg, color: s ? C.accent : C.text,
          }}>{multi && <span style={{ marginRight: 6 }}>{s ? "☑" : "☐"}</span>}{l}</button>
        );
      })}
    </div>
  );
}
function Pregunta({ t, ayuda, children }: { t: string; ayuda?: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ fontSize: 13, fontWeight: 800, color: C.mutedL, marginBottom: 8 }}>{t}{ayuda && <span style={{ fontWeight: 400, color: C.muted }}> · {ayuda}</span>}</div>
      {children}
    </div>
  );
}
// Bloque con la pregunta exacta que haces en voz alta
function Bloque({ num, frase, children }: { num?: number; frase: string; children: React.ReactNode }) {
  return (
    <div style={{ background: C.surface, border: "1px solid " + C.border, borderRadius: 14, padding: "16px 16px 4px", marginBottom: 14 }}>
      <div style={{ display: "flex", gap: 10, alignItems: "baseline", marginBottom: 14 }}>
        {num != null && <span style={{ fontSize: 12, fontWeight: 800, color: C.accent, flexShrink: 0 }}>{num}</span>}
        <span style={{ fontSize: 16, fontWeight: 800, color: C.text, lineHeight: 1.35 }}>{frase}</span>
      </div>
      {children}
    </div>
  );
}
const inputSt: React.CSSProperties = { width: "100%", boxSizing: "border-box", padding: "11px 12px", background: C.bg, border: "1px solid " + C.border, borderRadius: 10, color: C.text, fontSize: 15, fontFamily: F, outline: "none" };
function Texto({ valor, onChange, placeholder, filas = 0, num = false, sufijo }: { valor: string | undefined; onChange: (v: string) => void; placeholder?: string; filas?: number; num?: boolean; sufijo?: string }) {
  if (filas) return <textarea value={valor || ""} rows={filas} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} style={{ ...inputSt, resize: "vertical", lineHeight: 1.45 }} />;
  return (
    <div style={{ position: "relative", maxWidth: num ? 220 : undefined }}>
      <input value={valor || ""} placeholder={placeholder} inputMode={num ? "decimal" : undefined} onChange={(e) => onChange(e.target.value)} style={{ ...inputSt, paddingRight: sufijo ? 74 : 12 }} />
      {sufijo && <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", color: C.muted, fontSize: 13 }}>{sufijo}</span>}
    </div>
  );
}
function Hecho({ ok, onClick, texto }: { ok: boolean; onClick: () => void; texto: string }) {
  return (
    <button onClick={onClick} style={{ fontFamily: F, fontWeight: 800, fontSize: 14, padding: "10px 16px", borderRadius: 10, cursor: "pointer", border: "1px solid " + (ok ? C.green : C.border), background: ok ? C.green + "1F" : "transparent", color: ok ? C.green : C.text }}>{ok ? "✓ " : ""}{texto}</button>
  );
}
function CajaCoste({ x, d, grande = false }: { x: Calc; d: Diag; grande?: boolean }) {
  if (!x.coste) return <div style={{ color: C.mutedL, fontSize: 13.5, lineHeight: 1.5 }}>Para sacar la cifra hacen falta: consultas de hoy, las que quiere, cuántas contratan de cada 10 y lo que le deja un cliente (en el Diagnóstico).</div>;
  return (
    <div style={{ background: C.bg, border: "1px solid " + C.accent + "66", borderRadius: 14, padding: grande ? 18 : 14 }}>
      <div style={{ fontSize: 13, color: C.mutedL, fontWeight: 700 }}>Cada mes se le quedan fuera unos</div>
      <div style={{ fontSize: grande ? 42 : 26, fontWeight: 800, color: C.accent, letterSpacing: "-0.03em", margin: "2px 0" }}>{eur(x.coste.mes)}</div>
      <div style={{ fontSize: 13.5, color: C.text }}>{eur(x.coste.anio)} al año · {x.coste.extra} consultas más × {n(d.cierre)} de 10 × {eur(n(d.honorario))}</div>
      {x.pagaCon && <div style={{ fontSize: 13.5, color: C.green, marginTop: 8, fontWeight: 700 }}>Con {x.pagaCon} cliente{x.pagaCon === 1 ? "" : "s"} nuevo{x.pagaCon === 1 ? "" : "s"} al mes, el plan {x.plan} está pagado.</div>}
    </div>
  );
}

// ── Pantalla de la llamada ──────────────────────────────────
export function Llamada({ lead, onGuardar, onCerrar, onPresentar, onGanar }: {
  lead: LeadBase; onGuardar: (d: Diag) => Promise<boolean>; onCerrar: (d: Diag, cambiado: boolean) => void;
  onPresentar: (d: Diag, desde?: string) => void; onGanar?: (cuota: number) => void;
}) {
  const inicial: Diag = { especialidad: lead.especialidad || undefined, ...(lead.diagnostico || {}) };
  const [d, setD] = useState<Diag>(inicial);
  const [paso, setPaso] = useState<string>(() => PASOS.find((p) => !pasoHecho(p.id, inicial))?.id || "apertura");
  const [estado, setEstado] = useState<"" | "guardando" | "ok" | "error">("");
  const [ancho, setAncho] = useState(window.innerWidth);
  const cambiado = useRef(false);
  const primero = useRef(true);
  const ultimo = useRef(d);
  ultimo.current = d;

  useEffect(() => { const f = () => setAncho(window.innerWidth); window.addEventListener("resize", f); return () => window.removeEventListener("resize", f); }, []);
  // Guardado automático (1 s después de dejar de escribir)
  useEffect(() => {
    if (primero.current) { primero.current = false; return; }
    cambiado.current = true; setEstado("guardando");
    const t = setTimeout(async () => { setEstado((await onGuardar({ ...ultimo.current, actualizado: new Date().toISOString() })) ? "ok" : "error"); }, 1000);
    return () => clearTimeout(t);
  }, [d]); // eslint-disable-line react-hooks/exhaustive-deps

  const set = (k: keyof Diag) => (v: any) => setD((y) => ({ ...y, [k]: v }));
  const marcarDolor = (id: string, si: boolean) => setD((y) => ({ ...y, dolores: si ? Array.from(new Set([...lista(y.dolores), id])) : lista(y.dolores).filter((z) => z !== id) }));
  const x = useMemo(() => calcular(d, lead), [d, lead]);
  const idx = Math.max(0, PASOS.findIndex((p) => p.id === paso));
  const P = PASOS[idx];
  const ancha = ancho >= 1100;
  const movil = ancho < 760;
  const guardarYa = async () => { const ok = await onGuardar({ ...ultimo.current, actualizado: new Date().toISOString() }); setEstado(ok ? "ok" : "error"); return ok; };
  const cerrar = async () => { if (cambiado.current) await guardarYa(); onCerrar(ultimo.current, cambiado.current); };
  const presentar = async (desde?: string) => { await guardarYa(); onPresentar(ultimo.current, desde); };
  const siguiente = () => { if (idx < PASOS.length - 1) setPaso(PASOS[idx + 1].id); };
  const tel = digitos(lead.telefono);

  const contenidoPaso = () => {
    switch (paso) {
      case "apertura": return (<>
        <div style={{ color: C.mutedL, fontSize: 14, lineHeight: 1.5, marginBottom: 16 }}>Con esto le quitas la sensación de que le vas a vender sí o sí.</div>
        <Hecho ok={!!d.apertura} onClick={() => { set("apertura")(true); siguiente(); }} texto="Tiene los 30 minutos · Seguir" />
      </>);

      case "diagnostico": return (<>
        <Bloque num={1} frase="«¿A qué te dedicas sobre todo y qué tipo de cliente te gustaría tener?»">
          <Pregunta t="Especialidad"><Chips opciones={ESPECIALIDADES.map((e) => [e, e])} valor={d.especialidad} onChange={set("especialidad")} /></Pregunta>
          <Pregunta t="Casos que quiere atraer"><Texto valor={d.casos} onChange={set("casos")} placeholder="Ej.: divorcios con bienes, despidos de directivos…" /></Pregunta>
          <div style={{ display: "grid", gridTemplateColumns: movil ? "1fr" : "1fr 1fr", gap: 12 }}>
            <Pregunta t="Despacho o independiente"><Chips opciones={[["despacho", "Despacho con equipo"], ["independiente", "Independiente"]]} valor={d.tipo} onChange={set("tipo")} /></Pregunta>
            <Pregunta t="Años ejerciendo"><Chips opciones={[["menos3", "Menos de 3"], ["3a10", "3 a 10"], ["mas10", "Más de 10"]]} valor={d.anios} onChange={set("anios")} /></Pregunta>
          </div>
        </Bloque>
        <Bloque num={2} frase="«¿De dónde te llegan hoy los clientes?»">
          <Pregunta t="Canales" ayuda="marca todos los que diga"><Chips multi opciones={CANALES} valor={d.canales} onChange={set("canales")} /></Pregunta>
          <Pregunta t="¿Sabe de dónde viene cada cliente?"><Chips opciones={[["si", "Sí, lo apunta"], ["masmenos", "Más o menos"], ["no", "No tiene ni idea"]]} valor={d.origen} onChange={(v) => setD((y) => ({ ...y, origen: v, dolores: v === "no" ? Array.from(new Set([...lista(y.dolores), "origen"])) : y.dolores }))} /></Pregunta>
        </Bloque>
        <Bloque num={3} frase="«¿Cuántas consultas nuevas tienes al mes? ¿Y de cada 10, cuántas contratan?»">
          <div style={{ display: "grid", gridTemplateColumns: movil ? "1fr 1fr" : "repeat(3, 1fr)", gap: 12 }}>
            <Pregunta t="Consultas al mes"><Texto num valor={d.consultas} onChange={set("consultas")} placeholder="Ej.: 8" sufijo="al mes" /></Pregunta>
            <Pregunta t="Contratan"><Texto num valor={d.cierre} onChange={set("cierre")} placeholder="Ej.: 4" sufijo="de 10" /></Pregunta>
          </div>
        </Bloque>
        <Bloque num={4} frase="«¿Cuánto te deja de media un cliente?»">
          <Pregunta t="Honorarios medios"><Texto num valor={d.honorario} onChange={set("honorario")} placeholder="Ej.: 1200" sufijo="€" /></Pregunta>
        </Bloque>
        <Bloque num={5} frase="«¿Cómo tienes las redes? ¿Qué has probado ya?»">
          <Pregunta t="Redes"><Chips multi opciones={REDES} valor={d.redes} onChange={set("redes")} /></Pregunta>
          <Pregunta t="¿Quién las lleva?"><Chips opciones={QUIEN} valor={d.quien} onChange={set("quien")} /></Pregunta>
          <Pregunta t="¿Cada cuánto publica?"><Chips opciones={FRECUENCIA} valor={d.frecuencia} onChange={set("frecuencia")} /></Pregunta>
          <div style={{ display: "grid", gridTemplateColumns: movil ? "1fr" : "1fr 1fr", gap: 12 }}>
            <Pregunta t="¿Le ha entrado algún cliente por redes?"><Chips opciones={[["si", "Sí"], ["no", "No"], ["nosabe", "No lo sabe"]]} valor={d.clientesRedes} onChange={set("clientesRedes")} /></Pregunta>
            <Pregunta t="¿Ha trabajado con una agencia?"><Chips opciones={[["no", "No"], ["mala", "Sí, salió mal"], ["bien", "Sí, bien"]]} valor={d.agencia} onChange={(v) => setD((y) => ({ ...y, agencia: v, dolores: v === "mala" ? Array.from(new Set([...lista(y.dolores), "agencia"])) : y.dolores }))} /></Pregunta>
          </div>
        </Bloque>
        <Bloque num={6} frase="«¿Cuántas consultas te gustaría tener al mes?»">
          <div style={{ display: "grid", gridTemplateColumns: movil ? "1fr" : "1fr 2fr", gap: 12 }}>
            <Pregunta t="Consultas que quiere"><Texto num valor={d.objetivo} onChange={set("objetivo")} placeholder="Ej.: 25" sufijo="al mes" /></Pregunta>
            <Pregunta t="¿Para cuándo?"><Chips opciones={[["ya", "Cuanto antes"], ["mes", "Este mes"], ["enero", "En enero"], ["sinprisa", "Sin prisa"]]} valor={d.cuando} onChange={set("cuando")} /></Pregunta>
          </div>
        </Bloque>
      </>);

      case "dolor": return (<>
        <Bloque num={1} frase="«Si un mes no te recomienda nadie, ¿qué pasa con el despacho?»">
          <Pregunta t="Dependencia"><Chips opciones={[["si", "Depende del boca a boca"], ["no", "Tiene otras vías"]]} valor={lista(d.dolores).includes("rachas") ? "si" : ""} onChange={(v) => marcarDolor("rachas", v === "si")} /></Pregunta>
        </Bloque>
        <Bloque num={2} frase="«Si te entraran esas consultas de más cada mes, ¿cuánto supondría para ti en un año?»">
          <div style={{ marginBottom: 14 }}><CajaCoste x={x} d={d} /></div>
        </Bloque>
        <Bloque num={3} frase="«¿Conoces despachos de tu especialidad que ya estén captando por redes?»">
          <Pregunta t="Competencia"><Chips opciones={[["si", "Sí, y le molesta"], ["no", "No conoce"]]} valor={lista(d.dolores).includes("competencia") ? "si" : ""} onChange={(v) => marcarDolor("competencia", v === "si")} /></Pregunta>
        </Bloque>
        <Bloque num={4} frase="«¿Has trabajado antes con alguna agencia? ¿Qué te falló?»">
          <Pregunta t="Lo que probó"><Chips opciones={[["mala", "Le falló una agencia"], ["no", "No ha probado"]]} valor={lista(d.dolores).includes("agencia") ? "mala" : ""} onChange={(v) => { marcarDolor("agencia", v === "mala"); if (v === "mala") set("agencia")("mala"); }} /></Pregunta>
        </Bloque>
        <Pregunta t="Otros dolores que ha dicho"><Chips multi opciones={DOLORES.filter((z) => !["rachas", "competencia", "agencia"].includes(z.id)).map((z) => [z.id, z.l] as [string, string])} valor={d.dolores} onChange={(v: string[]) => setD((y) => ({ ...y, dolores: [...lista(y.dolores).filter((z) => ["rachas", "competencia", "agencia"].includes(z)), ...v.filter((z) => !["rachas", "competencia", "agencia"].includes(z))] }))} /></Pregunta>
        <Pregunta t="En sus palabras" ayuda="apúntalo tal cual: sale citado en la presentación"><Texto filas={2} valor={d.palabras} onChange={set("palabras")} placeholder="Ej.: Dependo de que me recomienden y hay meses que no entra casi nada" /></Pregunta>
      </>);

      case "caso": return (<>
        <div style={{ color: C.mutedL, fontSize: 14, lineHeight: 1.5, marginBottom: 16 }}>Sin dar el nombre de primeras. Si lo pregunta: {CASO.quien}, {CASO.sector}. Si comparte pantalla, enséñale la diapositiva del caso.</div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Hecho ok={!!d.casoVisto} onClick={() => { set("casoVisto")(true); siguiente(); }} texto="Contado · Seguir" />
          <button onClick={() => presentar("caso")} style={{ fontFamily: F, fontWeight: 800, fontSize: 14, padding: "10px 16px", borderRadius: 10, cursor: "pointer", border: "1px solid " + C.accent, background: "transparent", color: C.accent }}>▶ Enseñar el caso</button>
        </div>
      </>);

      case "oferta": return (<>
        <div style={{ display: "grid", gridTemplateColumns: movil ? "1fr" : "1fr 1fr", gap: 12, marginBottom: 16 }}>
          {(Object.keys(PLANES) as PlanId[]).map((id) => {
            const p = PLANES[id], rec = id === x.plan;
            return (
              <div key={id} role="button" onClick={() => set("plan")(id)} style={{ textAlign: "left", cursor: "pointer", fontFamily: F, background: rec ? C.card : C.bg, border: "1px solid " + (rec ? C.green : C.border), borderRadius: 14, padding: 14, color: C.text }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}><b style={{ fontSize: 16 }}>{id}</b>{rec && <span style={{ fontSize: 11, fontWeight: 800, color: C.green }}>LE RECOMIENDAS ESTE</span>}</div>
                <div style={{ fontSize: 22, fontWeight: 800, margin: "4px 0 8px" }}>{p.precio} € <span style={{ fontSize: 13, color: C.mutedL, fontWeight: 600 }}>+ IVA/mes</span></div>
                {p.items.map((it) => <div key={it} style={{ fontSize: 13, color: C.mutedL, lineHeight: 1.6 }}>· {it === "Garantía de resultados" ? `Garantía: ${GARANTIA.consultas} consultas en ${GARANTIA.dias} días o el mes siguiente gratis` : it}</div>)}
              </div>
            );
          })}
        </div>
        {d.plan && <div style={{ fontSize: 12.5, color: C.muted, marginTop: -6, marginBottom: 12 }}>Plan elegido a mano. <button onClick={() => set("plan")("")} style={{ background: "none", border: "none", color: C.accent, cursor: "pointer", fontFamily: F, fontSize: 12.5, padding: 0 }}>Volver al automático</button></div>}
        <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 14, color: C.text, cursor: "pointer", marginBottom: 14 }}>
          <input type="checkbox" checked={!!d.exclusividad} onChange={(e) => set("exclusividad")(e.target.checked)} />
          Ofrecer exclusividad de su especialidad si firma esta semana
        </label>
        <Pregunta t="Una frase tuya para él en la presentación" ayuda="opcional"><Texto valor={d.destacar} onChange={set("destacar")} placeholder="Ej.: Empezamos por los divorcios con bienes, que es lo que más te interesa." /></Pregunta>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button onClick={() => { set("ofertaVista")(true); presentar("planes"); }} style={{ fontFamily: F, fontWeight: 800, fontSize: 14, padding: "10px 16px", borderRadius: 10, cursor: "pointer", border: "none", background: C.accent, color: "#000" }}>▶ Enseñar los planes</button>
          <Hecho ok={!!d.ofertaVista} onClick={() => { set("ofertaVista")(true); siguiente(); }} texto="Presentada · Seguir" />
        </div>
      </>);

      case "objeciones": return (<>
        {OBJECIONES.map((o) => {
          const on = lista(d.objeciones).includes(o.id);
          return (
            <div key={o.id} style={{ border: "1px solid " + (on ? C.orange + "88" : C.border), background: on ? C.card : "transparent", borderRadius: 12, padding: "10px 12px", marginBottom: 8 }}>
              <label style={{ display: "flex", gap: 10, alignItems: "center", cursor: "pointer", fontSize: 15, fontWeight: 700, color: on ? C.orange : C.text }}>
                <input type="checkbox" checked={on} onChange={(e) => set("objeciones")(e.target.checked ? [...lista(d.objeciones), o.id] : lista(d.objeciones).filter((z) => z !== o.id))} />
                {o.l}
              </label>
              {on && <div style={{ fontSize: 14, color: C.text, lineHeight: 1.5, marginTop: 8, paddingLeft: 26 }}>{o.r(x)}</div>}
            </div>
          );
        })}
        <div style={{ marginTop: 12 }}><Hecho ok={!!d.sinObjeciones} onClick={() => { set("sinObjeciones")(true); siguiente(); }} texto={lista(d.objeciones).length ? "Resueltas · Al cierre" : "Sin pegas · Al cierre"} /></div>
      </>);

      case "cierre": return (<>
        <Pregunta t="¿Cómo ha ido?"><Chips opciones={[["firmado", "Ha firmado"], ["piensa", "Lo va a pensar"], ["socio", "Lo habla con su socio"], ["no", "No le interesa"]]} valor={d.resultado} onChange={set("resultado")} /></Pregunta>
        {d.resultado === "firmado" && onGanar && (
          <div style={{ marginBottom: 18 }}><button onClick={() => onGanar(PLANES[x.plan].precio)} style={{ fontFamily: F, fontWeight: 800, fontSize: 14, padding: "11px 16px", borderRadius: 10, cursor: "pointer", border: "none", background: C.green, color: "#000" }}>Marcar como ganado · {PLANES[x.plan].precio} €/mes ({x.plan})</button></div>
        )}
        {(d.resultado === "piensa" || d.resultado === "socio") && <div style={{ fontSize: 13.5, color: C.orange, marginBottom: 16 }}>Deja fecha y hora de la próxima llamada en la ficha antes de colgar.</div>}
        <div style={{ display: "grid", gridTemplateColumns: movil ? "1fr" : "1fr 1fr", gap: 12 }}>
          <Pregunta t="¿Puede grabar una mañana al mes?"><Chips opciones={[["si", "Sí"], ["dificil", "Le cuesta"], ["no", "No"]]} valor={d.grabar} onChange={set("grabar")} /></Pregunta>
          <Pregunta t="¿Quién decide?"><Chips opciones={[["solo", "Él solo"], ["socio", "Con su socio"]]} valor={d.decide} onChange={set("decide")} /></Pregunta>
        </div>
        <Pregunta t="Comentarios internos" ayuda="no salen en la presentación"><Texto filas={3} valor={d.comentarios} onChange={set("comentarios")} placeholder="Lo que quieras recordar de la llamada" /></Pregunta>
      </>);
    }
    return null;
  };

  const caja = (titulo: string, color: string, children: React.ReactNode) => (
    <div style={{ background: C.card, border: "1px solid " + C.border, borderRadius: 14, padding: 16 }}>
      <div style={{ fontSize: 11.5, fontWeight: 800, color, letterSpacing: ".06em", textTransform: "uppercase", marginBottom: 8 }}>{titulo}</div>
      {children}
    </div>
  );
  const resumen = (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {caja("Tipo de cliente", C.mutedL, <>
        <div style={{ fontSize: 17, fontWeight: 800, color: C.text }}>{PERFILES[x.perfil].nombre}</div>
        <div style={{ fontSize: 13, color: C.mutedL, marginTop: 4, lineHeight: 1.45 }}>La presentación va por: «{PERFILES[x.perfil].titulo.join(" ")}»</div>
        <select value={d.perfil || ""} onChange={(e) => set("perfil")(e.target.value)} style={{ ...inputSt, padding: "7px 9px", fontSize: 13, marginTop: 10 }}>
          <option value="">Automático</option>
          {Object.entries(PERFILES).map(([k, p]) => <option key={k} value={k}>{p.nombre}</option>)}
        </select>
      </>)}
      {caja("Plan que le encaja", C.mutedL, <>
        <div style={{ fontSize: 17, fontWeight: 800, color: x.plan === "Completo" ? C.green : C.orange }}>{x.plan} · {eur(PLANES[x.plan].precio)} + IVA</div>
        {d.plan && <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>Elegido a mano</div>}
      </>)}
      {caja("Lo que le cuesta", C.mutedL, x.coste
        ? <><div style={{ fontSize: 22, fontWeight: 800, color: C.accent }}>{eur(x.coste.mes)} al mes</div><div style={{ fontSize: 13, color: C.mutedL }}>{eur(x.coste.anio)} al año</div></>
        : <div style={{ fontSize: 13, color: C.muted }}>Faltan cifras del diagnóstico.</div>)}
      {d.palabras && caja("En sus palabras", C.mutedL, <div style={{ fontSize: 14, color: C.text, fontStyle: "italic", lineHeight: 1.45 }}>«{d.palabras.replace(/^[«"“\s]+|[»"”\s]+$/g, "")}»</div>)}
      {lista(d.objeciones).length > 0 && paso !== "objeciones" && caja("Cómo responder", C.orange, OBJECIONES.filter((o) => lista(d.objeciones).includes(o.id)).map((o) => (
        <div key={o.id} style={{ marginBottom: 10, fontSize: 13, lineHeight: 1.45 }}><b style={{ color: C.text }}>{o.l}:</b> <span style={{ color: C.mutedL }}>{o.r(x)}</span></div>
      )))}
    </div>
  );

  return createPortal(
    <div style={{ position: "fixed", inset: 0, zIndex: 41000, background: C.bg, fontFamily: F, display: "flex", flexDirection: "column", color: C.text }}>
      {/* Barra superior */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: movil ? "10px 12px" : "12px 20px", borderBottom: "1px solid " + C.border, background: C.surface, flexWrap: "wrap" }}>
        <button onClick={cerrar} style={{ background: "none", border: "1px solid " + C.border, color: C.mutedL, borderRadius: 8, padding: "7px 11px", fontFamily: F, fontWeight: 800, fontSize: 13, cursor: "pointer" }}>← Ficha</button>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontWeight: 800, fontSize: 16, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Llamada · {lead.negocio || lead.nombre}</div>
          <div style={{ fontSize: 12, color: C.mutedL }}>{[lead.negocio ? lead.nombre : "", d.especialidad].filter(Boolean).join(" · ") || "Guion y diagnóstico"} · {progreso(d)}/{TOTAL_PASOS} partes</div>
        </div>
        <span style={{ fontSize: 12, color: estado === "error" ? C.red : C.muted, minWidth: 70, textAlign: "right" }}>{estado === "guardando" ? "Guardando…" : estado === "ok" ? "Guardado ✓" : estado === "error" ? "No se ha guardado" : ""}</span>
        {tel && <a href={"tel:+34" + tel.slice(-9)} style={{ textDecoration: "none", border: "1px solid " + C.green, color: C.green, borderRadius: 8, padding: "7px 11px", fontWeight: 800, fontSize: 13 }}>📞 Llamar</a>}
        <button onClick={() => presentar()} style={{ background: C.accent, border: "none", color: "#000", borderRadius: 8, padding: "8px 14px", fontFamily: F, fontWeight: 800, fontSize: 13, cursor: "pointer" }}>▶ Presentar</button>
      </div>

      <div style={{ flex: 1, minHeight: 0, display: "flex", overflow: "hidden" }}>
        {/* Partes del guion */}
        {!movil && (
          <div style={{ width: 200, flexShrink: 0, borderRight: "1px solid " + C.border, padding: "16px 10px", overflowY: "auto" }}>
            {PASOS.map((p, i) => {
              const act = p.id === paso, ok = pasoHecho(p.id, d);
              return (
                <button key={p.id} onClick={() => setPaso(p.id)} style={{
                  display: "flex", alignItems: "center", gap: 10, width: "100%", textAlign: "left", padding: "10px 10px", marginBottom: 4, borderRadius: 10, cursor: "pointer",
                  fontFamily: F, fontSize: 14, fontWeight: 800, border: "1px solid " + (act ? C.border : "transparent"), background: act ? C.card : "transparent", color: act ? C.text : C.mutedL,
                }}>
                  <span style={{ width: 22, height: 22, borderRadius: 99, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 11, flexShrink: 0, background: ok ? C.green : "transparent", color: ok ? "#000" : C.mutedL, border: "1px solid " + (ok ? C.green : C.border) }}>{ok ? "✓" : i + 1}</span>
                  {p.t}
                </button>
              );
            })}
          </div>
        )}

        {/* Parte actual */}
        <div style={{ flex: 1, minWidth: 0, overflowY: "auto", padding: movil ? "14px 12px 90px" : "22px 28px 40px" }}>
          {movil && (
            <div style={{ display: "flex", gap: 6, overflowX: "auto", marginBottom: 14 }}>
              {PASOS.map((p, i) => <button key={p.id} onClick={() => setPaso(p.id)} style={{ flexShrink: 0, fontFamily: F, fontSize: 12, fontWeight: 800, padding: "6px 10px", borderRadius: 99, cursor: "pointer", border: "1px solid " + (p.id === paso ? C.accent : C.border), background: p.id === paso ? C.accent + "1F" : "transparent", color: p.id === paso ? C.accent : pasoHecho(p.id, d) ? C.green : C.mutedL }}>{i + 1}. {p.t}</button>)}
            </div>
          )}
          <div style={{ maxWidth: 820 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: C.mutedL, letterSpacing: ".08em", textTransform: "uppercase" }}>Parte {idx + 1} de {PASOS.length}</div>
            <h2 style={{ margin: "4px 0 14px", fontSize: movil ? 22 : 26, letterSpacing: "-0.02em" }}>{P.t}</h2>
            <div style={{ background: C.card, borderLeft: "3px solid " + C.accent, borderRadius: 10, padding: "12px 14px", marginBottom: 20 }}>
              <div style={{ fontSize: 11.5, fontWeight: 800, color: C.accent, marginBottom: 6, letterSpacing: ".04em" }}>QUÉ DECIR</div>
              {P.guion(d, x, lead).map((g, i) => <div key={i} style={{ fontSize: 15, color: C.text, lineHeight: 1.55, marginBottom: 5 }}>{g}</div>)}
            </div>
            {contenidoPaso()}
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10, marginTop: 18 }}>
              <button disabled={idx === 0} onClick={() => setPaso(PASOS[idx - 1].id)} style={{ fontFamily: F, fontWeight: 800, fontSize: 14, padding: "10px 16px", borderRadius: 10, border: "1px solid " + C.border, background: "transparent", color: idx === 0 ? C.muted : C.text, cursor: idx === 0 ? "default" : "pointer" }}>Anterior</button>
              {idx < PASOS.length - 1
                ? <button onClick={siguiente} style={{ fontFamily: F, fontWeight: 800, fontSize: 14, padding: "10px 18px", borderRadius: 10, border: "none", background: C.text, color: C.bg, cursor: "pointer" }}>Siguiente: {PASOS[idx + 1].t}</button>
                : <button onClick={cerrar} style={{ fontFamily: F, fontWeight: 800, fontSize: 14, padding: "10px 18px", borderRadius: 10, border: "none", background: C.text, color: C.bg, cursor: "pointer" }}>Terminar y volver a la ficha</button>}
            </div>
            {!ancha && <div style={{ marginTop: 26 }}>{resumen}</div>}
          </div>
        </div>

        {/* Resumen en vivo */}
        {ancha && <div style={{ width: 320, flexShrink: 0, borderLeft: "1px solid " + C.border, padding: 16, overflowY: "auto", background: C.surface }}>{resumen}</div>}
      </div>
    </div>,
    document.body,
  );
}

// ── Presentación ────────────────────────────────────────────
const P_ = { fondo: "radial-gradient(120% 90% at 50% 38%, #5E3D28 0%, #3A2517 48%, #1A110B 100%)", plata: "#C9CED6", plataOsc: "#9DA4AF", marfil: "#F4F1EC", conac: "#C08A62", sans: "'DM Sans',sans-serif", serif: "'Instrument Serif',Georgia,serif" };
const metal = "linear-gradient(180deg,#F2F4F7 0%,#C9CED6 45%,#8E959F 100%)";
const plataTxt: React.CSSProperties = { background: metal, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" };

function cargarFuentes() {
  if (document.getElementById("cy-fuentes")) return;
  const l = document.createElement("link");
  l.id = "cy-fuentes"; l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700;800&family=Instrument+Serif:ital@0;1&display=swap";
  document.head.appendChild(l);
}

function Lamina({ children, num, total, marca = true }: { children: React.ReactNode; num: number; total: number; marca?: boolean }) {
  return (
    <div className="cy-lamina" style={{ width: 1280, height: 720, position: "relative", overflow: "hidden", background: P_.fondo, color: P_.marfil, fontFamily: P_.sans, boxSizing: "border-box" }}>
      <div style={{ position: "absolute", inset: 18, border: "1px solid rgba(201,206,214,.28)", borderRadius: 4, pointerEvents: "none" }} />
      <div style={{ position: "absolute", inset: 0, padding: "70px 86px 76px", display: "flex", flexDirection: "column" }}>{children}</div>
      {marca && (
        <div style={{ position: "absolute", left: 86, right: 86, bottom: 38, display: "flex", justifyContent: "space-between", fontSize: 13, color: P_.plataOsc, letterSpacing: ".04em" }}>
          <span><b style={{ color: P_.plata }}>Crece</b><b style={{ color: P_.conac }}>Ya</b> · by OficioYa</span>
          <span>{num} / {total}</span>
        </div>
      )}
    </div>
  );
}
const Antetitulo = ({ children }: { children: React.ReactNode }) => <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", color: P_.plataOsc, marginBottom: 18 }}>{children}</div>;
const Titular = ({ a, b, size = 62 }: { a: string; b?: string; size?: number }) => (
  <div style={{ fontSize: size, fontWeight: 700, lineHeight: 1.04, letterSpacing: "-0.025em" }}>{a}{b && <> <span style={{ fontFamily: P_.serif, fontStyle: "italic", fontWeight: 400, color: P_.conac }}>{b}</span></>}</div>
);
const Tarjeta = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <div style={{ background: "linear-gradient(180deg, rgba(244,241,236,.09), rgba(244,241,236,.03))", border: "1px solid rgba(201,206,214,.25)", borderRadius: 16, padding: "22px 24px", boxShadow: "0 20px 50px rgba(0,0,0,.28)", ...style }}>{children}</div>
);

export type Lam = { id: string; f: (num: number, total: number) => React.ReactNode };
const ORDEN = ["portada", "contado", "dolor", "coste", "caso", "solucion", "ideas", "planes", "garantia", "empezar", "cierre"];
export function construirLaminas(lead: LeadBase, d: Diag): Lam[] {
  const x = calcular(d, lead);
  const per = PERFILES[x.perfil];
  const plan = PLANES[x.plan];
  const quien = lead.negocio || lead.nombre;
  const n1 = (lead.nombre || "").trim().split(/\s+/)[0] || "";
  const esp = d.especialidad && !["Varias especialidades", "Otra"].includes(d.especialidad) ? d.especialidad : "";
  const hoy = new Date().toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Madrid" });
  const dolSel = lista(d.dolores).map((id) => DOLOR[id]).filter(Boolean);
  // Pilares de la solución: primero sus dolores, luego los del perfil, máximo 4
  const pilares: [string, string][] = [];
  [...lista(d.dolores), ...per.base].forEach((id) => {
    if (pilares.length >= 4 || !DOLOR[id]) return;
    let s = DOLOR[id].s;
    if (id === "origen" && x.plan === "Presencia") s = ["Sabrás qué funciona", "Informe mensual con lo que más se ha visto y lo que ha traído consultas."];
    if (!pilares.some((p) => p[0] === s[0])) pilares.push(s);
  });
  const ideas = IDEAS[esp] || IDEAS._;
  const L: Lam[] = [];
  const add = (id: string, f: Lam["f"]) => L.push({ id, f });

  // 1 · Portada
  add("portada", (nm, t) => (
    <Lamina num={nm} total={t}>
      <Antetitulo>Propuesta para {quien}</Antetitulo>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Titular a={per.titulo[0]} b={per.titulo[1]} size={84} />
        <div style={{ fontSize: 24, color: P_.plata, marginTop: 28, maxWidth: 820, lineHeight: 1.4 }}>{per.sub}</div>
      </div>
      <div style={{ fontSize: 17, color: P_.plataOsc }}>{[lead.negocio ? lead.nombre : "", esp, "Sevilla", hoy].filter(Boolean).join(" · ")}</div>
    </Lamina>
  ));

  // 2 · Lo que nos has contado
  const datos: [string, string, string][] = [];
  if (d.consultas) datos.push(["Hoy te llegan", `${n(d.consultas)} consultas al mes`, lista(d.canales).map((c) => CANALES.find((k) => k[0] === c)?.[1]).filter(Boolean).join(" · ")]);
  if (d.cierre) datos.push(["De cada 10, contratan", `${n(d.cierre)}`, d.honorario ? `${eur(n(d.honorario))} de media por cliente` : ""]);
  if (d.quien || d.frecuencia || lista(d.redes).length) {
    const sin = lista(d.redes).includes("ninguna") || d.frecuencia === "nunca";
    datos.push(["Tus redes", sin ? "Sin actividad" : (FRECUENCIA.find((k) => k[0] === d.frecuencia)?.[1] || "Activas"), [QUIEN.find((k) => k[0] === d.quien)?.[1] ? "Las lleva: " + QUIEN.find((k) => k[0] === d.quien)?.[1].toLowerCase() : "", d.clientesRedes === "si" ? "Ya te han traído algún cliente" : d.clientesRedes ? "Sin clientes que vengan de ahí" : ""].filter(Boolean).join(" · ")]);
  }
  if (d.objetivo) datos.push(["Lo que quieres", `${n(d.objetivo)} consultas al mes`, d.casos || ""]);
  if (datos.length || d.palabras) add("contado", (nm, t) => (
    <Lamina num={nm} total={t}>
      <Antetitulo>Lo que nos has contado</Antetitulo>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.max(1, Math.min(datos.length, 4))}, 1fr)`, gap: 18, marginTop: 10 }}>
        {datos.map(([a, b, c]) => (
          <Tarjeta key={a}>
            <div style={{ fontSize: 15, color: P_.plataOsc, fontWeight: 700 }}>{a}</div>
            <div style={{ fontSize: 34, fontWeight: 700, marginTop: 8, letterSpacing: "-0.02em", lineHeight: 1.1 }}>{b}</div>
            {c && <div style={{ fontSize: 15, color: P_.plata, marginTop: 10, lineHeight: 1.4 }}>{c}</div>}
          </Tarjeta>
        ))}
      </div>
      {d.palabras && (
        <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
          <div style={{ fontFamily: P_.serif, fontStyle: "italic", fontSize: datos.length ? 46 : 60, lineHeight: 1.2, color: P_.marfil, maxWidth: 1050 }}>
            <span style={{ color: P_.conac }}>«</span>{d.palabras.replace(/^[«"“\s]+|[»"”\s]+$/g, "")}<span style={{ color: P_.conac }}>»</span>
          </div>
        </div>
      )}
    </Lamina>
  ));

  // 3 · Dónde se escapan clientes
  if (dolSel.length) add("dolor", (nm, t) => (
    <Lamina num={nm} total={t}>
      <Antetitulo>Lo que te está frenando</Antetitulo>
      <Titular a="Dónde se te escapan" b="clientes." />
      <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 16 }}>
        {dolSel.slice(0, 4).map((x, i) => (
          <div key={x.id} style={{ display: "flex", alignItems: "baseline", gap: 22, borderBottom: "1px solid rgba(201,206,214,.18)", paddingBottom: 14 }}>
            <span style={{ ...plataTxt, fontSize: 30, fontWeight: 800, width: 44 }}>{String(i + 1).padStart(2, "0")}</span>
            <span style={{ fontSize: 28, lineHeight: 1.3 }}>{x.p}</span>
          </div>
        ))}
      </div>
    </Lamina>
  ));

  // 4 · Lo que le cuesta
  if (x.coste) add("coste", (nm, t) => (
    <Lamina num={nm} total={t}>
      <Antetitulo>Lo que te está costando</Antetitulo>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: 26, color: P_.plata }}>Cada mes se te quedan fuera unos</div>
        <div style={{ ...plataTxt, fontSize: 168, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1 }}>{eur(x.coste.mes)}</div>
        <div style={{ fontSize: 30, marginTop: 6 }}><span style={{ fontFamily: P_.serif, fontStyle: "italic", color: P_.conac }}>{eur(x.coste.anio)}</span> al año.</div>
        <div style={{ fontSize: 18, color: P_.plataOsc, marginTop: 26 }}>{x.coste.extra} consultas más al mes × {n(d.cierre)} de cada 10 contratan × {eur(n(d.honorario))} por cliente</div>
      </div>
      {x.pagaCon && <Tarjeta style={{ padding: "16px 22px" }}><span style={{ fontSize: 21 }}>Con <b>{x.pagaCon} cliente{x.pagaCon === 1 ? "" : "s"} nuevo{x.pagaCon === 1 ? "" : "s"} al mes</b>, el plan {x.plan} está pagado.</span></Tarjeta>}
    </Lamina>
  ));

  // 5 · Cómo lo solucionamos
  add("solucion", (nm, t) => (
    <Lamina num={nm} total={t}>
      <Antetitulo>Cómo lo solucionamos</Antetitulo>
      <Titular a={per.titulo[0]} b={per.titulo[1]} size={52} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginTop: 36 }}>
        {pilares.map(([a, b]) => (
          <Tarjeta key={a}>
            <div style={{ fontSize: 25, fontWeight: 700, color: P_.marfil }}>{a}</div>
            <div style={{ fontSize: 17, color: P_.plata, marginTop: 8, lineHeight: 1.45 }}>{b}</div>
          </Tarjeta>
        ))}
      </div>
    </Lamina>
  ));

  // 6 · Ideas de contenido
  add("ideas", (nm, t) => (
    <Lamina num={nm} total={t}>
      <Antetitulo>Así sonaría tu despacho</Antetitulo>
      <Titular a="Ideas de contenido para" b={esp ? esp.toLowerCase() + "." : "tu despacho."} size={52} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14, marginTop: 40 }}>
        {ideas.map((t2, i) => (
          <div key={t2} style={{ height: 300, borderRadius: 18, padding: 18, display: "flex", flexDirection: "column", justifyContent: "space-between", background: "linear-gradient(170deg, rgba(244,241,236,.12), rgba(26,17,11,.55))", border: "1px solid rgba(201,206,214,.3)" }}>
            <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: ".12em", color: P_.conac }}>REEL {i + 1}</span>
            <span style={{ fontSize: 21, fontWeight: 700, lineHeight: 1.25 }}>{t2}</span>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 16, color: P_.plataOsc, marginTop: 20 }}>Son ejemplos: el plan de contenidos lo cerramos contigo{d.casos ? `, centrado en ${d.casos}` : ""}.</div>
    </Lamina>
  ));

  // 7 · Caso real
  add("caso", (nm, t) => (
    <Lamina num={nm} total={t}>
      <Antetitulo>Funciona: un caso real</Antetitulo>
      <Titular a="Un despacho especializado," b="como el tuyo." size={48} />
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: 28, alignItems: "center", marginTop: 18 }}>
        <Tarjeta style={{ padding: "30px 32px" }}>
          <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: ".14em", color: P_.plataOsc }}>ANTES</div>
          <div style={{ fontSize: 46, fontWeight: 700, marginTop: 12, lineHeight: 1.1 }}>1 cliente</div>
          <div style={{ fontSize: 24, color: P_.plata, marginTop: 6 }}>cada tres meses</div>
        </Tarjeta>
        <div style={{ borderRadius: 20, padding: "30px 34px", border: "1.5px solid " + P_.plata, background: "linear-gradient(180deg, rgba(244,241,236,.14), rgba(244,241,236,.04))", boxShadow: "0 24px 60px rgba(0,0,0,.35)" }}>
          <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: ".14em", color: P_.conac }}>HOY</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginTop: 6 }}>
            <span style={{ ...plataTxt, fontSize: 150, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1 }}>{CASO.cifra}</span>
            <span style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.15 }}>reuniones<br />al mes</span>
          </div>
          <div style={{ fontSize: 19, color: P_.plata, marginTop: 8 }}>con potenciales clientes. Desde el primer mes empezaron a llegar.</div>
        </div>
      </div>
      <div style={{ fontSize: 18, color: P_.plataOsc, marginTop: 18 }}>{CASO.quien} · {CASO.sector}. Vídeos que explican su especialidad, cada comentario y mensaje atendido, y un sistema para no perder ninguna consulta.</div>
    </Lamina>
  ));

  // 8 · Planes
  add("planes", (nm, t) => (
    <Lamina num={nm} total={t}>
      <Antetitulo>Tu plan</Antetitulo>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, flex: 1 }}>
        {(Object.keys(PLANES) as PlanId[]).map((id) => {
          const p = PLANES[id], rec = id === x.plan;
          return (
            <div key={id} style={{ position: "relative", borderRadius: 20, padding: "26px 30px", background: rec ? "linear-gradient(180deg, rgba(244,241,236,.16), rgba(244,241,236,.05))" : "rgba(244,241,236,.04)", border: rec ? "1.5px solid " + P_.plata : "1px solid rgba(201,206,214,.22)", boxShadow: rec ? "0 24px 60px rgba(0,0,0,.35)" : "none", opacity: rec ? 1 : .78 }}>
              {rec && <div style={{ position: "absolute", top: -14, left: 28, background: metal, color: "#2A1A10", fontSize: 13, fontWeight: 800, letterSpacing: ".08em", padding: "6px 12px", borderRadius: 99 }}>RECOMENDADO PARA TI</div>}
              <div style={{ fontSize: 30, fontWeight: 700 }}>{id}</div>
              <div style={{ fontSize: 16, color: P_.plataOsc, marginTop: 2 }}>{p.lema}</div>
              <div style={{ fontSize: 46, fontWeight: 800, marginTop: 14, letterSpacing: "-0.02em" }}>{p.precio} € <span style={{ fontSize: 18, fontWeight: 500, color: P_.plata }}>+ IVA al mes</span></div>
              <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 7 }}>
                {p.items.map((it) => <div key={it} style={{ fontSize: 17, display: "flex", gap: 10 }}><span style={{ color: P_.conac }}>—</span>{it === "Garantía de resultados" ? `Garantía: ${GARANTIA.consultas} consultas en ${GARANTIA.dias} días o el mes siguiente gratis` : it}</div>)}
              </div>
            </div>
          );
        })}
      </div>
      {d.destacar && <div style={{ marginTop: 18, fontSize: 19, color: P_.marfil }}><span style={{ fontFamily: P_.serif, fontStyle: "italic", color: P_.conac, fontSize: 22 }}>Para ti, {n1 || "en concreto"}: </span>{d.destacar}</div>}
    </Lamina>
  ));

  // 9 · Garantía (solo Completo)
  if (x.plan === "Completo") add("garantia", (nm, t) => (
    <Lamina num={nm} total={t}>
      <Antetitulo>Nuestra garantía</Antetitulo>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Titular a={`Si en los ${GARANTIA.dias} días desde tu primer vídeo publicado no te llegan ${GARANTIA.consultas} consultas,`} b="el mes siguiente es gratis." size={60} />
        <div style={{ fontSize: 19, color: P_.plataOsc, marginTop: 30 }}>Las consultas se cuentan en tu CRM, así que las ves tú también. Las condiciones van por escrito en el contrato.</div>
      </div>
    </Lamina>
  ));

  // 10 · Cómo empezamos
  add("empezar", (nm, t) => (
    <Lamina num={nm} total={t}>
      <Antetitulo>Cómo empezamos</Antetitulo>
      <Titular a="En tres semanas," b="tu despacho publicando." size={56} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginTop: 40 }}>
        {[["Hoy", "Firmamos y dejamos domiciliado el pago."], ["Semana 1", "Estrategia y marca de tu despacho."], ["Semana 2", "Grabamos en tu despacho: una mañana."], ["Semana 3", "Primeras publicaciones y primer informe."]].map(([a, b]) => (
          <Tarjeta key={a}><div style={{ fontSize: 14, fontWeight: 800, letterSpacing: ".12em", color: P_.conac, textTransform: "uppercase" }}>{a}</div><div style={{ fontSize: 21, marginTop: 10, lineHeight: 1.35 }}>{b}</div></Tarjeta>
        ))}
      </div>
      {d.exclusividad && (
        <div style={{ marginTop: 28, border: "1px solid " + P_.plata, borderRadius: 14, padding: "16px 22px", fontSize: 20, lineHeight: 1.4 }}>
          <b>Si empezamos esta semana</b>, {esp ? <>{esp.toLowerCase()}</> : "tu especialidad"} en Sevilla queda <span style={{ fontFamily: P_.serif, fontStyle: "italic", color: P_.conac, fontSize: 24 }}>en exclusiva para ti</span>: no trabajaremos con otro despacho de tu especialidad.
        </div>
      )}
    </Lamina>
  ));

  // 11 · Cierre
  add("cierre", (nm, t) => (
    <Lamina num={nm} total={t}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
        <div style={{ fontFamily: P_.serif, fontStyle: "italic", fontSize: 150, lineHeight: 1, color: P_.marfil }}>¿Empezamos?</div>
        <div style={{ fontSize: 24, color: P_.plata, marginTop: 26 }}>Plan {x.plan} · {plan.precio} € + IVA al mes</div>
      </div>
    </Lamina>
  ));
  return L.sort((a, b) => ORDEN.indexOf(a.id) - ORDEN.indexOf(b.id));
}

export function Presentacion({ lead, diag, desde, onCerrar }: { lead: LeadBase; diag: Diag; desde?: string; onCerrar: () => void }) {
  const laminas = useMemo(() => construirLaminas(lead, diag), [lead, diag]);
  const [i, setI] = useState(() => Math.max(0, laminas.findIndex((l) => l.id === desde)));
  const [tam, setTam] = useState({ w: window.innerWidth, h: window.innerHeight });
  const caja = useRef<HTMLDivElement>(null);
  const total = laminas.length;
  useEffect(() => { cargarFuentes(); }, []);
  useEffect(() => { const f = () => setTam({ w: window.innerWidth, h: window.innerHeight }); window.addEventListener("resize", f); return () => window.removeEventListener("resize", f); }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (["ArrowRight", "PageDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); setI((v) => Math.min(total - 1, v + 1)); }
      else if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); setI((v) => Math.max(0, v - 1)); }
      else if (e.key === "Escape" && !document.fullscreenElement) onCerrar();
      else if (e.key === "f" || e.key === "F") pantallaCompleta();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [total, onCerrar]); // eslint-disable-line react-hooks/exhaustive-deps
  const pantallaCompleta = () => { try { if (document.fullscreenElement) document.exitFullscreen(); else caja.current?.requestFullscreen(); } catch { /* nada */ } };
  const esc = Math.min(tam.w / 1280, (tam.h - 56) / 720);
  const boton: React.CSSProperties = { background: "rgba(244,241,236,.08)", border: "1px solid rgba(201,206,214,.3)", color: P_.marfil, borderRadius: 8, padding: "7px 12px", fontFamily: P_.sans, fontWeight: 700, fontSize: 13, cursor: "pointer" };

  return createPortal(
    <div className="cy-pres" ref={caja} style={{ position: "fixed", inset: 0, zIndex: 42000, background: "#0E0906", display: "flex", flexDirection: "column" }}>
      <style>{`
        @page { size: 13.333in 7.5in; margin: 0; }
        @media print {
          body > *:not(.cy-pres-portal) { display: none !important; }
          .cy-pres { position: static !important; background: none !important; }
          .cy-pantalla, .cy-mandos { display: none !important; }
          .cy-imprimir { display: block !important; }
          .cy-imprimir .cy-lamina { page-break-after: always; break-after: page; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>
      <div className="cy-pantalla" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }} onClick={(e) => { const r = (e.currentTarget as HTMLDivElement).getBoundingClientRect(); setI((v) => (e.clientX - r.left < r.width * 0.3 ? Math.max(0, v - 1) : Math.min(total - 1, v + 1))); }}>
        <div style={{ width: 1280 * esc, height: 720 * esc, flexShrink: 0 }}>
          <div style={{ transform: `scale(${esc})`, transformOrigin: "top left", width: 1280, height: 720 }}>{laminas[i].f(i + 1, total)}</div>
        </div>
      </div>
      <div className="cy-mandos" style={{ height: 56, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontFamily: P_.sans, color: P_.plata, fontSize: 13, flexWrap: "wrap" }}>
        <button style={boton} onClick={onCerrar}>✕ Cerrar</button>
        <button style={boton} onClick={() => setI((v) => Math.max(0, v - 1))}>‹</button>
        <span style={{ minWidth: 60, textAlign: "center" }}>{i + 1} / {total}</span>
        <button style={boton} onClick={() => setI((v) => Math.min(total - 1, v + 1))}>›</button>
        <button style={boton} onClick={pantallaCompleta}>Pantalla completa</button>
        <button style={boton} onClick={() => window.print()}>Guardar en PDF</button>
      </div>
      <div className="cy-imprimir" style={{ display: "none" }}>{laminas.map((l, k) => <React.Fragment key={l.id}>{l.f(k + 1, total)}</React.Fragment>)}</div>
    </div>,
    portalDe("cy-pres-portal"),
  );
}

// Contenedor propio en <body> para poder imprimir solo la presentación
function portalDe(cls: string) {
  let el = document.querySelector("." + cls) as HTMLElement | null;
  if (!el) { el = document.createElement("div"); el.className = cls; document.body.appendChild(el); }
  return el;
}
