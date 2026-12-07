// ============================================================
// REGALOS DEL CALENDARIO — EDITA SOLO ESTE ARCHIVO
// ============================================================
// Cada número corresponde a un día de diciembre (1 a 24).
// Cambia titulo, descripcion, categoria y frase a tu gusto.
// imagen: "regalos/mi-foto.jpg" o "https://...". Deja "" para
// conservar la ilustración original de Resident Evil.
// enlace: "regalos/mi-regalo.pdf" o "https://...". Deja "" si no hay enlace.
// textoEnlace: texto del botón que abre el regalo.
// Usa comillas dobles. Conserva las comas y llaves.
// Para escribir varias líneas en la descripción, usa \n.

const REGALOS = {
  // DÍA 01
  1: {
    titulo: "Dead by Daylight - Resident Evil: PROJECT W Chapter y Terrifier",
    descripcion: "Espero que te gusten estos dos codigos: BYHWW-2FVNF-WRM4J y YBMIA-HABK6-F0BAZ.",
    categoria: "terror",
    frase: "",
    imagen: "regalos/regalo 1.jpeg",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 02
  2: {
    titulo: "The Evil Within",
    descripcion: "Un juego de terror que creo que te podria jugar: TFBL2-R7REJ-EVCMD.",
    categoria: "terror",
    frase: "No desperdicies tus oportunidades.",
    imagen: "regalos/regalo2.jpeg",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 03
  3: {
    titulo: "Halloween - Civilian Costumes Pack",
    descripcion: "Espero que te guste este pequeño detalle y el traje de gatita que tanto querias xd. Furra (mira steam)",
    categoria: "halloween",
    frase: "regalito regalito.",
    imagen: "regalos/regalo3.jpg",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 04
  4: {
    titulo: "Amnesia Trilogy",
    descripcion: "una coleccion de juegos de terror psicologico que creo que te pueden llegar a gustar aunque sean en primera persona.(PEKR7-85YZ9-E2KZI / 45JCV-0N8QD-M7RR8 / IH6ZE-TQQ8E-WY03R)",
    categoria: "Terror",
    frase: "jejejejejeje",
    imagen: "regalos/regalo4.jpeg",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 05
  5: {
    titulo: "Spray de primeros auxilios",
    descripcion: "Un clásico aerosol de emergencia. La mejor compañía en los pasillos de la comisaría.",
    categoria: "Suministro médico",
    frase: "Respira. Aún no ha terminado.",
    imagen: "",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 06
  6: {
    titulo: "Informe policial",
    descripcion: "Un informe incompleto de la comisaría. Alguien arrancó las últimas páginas antes de la evacuación.",
    categoria: "Documento confidencial",
    frase: "Las respuestas están en los archivos.",
    imagen: "",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 07
  7: {
    titulo: "Llave antigua",
    descripcion: "Una llave de latón con un símbolo grabado. Quizá encaje en una cerradura que ya has visto.",
    categoria: "Objeto clave",
    frase: "Cada puerta esconde una historia.",
    imagen: "",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 08
  8: {
    titulo: "Insignia S.T.A.R.S.",
    descripcion: "Un emblema de la unidad de operaciones especiales de Raccoon City.",
    categoria: "Identificación especial",
    frase: "No abandonamos a los nuestros.",
    imagen: "",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 09
  9: {
    titulo: "Mr. Raccoon",
    descripcion: "Una figura de la mascota de la ciudad. ¿Cuántas más habrá escondidas?",
    categoria: "Coleccionable",
    frase: "Mira bien cada rincón.",
    imagen: "",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 10
  10: {
    titulo: "Cinta de tinta",
    descripcion: "Una cinta para la máquina de escribir. Encuentra una sala segura y descansa.",
    categoria: "Objeto de guardado",
    frase: "Un momento para respirar.",
    imagen: "",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 11
  11: {
    titulo: "Granada cegadora",
    descripcion: "Un objeto clásico del inventario para escapar de situaciones difíciles.",
    categoria: "Equipo de campo",
    frase: "Sobrevivir también es saber retirarse.",
    imagen: "",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 12
  12: {
    titulo: "Caja fuerte",
    descripcion: "Un compartimento de seguridad antiguo. Su interior guarda un secreto del departamento.",
    categoria: "Hallazgo de seguridad",
    frase: "La paciencia también es un arma.",
    imagen: "",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 13
  13: {
    titulo: "Leon S. Kennedy",
    descripcion: "El primer día de Leon como policía en Raccoon City se convierte en una pesadilla. Recupera su expediente de agente.",
    categoria: "Perfil de personaje",
    frase: "Menudo primer día de trabajo.",
    imagen: "",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 14
  14: {
    titulo: "Puzle de la mansión",
    descripcion: "Una placa con tres emblemas recuerda los misterios de la mansión Spencer.",
    categoria: "Prueba de ingenio",
    frase: "Observa antes de actuar.",
    imagen: "",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 15
  15: {
    titulo: "Cuchillo de supervivencia",
    descripcion: "Una herramienta de último recurso y un clásico de la saga.",
    categoria: "Equipo de campo",
    frase: "Siempre conviene tener un plan B.",
    imagen: "",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 16
  16: {
    titulo: "Documento de Umbrella",
    descripcion: "Un expediente parcialmente censurado apunta a experimentos secretos bajo Raccoon City.",
    categoria: "Archivo restringido",
    frase: "No todas las verdades salen a la luz.",
    imagen: "",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 17
  17: {
    titulo: "Hierba azul",
    descripcion: "Una variedad conocida por neutralizar ciertos efectos tóxicos en los juegos clásicos.",
    categoria: "Muestra botánica",
    frase: "Conocer el entorno puede salvarte.",
    imagen: "",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 18
  18: {
    titulo: "Tesoro oculto",
    descripcion: "Una piedra preciosa que recuerda a los tesoros que el Buhonero compra en Resident Evil 4.",
    categoria: "Objeto valioso",
    frase: "¿Qué vas a vender, forastero?",
    imagen: "",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 19
  19: {
    titulo: "Tyrant detectado",
    descripcion: "Un expediente de amenaza extrema identifica al perseguidor de los pasillos de la comisaría.",
    categoria: "Alerta biológica",
    frase: "El silencio es tu aliado.",
    imagen: "",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 20
  20: {
    titulo: "Mejora de equipo",
    descripcion: "Una pieza de precisión para el inventario. Toda mejora cuenta antes de la siguiente misión.",
    categoria: "Componente técnico",
    frase: "Prepara el equipo antes de salir.",
    imagen: "",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 21
  21: {
    titulo: "Ashley Graham",
    descripcion: "El expediente de la misión de rescate que lleva a Leon a un pueblo aislado.",
    categoria: "Objetivo de rescate",
    frase: "La misión aún no ha terminado.",
    imagen: "",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 22
  22: {
    titulo: "Última grabación",
    descripcion: "Una grabación dañada deja constancia de lo ocurrido en las instalaciones secretas.",
    categoria: "Registro de audio",
    frase: "Que nadie repita nuestros errores.",
    imagen: "",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 23
  23: {
    titulo: "Lanzacohetes",
    descripcion: "El objeto emblemático de los enfrentamientos finales de Resident Evil.",
    categoria: "Equipo especial",
    frase: "Siempre queda una última opción.",
    imagen: "",
    enlace: "",
    textoEnlace: "Abrir regalo"
  },

  // DÍA 24
  24: {
    titulo: "Superviviente",
    descripcion: "¡Has llegado al último día! Recupera el emblema especial de Operación Adviento y celebra una Navidad fuera de Raccoon City.",
    categoria: "Misión especial de Navidad",
    frase: "Feliz Navidad, agente. Misión cumplida.",
    imagen: "",
    enlace: "",
    textoEnlace: "Abrir regalo"
  }
};
