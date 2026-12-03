/* ====== CONFIGURACIÓN (edita aquí) ====== */
const nums = n => Array.from({ length: n }, (_, i) => (i + 1) + ".jpg");   // 1.jpg, 2.jpg ... n.jpg
const CONFIG = {
  whatsapp: "573208133818",     // +57 320 813 3818
  instagram: "https://www.instagram.com/info.villatours.huila",
  correo: "info.villatours.huila@gmail.com",
  mapa: "https://maps.app.goo.gl/h74zWURozsB6zpQn8",
  rut: "",       // opcional: ruta del PDF del RUT, ej. "documentos/rut.pdf" (si lo llenas, aparece el botón "Ver documento RUT")   // ubicación de la agencia (Google Maps)
  horario: "",   // opcional: ej. "Lunes a sábado, 8:00 a. m. a 6:00 p. m." (si lo dejas vacío no se muestra)
  rnt: "259286",       // opcional: número del Registro Nacional de Turismo (se muestra en el pie de página)
  // VIDEO principal de la portada (archivos dentro de la carpeta video/)
  video: "video/principal.mp4",
  poster: "video/portada.jpg",
  // Fotos de la galería (están en images/galeria/; agrega o quita nombres aquí):
  fotos: Array.from({ length: 10 }, (_, i) => "foto-" + String(i + 1).padStart(2, "0") + ".jpg"),
  // Tarjetas con fotos propias (museos). carpeta: dentro de images/   fotos: nombres de archivo (la primera es la portada)
  galerias: {
    totuma: { nombre: "Museo de la Totuma", carpeta: "museos/totuma", fotos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg"] },
    victoria: { nombre: "Museo de La Victoria", carpeta: "museos/victoria", fotos: nums(8) },
    observatorio: { nombre: "Observatorio Astronómico", carpeta: "observatorio", fotos: nums(12), credito: "Fotografía: Guillermo García, astrónomo · Observatorio Astronómico Profesional VyctoriaStars Tatacoa" },
    termales: { nombre: "Baños termales de La Rivera", carpeta: "rivera/termales", fotos: nums(2) },
    cascadas: { nombre: "Cascadas de La Rivera", carpeta: "rivera/cascadas", fotos: nums(2) }
  },
  // HOSPEDAJE: un bloque por hotel. destino: "agustin", "rivera" o "villavieja".
  // carpeta: subcarpeta dentro de images/hoteles/   fotos: nombres de archivo (la primera es la portada)
  // destacados: etiquetas resaltadas (aire acondicionado y piscina en Villavieja y La Rivera)
  hoteles: [
    { nombre: "Hotel Estorake", destino: "agustin", tipo: "Hotel", descripcion: "Hospedaje en San Agustín con habitaciones y zonas verdes.", servicios: ["Habitaciones", "Jardín"], precio: "Consultar precio", carpeta: "estorake", fotos: ["1.jpg","2.jpg","3.jpg","4.jpg"] },
    { nombre: "Finca El Cielo", destino: "agustin", tipo: "Finca hotel", descripcion: "Finca hotel en San Agustín con habitaciones, restaurante y zonas verdes.", servicios: ["Habitaciones", "Restaurante", "Zonas verdes"], precio: "Consultar precio", carpeta: "finca-el-cielo", fotos: ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg","6.jpg"] },
    { nombre: "Hotel Casa Mateo", destino: "rivera", tipo: "Hotel", descripcion: "Hotel en La Rivera con aire acondicionado, piscina, habitaciones y jardines.", destacados: ["Aire acondicionado", "Piscina"], servicios: ["Habitaciones", "Jardín", "Zona infantil", "Mesa de ping-pong"], precio: "Consultar precio", carpeta: "casa-mateo", fotos: ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg"] },
    { nombre: "Hotel Shaddai", destino: "villavieja", tipo: "Hotel", descripcion: "Hospedaje en Villavieja con aire acondicionado, piscina, terraza y zonas de descanso.", destacados: ["Aire acondicionado", "Piscina"], servicios: ["Terraza", "Zona de descanso"], precio: "Consultar precio", carpeta: "shaddai", fotos: ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg"] },
    { nombre: "Hotel Gold Suite", destino: "villavieja", tipo: "Hotel", descripcion: "Hospedaje en Villavieja con aire acondicionado, piscina y restaurante.", destacados: ["Aire acondicionado", "Piscina"], servicios: ["Restaurante", "Habitaciones"], precio: "Consultar precio", carpeta: "gold-suite", fotos: ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg"] },
    { nombre: "Hotel Villa Paraíso", destino: "villavieja", tipo: "Hotel", descripcion: "Hospedaje en Villavieja con aire acondicionado, piscina, restaurante y habitaciones.", destacados: ["Aire acondicionado", "Piscina"], servicios: ["Restaurante", "Habitaciones"], precio: "Consultar precio", carpeta: "villa-paraiso", fotos: ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg"] }
  ]
};
/* ======================================== */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
// Rutas de archivos (en la vista previa se reemplazan por archivos incrustados)
const ruta = p => (window.IMG_PREVIEW && window.IMG_PREVIEW[p]) || p;
// Ruta completa para usar dentro de variables CSS (si no, el navegador la busca desde la carpeta css/ y la foto no carga)
const abs = p => { try { return new URL(ruta(p), document.baseURI).href; } catch { return p; } };

// WhatsApp: cada botón abre el chat con un mensaje listo
$$("[data-wa]").forEach(a => {
  const msg = a.dataset.wa || "Hola, quiero más información sobre los tours de Huila Mágico Tours";
  a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  a.target = "_blank"; a.rel = "noopener";
  a.addEventListener("click", () => reacciona("¡Genial! Te esperamos en WhatsApp."));
});

// Instagram
$$("[data-correo]").forEach(a => { a.href = `mailto:${CONFIG.correo}`; });
$$("[data-ig]").forEach(a => {
  a.href = CONFIG.instagram || "https://www.instagram.com/";
  a.target = "_blank"; a.rel = "noopener";
});

// Ubicación, horario y RNT
$$("[data-mapa]").forEach(a => { a.href = CONFIG.mapa; a.target = "_blank"; a.rel = "noopener"; });
if (CONFIG.horario) { const el = $("#horario"); el.hidden = false; $("span", el).textContent = CONFIG.horario; }
if (CONFIG.rnt) { const el = $("#rnt"); el.hidden = false; el.textContent = "RNT " + CONFIG.rnt; }
// Enlaces de destino del pie: activan el filtro de paquetes
$$("[data-filtro]").forEach(a => a.addEventListener("click", () => $(`#paquetes .chips button[data-f="${a.dataset.filtro}"]`)?.click()));
// Volver arriba
const arriba = $(".arriba");
addEventListener("scroll", () => { arriba.hidden = scrollY < 700; }, { passive: true });
arriba.onclick = () => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });

// Menú: grupo "Empresa" con submenú
$$(".grupo-menu > button").forEach(b => b.onclick = e => {
  e.stopPropagation();
  b.setAttribute("aria-expanded", b.parentElement.classList.toggle("abierto"));
});
document.addEventListener("click", e => {
  if (e.target.closest(".grupo-menu")) return;
  $$(".grupo-menu.abierto").forEach(g => { g.classList.remove("abierto"); $("button", g).setAttribute("aria-expanded", "false"); });
});
// Documento RUT (solo si se configura)
if (CONFIG.rut) { $("#rut-ctas").hidden = false; const a = $("[data-rut]"); a.href = ruta(CONFIG.rut); }

// Menú móvil
const burger = $(".burger"), menu = $("#menu");
burger.onclick = () => burger.setAttribute("aria-expanded", menu.classList.toggle("open"));
$$("#menu a").forEach(a => a.onclick = () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); });

// Video principal de la portada
const caja = $("#video"), vid = $("video", caja), vctl = $(".vctl");
function sinVideo() {   // si el video no carga, se muestra la imagen de portada
  caja.innerHTML = `<img src="${ruta(CONFIG.poster)}" alt="Paisaje del Huila">`;
  $("img", caja).onerror = () => { caja.innerHTML = '<div class="vacio"><svg><use href="#i-play"/></svg><p>Video de los 3 destinos</p></div>'; };
}
vid.onerror = sinVideo;
vid.poster = ruta(CONFIG.poster);
vid.src = ruta(CONFIG.video);
if (matchMedia("(prefers-reduced-motion:reduce)").matches) { vid.controls = true; vctl.remove(); }
else { vid.autoplay = true; vid.play().catch(() => {}); }
const icono = () => { $("use", vctl)?.setAttribute("href", vid.paused ? "#i-play" : "#i-pause"); vctl.setAttribute("aria-label", vid.paused ? "Reproducir video" : "Pausar video"); };
vid.onplay = icono; vid.onpause = icono;
vctl.onclick = () => { vid.paused ? vid.play() : vid.pause(); reacciona(vid.paused ? "¿Pausaste el video? Dale play cuando quieras." : "¡Eso! Que ruede el video."); };

// Filtro de paquetes
$$("#paquetes .chips button").forEach(b => b.onclick = () => {
  $$("#paquetes .chips button").forEach(x => x.classList.toggle("on", x === b));
  $$("#paquetes .grupo").forEach(g => g.hidden = b.dataset.f !== "todos" && g.dataset.cat !== b.dataset.f);
  reacciona(b.dataset.f === "todos" ? "Aquí tienes todos los paquetes." : `Paquetes de ${b.textContent}: ¡buena elección!`);
});

// Franja de destacados: muestra todos los paquetes para poder llegar a la tarjeta
$$(".nov").forEach(a => a.addEventListener("click", () => { const t = $('#paquetes .chips button[data-f="todos"]'); if (!t.classList.contains("on")) t.click(); }));

// Miniaturas: por ahora se usa la misma foto (para no pasar el límite de 100 archivos de GitHub). Si algún día quieres miniaturas, cambia esta línea.
const th = p => p;

// Visor de fotos (galería, hoteles y tarjetas): contador, crédito, flechas, teclado y deslizar con el dedo
const lb = $("#lb"), lbImg = $("img", lb), lbCnt = $(".cnt", lb), lbCred = $(".cred", lb);
let lbLista = [], abierta = 0;
function abrirLB(lista, n) {
  if (!lista.length) return;
  lbLista = lista; abierta = (n + lista.length) % lista.length;
  const it = lbLista[abierta];
  lbImg.src = it.src; lbImg.alt = it.alt;
  lbCnt.textContent = lista.length > 1 ? `${abierta + 1} / ${lista.length}` : "";
  lbCred.textContent = it.cred || ""; lbCred.hidden = !it.cred;
  $$(".flecha", lb).forEach(b => b.hidden = lista.length < 2);
  if (!lb.open) lb.showModal();
  [1, -1].forEach(d => { const v = lbLista[(abierta + d + lista.length) % lista.length]; if (v && v.src !== it.src) new Image().src = v.src; });   // precarga la siguiente y la anterior
}
$("#lb .x").onclick = () => lb.close();
$("#lb .prev").onclick = () => abrirLB(lbLista, abierta - 1);
$("#lb .next").onclick = () => abrirLB(lbLista, abierta + 1);
lb.onclick = e => { if (e.target === lb) lb.close(); };
document.addEventListener("keydown", e => {
  if (!lb.open) return;
  if (e.key === "ArrowLeft") abrirLB(lbLista, abierta - 1);
  if (e.key === "ArrowRight") abrirLB(lbLista, abierta + 1);
});
let x0 = null;
lb.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
lb.addEventListener("touchend", e => {
  if (x0 === null) return;
  const dx = e.changedTouches[0].clientX - x0; x0 = null;
  if (Math.abs(dx) > 50 && lbLista.length > 1) abrirLB(lbLista, abierta + (dx < 0 ? 1 : -1));
});

// Fotos de cada galería listas para el visor (la miniatura va en "mini")
function itemsDe(clave) {
  const g = CONFIG.galerias[clave];
  return g.fotos.map((f, i) => ({
    src: ruta(`images/${g.carpeta}/${f}`), mini: ruta(th(`images/${g.carpeta}/${f}`)),
    alt: `${g.credito ? "Astrofotografía" : g.nombre}, foto ${i + 1}${g.credito ? " · " + g.credito.replace("Fotografía: ", "") : ""}`, cred: g.credito || ""
  }));
}

// Galería de la página: se elige un tema y se muestran 12 fotos; el resto con "Ver las N fotos"
const TEMAS = [
  { nombre: "Nuestros viajes", items: CONFIG.fotos.map((f, i) => ({ src: ruta("images/galeria/" + f), mini: ruta(th("images/galeria/" + f)), alt: `Foto ${i + 1} de nuestros tours`, cred: "" })) },
  { nombre: "Cielo de Villavieja", items: itemsDe("observatorio"), credito: true },
  { nombre: "Museo de La Victoria", items: itemsDe("victoria") },
  { nombre: "La Rivera", items: [...itemsDe("termales"), ...itemsDe("cascadas")] },
  { nombre: "Museo de la Totuma", items: itemsDe("totuma") }
];
const grid = $(".galeria"), chipsGal = $("#chipsGal"), MAS = $("#masFotos"), credGal = $("#credGal"), VISIBLES = 12;
let temaActual = TEMAS[0], galeriaAbierta = false;
function pintaGaleria() {
  grid.innerHTML = "";
  temaActual.items.forEach((it, n) => {
    const b = document.createElement("button");
    b.className = "foto"; b.type = "button";
    const img = new Image();
    img.alt = it.alt; img.loading = "lazy"; img.decoding = "async"; img.src = it.mini;
    img.onerror = () => { img.onerror = () => { b.hidden = true; }; img.src = it.src; };   // si falta la miniatura usa la foto completa
    b.append(img);
    b.onclick = () => abrirLB(temaActual.items, n);
    b.hidden = !galeriaAbierta && n >= VISIBLES;
    grid.append(b);
  });
  MAS.hidden = temaActual.items.length <= VISIBLES;
  MAS.textContent = galeriaAbierta ? "Ver menos fotos" : `Ver las ${temaActual.items.length} fotos`;
  credGal.hidden = !temaActual.credito;
}
TEMAS.forEach((t, i) => {
  const b = document.createElement("button");
  b.type = "button"; b.textContent = `${t.nombre} (${t.items.length})`;
  b.classList.toggle("on", i === 0);
  b.onclick = () => { temaActual = t; galeriaAbierta = false; $$("button", chipsGal).forEach(x => x.classList.toggle("on", x === b)); pintaGaleria(); };
  chipsGal.append(b);
});
MAS.onclick = () => { galeriaAbierta = !galeriaAbierta; pintaGaleria(); if (!galeriaAbierta) $("#galeria").scrollIntoView(); };
pintaGaleria();

// Hospedaje: hoteles agrupados por destino
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const GRUPOS = [["agustin", "San Agustín"], ["rivera", "La Rivera"], ["villavieja", "Villavieja"]];
const listaH = $(".hoteles");
GRUPOS.forEach(([id, lugar]) => {
  const hs = CONFIG.hoteles.filter(h => h.destino === id);
  if (!hs.length) return;
  const g = document.createElement("div");
  g.className = "grupo"; g.dataset.cat = id;
  g.innerHTML = `<h3 class="gt">${lugar}</h3><div class="cards"></div>`;
  hs.forEach(h => {
    const rutas = (h.fotos || []).map(f => ruta(`images/hoteles/${h.carpeta}/${f}`));
    const lista = rutas.map((s, i) => ({ src: s, alt: `${h.nombre}, foto ${i + 1}` }));
    const msg = `Hola, quiero más información de hospedaje: ${h.nombre} (${lugar})`;
    const art = document.createElement("article");
    art.className = "card";
    art.innerHTML = `
      <button class="thumb hotel" aria-label="Ver fotos de ${esc(h.nombre)}"><span class="ver">Ver ${rutas.length} fotos</span></button>
      <div class="body">
        <span class="lugar">${esc(lugar)}</span>
        <h4>${esc(h.nombre)}</h4>
        <span class="tipo">${esc(h.tipo)}</span>
        <p>${esc(h.descripcion)}</p>
        <ul class="servs">${(h.destacados || []).map(s => `<li class="dest"><svg aria-hidden="true"><use href="#${/aire/i.test(s) ? "i-snow" : "i-pool"}"/></svg>${esc(s)}</li>`).join("")}${(h.servicios || []).map(s => `<li>${esc(s)}</li>`).join("")}</ul>
        <p class="precio">${esc(h.precio || "Consultar precio")}</p>
        <a class="btn sm" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}"><svg><use href="#i-wa"/></svg>Más información</a>
      </div>`;
    const tb = $(".thumb", art);
    if (rutas[0]) tb.style.setProperty("--foto", `url("${abs(th(`images/hoteles/${h.carpeta}/${h.fotos[0]}`))}")`);
    tb.onclick = () => abrirLB(lista, 0);
    $(".cards", g).append(art);
  });
  listaH.append(g);
});
$$("#hospedaje .chips button").forEach(b => b.onclick = () => {
  $$("#hospedaje .chips button").forEach(x => x.classList.toggle("on", x === b));
  $$("#hospedaje .grupo").forEach(g => g.hidden = b.dataset.f !== "todos" && g.dataset.cat !== b.dataset.f);
  reacciona(b.dataset.f === "todos" ? "Estos son todos los hoteles." : `Hoteles en ${b.textContent}. ¡Que descanses bien!`);
});

// Tarjetas con fotos propias (museos, observatorio, termales y cascadas)
$$("[data-galeria]").forEach(b => {
  const clave = b.dataset.galeria, g = CONFIG.galerias[clave]; if (!g) return;
  b.style.setProperty("--foto", `url("${abs(th(`images/${g.carpeta}/${g.fotos[0]}`))}")`);
  $(".ver", b).textContent = `Ver ${g.fotos.length} fotos`;
  b.onclick = () => abrirLB(itemsDe(clave), 0);
});

// Certificado del RNT
$$("img[data-src]").forEach(i => { i.src = ruta(i.dataset.src); });
$$("[data-cert]").forEach(b => b.onclick = () => abrirLB([{ src: ruta(b.dataset.cert), alt: "Certificado del Registro Nacional de Turismo", cred: "" }], 0));

// Mascota: el megaterio conversa, guía y reacciona a lo que haces
const SECCIONES = {
  ".hero": ["¡Hola! Soy el megaterio, el perezoso gigante de la Tatacoa. Vamos con calma: te ayudo a elegir tu viaje.", "Mira el video: así se vive el Huila.", "Puedes arrastrarme por la pantalla: llévame a donde no estorbe. Y si tocas \"Recorrido guiado\", te llevo por toda la página.", "Cuando quieras, toca el botón de Más información y hablamos por WhatsApp."],
  "#paquetes": ["Aquí están los paquetes, ordenados por destino. Toca un filtro para ver solo uno.", "Cada tarjeta tiene su botón de Más información: te lleva directo al WhatsApp.", "El paquete completo de Villavieja incluye desierto, estrellas, río y museo.", "Tenemos 5 caminatas ecológicas, y también la de la vereda Doche. ¡Mira la tarjeta de caminatas!", "En San Agustín hacemos el anillo turístico en camionetas 4x4, el parque arqueológico y un city tour."],
  "#hospedaje": ["Un buen descanso también es parte del viaje. Toca la foto de un hotel para ver todas sus fotos.", "Los hoteles están ordenados por destino, igual que los paquetes.", "Los de Villavieja y La Rivera tienen aire acondicionado y piscina."],
  "#galeria": ["Mira cómo se vive el Huila. Toca una foto para verla en grande.", "Puedes pasar las fotos con las flechas de tu teclado o con los botones."],
  "#contacto": ["Aquí está nuestro WhatsApp, el Instagram y la ubicación de la agencia.", "Toca Ubicación y se abre Google Maps para llegar."],
  "#quienes-somos": ["Aquí cuentan quiénes somos: una agencia con sede en Villavieja, Huila."],
  "#mision-vision": ["Esta es nuestra misión y nuestra visión: lo que hacemos y hacia dónde queremos llegar."],
  "#informacion-legal": ["Aquí está la información legal: el certificado del RNT y los datos del RUT. Toca el certificado para verlo en grande."],
  "#reservar": ["¿Listo? Son tres pasos y el primero es escribirnos por WhatsApp.", "Sin afán: te respondemos con precio y disponibilidad."]
};
const DATOS = [
  "El Desierto de la Tatacoa no es un desierto de arena: es un bosque seco tropical con cañones rojos y grises.",
  "El río Magdalena es el más largo de Colombia, y en Villavieja puedes recorrerlo en lancha.",
  "El Parque Arqueológico de San Agustín es Patrimonio de la Humanidad de la UNESCO.",
  "Yo soy un megaterio: un perezoso terrestre gigante que pesaba varias toneladas. ¡Ahora me muevo despacito!",
  "En la Tatacoa se ven muchísimas estrellas de noche, por eso hay observatorio astronómico.",
  "Para el desierto lleva sombrero, bloqueador y agua. Y ropa abrigada para la noche de estrellas.",
  "En San Agustín hay muchas estatuas de piedra talladas por culturas antiguas.",
  "La Rivera es perfecta para descansar: aguas termales, cascadas y naturaleza.",
  "En el desierto hay una piscina de agua natural y de lodoterapia, la única de la zona. ¡Sin cloro!"
];
const mega = $(".megaterio"), globo = $(".globo");
const visitadas = new Set(), iMsg = {};
let enRecorrido = false, pasoR = 0, arrastrando = false, movio = false, callado = false, tGlobo, seccion = ".hero", ultimoDato = -1, nudges = 0, ultimaAccion = Date.now(), clicsRapidos = 0, ultimoClic = 0;
try { callado = sessionStorage.getItem("mega-callado") === "1"; } catch {}
const irA = sel => window.irVista ? irVista(sel) : $(sel)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
const waLink = t => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;
function habla() { mega.classList.remove("habla"); void mega.offsetWidth; mega.classList.add("habla"); setTimeout(() => mega.classList.remove("habla"), 1600); }
function decir(texto, botones = [], ms = 7000) {
  globo.innerHTML = "";
  const p = document.createElement("p"); p.textContent = texto; globo.append(p);
  if (botones.length) {
    const fila = document.createElement("div"); fila.className = "acc";
    botones.forEach(([t, fn]) => {
      const b = document.createElement("button"); b.textContent = t;
      b.onclick = e => { e.stopPropagation(); ultimaAccion = Date.now(); fn(); };
      fila.append(b);
    });
    globo.append(fila);
  }
  globo.classList.add("on"); habla(); requestAnimationFrame(ajustaGlobo);
  clearTimeout(tGlobo);
  tGlobo = setTimeout(() => globo.classList.remove("on"), botones.length ? Math.max(ms, 14000) : ms);
}
function reacciona(texto) { if (!callado) decir(texto); }
function menuMega() {
  decir("¿En qué te ayudo?", [
    ["Recorrido guiado", recorrido],
    ["Ver paquetes", () => irA("#paquetes")],
    ["¿Dónde dormir?", () => irA("#hospedaje")],
    ["Contacto", () => irA("#contacto")],
    ["Muévete", pasear],
    ["Dato curioso", dato],
    ["Ahora no", callar]
  ]);
}
function dato() {
  let i; do { i = Math.floor(Math.random() * DATOS.length); } while (i === ultimoDato);
  ultimoDato = i;
  decir(DATOS[i], [["Otro dato", dato], ["Menú", menuMega]]);
}
function callar() {
  callado = true;
  try { sessionStorage.setItem("mega-callado", "1"); } catch {}
  decir("Vale, me quedo calladito. Tócame cuando me necesites.", [], 3500);
}
function siguiente() {
  const lista = SECCIONES[seccion]; iMsg[seccion] = (iMsg[seccion] ?? 0) + 1;
  if (iMsg[seccion] < lista.length) decir(lista[iMsg[seccion]]); else { iMsg[seccion] = 0; menuMega(); }
}
mega.onclick = () => {
  const ahora = Date.now(); ultimaAccion = ahora;
  clicsRapidos = ahora - ultimoClic < 600 ? clicsRapidos + 1 : 1; ultimoClic = ahora;
  if (clicsRapidos >= 4) {
    clicsRapidos = 0; mega.classList.remove("mareado"); void mega.offsetWidth; mega.classList.add("mareado");
    setTimeout(() => mega.classList.remove("mareado"), 800);
    decir("¡Ay, me mareas! Con calma, que soy un perezoso.", [], 3500); return;
  }
  mega.classList.remove("saluda"); void mega.offsetWidth; mega.classList.add("saluda");
  setTimeout(() => mega.classList.remove("saluda"), 1400);
  const abierto = globo.classList.contains("on");
  if (abierto && globo.querySelector(".acc")) globo.classList.remove("on");
  else if (abierto) siguiente();
  else menuMega();
};
// Saluda según la sección que estás viendo (una vez por sección)
const visto = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const t = Object.keys(SECCIONES).find(s => e.target.matches(s));
  if (!t) return;
  seccion = t;
  if (!callado && !enRecorrido && !visitadas.has(t)) { visitadas.add(t); iMsg[t] = 0; decir(SECCIONES[t][0]); }
}), { rootMargin: "-45% 0px -50% 0px" });
Object.keys(SECCIONES).forEach(s => { const el = $(s); if (el) visto.observe(el); });
// Si llevas un rato sin hacer nada, te ofrece ayuda (máximo 2 veces)
["scroll", "pointerdown", "keydown"].forEach(ev => addEventListener(ev, () => { ultimaAccion = Date.now(); }, { passive: true }));
setInterval(() => {
  if (!callado && nudges < 2 && Date.now() - ultimaAccion > 35000 && !globo.classList.contains("on")) {
    nudges++; decir("¿Sigues por ahí? Tócame y te ayudo a elegir tu viaje.", [["Menú", menuMega]]);
  }
}, 10000);

