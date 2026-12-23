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
  {
    id: "espiga",
    nombre: "Florero Espiga",
    acabado: "Dorado, relieve en espiga",
    descripcion: "Un florero alto y esbelto con relieve en espiga que atrapa la luz. Se ve bien solo o con ramas secas.",
    lugar: "Queda bien en una esquina, en la entrada o junto a un sillón.",
    foto: "img/florero-espiga.jpg",
    precio: 1100,
  },
  {
    id: "cuenco",
    nombre: "Cuenco Tejido",
    acabado: "Exterior tejido, tono natural",
    descripcion: "Un plato hondo de boca amplia con tejido por fuera e interior liso. Suma textura y calidez a la mesa.",
    lugar: "Queda bien como centro de mesa o sobre una consola.",
    foto: "img/cuenco-tejido.jpg",
    precio: null,
  },
  {
    id: "banco",
    nombre: "Banco Negro",
    acabado: "Tapizado negro, base cromada",
    descripcion: "Un banco alto con asiento y respaldo acolchados en cuadros, reposapiés y base redonda cromada.",
    lugar: "Queda bien en la barra de la cocina, un desayunador o un bar en casa.",
    foto: "img/banco-negro.jpg",
    precio: null,
  },
  {
    id: "botella",
    nombre: "Florero Botella",
    acabado: "Dorado brillante",
    descripcion: "Un florero de cuello recto y cuerpo amplio. Su superficie dorada refleja la luz y los colores de la habitación.",
    lugar: "Queda bien sobre una consola o un buró, solo o con una rama alta.",
    foto: "img/florero-botella.jpg",
    precio: null,
  },
  {
    id: "nacar",
    nombre: "Florero Nácar",
    acabado: "Mosaico blanco efecto nácar",
    descripcion: "Un florero cubierto de piezas claras que forman un mosaico y brillan suavemente según la luz.",
    lugar: "Queda bien en una repisa, un baño o junto a piezas doradas.",
    foto: "img/florero-nacar.jpg",
    precio: null,
  },
  {
    id: "tabla",
    nombre: "Tabla Botanera",
    acabado: "Madera, con cuatro huecos",
    descripcion: "Una tabla gruesa y alargada con tres huecos redondos y uno más grande. La veta de la madera se aprecia en toda la pieza.",
    lugar: "Queda bien al centro de la mesa o en la barra de la cocina.",
    foto: "img/tabla-madera.jpg",
    precio: null,
  },
  {
    id: "caracola",
    nombre: "Escultura Caracola",
    acabado: "Dorado mate",
    descripcion: "Una forma que se enrolla sobre sí misma, como una caracola. Cambia según el lado desde donde la mires.",
    lugar: "Queda bien en un librero, un escritorio o una mesa de centro.",
    foto: "img/escultura-caracola.jpg",
    precio: null,
  },
];
