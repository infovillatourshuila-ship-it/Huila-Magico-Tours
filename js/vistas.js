/* Vistas: cada opción del menú (☰) muestra su información aparte, no todo junto en una sola página larga. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const V = {
    inicio: { t: "Inicio", ids: [".hero", "#accesos"] },
    paquetes: { t: "Paquetes", ids: ["#paquetes"] },
    hospedaje: { t: "Hospedaje", ids: ["#hospedaje"] },
    galeria: { t: "Galería", ids: ["#galeria"] },
    "quienes-somos": { t: "Quiénes somos", padre: "Empresa", ids: ["#empresa", "#quienes-somos"] },
    "mision-vision": { t: "Misión y visión", padre: "Empresa", ids: ["#empresa", "#mision-vision"] },
    "informacion-legal": { t: "Información legal", padre: "Empresa", ids: ["#empresa", "#informacion-legal"] },
    reservar: { t: "Cómo reservar", ids: ["#reservar"] },
    contacto: { t: "Contacto", ids: ["#contacto"] }
  };
  const TODAS = [...new Set(Object.values(V).flatMap(v => v.ids))];
  const migas = $("#migas");
  function vistaDe(h) {
    const id = decodeURIComponent((h || "").replace(/^#/, ""));
    if (!id || id === "inicio") return { v: "inicio" };
    if (id === "empresa") return { v: "quienes-somos" };
    if (V[id]) return { v: id };
    const el = document.getElementById(id), sec = el && el.closest("main>section");
    const k = sec && Object.keys(V).find(k => V[k].ids.includes("#" + sec.id));
    return k ? { v: k, ancla: el } : { v: "inicio" };
  }
  function ruta() {
    const { v, ancla } = vistaDe(location.hash), vista = V[v];
    TODAS.forEach(s => { const el = $(s); if (el) el.hidden = !vista.ids.includes(s); });
    document.body.dataset.vista = v;
    if (v === "inicio") migas.hidden = true;
    else {
      migas.hidden = false;
      migas.innerHTML = '<a href="#inicio">Inicio</a><span aria-hidden="true">›</span>' +
        (vista.padre ? "<span>" + vista.padre + '</span><span aria-hidden="true">›</span>' : "") + '<strong aria-current="page">' + vista.t + "</strong>";
    }
    $$("#menu a, .grupo-menu>button").forEach(a => a.classList.remove("activo"));
    const a = $('#menu a[href="#' + v + '"]'); if (a) a.classList.add("activo");
    if (vista.padre) $(".grupo-menu>button")?.classList.add("activo");
    $$(".pildoras a").forEach(p => p.classList.toggle("on", p.getAttribute("href") === "#" + v));
    if (ancla && ancla.id !== v) requestAnimationFrame(() => ancla.scrollIntoView());
    else window.scrollTo(0, 0);
  }
  window.irVista = sel => {
    const h = sel === ".hero" ? "#inicio" : sel;
    if (location.hash === h) ruta(); else location.hash = h;
    return true;
  };
  addEventListener("hashchange", ruta);
  ruta();
})();
