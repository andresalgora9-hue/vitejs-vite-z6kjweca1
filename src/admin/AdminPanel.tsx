// ============================================================
// OficioYa · ADMIN nuevo (modelo pago por lead)
// Resumen · Análisis · Leads · Facturas · Impuestos · Archivos · Profesionales · Captación · Mensajes · Marketing · Ajustes · CRM antiguo
// ============================================================
import React, { useState, useEffect, useCallback } from "react";
import { db } from "../supabase";
import Admin from "../Admin";
import { C, F, useAncho, Pro, Lead, Factura, Solicitud, Routing, Gasto, Datos, INICIO_PAGO_POR_LEAD, INICIO_ALTAS, ts } from "./apUi";
import Resumen from "./apResumen";
import Leads from "./apLeads";
import Facturas from "./apFacturas";
import Profesionales from "./apProfesionales";
import Mensajes from "./apMensajes";
import Marketing from "./apMarketing";
import Ajustes from "./apAjustes";
import Analisis from "./apAnalisis";
import EquipoIA from "./apEquipoIA";
import AgenteIA from "./apAgenteIA";
import Chats from "./apChats";
import Archivos from "./apArchivos";
import Impuestos from "./apImpuestos";
import CreceYa from "./apCreceYa";

type Seccion = "resumen" | "analisis" | "equipo" | "agente" | "chats" | "leads" | "facturas" | "impuestos" | "archivos" | "profesionales" | "captacion" | "mios" | "mensajes" | "marketing" | "ajustes" | "antiguo" | "creceya";

