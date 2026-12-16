"""Regenera el índice de páginas de MAPA-WEB.md (la parte entre <!-- INDICE:INICIO --> y <!-- INDICE:FIN -->).

Uso, desde la raíz del repo:  python3 scripts/mapa-web.py
Lee todas las páginas de public/*.html, las agrupa por tipo y escribe una línea por página:
ruta pública · título · a dónde manda el lead. Lo de arriba del índice (campañas, cuentas, reglas)
se escribe a mano y el script no lo toca.
"""
import os, re, sys
from collections import OrderedDict

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(RAIZ, "public")
MAPA = os.path.join(RAIZ, "MAPA-WEB.md")
OFICIOS = "cerrajero|desatascos|aire-acondicionado|manitas|jardinero|carpintero|limpieza|reformas|fontanero|electricista|pintor|albanil"
VALENCIA = r"valencia|torrent|paterna|mislata|burjassot|manises|aldaia|alaquas|xirivella|quart-de-poblet|catarroja|paiporta|alboraya|moncada|picassent|alfafar|godella|betera|la-eliana|riba-roja|picanya|benetusser|pucol|massamagrell|sagunto|gandia"

GRUPOS = OrderedDict([
    ("creceya", "CreceYa (agencia de redes)"),
    ("interna", "Herramientas internas y páginas de la app (no se anuncian)"),
    ("captacion", "Captación de profesionales"),
    ("madrid", "Pintura Madrid"),
    ("valencia", "Pintura Valencia y alrededores"),
    ("cordoba", "Pintura Córdoba"),
    ("sevilla-pintura", "Pintura Sevilla (landings con calculadora)"),
    ("sevilla-fontaneria", "Fontanería Sevilla (landings de anuncios y temas)"),
    ("oficio-zona", "Oficio + barrio o municipio de Sevilla (SEO)"),
    ("reformas", "Reformas en Sevilla (SEO)"),
    ("precios", "Precios y calculadoras (SEO)"),
    ("guias", "Guías y dudas (SEO)"),
    ("alternativas", "Alternativas a la competencia (SEO)"),
    ("otras", "Otras"),
])


def grupo(n):
    if n.startswith("creceya") or n.startswith("demo-"):
        return "creceya"
    if n in ("captacion", "firmar", "registro", "restablecer", "cliente", "registro-cliente", "elite-gratis"):
        return "interna"
    if n.startswith("plazas") or n.startswith("trabajo-") or "profesional" in n:
        return "captacion"
    if "madrid" in n:
        return "madrid"
    if re.search(VALENCIA, n):
        return "valencia"
    if "cordoba" in n:
        return "cordoba"
    if re.match(r"^alternativa-", n):
        return "alternativas"
    if re.match(r"^(precio-|cuanto-|cuanta-)", n):
        return "precios"
    if re.match(r"^(pintores-sevilla|pintores-baratos-sevilla|pintores-aljarafe|pintar-|pintura-antihumedad-sevilla|quitar-moho-paredes-sevilla|alisar-paredes-sevilla)", n) and "sevilla" in n or n == "pintores-aljarafe":
        return "sevilla-pintura"
    if re.match(r"^(fontanero-sevilla|fontanero-cerca-de-mi|fontanero-barato|fontanero-dos-hermanas|desatascos-sevilla|fontanero-urgente|fuga-de-agua|instalador-fontanero|cisterna|olor-alcantarilla|tuberias-de-plomo|agua-vecino|bajante-)", n):
        return "sevilla-fontaneria"
    if re.match(rf"^({OFICIOS})-", n):
        return "oficio-zona"
    if re.match(r"^(checklist-|como-|errores-|por-que-|que-|pintar-yo|reforma-por-fases|reforma-piso-para-alquilar|tengo-|licencia-|boletin-)", n):
        return "guias"
    if re.match(r"^(reforma|cambio|cambiar|abrir|adaptar|aislamiento|alicatado|ampliar|armarios|cerramiento|dividir|home-staging|impermeabilizacion|instalacion|microcemento|pintura-vivienda|pladur|quitar-gotele|rehabilitacion|obra-|climatizacion|limpieza)", n):
        return "reformas"
    return "otras"


def destino(t):
    """A dónde manda los datos el formulario de la página."""
    d = []
    for r in sorted(set(re.findall(r"/rest/v1/rpc/([a-z0-9_]+)", t)) | set(re.findall(r"rpc\(\s*['\"]([a-z0-9_]+)", t))):
        d.append(r)
    for tb in sorted(set(re.findall(r"/rest/v1/([a-z_]+)[?'\"]", t)) - {"rpc"}):
        d.append("tabla " + tb)
    for f in sorted(set(re.findall(r"/functions/v1/([a-z0-9-]+)", t))):
        d.append("función " + f)
    if 'oy-contacto' in t and not d:
        d.append("oy_lead_contacto")
    if "oy-guia.js" in t and not d:
        d.append("oy_lead_contacto (oy-guia.js)")
    return ", ".join(d[:4])


def main():
    rutas = set()
    try:
        import json
        v = json.load(open(os.path.join(RAIZ, "vercel.json"), encoding="utf-8"))
        for r in v.get("rewrites", []):
            if "has" not in r:
                rutas.add(r["source"])
    except Exception:
        pass
    filas = {k: [] for k in GRUPOS}
    total = 0
    for f in sorted(os.listdir(PUB)):
        if not f.endswith(".html"):
            continue
        total += 1
        n = f[:-5]
        t = open(os.path.join(PUB, f), encoding="utf-8", errors="ignore").read()
        m = re.search(r"<title>(.*?)</title>", t, re.S)
        tit = re.sub(r"\s+", " ", m.group(1)).strip() if m else ""
        tit = re.sub(r"\s*[|·—-]\s*OficioYa\s*$", "", tit)[:90]
        marcas = []
        if re.search(r'name="robots"\s+content="[^"]*noindex', t):
            marcas.append("noindex")
        if re.search(r"-[bc]$", n):
            marcas.append("variante de test")
        if "oy-geo.js" in t:
            marcas.append("ciudad según ubicación")
        ruta = "/" + n if ("/" + n) in rutas else "/" + f
        linea = f"- `{ruta}` · {tit}"
        dst = destino(t)
        if dst:
            linea += f" · → {dst}"
        if marcas:
            linea += " · _" + ", ".join(marcas) + "_"
        filas[grupo(n)].append(linea)
    out = [f"_Generado con `python3 scripts/mapa-web.py`: {total} páginas en `public/`. Ruta = lo que va detrás de aficioya.com; archivo = `public/` + nombre + `.html`._", ""]
    for k, nombre in GRUPOS.items():
        if not filas[k]:
            continue
        out.append(f"### {nombre} ({len(filas[k])})")
        out.append("")
        out.extend(filas[k])
        out.append("")
    bloque = "\n".join(out).rstrip() + "\n"
    md = open(MAPA, encoding="utf-8").read()
    a, b = "<!-- INDICE:INICIO -->", "<!-- INDICE:FIN -->"
    if a not in md or b not in md:
        sys.exit("MAPA-WEB.md no tiene las marcas del índice")
    md = md[: md.index(a) + len(a)] + "\n" + bloque + md[md.index(b):]
    open(MAPA, "w", encoding="utf-8").write(md)
    print(total, "páginas;", {GRUPOS[k]: len(v) for k, v in filas.items() if v})


if __name__ == "__main__":
    main()
