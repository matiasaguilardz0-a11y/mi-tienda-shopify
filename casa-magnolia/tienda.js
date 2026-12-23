{
  const $ = id => document.getElementById(id);
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const pieza = id => PRODUCTOS.find(p => p.id === id);
  const dinero = n => TIENDA.moneda + n.toLocaleString("es-MX");
  const precio = p => p.precio == null ? "Precio a consultar" : dinero(p.precio);

  // Conjuntos sugeridos: dos id de productos.js
  const PARES = [
    { ids: ["tibor", "espiral"], titulo: "Azul y dorado", texto: "El tibor pone el color y la espiral la altura. Un clásico para el comedor o la entrada." },
    { ids: ["luna", "lazo"], titulo: "Claro y oscuro", texto: "Dos formas redondas en tonos opuestos. Sobrio y fácil de ubicar en una repisa." },
  ];

  // encuadre: qué zona de la foto se ve cuando el cuadro la recorta
  const img = (p, alt = "") => `<img src="${esc(p.foto)}" alt="${esc(alt)}" style="object-position:${esc(p.encuadre || "50% 30%")}">`;

  // Cookies: el pedido solo se guarda en el navegador si la persona acepta
  let permiso = null;
  try { permiso = localStorage.getItem("cm-cookies"); } catch {}
  const guardar = () => {
    try {
      if (permiso === "si") {
        localStorage.setItem("cm-pedido", JSON.stringify(pedido));
        localStorage.setItem("cm-fotos", JSON.stringify(fotos));
      } else { localStorage.removeItem("cm-pedido"); localStorage.removeItem("cm-fotos"); }
    } catch {}
  };

  let pedido = {};
  try { pedido = JSON.parse(localStorage.getItem("cm-pedido")) || {}; } catch {}
  let fotos = {};   // piezas de las que el cliente quiere ver más fotos
  try { fotos = JSON.parse(localStorage.getItem("cm-fotos")) || {}; } catch {}
  for (const id in pedido) if (!pieza(id) || !(pedido[id] > 0)) delete pedido[id];

  $("lista").innerHTML = PRODUCTOS.map(p => `<li>
    <button class="foto" type="button" data-ver="${esc(p.id)}" aria-label="Ver ${esc(p.nombre)}">${img(p)}</button>
    <div class="info"><h3>${esc(p.nombre)}</h3><p>${esc(p.acabado)}</p><p class="precio">${precio(p)}</p>
    <button class="btn linea" type="button" data-agregar="${esc(p.id)}" aria-label="Agregar ${esc(p.nombre)}">Agregar</button></div></li>`).join("");

  $("pares").innerHTML = PARES.filter(c => c.ids.every(pieza)).map(c => `<article>
    <div class="duo">${c.ids.map(i => img(pieza(i), pieza(i).nombre)).join("")}</div>
    <h3>${esc(c.titulo)}</h3><p>${esc(c.texto)}</p>
    <button class="btn cafe" type="button" data-agregar="${esc(c.ids.join())}">Agregar las dos</button></article>`).join("");

  const mensaje = () => {
    const filas = Object.entries(pedido).map(([id, n]) => {
      const p = pieza(id);
      return `- ${n} x ${p.nombre}${p.precio == null ? "" : ` (${dinero(p.precio * n)})`}${fotos[id] ? " - quiero ver más fotos" : ""}`;
    });
    return `Hola, Casa Magnolia. Me interesan estas piezas:\n${filas.join("\n")}\n${Object.keys(pedido).some(id => fotos[id]) ? "¿Me mandan las fotos y me confirman" : "¿Me confirman"} precio, disponibilidad y entrega?`;
  };

  const pintar = () => {
    const ids = Object.keys(pedido);
    $("cuenta").textContent = Object.values(pedido).reduce((a, b) => a + b, 0);
    $("lineas").innerHTML = ids.length ? ids.map(id => {
      const p = pieza(id), n = esc(p.nombre);
      return `<div class="fila">${img(p)}<div><strong>${n}</strong><div class="gris">${precio(p)}</div>
        <div class="cant"><button type="button" data-id="${esc(id)}" data-mas="-1" aria-label="Quitar una ${n}">-</button><output>${pedido[id]}</output><button type="button" data-id="${esc(id)}" data-mas="1" aria-label="Agregar otra ${n}">+</button></div>
        <label class="mas-fotos"><input type="checkbox" id="fotos-${esc(id)}" data-fotos="${esc(id)}"${fotos[id] ? " checked" : ""}>Quiero ver más fotos</label></div></div>`;
    }).join("") : `<p class="gris">Todavía no has agregado piezas. Elige una y aparecerá aquí.</p>`;
    $("acciones").hidden = !ids.length;
    const suma = ids.reduce((s, id) => s + (pieza(id).precio || 0) * pedido[id], 0);
    const faltan = ids.some(id => pieza(id).precio == null);
    $("total").textContent = !suma ? "Te confirmamos el precio por WhatsApp." : `Total: ${dinero(suma)}${faltan ? " más las piezas a consultar" : ""}`;
    $("enviar").href = `https://wa.me/${TIENDA.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(mensaje())}`;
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
        <h2 id="ficha-nombre">${esc(p.nombre)}</h2><p class="gris">${esc(p.acabado)}</p><p>${esc(p.descripcion)}</p><p>${esc(p.lugar)}</p><strong>${precio(p)}</strong>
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
      if (pedido[d.id] < 1) { delete pedido[d.id]; delete fotos[d.id]; }
      pintar();
      ($("lineas").querySelector(`[data-id="${d.id}"][data-mas="${d.mas}"]`) || $("pedido").querySelector("[data-cerrar]")).focus();
    }
  });
  $("lineas").addEventListener("change", e => {
    const id = e.target.dataset.fotos;
    if (!id) return;
    if (e.target.checked) fotos[id] = true; else delete fotos[id];
    pintar();
    $("fotos-" + id).focus();
  });
  $("cookies").hidden = !!permiso;
  $("ver-cookies").onclick = () => { $("cookies").hidden = false; $("cookies").querySelector("button").focus(); };
  $("ver-pedido").onclick = () => $("pedido").showModal();
  $("copiar").onclick = async () => {
    try { await navigator.clipboard.writeText(mensaje()); $("copiar").textContent = "Pedido copiado"; }
    catch { $("copiar").textContent = "No se pudo copiar"; }
    setTimeout(() => $("copiar").textContent = "Copiar pedido", 2000);
  };
  pintar();
}
