// ============================================================
// CreceYa · Contrato y cobro mensual desde la ficha del abogado · 05/12/2026
// Para cerrar en la misma llamada: eliges el plan, creas el enlace y se lo mandas por WhatsApp. El abogado pone sus
// datos, lee el contrato, confirma su email, firma con el dedo y paga la primera cuota (suscripción mensual en Stripe).
// Aquí se ve en directo por dónde va. Página: /creceya-firmar · Función: creceya-contrato · Tabla: creceya_contratos.
// ============================================================
import React, { useCallback, useEffect, useRef, useState } from "react";
import { db } from "../supabase";
import { C, F, Btn, Sel, Campo, Pill, eur, fechaHora, digitos } from "./apUi";

type Plan = "Presencia" | "Completo";
interface Contrato {
  id: string; token: string; plan: Plan; precio: number; exclusividad: string | null;
  estado: "pendiente" | "firmado" | "pagado" | "anulado";
  created_at: string; expira_at: string; abierto_at: string | null; datos_at: string | null; leido_at: string | null;
  verificado_at: string | null; firmado_at: string | null; pagado_at: string | null; pdf_path: string | null;
  suscripcion_estado: string | null;
}
const COLS = "id,token,plan,precio,exclusividad,estado,created_at,expira_at,abierto_at,datos_at,leido_at,verificado_at,firmado_at,pagado_at,pdf_path,suscripcion_estado";
const PRECIO: Record<Plan, number> = { Presencia: 290, Completo: 450 };
const enlaceDe = (c: Contrato) => "https://aficioya.com/creceya-firmar?t=" + c.token;
const SUSCRIPCION: Record<string, string> = { active: "activa", past_due: "con un cobro pendiente", unpaid: "impagada", canceled: "cancelada", incomplete: "sin completar", trialing: "activa" };

