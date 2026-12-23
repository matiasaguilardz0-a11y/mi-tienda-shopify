/* ============================================================
   DATOS DE LA TIENDA: esto es lo único que necesitas editar.
   ============================================================ */

const TIENDA = {
  // Tu WhatsApp con código de país, solo números. Ejemplo: "528710000000"
  whatsapp: "528714043921",
  // Símbolo que aparece delante de los precios
  moneda: "$",
};

// precio: escribe un número (ej. 1200) o deja null para "Precio a consultar".
// Para agregar una pieza: copia un bloque { ... }, cambia los datos
// y guarda su foto en la carpeta img.
const PRODUCTOS = [
  {
    id: "luna",
    nombre: "Escultura Luna",
    acabado: "Efecto piedra, blanco arena",
    descripcion: "Un disco de curvas suaves con textura de piedra clara. Aporta calma y combina con casi cualquier color.",
    lugar: "Queda bien en una repisa, una mesa de centro o junto a libros.",
    foto: "img/escultura-luna.jpg",
    precio: null,
  },
  {
    id: "nudo",
    nombre: "Escultura Nudo",
    acabado: "Dorado texturizado, base blanca",
    descripcion: "Tres lazos dorados que se entrelazan sobre una base blanca veteada. Su superficie irregular refleja la luz.",
    lugar: "Queda bien en el recibidor o sobre una consola, cerca de una lámpara.",
    foto: "img/escultura-nudo.jpg",
    encuadre: "72% 50%",
    precio: null,
  },
  {
    id: "espiral",
    nombre: "Escultura Espiral",
    acabado: "Dorado envejecido, base blanca",
    descripcion: "Dos óvalos de líneas grabadas que se envuelven entre sí. Es una pieza alta que da altura al conjunto.",
    lugar: "Queda bien en un librero o al lado de piezas más bajas.",
    foto: "img/escultura-espiral.jpg",
    encuadre: "50% 6%",
    precio: null,
  },
  {
    id: "tibor",
    nombre: "Tibor Azul",
    acabado: "Azul y blanco, con tapa",
    descripcion: "Un tibor clásico con ramas en flor y un ave en vuelo sobre azul profundo. Se convierte en el centro de la habitación.",
    lugar: "Queda bien en la mesa del comedor, la chimenea o la entrada.",
    foto: "img/tibor-azul.jpg",
    precio: null,
  },
  {
    id: "lazo",
    nombre: "Escultura Lazo",
    acabado: "Negro mate",
    descripcion: "Una cinta negra que gira sobre sí misma. Líneas limpias y mucho contraste sobre paredes claras.",
    lugar: "Queda bien en un escritorio, un estudio o una sala de tonos claros.",
    foto: "img/escultura-lazo.jpg",
    precio: null,
  },
];