// Mascota interactiva: se arrastra, camina por la pantalla y guía un recorrido por la página
const mascota = $(".mascota"), PAD = 8;
let xAnt = null;
function medidas() { const r = mega.getBoundingClientRect(); return { w: r.width, h: r.height }; }
function poner(x, y) {
  const { w, h } = medidas();
  x = Math.min(Math.max(PAD, x), innerWidth - w - PAD); y = Math.min(Math.max(PAD, y), innerHeight - h - PAD);
  mascota.style.left = x + "px"; mascota.style.top = y + "px"; mascota.style.bottom = "auto";
  mascota.classList.toggle("abajo", y < 200); mascota.classList.toggle("der", x + w / 2 > innerWidth / 2);
  if (xAnt !== null && Math.abs(x - xAnt) > 3) mega.classList.toggle("mira-der", x > xAnt);
  xAnt = x; return { x, y };
}
function fijar() { const r = mega.getBoundingClientRect(); if (!mascota.style.top) poner(r.left, r.top); }
function guardaPos() { try { sessionStorage.setItem("mega-pos", JSON.stringify([parseFloat(mascota.style.left), parseFloat(mascota.style.top)])); } catch {} }
try { const g = JSON.parse(sessionStorage.getItem("mega-pos") || "null"); if (g) poner(g[0], g[1]); } catch {}
addEventListener("resize", () => { if (mascota.style.top) poner(parseFloat(mascota.style.left), parseFloat(mascota.style.top)); });
// Arrastrar con el dedo o el mouse
let ini = null;
mega.addEventListener("pointerdown", e => {
  const r = mega.getBoundingClientRect(); ini = { px: e.clientX, py: e.clientY, x: r.left, y: r.top, id: e.pointerId };
});
mega.addEventListener("pointermove", e => {
  if (!ini || e.pointerId !== ini.id) return;
  const dx = e.clientX - ini.px, dy = e.clientY - ini.py;
  if (!arrastrando && Math.hypot(dx, dy) < 8) return;
  if (!arrastrando) { arrastrando = true; mega.setPointerCapture(e.pointerId); mascota.classList.add("arrastra"); fijar(); globo.classList.remove("on"); }
  poner(ini.x + dx, ini.y + dy);
});
const suelta = e => {
  if (!ini) return;
  if (arrastrando) { movio = true; arrastrando = false; mascota.classList.remove("arrastra"); guardaPos(); ultimaAccion = Date.now();
    setTimeout(() => { movio = false; }, 120); if (!callado) decir("¡Wiii! Aquí me quedo. Tócame cuando quieras ayuda.", [["Menú", menuMega]]); }
  ini = null;
};
mega.addEventListener("pointerup", suelta); mega.addEventListener("pointercancel", suelta);
mega.addEventListener("click", e => { if (movio) { e.stopImmediatePropagation(); movio = false; } }, true);
// Caminar a un lugar de la pantalla
function camina(x, y, fin) {
  fijar(); mascota.classList.add("anda"); mega.classList.add("camina");
  poner(x, y); guardaPos();
  setTimeout(() => { mascota.classList.remove("anda"); mega.classList.remove("camina"); fin && fin(); }, 1500);
}
function lugares() {
  const { w, h } = medidas(), abajo = innerHeight - h - 84;
  return [[PAD, abajo], [innerWidth - w - PAD, abajo], [PAD, innerHeight * .42], [innerWidth - w - PAD, innerHeight * .42], [innerWidth / 2 - w / 2, abajo]];
}
function pasear() {
  fijar(); const r = mega.getBoundingClientRect();
  const otros = lugares().filter(([x, y]) => Math.hypot(x - r.left, y - r.top) > 90);
  const [x, y] = otros[Math.floor(Math.random() * otros.length)];
  globo.classList.remove("on");
  camina(x, y, () => decir("¡Qué buena vista desde aquí! Si te estorbo, arrástrame o toca Muévete.", [["Menú", menuMega]]));
}
// Recorrido guiado por todas las secciones de la página
const RECORRIDO = [
  ["#paquetes", "Paso 1: los paquetes de viaje, ordenados por destino. Toca un filtro para ver solo uno."],
  ["#hospedaje", "Paso 2: el hospedaje. Toca la foto de un hotel para ver todas sus fotos."],
  ["#galeria", "Paso 3: la galería. Toca una foto para verla en grande."],
  ["#quienes-somos", "Paso 4: la empresa. Aquí está quiénes somos; en el menú Empresa también ves la misión, la visión y la información legal."],
  ["#reservar", "Paso 5: así se reserva, en tres pasos y empezando por WhatsApp."],
  ["#contacto", "Último paso: aquí nos escribes por WhatsApp o correo, nos sigues en Instagram o nos visitas."]
];
function recorrido() { enRecorrido = true; pasoR = 0; darPaso(); }
function terminaRecorrido(txt) { enRecorrido = false; decir(txt || "¡Eso es todo! ¿Te ayudo con algo más?", [["Menú", menuMega], ["Inicio", () => irA(".hero")]]); }
function darPaso() {
  const [vista, texto] = RECORRIDO[pasoR], botones = [];
  if (pasoR > 0) botones.push(["‹ Atrás", () => { pasoR--; darPaso(); }]);
  botones.push(pasoR < RECORRIDO.length - 1 ? ["Siguiente ›", () => { pasoR++; darPaso(); }] : ["Terminar", () => terminaRecorrido()]);
  botones.push(["Salir", () => terminaRecorrido("Cuando quieras retomamos el recorrido.")]);
  irA(vista); globo.classList.remove("on");
  const l = lugares(), [x, y] = l[(pasoR % 2 ? 1 : 0)];
  setTimeout(() => camina(x, y, () => decir(texto, botones, 90000)), 250);
}
// Mantiene el globo de texto siempre dentro de la pantalla
function ajustaGlobo() {
  globo.style.translate = ""; globo.style.setProperty("--dx", "0px");
  const r = globo.getBoundingClientRect(); let dx = 0;
  if (r.right > innerWidth - PAD) dx = innerWidth - PAD - r.right;
  if (r.left + dx < PAD) dx = PAD - r.left;
  if (dx) { globo.style.translate = dx + "px 0"; globo.style.setProperty("--dx", dx + "px"); }
}