const NAV: { id: Seccion; label: string; icono: string }[] = [
  { id: "resumen", label: "Resumen", icono: "M4 13h4v7H4zM10 8h4v12h-4zM16 4h4v16h-4z" },
  { id: "analisis", label: "Análisis detallado", icono: "M3 3v18h18M7 15l4-4 3 3 5-6" },
  { id: "chats", label: "Chats", icono: "M20.5 12.2c0 3.9-3.8 7-8.5 7a10 10 0 0 1-2.6-.34L4.2 20.5l1.5-3.7A6.7 6.7 0 0 1 3.5 12.2c0-3.9 3.8-7 8.5-7s8.5 3.1 8.5 7zM8.5 11.5h7M8.5 14.5h4.5" },
  { id: "equipo", label: "Equipo IA", icono: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c.5-3 3-5 6-5s5.5 2 6 5M15 15.4c.6-.3 1.3-.4 2-.4 3 0 5.5 2 6 5" },
  { id: "agente", label: "Agente IA · Lucía", icono: "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" },
  { id: "leads", label: "Leads", icono: "M4 6h16M4 12h16M4 18h10" },
  { id: "facturas", label: "Facturas", icono: "M6.5 3.5h8l4 4v13h-12zM14.5 3.5v4h4M9.5 12h6M9.5 15.5h6" },
  { id: "impuestos", label: "Impuestos", icono: "M6 3.5h12v17l-3-1.6-3 1.6-3-1.6-3 1.6zM9.5 14.5l5-5M9.6 9.6h.01M14.4 14.4h.01" },
  { id: "archivos", label: "Archivos", icono: "M3.5 7a2 2 0 0 1 2-2h4.2l2 2.3h6.8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" },
  { id: "profesionales", label: "Profesionales", icono: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20c.7-3.7 3.7-5.8 7.5-5.8s6.8 2.1 7.5 5.8" },
  { id: "mios", label: "Mis leads", icono: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" },
  { id: "captacion", label: "Captación", icono: "M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM3 20c.6-3.5 3.4-5.6 7-5.6 1.3 0 2.5.3 3.5.8M18 14v6M15 17h6" },
  { id: "mensajes", label: "Mensajes", icono: "M20.5 12.2c0 3.9-3.8 7-8.5 7a10 10 0 0 1-2.6-.34L4.2 20.5l1.5-3.7A6.7 6.7 0 0 1 3.5 12.2c0-3.9 3.8-7 8.5-7s8.5 3.1 8.5 7z" },
  { id: "marketing", label: "Marketing", icono: "M4 18l5-6 4 3 7-9M15 6h5v5" },
  { id: "ajustes", label: "Ajustes", icono: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12a7 7 0 0 0 .1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z" },
  { id: "antiguo", label: "CRM antiguo", icono: "M4 7h16v12H4zM4 7l2-3h12l2 3M10 11h4" },
  { id: "creceya", label: "CreceYa", icono: "M7.5 3.5h9a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-9a4 4 0 0 1-4-4v-9a4 4 0 0 1 4-4zM12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM17 7h.01" },
];

// Menú ordenado por bloques
const GRUPOS: { t: string; ids: Seccion[] }[] = [
  { t: "Negocio", ids: ["resumen", "marketing", "analisis"] },
  { t: "Clientes y profesionales", ids: ["leads", "profesionales", "mios", "captacion", "agente", "chats", "mensajes"] },
  { t: "Agencia", ids: ["creceya"] },
  { t: "Dinero y papeles", ids: ["facturas", "impuestos", "archivos"] },
  { t: "Equipo", ids: ["equipo"] },
  { t: "Sistema", ids: ["ajustes", "antiguo"] },
];
const NAV_ORDEN = GRUPOS.flatMap((g) => g.ids.map((id) => ({ ...NAV.find((n) => n.id === id)!, grupo: g.t })));

function Icono({ d, size = 18 }: { d: string; size?: number }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
}

// CreceYa (agencia de redes) y Mis leads (los profesionales que llama Andrés, 29/11/2026) son solo del admin: el gestor no los ve
const SOLO_ADMIN: Seccion[] = ["creceya", "mios"];
const esAdminLocal = () => { try { return JSON.parse(localStorage.getItem("oy_user") || "{}").type === "admin"; } catch { return false; } };

export default function AdminPanel({ onLogout, nombre }: { onLogout: () => void; nombre?: string }) {
  const ancho = useAncho();
  const movil = ancho < 900;
  const [esAdmin] = useState(esAdminLocal);
  const navVisible = esAdmin ? NAV_ORDEN : NAV_ORDEN.filter((n) => !SOLO_ADMIN.includes(n.id));
  const [sec, setSec] = useState<Seccion>(() => {
    try {
      const q = new URLSearchParams(window.location.search).get("panel");
      if (q && NAV.some((n) => n.id === q)) return q as Seccion;
      return (sessionStorage.getItem("oy_admin_sec") as Seccion) || "resumen";
    } catch { return "resumen"; }
  });
  // Enlace directo a una ficha (/?panel=mios#lead=<id>): se le pasa al CRM de captación
  const [hashLead] = useState(() => { try { return /^#lead=[0-9a-f-]{36}$/i.test(window.location.hash) ? window.location.hash : ""; } catch { return ""; } });
  const [d, setD] = useState<Datos | null>(null);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  const aviso = useCallback((m: string) => { setToast(m); setTimeout(() => setToast(""), 2800); }, []);

  const cargar = useCallback(async () => {
    const [pros, leads, facts, sols, rout, gastos, precios, cfg, subs, pciudad] = await Promise.all([
      db.from("users").select("id,name,email,phone,whatsapp,trade,zone,company_name,cif,fiscal_address,fiscal_zip,fiscal_city,billing_email,joined_at,created_at,activacion_estado,activacion_invoice_id,deleted,banned,plan,precio_lead,city_slug,captacion_lead_id,ficha_captacion,ficha_aceptada_at,alta_estado,baja_at,es_prueba").eq("type", "profesional"),
      db.from("pro_leads").select("*").order("created_at", { ascending: false }).limit(5000),
      db.from("lead_invoices").select("*").order("issued_at", { ascending: false }).limit(5000),
      db.from("budget_requests").select("id,created_at,client_id,client_name,oficio,zona,description,status,city_slug,landing,gclid,canal,pro_solicitado").order("created_at", { ascending: false }).limit(5000),
      db.from("lead_routing").select("*"),
      db.from("ad_spend").select("*").order("desde", { ascending: false }),
      db.from("lead_prices").select("*"),
      db.from("oy_config").select("*"),
      db.from("push_subscriptions").select("user_id"),
      db.from("precios_ciudad").select("slug,fontanero,pintor"),
    ]);
    const err = [pros, leads, facts, sols].find((r: any) => r.error);
    if (err) { setError("No se han podido cargar los datos. Recarga la página."); return; }
    const listaPros = ((pros.data || []) as Pro[]).filter((p) => !p.deleted);
    const proPorId: Record<string, Pro> = {};
    listaPros.forEach((p) => { proPorId[p.id] = p; });
    const config: Record<string, number> = {};
    ((cfg.data || []) as any[]).forEach((c) => { config[c.clave] = Number(c.valor); });
    setD({
      pros: listaPros,
      // Los leads de las cuentas de prueba (es_prueba) no cuentan en ningún sitio del panel
      leads: ((leads.data || []) as Lead[]).filter((l) => proPorId[l.pro_id] && !proPorId[l.pro_id].es_prueba),
      facturas: ((facts.data || []) as Factura[]).filter((f) => proPorId[f.pro_id]),
      solicitudes: (sols.data || []) as Solicitud[],
      routing: (rout.data || []) as Routing[],
      gastos: (gastos.data || []) as Gasto[],
      precios: ((precios.data || []) as any[]).map((p) => ({ trade_key: p.trade_key, price: Number(p.price) })),
      preciosCiudad: Object.fromEntries(((pciudad.data || []) as any[]).map((x) => [x.slug, { fontanero: Number(x.fontanero), pintor: Number(x.pintor) }])),
      config,
      conPush: new Set(((subs.data || []) as any[]).map((s) => s.user_id)),
      proPorId,
    });
    setError("");
  }, []);

  useEffect(() => { cargar(); }, [cargar]);
  useEffect(() => {
    const t = setInterval(() => { if (document.visibilityState === "visible") cargar(); }, 60000);
    return () => clearInterval(t);
  }, [cargar]);
  useEffect(() => { try { sessionStorage.setItem("oy_admin_sec", sec); } catch { /* nada */ } }, [sec]);

  // Captación de profesionales: atascados para el aviso del menú (usa la clave guardada del CRM de captación)
  const [captAtascados, setCaptAtascados] = useState(0);
  const [misLeads, setMisLeads] = useState(0); // Mis leads: nuevos sin llamar + llamadas que ya tocan
  useEffect(() => {
    const leer = async () => {
      let clave: string | null = null;
      try { clave = localStorage.getItem("oy_captacion_clave"); } catch { /* nada */ }
      if (!clave) { setCaptAtascados(0); setMisLeads(0); return; }
      const { data, error } = await db.rpc("captacion_contadores", { p_clave: clave });
      if (!error && data) { setCaptAtascados(Number((data as any).atascados) || 0); setMisLeads(Number((data as any).mios) || 0); }
    };
    leer();
    const t = setInterval(() => { if (document.visibilityState === "visible") leer(); }, 30000);
    return () => clearInterval(t);
  }, [sec]);

  // CreceYa: leads sin llamar (abogados y clínicas), para el aviso del menú
  const [cyNuevos, setCyNuevos] = useState(0);
  useEffect(() => {
    if (!esAdmin) return;
    const leer = async () => {
      const { count, error } = await db.from("creceya_leads").select("id", { count: "exact", head: true }).eq("estado", "nuevo");
      if (!error) setCyNuevos(count || 0);
    };
    leer();
    const t = setInterval(() => { if (document.visibilityState === "visible") leer(); }, 30000);
    return () => clearInterval(t);
  }, [sec, esAdmin]);

  // CRM antiguo: el panel de siempre, a pantalla completa, con botón para volver
  if (sec === "antiguo") {
    return (
      <div>
        <Admin onLogout={onLogout} />
        <button onClick={() => setSec("resumen")} style={{
          position: "fixed", left: "50%", transform: "translateX(-50%)", bottom: 18, zIndex: 50000,
          background: C.accent, color: "#000", border: "none", borderRadius: 99, padding: "11px 18px",
          fontFamily: F, fontWeight: 800, fontSize: 13, cursor: "pointer", boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
        }}>← Volver al panel nuevo</button>
      </div>
    );
  }

  // Avisos en el menú
  const usados = new Set((d?.leads || []).map((l) => l.budget_request_id).filter(Boolean));
  const sinAsignar = d ? d.solicitudes.filter((s) => ts(s.created_at) >= ts(INICIO_PAGO_POR_LEAD) && !usados.has(s.id) && s.status !== "descartado" && s.status !== "cancelled").length : 0;
  const vencidas = d ? d.facturas.filter((f) => f.status === "pendiente" && ts(f.due_at) < Date.now()).length : 0;
  const altas = d ? d.pros.filter((p) => (ts(p.joined_at || p.created_at) >= ts(INICIO_ALTAS) && !["pagada", "exento"].includes(p.activacion_estado || "")) || (p as any).alta_estado === "pendiente").length : 0;
  const globo: Partial<Record<Seccion, number>> = { leads: sinAsignar, facturas: vencidas, profesionales: altas, captacion: captAtascados, mios: esAdmin ? misLeads : 0, creceya: cyNuevos };
  const aPantalla = sec === "captacion" || sec === "mios"; // los CRM de captación van a lo ancho

  const contenido = () => {
    // Captación: el CRM de Sandra con la vista de admin (gestión comercial, pipeline, comisiones), dentro del panel
    if (sec === "captacion") return (
      <iframe key="captacion" title="Captación de profesionales" src={"/captacion.html?embed=1" + hashLead} style={{
        display: "block", width: "100%", border: "1px solid " + C.border, borderRadius: 12, background: C.bg,
        height: movil ? "calc(100vh - 128px)" : "calc(100vh - 96px)",
      }} />
    );
    // Mis leads (29/11/2026): el mismo CRM de captación, solo con los profesionales que llama Andrés
    if (sec === "mios") return esAdmin ? (
      <iframe key="mios" title="Mis leads" src={"/captacion.html?embed=1&mios=1" + hashLead} style={{
        display: "block", width: "100%", border: "1px solid " + C.border, borderRadius: 12, background: C.bg,
        height: movil ? "calc(100vh - 128px)" : "calc(100vh - 96px)",
      }} />
    ) : <div style={{ color: C.mutedL, padding: 30 }}>Esta sección es solo del admin.</div>;
    // CreceYa: no depende de los datos de OficioYa
    if (sec === "creceya") return esAdmin ? <CreceYa aviso={aviso} /> : <div style={{ color: C.mutedL, padding: 30 }}>Esta sección es solo del admin.</div>;
    if (error) return <div style={{ color: C.red, padding: 30 }}>{error}</div>;
    if (!d) return <div style={{ color: C.mutedL, padding: 30 }}>Cargando datos...</div>;
    const props = { d, recargar: cargar, aviso, irA: (s: string) => setSec(s as Seccion) };
    switch (sec) {
      case "resumen": return <Resumen {...props} />;
      case "analisis": return <Analisis {...props} />;
      case "equipo": return <EquipoIA {...props} />;
      case "agente": return <AgenteIA {...props} />;
      case "chats": return <Chats {...props} />;
      case "leads": return <Leads {...props} />;
      case "facturas": return <Facturas {...props} />;
      case "impuestos": return <Impuestos {...props} />;
      case "archivos": return <Archivos {...props} />;
      case "profesionales": return <Profesionales {...props} />;
      case "mensajes": return <Mensajes {...props} />;
      case "marketing": return <Marketing {...props} />;
      case "ajustes": return <Ajustes {...props} />;
      default: return null;
    }
  };

  const botonNav = (n: typeof NAV[number], horizontal: boolean) => {
    const act = sec === n.id;
    const g = globo[n.id] || 0;
    return (
      <button key={n.id} onClick={() => setSec(n.id)} style={{
        display: "flex", alignItems: "center", gap: 10, width: horizontal ? undefined : "100%", flexShrink: 0,
        padding: horizontal ? "8px 12px" : "10px 12px", borderRadius: 9, border: "none", cursor: "pointer", fontFamily: F,
        background: act ? C.accent + "18" : "transparent", color: act ? C.accent : C.mutedL,
        fontWeight: act ? 800 : 700, fontSize: 13.5, textAlign: "left", position: "relative",
        marginTop: 0,
      }}>
        <Icono d={n.icono} />
        <span style={{ flex: horizontal ? undefined : 1 }}>{n.label}</span>
        {g > 0 && <span style={{ background: n.id === "facturas" || n.id === "captacion" || n.id === "creceya" || n.id === "mios" ? C.red : C.orange, color: "#fff", borderRadius: 99, minWidth: 18, height: 18, fontSize: 10.5, fontWeight: 800, display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "0 5px" }}>{g > 99 ? "99+" : g}</span>}
      </button>
    );
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.text, fontFamily: F }}>
      <header style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(10,10,15,0.96)", backdropFilter: "blur(16px)", borderBottom: "1px solid " + C.border, paddingTop: "env(safe-area-inset-top)" }}>
        <div style={{ height: 54, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontWeight: 900, fontSize: 19, letterSpacing: "-0.03em" }}>Oficio<span style={{ color: C.accent }}>Ya</span></span>
            <span style={{ fontSize: 11, fontWeight: 800, color: C.orange, background: C.orange + "1F", padding: "3px 8px", borderRadius: 5 }}>ADMIN</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {nombre && !movil && <span style={{ fontSize: 12.5, color: C.mutedL }}>{nombre}</span>}
            <button onClick={() => cargar().then(() => aviso("Datos actualizados"))} style={{ background: "none", border: "1px solid " + C.border, borderRadius: 7, color: C.mutedL, cursor: "pointer", padding: "5px 10px", fontSize: 12, fontFamily: F }}>Actualizar</button>
            <button onClick={onLogout} style={{ background: "none", border: "1px solid " + C.border, borderRadius: 7, color: C.mutedL, cursor: "pointer", padding: "5px 10px", fontSize: 12, fontFamily: F }}>Salir</button>
          </div>
        </div>
        {movil && (
          <nav style={{ display: "flex", gap: 4, overflowX: "auto", padding: "0 10px 8px", WebkitOverflowScrolling: "touch" as any }}>
            {navVisible.map((n) => botonNav(n, true))}
          </nav>
        )}
      </header>

      <div style={{ display: "flex" }}>
        {!movil && (
          <aside style={{ width: 220, flexShrink: 0, borderRight: "1px solid " + C.border, padding: "16px 10px", position: "sticky", top: 54, height: "calc(100vh - 54px)", boxSizing: "border-box", overflowY: "auto" }}>
            {navVisible.map((n, i) => (
              <React.Fragment key={n.id}>
                {(i === 0 || navVisible[i - 1].grupo !== n.grupo) && (
                  <div style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: C.muted, padding: i === 0 ? "2px 12px 6px" : "16px 12px 6px" }}>{n.grupo}</div>
                )}
                {botonNav(n, false)}
              </React.Fragment>
            ))}
          </aside>
        )}
        <main style={{ flex: 1, minWidth: 0, padding: aPantalla ? (movil ? "8px 8px 8px" : "16px 20px 16px") : (movil ? "14px 14px 60px" : "20px 28px 60px"), maxWidth: aPantalla ? undefined : 1240, boxSizing: "border-box" }}>
          {contenido()}
        </main>
      </div>

      {toast && (
        <div style={{ position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)", background: C.cardHi, color: C.text, border: "1px solid " + C.border, borderRadius: 10, padding: "10px 16px", fontSize: 13, fontWeight: 700, zIndex: 60000, boxShadow: "0 8px 24px rgba(0,0,0,0.5)" }}>{toast}</div>
      )}
    </div>
  );
}