export function ContratoCreceYa({ lead, planSugerido, aviso, onRecargar }: {
  lead: { id: string; nombre: string; telefono: string };
  planSugerido?: Plan; aviso: (m: string) => void; onRecargar: () => void;
}) {
  const [contratos, setContratos] = useState<Contrato[] | null>(null);
  const [plan, setPlan] = useState<Plan>(planSugerido || "Completo");
  const [exclusiva, setExclusiva] = useState("");
  const [creando, setCreando] = useState(false);
  const [nuevo, setNuevo] = useState(false);
  const [err, setErr] = useState("");
  const estadoPrevio = useRef<string>("");

  const cargar = useCallback(async () => {
    const { data, error } = await db.from("creceya_contratos").select(COLS).eq("lead_id", lead.id).order("created_at", { ascending: false }).limit(5);
    if (error) { setErr("No se han podido cargar los contratos: " + error.message); setContratos([]); return; }
    setContratos((data || []) as Contrato[]);
  }, [lead.id]);
  useEffect(() => { cargar(); }, [cargar]);

  const actual = (contratos || []).find((c) => c.estado !== "anulado") || null;
  const caducado = !!actual && actual.estado === "pendiente" && new Date(actual.expira_at).getTime() < Date.now();

  // Mientras está firmando o pagando, se refresca solo cada 4 segundos
  useEffect(() => {
    if (!actual || actual.estado === "pagado" || caducado) return;
    const t = window.setInterval(cargar, 4000);
    return () => window.clearInterval(t);
  }, [actual?.id, actual?.estado, caducado, cargar]);

  // Al pasar a pagado, la ficha pasa a Ganado (lo hace la función): se recarga el lead
  useEffect(() => {
    const e = actual?.estado || "";
    if (estadoPrevio.current && estadoPrevio.current !== e) {
      if (e === "firmado") aviso("✍️ " + lead.nombre + " ha firmado el contrato");
      if (e === "pagado") { aviso("💳 " + lead.nombre + " ha pagado la primera cuota"); onRecargar(); }
    }
    estadoPrevio.current = e;
  }, [actual?.estado]); // eslint-disable-line react-hooks/exhaustive-deps

  const crear = async () => {
    if (creando) return;
    setCreando(true); setErr("");
    const { error } = await db.rpc("creceya_contrato_crear", { p_lead: lead.id, p_plan: plan, p_exclusividad: exclusiva.trim() || null });
    setCreando(false);
    if (error) { setErr("No se ha podido crear el enlace: " + error.message); return; }
    setNuevo(false); aviso("Enlace de firma creado"); cargar(); onRecargar();
  };
  const anular = async (c: Contrato) => {
    if (!window.confirm("¿Anular este enlace de firma? El abogado ya no podrá usarlo.")) return;
    const { error } = await db.rpc("creceya_contrato_anular", { p_id: c.id });
    if (error) { setErr("No se ha podido anular: " + error.message); return; }
    aviso("Enlace anulado"); cargar();
  };
  const copiar = async (c: Contrato) => {
    try { await navigator.clipboard.writeText(enlaceDe(c)); aviso("Enlace copiado"); }
    catch { window.prompt("Copia el enlace:", enlaceDe(c)); }
  };
  const verPdf = async (c: Contrato) => {
    if (!c.pdf_path) { setErr("El PDF firmado todavía no está guardado. Mira en tu email: te llega una copia."); return; }
    const { data, error } = await db.storage.from("creceya").createSignedUrl(c.pdf_path, 600);
    if (error || !data?.signedUrl) { setErr("No se ha podido abrir el PDF: " + (error?.message || "sin respuesta")); return; }
    window.open(data.signedUrl, "_blank", "noopener");
  };
  const whatsapp = (c: Contrato) => {
    let d = digitos(lead.telefono); if (d.length === 9) d = "34" + d;
    const n1 = (lead.nombre || "").trim().split(/\s+/)[0] || "";
    const txt = `${n1}, aquí tienes tu contrato de CreceYa (plan ${c.plan}). Pones tus datos, lo lees, lo firmas con el dedo y activas el pago mensual, todo desde el móvil: ${enlaceDe(c)}`;
    return `https://wa.me/${d}?text=${encodeURIComponent(txt)}`;
  };

  const caja: React.CSSProperties = { background: C.card, border: "1px solid " + C.green + "55", borderRadius: 12, padding: 14, marginBottom: 16 };
  const formulario = (
    <div style={{ marginTop: 12 }}>
      <label style={{ display: "block", fontSize: 12, color: C.mutedL, marginBottom: 5, fontWeight: 700 }}>Plan</label>
      <Sel value={plan} onChange={(v) => setPlan(v as Plan)} style={{ width: "100%", marginBottom: 10 }}
        options={[{ v: "Completo", l: "Completo · 450 € + IVA al mes (con CRM e informe semanal)" }, { v: "Presencia", l: "Presencia · 290 € + IVA al mes" }]} />
      <Campo label="Exclusividad por especialidad (opcional)" value={exclusiva} onChange={setExclusiva}
        placeholder="Ej.: Derecho de familia en Sevilla capital" ayuda="Si lo rellenas, sale en el Anexo I: no llevamos las redes de otro despacho de esa especialidad en ese ámbito." />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Btn color={C.green} onClick={crear} disabled={creando}>{creando ? "Creando..." : "Crear enlace de firma · " + eur(PRECIO[plan]) + " + IVA"}</Btn>
        {nuevo && <Btn outline color={C.mutedL} onClick={() => setNuevo(false)}>Cancelar</Btn>}
      </div>
    </div>
  );

  const pasos: [string, string | null][] = actual ? [
    ["Abierto", actual.abierto_at], ["Datos", actual.datos_at], ["Leído", actual.leido_at],
    ["Email", actual.verificado_at], ["Firmado", actual.firmado_at], ["Pagado", actual.pagado_at],
  ] : [];

  return (
    <div style={caja}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: 15, color: C.text }}>Contrato y pago mensual</div>
          <div style={{ fontSize: 12.5, color: C.mutedL, marginTop: 2 }}>
            {!actual ? "Firma por enlace y suscripción mensual en Stripe, para cerrar en la llamada"
              : `Plan ${actual.plan} · ${eur(Number(actual.precio))} + IVA al mes${actual.exclusividad ? " · exclusividad: " + actual.exclusividad : ""}`}
          </div>
        </div>
        {actual && (
          <Pill
            texto={caducado ? "Enlace caducado" : actual.estado === "pagado" ? "Firmado y pagado" : actual.estado === "firmado" ? "Firmado · falta el pago" : "Esperando la firma"}
            color={caducado ? C.red : actual.estado === "pagado" ? C.green : actual.estado === "firmado" ? C.orange : C.blue} />
        )}
      </div>

      {contratos === null && <div style={{ fontSize: 13, color: C.mutedL, marginTop: 10 }}>Cargando...</div>}
      {contratos !== null && !actual && formulario}

      {actual && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 4, marginTop: 12 }}>
            {pasos.map(([nombre, cuando]) => (
              <div key={nombre} title={cuando ? fechaHora(cuando) : "Pendiente"} style={{ textAlign: "center" }}>
                <div style={{ height: 5, borderRadius: 99, background: cuando ? C.green : C.border }} />
                <div style={{ fontSize: 11, fontWeight: 800, marginTop: 5, color: cuando ? C.green : C.muted, fontFamily: F }}>{cuando ? "✓ " : ""}{nombre}</div>
              </div>
            ))}
          </div>

          {actual.estado === "pendiente" && !caducado && (
            <>
              <div style={{ fontSize: 12.5, color: C.mutedL, marginTop: 12, wordBreak: "break-all", background: C.bg, borderRadius: 8, padding: "8px 10px" }}>{enlaceDe(actual)}</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
                <Btn color={C.green} href={whatsapp(actual)}>Enviar por WhatsApp</Btn>
                <Btn outline color={C.green} onClick={() => copiar(actual)}>Copiar enlace</Btn>
                <Btn outline color={C.mutedL} small onClick={() => setNuevo(true)}>Cambiar plan</Btn>
                <Btn outline color={C.red} small onClick={() => anular(actual)}>Anular</Btn>
              </div>
              <div style={{ fontSize: 12, color: C.muted, marginTop: 8 }}>Creado el {fechaHora(actual.created_at)} · vale 30 días · se actualiza solo mientras firma</div>
            </>
          )}
          {caducado && (
            <div style={{ marginTop: 12 }}>
              <div style={{ fontSize: 13, color: C.red, fontWeight: 700 }}>El enlace caducó sin firmar. Crea uno nuevo.</div>
              {!nuevo && <div style={{ marginTop: 8 }}><Btn color={C.green} onClick={() => setNuevo(true)}>Crear otro enlace</Btn></div>}
            </div>
          )}
          {actual.estado === "firmado" && (
            <>
              <div style={{ fontSize: 13, color: C.orange, fontWeight: 700, marginTop: 12 }}>Ha firmado el {fechaHora(actual.firmado_at || "")}. Le falta pagar la primera cuota: el mismo enlace le lleva al pago.</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
                <Btn color={C.green} href={whatsapp(actual)}>Reenviar el enlace</Btn>
                <Btn outline color={C.green} onClick={() => copiar(actual)}>Copiar enlace</Btn>
                <Btn outline color={C.accent} onClick={() => verPdf(actual)}>Ver contrato firmado</Btn>
              </div>
            </>
          )}
          {actual.estado === "pagado" && (
            <>
              <div style={{ fontSize: 13, color: C.green, fontWeight: 700, marginTop: 12 }}>
                Pagó la primera cuota el {fechaHora(actual.pagado_at || "")}. Suscripción {SUSCRIPCION[actual.suscripcion_estado || "active"] || actual.suscripcion_estado}.
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
                <Btn outline color={C.accent} onClick={() => verPdf(actual)}>Ver contrato firmado</Btn>
              </div>
            </>
          )}
          {nuevo && (
            <div style={{ borderTop: "1px solid " + C.border, marginTop: 14 }}>
              <div style={{ fontSize: 12.5, color: C.mutedL, marginTop: 10 }}>Al crear un enlace nuevo, el anterior sin firmar deja de valer.</div>
              {formulario}
            </div>
          )}
        </>
      )}

      {err && <div role="alert" style={{ color: C.red, fontSize: 13, marginTop: 10 }}>{err}</div>}
    </div>
  );
}
