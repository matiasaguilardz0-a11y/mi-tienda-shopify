// Crea una página por pieza en casa-magnolia/p, para que WhatsApp muestre su foto.
// Netlify lo ejecuta solo en cada actualización. A mano: node herramientas/fichas.js
const fs = require("fs"), path = require("path");
const raiz = path.join(__dirname, "../casa-magnolia"), salida = path.join(raiz, "p");
const { TIENDA, PRODUCTOS } = new Function(fs.readFileSync(path.join(raiz, "productos.js"), "utf8") + ";return { TIENDA, PRODUCTOS }")();
const esc = t => String(t).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
fs.mkdirSync(salida, { recursive: true });
for (const p of PRODUCTOS) {
  if (!/^[a-z0-9-]+$/.test(p.id)) throw Error("id no válido: " + p.id);
  if (!fs.existsSync(path.join(raiz, p.foto))) throw Error("falta la foto " + p.foto);
  const precio = p.precio == null ? "Precio a consultar" : TIENDA.moneda + p.precio.toLocaleString("en-US");
  const url = `${TIENDA.sitio}/p/${p.id}`, foto = `${TIENDA.sitio}/${p.foto}`;
  fs.writeFileSync(path.join(salida, p.id + ".html"), `<!DOCTYPE html>
<html lang="es" prefix="og: https://ogp.me/ns#">
<head>
<meta charset="utf-8">
<title>${esc(p.nombre)} | Casa Magnolia</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${esc(p.descripcion)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Casa Magnolia">
<meta property="og:title" content="${esc(p.nombre)}, ${esc(precio)}">
<meta property="og:description" content="${esc(p.descripcion)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(foto)}">
<meta property="og:image:type" content="image/jpeg">
<link rel="canonical" href="${esc(url)}">
<link rel="icon" href="../img/icono.png">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Figtree:wght@400;500;600&display=swap">
<link rel="stylesheet" href="../estilos.css">
</head>
<body>
<header class="band"><a class="marca" href="../"><img src="../img/logo.webp" alt="" width="600" height="616">Casa Magnolia</a></header>
<main class="band hoja">
  <img src="../${esc(p.foto)}" alt="${esc(p.nombre)}">
  <div><h1>${esc(p.nombre)}</h1>
  <p class="gris">${esc(p.acabado)}${p.medidas ? `<br>Medidas: ${esc(p.medidas)}` : ""}</p>
  <p>${esc(p.descripcion)}</p><p>${esc(p.lugar)}</p><strong>${esc(precio)}</strong>
  <a class="btn cafe" href="../?pieza=${p.id}">Ver en la tienda</a></div>
</main>
</body>
</html>
`);
}
console.log(PRODUCTOS.length + " fichas creadas");
