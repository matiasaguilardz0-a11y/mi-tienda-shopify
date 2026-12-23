{
  const $ = id => document.getElementById(id);
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const pieza = id => PRODUCTOS.find(p => p.id === id);
  const dinero = n => TIENDA.moneda + n.toLocaleString("es-MX");
  const precio = p => p.precio == null ? "Precio a consultar" : dinero(p.precio);

  // Conjuntos sugeridos: dos id de productos.js
  const PARES = [
    { ids: ["nacar", "botella"], titulo: "Textura y brillo", texto: "La superficie mate del nácar junto al dorado liso. Lucen bien en una consola o al centro de la mesa." },
    { ids: ["raiz", "cuenco"], titulo: "Tonos naturales", texto: "Una pieza de forma orgánica y un cuenco tejido. Cálidos y tranquilos para la sala o la entrada." },
  ];

  // encuadre: qué zona de la foto se ve cuando el cuadro la recorta
  const img = (p, alt = "") => `<img src="${esc(p.foto)}" alt="${esc(alt)}" style="object-position:${esc(p.encuadre || "50% 30%")}">`;

  // Cookies: el pedido solo se guarda en el navegador si la persona acepta
  let permiso = null;
  try { permiso = localStorage.getItem("cm-cookies"); } catch {}
  const guardar = () => {
    try {
      if (permiso === "si") localStorage.setItem("cm-pedido", JSON.stringify(pedido));
      else localStorage.removeItem("cm-pedido");
    } catch {}
  };

  const wa = t => `https://wa.me/${TIENDA.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(t)}`;
  if (TIENDA.instagram) document.querySelectorAll("[data-instagram]").forEach(a => {
    a.href = `https://www.instagram.com/${encodeURIComponent(TIENDA.instagram.replace("@", ""))}/`;
    if (a.dataset.instagram) a.textContent = `@${TIENDA.instagram.replace("@", "")}`;
    a.hidden = false;
  });

  let pedido = {};
  try { pedido = JSON.parse(localStorage.getItem("cm-pedido")) || {}; } catch {}
  for (const id in pedido) if (!pieza(id) || !(pedido[id] > 0)) delete pedido[id];

  $("lista").className = ["tres", "cuatro", "dos"][PRODUCTOS.length % 3];
  $("lista").innerHTML = PRODUCTOS.map(p => `<li>
    <button class="foto" type="button" data-ver="${esc(p.id)}" aria-label="Ver ${esc(p.nombre)}">${img(p)}</button>
    <div class="info"><h3>${esc(p.nombre)}</h3><p>${esc(p.acabado)}${p.medidas ? `<br>${esc(p.medidas)}` : ""}</p><p class="precio">${precio(p)}</p>
    <button class="btn linea" type="button" data-agregar="${esc(p.id)}" aria-label="Agregar ${esc(p.nombre)}">Agregar</button></div></li>`).join("");

  // Portada: las piezas pasan solas; se detiene con el botón, al abrir una pieza o si la persona pide menos movimiento
  const lamina = (TIENDA.portada || []).map(pieza).filter(Boolean);
  if (lamina.length > 1) {
    const caja = $("pase");
    caja.innerHTML = lamina.map(p => `<button class="lamina" type="button" data-ver="${esc(p.id)}" aria-label="Ver ${esc(p.nombre)}">${img(p.fotoPortada ? { ...p, foto: p.fotoPortada, encuadre: "" } : p)}<span><strong>${esc(p.nombre)}</strong>${precio(p)}</span></button>`).join("")
      + `<div class="mandos">${lamina.map((p, i) => `<button type="button" data-ir="${i}" aria-label="Mostrar ${esc(p.nombre)}"></button>`).join("")}<button id="pausa" type="button"></button></div>`;
    const hojas = [...caja.querySelectorAll(".lamina")], puntos = [...caja.querySelectorAll("[data-ir]")];
    let actual = 0, turno, parado = matchMedia("(prefers-reduced-motion:reduce)").matches, x0 = null, deslizo = false;
    const programar = () => {
      clearTimeout(turno);
      $("pausa").className = parado ? "parado" : "";
      $("pausa").setAttribute("aria-label", parado ? "Reanudar las piezas" : "Pausar las piezas");
      if (!parado) turno = setTimeout(() => document.hidden || document.querySelector("dialog[open]") ? programar() : mostrar(actual + 1), 4500);
    };
    const mostrar = i => {
      actual = (i + hojas.length) % hojas.length;
      hojas.forEach((h, k) => { h.classList.toggle("si", k === actual); h.inert = k !== actual; });
      puntos.forEach((b, k) => k === actual ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
      programar();
    };
    puntos.forEach((b, i) => { b.onclick = () => mostrar(i); });
    $("pausa").onclick = () => { parado = !parado; programar(); };
    // deslizar con el dedo
    caja.onpointerdown = e => { x0 = e.clientX; deslizo = false; };
    caja.onpointerup = e => {
      const d = x0 === null ? 0 : e.clientX - x0; x0 = null;
      if (Math.abs(d) > 40) { deslizo = true; mostrar(actual + (d < 0 ? 1 : -1)); }
    };
    caja.onpointercancel = () => { x0 = null; };
    caja.ondragstart = () => false;
    caja.addEventListener("click", e => { if (deslizo) { e.stopPropagation(); deslizo = false; } }, true);
    mostrar(0);
  }

  $("pares").innerHTML = PARES.filter(c => c.ids.every(pieza)).map(c => `<article>
    <div class="duo">${c.ids.map(i => img(pieza(i), pieza(i).nombre)).join("")}</div>
    <h3>${esc(c.titulo)}</h3><p>${esc(c.texto)}</p>
    <button class="btn cafe" type="button" data-agregar="${esc(c.ids.join())}">Agregar las dos</button></article>`).join("");

  const mensaje = () => {
    const filas = Object.entries(pedido).map(([id, n]) => {
      const p = pieza(id);
      return `- ${n} x ${p.nombre}${p.precio == null ? "" : ` (${dinero(p.precio * n)})`}\n  ${TIENDA.sitio}/p/${id}`;
    });
    return `Hola, Casa Magnolia. Me interesan estas piezas:\n${filas.join("\n")}\n¿Me mandan fotos de cada pieza y me confirman precio, disponibilidad y entrega?`;
  };

  const pintar = () => {
    const ids = Object.keys(pedido);
    $("cuenta").textContent = Object.values(pedido).reduce((a, b) => a + b, 0);
    $("lineas").innerHTML = ids.length ? ids.map(id => {
      const p = pieza(id), n = esc(p.nombre);
      return `<div class="fila">${img(p)}<div><strong>${n}</strong><div class="gris">${precio(p)}</div>
        <div class="cant"><button type="button" data-id="${esc(id)}" data-mas="-1" aria-label="Quitar una ${n}">-</button><output>${pedido[id]}</output><button type="button" data-id="${esc(id)}" data-mas="1" aria-label="Agregar otra ${n}">+</button></div></div></div>`;
    }).join("") : `<p class="gris">Todavía no has agregado piezas. Elige una y aparecerá aquí.</p>`;
    $("acciones").hidden = !ids.length;
    const suma = ids.reduce((s, id) => s + (pieza(id).precio || 0) * pedido[id], 0);
    const faltan = ids.some(id => pieza(id).precio == null);
    $("total").textContent = !suma ? "Te confirmamos el precio por WhatsApp." : `Total: ${dinero(suma)}${faltan ? " más las piezas a consultar" : ""}`;
    $("enviar").href = wa(mensaje());
    guardar();
  };

  let reloj;
  const avisar = t => {
    $("aviso").textContent = t; $("aviso").classList.add("si");
    clearTimeout(reloj); reloj = setTimeout(() => $("aviso").classList.remove("si"), 2200);
  };

  document.addEventListener("click", e => {
    if (e.target.matches("dialog")) return e.target.close();   // clic en el fondo
    const b = e.target.closest("button");
    if (!b) return;
    const d = b.dataset;
    if (d.cookies) {
      permiso = d.cookies;
      try { localStorage.setItem("cm-cookies", permiso); } catch {}
      guardar();
      $("cookies").hidden = true;
    }
    if ("cerrar" in d) b.closest("dialog").close();
    if (d.ver) {
      const p = pieza(d.ver);
      $("ficha").innerHTML = `${img(p, p.nombre)}<div><button class="cerrar" type="button" data-cerrar>Cerrar</button>
        <h2 id="ficha-nombre">${esc(p.nombre)}</h2><p class="gris">${esc(p.acabado)}${p.medidas ? `<br>Medidas: ${esc(p.medidas)}` : ""}</p><p>${esc(p.descripcion)}</p><p>${esc(p.lugar)}</p><strong>${precio(p)}</strong>
        <button class="btn cafe" type="button" data-agregar="${esc(p.id)}">Agregar al pedido</button></div>`;
      $("ficha").showModal();
    }
    if (d.agregar) {
      const ids = d.agregar.split(",");
      ids.forEach(i => pedido[i] = (pedido[i] || 0) + 1);
      pintar();
      if ($("ficha").open) $("ficha").close();
      avisar(ids.length > 1 ? "Agregamos las dos piezas a tu pedido" : `${pieza(ids[0]).nombre} está en tu pedido`);
    }
    if (d.mas) {
      pedido[d.id] += +d.mas;
      if (pedido[d.id] < 1) delete pedido[d.id];
      pintar();
      ($("lineas").querySelector(`[data-id="${d.id}"][data-mas="${d.mas}"]`) || $("pedido").querySelector("[data-cerrar]")).focus();
    }
  });
  $("cookies").hidden = !!permiso;
  $("ver-cookies").onclick = () => { $("cookies").hidden = false; $("cookies").querySelector("button").focus(); };
  $("ver-pedido").onclick = () => $("pedido").showModal();
  pintar();
  // enlace directo a una pieza: ?pieza=tibor
  const directa = pieza(new URLSearchParams(location.search).get("pieza"));
  if (directa) $("lista").querySelector(`[data-ver="${directa.id}"]`).click();
}
