/* ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
   CONTENIDO DEL PORTFOLIO — es el único archivo que hay que editar para cambiar textos y datos.

   Mismo criterio que el portfolio de Bellido (context/LanguageContext.tsx): los componentes no tienen texto
   propio, leen todo de acá. Cada sección tiene su bloque con el mismo nombre que en la página.

   Fuente de los datos: el perfil de LinkedIn de Ana (Profile.md, diciembre de 2026). Lo que ese perfil no dice
   queda escrito como  [[Completar: lo que falta]]: la página lo muestra resaltado (recuadro punteado) para que no
   pase por dato real, y `npm run pendientes` lista los que quedan. Al reemplazar el texto (sin los corchetes
   dobles), el resaltado desaparece solo.

   Prohibido en este archivo: nombres de clientes o datos de causas (secreto profesional) y datos que Ana no haya
   confirmado.
   ───────────────────────────────────────────────────────────────────────────────────────────────────────────────── */

export type Certificacion = {
  nombre: string;
  emisor: string;
  detalle?: string;
  /** Archivo del certificado dentro de /public (imagen o PDF). Si todavía no está cargado, la vista previa muestra un
      error 404 con la identidad de la página; al subir el archivo con este mismo nombre, se ve solo. */
  archivo: string;
};

export type Estudio = {
  /** Escudo de la institución (ruta dentro de /public); decorativo, el nombre ya está escrito al lado */
  logo?: string;
  titulo: string;
  institucion: string;
  periodo: string;
  estado: string;
  /** Promedio general, escrito como se lee en pantalla ("8,50") */
  promedio?: string;
  detalle: string;
};

export type Area = {
  nombre: string;
  /** Cita de la fuente normativa; se muestra a la derecha del nombre, unida por puntos guía */
  referencia: string;
  descripcion: string;
  /** Orientación principal: se dibuja destacada */
  principal?: boolean;
};

export type Experiencia = {
  /** Logo de la organización (ruta dentro de /public/logos); decorativo, el nombre ya está escrito al lado */
  logo?: string;
  /** "Ámbito judicial" o "Ámbito privado": el mismo corte que usa Ana en su perfil */
  ambito: string;
  periodo: string;
  duracion?: string;
  puesto: string;
  organizacion: string;
  lugar?: string;
  descripcion: string;
  funciones: string[];
  etiquetas: string[];
};

export type Habilidad = { nombre: string; descripcion: string; items: string[] };

export const site = {
  nombre: "Ana Cecilia Aragonés",
  titulo: "Estudiante de Abogacía",
  orientacion: "Derecho Civil",
  lang: "es-AR",

  /* Valores de <head>: título y descripción de la pestaña y de las vistas previas al compartir el enlace */
  meta: {
    titulo: "Ana Cecilia Aragonés — Estudiante de Abogacía (UBA) · Derecho Privado",
    descripcion:
      "Estudiante de Abogacía en la UBA con orientación en Derecho Privado y una dirección clara hacia el Derecho Civil. Experiencia en el ámbito judicial y en el privado; lista para incorporarme a un estudio jurídico, al área legal de una empresa o a otra oportunidad profesional.",
  },

  /* Se muestra una vez por sesión, dura menos de dos segundos y se salta con un clic, un toque o una tecla.
     Si es false, no se dibuja ni se carga nada de la intro. */
  intro: true,

  nav: [
    { id: "presentacion", label: "Presentación" },
    { id: "formacion", label: "Formación" },
    { id: "areas", label: "Áreas" },
    { id: "experiencia", label: "Experiencia" },
    { id: "habilidades", label: "Habilidades" },
    { id: "contacto", label: "Contacto" },
  ],

  /* ── Portada ─────────────────────────────────────────────────────────────────────────────────────────────── */
  portada: {
    eyebrow: "Estudiante de Abogacía · Universidad de Buenos Aires",
    lema: "Curso Abogacía en la UBA con orientación en Derecho Privado y una dirección clara hacia el Derecho Civil. Aporto organización, rigor y trato profesional desde el primer día.",
    ctaPrincipal: "Contactar",
    pilares: [
      {
        rotulo: "Orientación",
        titulo: "Derecho Privado",
        texto: "Con una dirección clara hacia el Derecho Civil: contratos, obligaciones y derecho de familia.",
      },
      {
        rotulo: "Disponibilidad",
        titulo: "Lista para incorporarme",
        texto: "Estudios jurídicos, áreas legales de empresas y cualquier rol donde el orden y el criterio marquen la diferencia.",
      },
    ],
  },

  /* ── Título I · Presentación ─────────────────────────────────────────────────────────────────────────────── */
  presentacion: {
    titulo: "Presentación",
    intro: "Perfil profesional",
    parrafos: [
      "Estudio Abogacía en la Universidad de Buenos Aires, dentro del Ciclo Profesional Orientado con orientación en Derecho Privado. Me especializo en Derecho Civil: contratos, obligaciones y derecho de familia, áreas donde un error de interpretación o de forma tiene consecuencias económicas y personales concretas.",
      "Mi experiencia combina análisis jurídico y trato directo con personas. En la Fiscalía Criminal y Correccional Federal N.º 12 analicé más de cinco fallos judiciales y colaboré en atención al público y en mesa de entrada, donde las consultas son urgentes y concretas. En el sector privado trabajé en atención al cliente, recepción y gestión administrativa.",
      "Lo que ofrezco a un equipo legal es lectura rigurosa de la documentación, comunicación clara con clientes y otras áreas, y manejo de trámites y plazos. Tengo un gran nivel de inglés (C1) certificado por Cambridge English y dominio de Microsoft Office y Google Workspace.",
      "Busco incorporarme a un estudio jurídico o al área legal de una empresa donde aplicar esta base a contratos y obligaciones reales.",
    ],
    /* Retrato: ruta dentro de /public (por ejemplo "/ana.jpg"). Con null se dibuja el sello con su monograma. */
    foto: "/ana.jpg" as string | null,
    fotoAlt: "Retrato profesional de Ana Cecilia Aragonés",
    pie: "Ana Cecilia Aragonés",
    pieDetalle: "Estudiante de Abogacía · UBA",
  },

  /* ── Recorrido: cuatro tarjetas con scroll nativo, de la práctica en la justicia federal a la orientación en Derecho Civil.
     Las estaciones deben contar solo lo que figura en el perfil. */
  recorrido: {
    titulo: "Mi recorrido",
    intro: "Cuatro estaciones, de la práctica en la justicia federal a mi orientación en Derecho Civil.",
    estaciones: [
      {
        id: "practica",
        etiqueta: "Práctica",
        eyebrow: "Estación I · 2023",
        titulo: "Primer contacto con la justicia",
        cuerpo:
          "En la Fiscalía en lo Criminal y Correccional Federal N.º 12 atendí en mesa de entrada y leí sentencias para entender cómo se fundamenta una resolución.",
        etiquetas: ["Ámbito judicial", "Mesa de entrada", "Análisis de fallos"],
      },
      {
        id: "facultad",
        etiqueta: "Facultad",
        eyebrow: "Estación II · 2024",
        titulo: "La facultad",
        cuerpo: "Ingresé a la Universidad de Buenos Aires y hoy curso el Ciclo Profesional Orientado, con orientación en Derecho Privado.",
        etiquetas: ["UBA", "CPO", "Derecho Privado"],
      },
      {
        id: "gestion",
        etiqueta: "Gestión",
        eyebrow: "Estación III · 2024 — 2026",
        titulo: "La gestión",
        cuerpo:
          "Entre la recepción de un consultorio, la atención al cliente y la asistencia administrativa aprendí a organizar agendas, cuidar la documentación y tratar con el público.",
        etiquetas: ["Agendas y turnos", "Confidencialidad", "Atención al público"],
      },
      {
        id: "civil",
        etiqueta: "Derecho Civil",
        eyebrow: "Estación IV · Hoy",
        titulo: "Derecho Civil",
        cuerpo:
          "Mi rumbo es el Derecho Civil —contratos, obligaciones y familia— y busco el estudio jurídico o la empresa donde ponerlo en práctica.",
        etiquetas: ["Contratos", "Obligaciones", "Familia"],
      },
    ],
  },

  /* ── Título II · Formación académica ─────────────────────────────────────────────────────────────────────── */
  formacion: {
    titulo: "Formación académica",
    intro: "Carrera de grado, certificaciones e idiomas.",
    estudios: [
      {
        logo: "/logos/uba.png",
        titulo: "Abogacía",
        institucion: "Universidad de Buenos Aires",
        periodo: "2024 — 2028 (prevista)",
        estado: "En curso",
        promedio: "8,50",
        detalle: "Ciclo Profesional Orientado (CPO), con orientación en Derecho Privado.",
      },
      {
        logo: "/logos/stj.png",
        titulo: "Bachiller en Ciencias Sociales y Humanidades",
        institucion: "Colegio Santa Teresa de Jesús",
        periodo: "2011 — 2023",
        estado: "Finalizado",
        promedio: "8,70",
        detalle: "Formación secundaria completa.",
      },
    ] as Estudio[],
    /* Los archivos viven en /public/Certificaciones. El del Programa de Debate todavía no está cargado: hasta entonces
       su vista previa muestra el error 404 de la marca. */
    certificaciones: {
      titulo: "Certificaciones",
      items: [
        {
          nombre: "Programa de Debate y Argumentación Jurídica",
          emisor: "Facultad de Derecho, Universidad de Buenos Aires",
          archivo: "/Certificaciones/Debate y Argumentacion Juridica - UBA.jpg",
        },
        {
          nombre: "Cambridge English: First (FCE)",
          emisor: "Cambridge Assessment English",
          detalle: "Nivel C1 · calificación A · 2022",
          archivo: "/Certificaciones/C1 English - Cambridge.jpg",
        },
        {
          nombre: "Excel",
          emisor: "Santander Open Academy",
          detalle: "8 horas · diciembre de 2026",
          archivo: "/Certificaciones/Excel - Santander Open Academy.jpg",
        },
      ] as Certificacion[],
    },
    idiomas: {
      titulo: "Idiomas",
      items: ["Español — nativo", "Inglés — competencia profesional completa"],
    },
  },

  /* ── Título III · Áreas de interés ───────────────────────────────────────────────────────────────────────── */
  areas: {
    titulo: "Áreas de interés",
    intro: "Mi orientación dentro del derecho privado.",
    /* La referencia remite a los libros del Código Civil y Comercial de la Nación (Ley 26.994) */
    items: [
      {
        nombre: "Derecho Civil",
        referencia: "Código Civil y Comercial de la Nación",
        descripcion:
          "Rama del derecho privado que regula la persona, la familia, el patrimonio y las relaciones entre particulares. Es el eje de mi formación y el rumbo firme de mi carrera.",
        principal: true,
      },
      {
        nombre: "Contratos",
        referencia: "CCyC, Libro Tercero",
        descripcion:
          "Formación, interpretación, ejecución y extinción de los acuerdos entre partes; análisis de cláusulas y redacción de instrumentos.",
      },
      {
        nombre: "Obligaciones",
        referencia: "CCyC, Libro Tercero",
        descripcion: "El vínculo entre acreedor y deudor: sus fuentes, sus efectos, sus garantías y los modos de extinción.",
      },
      {
        nombre: "Derecho de Familia",
        referencia: "CCyC, Libro Segundo",
        descripcion:
          "Las relaciones personales y patrimoniales del ámbito familiar: matrimonio, uniones convivenciales, filiación, responsabilidad parental y alimentos.",
      },
    ] as Area[],
  },

  /* ── Título IV · Experiencia y prácticas ─────────────────────────────────────────────────────────────────── */
  experiencia: {
    titulo: "Experiencia y prácticas",
    intro: "Ámbito judicial y ámbito privado: atención al público, administración y análisis de resoluciones.",
    /* Del más reciente al más antiguo. Se pueden agregar o quitar entradas; con la lista vacía la sección no se
       dibuja ni aparece en el menú. Sin nombres de clientes ni datos de causas. */
    items: [
      {
        ambito: "Ámbito privado",
        periodo: "Diciembre de 2025 — diciembre de 2026",
        duracion: "1 año 1 mes",
        logo: "/logos/bellido.png",
        puesto: "Asistente de Gestión Administrativa",
        organizacion: "Bellido Asesoramientos",
        lugar: "Ciudad Autónoma de Buenos Aires",
        descripcion:
          "Gestioné procesos administrativos, académicos y de coordinación de una empresa de servicios educativos, en un entorno emprendedor que exige resolver con criterio propio.",
        funciones: [
          "Atendí y mantuve la comunicación con alumnos, clientes y colaboradores.",
          "Coordiné las actividades académicas: planifiqué clases y organicé agendas.",
          "Redacté y revisé comunicaciones, documentos y materiales institucionales.",
          "Organicé procesos internos y resolví necesidades operativas del día a día.",
        ],
        etiquetas: ["Coordinación", "Comunicación institucional", "Organización de agendas"],
      },
      {
        ambito: "Ámbito privado",
        periodo: "Noviembre de 2024 — octubre de 2025",
        duracion: "1 año",
        logo: "/logos/bluestar.png", // logo oficial de Blue Star Group (tinta negra, fondo transparente)
        puesto: "Servicio de atención al cliente",
        organizacion: "Blue Star Group (Todomoda, Isadora)",
        lugar: "Argentina",
        descripcion: "Atendí al público todos los días en un local comercial de alto movimiento, con trato directo y constante.",
        funciones: [
          "Resolví reclamos y devoluciones sin perder el trato cordial, incluso bajo presión.",
          "Manejé caja y cobros con control estricto de valores y cumplimiento de los procedimientos.",
          "Organicé y repuse mercadería.",
        ],
        etiquetas: ["Atención al cliente", "Resolución de reclamos", "Manejo de caja"],
      },
      {
        ambito: "Ámbito privado",
        periodo: "Febrero de 2024 — marzo de 2024",
        duracion: "2 meses",
        logo: "/logos/consultorio.png", // logo genérico: el consultorio no tiene uno
        puesto: "Administrativa de Recepción y Gestión de Pacientes",
        organizacion: "Consultorio odontológico",
        lugar: "Argentina",
        descripcion:
          "Estuve a cargo de la recepción de un consultorio odontológico (contrato temporal): atendí pacientes y asistí al equipo de profesionales.",
        funciones: [
          "Administré y actualicé historias clínicas físicas y digitales, con estricta confidencialidad sobre los datos de los pacientes.",
          "Organicé turnos y urgencias para optimizar los tiempos de los profesionales.",
          "Redacté informes básicos, controlé el stock de insumos y digitalicé documentos.",
        ],
        etiquetas: ["Confidencialidad", "Gestión de turnos", "Digitalización de documentos"],
      },
      {
        ambito: "Ámbito judicial",
        periodo: "Abril de 2023",
        duracion: "1 mes",
        logo: "/logos/escudo-ar.png", // Escudo de la Nación Argentina (dominio público)
        puesto: "Pasante",
        organizacion: "Fiscalía en lo Criminal y Correccional Federal N.º 12",
        lugar: "Ciudad Autónoma de Buenos Aires",
        descripcion: "Hice una pasantía en el marco del programa «Aproximación al Mundo del Trabajo».",
        funciones: [
          "Atendí al público en mesa de entrada, con trato claro y respetuoso en cada consulta y trámite.",
          "Leí y analicé sentencias y fallos judiciales hasta entender su estructura, su lenguaje técnico y la fundamentación de cada resolución.",
          "Aprendí de primera mano cómo funciona el sistema judicial, y la importancia de la precisión y la reserva al trabajar con información de causas.",
        ],
        etiquetas: ["Análisis de fallos", "Mesa de entrada", "Reserva de la información"],
      },
    ] as Experiencia[],
  },

  /* ── Título V · Habilidades ──────────────────────────────────────────────────────────────────────────────── */
  habilidades: {
    titulo: "Habilidades",
    intro: "Competencias propias del trabajo jurídico y administrativo.",
    items: [
      {
        nombre: "Investigación jurídica",
        descripcion: "Búsqueda y sistematización de las fuentes del derecho.",
        items: ["Normativa vigente", "Doctrina", "Jurisprudencia"],
      },
      {
        nombre: "Redacción jurídica",
        descripcion: "Escritura clara, precisa y ordenada.",
        items: ["Informes", "Comunicaciones y documentos institucionales", "Revisión de textos"],
      },
      {
        nombre: "Negociación",
        descripcion: "Resolución de reclamos y búsqueda de acuerdos con las partes.",
        items: ["Atención de reclamos y devoluciones", "Trato cordial bajo presión", "Comunicación clara con clientes y colaboradores"],
      },
      {
        nombre: "Lectura analítica",
        descripcion: "Interpretación de textos jurídicos.",
        items: ["Análisis de sentencias y fallos", "Estructura, lenguaje técnico y fundamentación", "Identificación de la cuestión relevante"],
      },
      {
        nombre: "Gestión administrativa",
        descripcion: "Organización del trabajo y de la información.",
        items: ["Mesa de entrada y atención al público", "Agendas, turnos y coordinación", "Manejo reservado de documentación"],
      },
      {
        nombre: "Herramientas",
        descripcion: "Ofimática y trabajo colaborativo.",
        items: ["Microsoft Office", "Google Workspace", "Excel"],
      },
    ] as Habilidad[],
  },

  /* ── Título VI · Contacto ────────────────────────────────────────────────────────────────────────────────── */
  contacto: {
    titulo: "Contacto",
    lema: "Para entrevistas, propuestas laborales o cualquier consulta sobre mi perfil, escríbame directamente.",
    email: "anaaragones.cec@gmail.com",
    linkedin: "https://www.linkedin.com/in/anaaragones29/",
    ubicacion: "Ciudad Autónoma de Buenos Aires, Argentina",
    disponibilidad: "Full-time",
    /* Su perfil de LinkedIn lista un teléfono, pero no se publica por defecto. Para mostrarlo, escribirlo acá con
       el formato que quiera ver (por ejemplo "+54 9 11 …"); con null no aparece. */
    telefono: null as string | null,
    rotulos: {
      email: "Correo electrónico",
      ubicacion: "Ubicación",
      disponibilidad: "Disponibilidad",
      telefono: "Teléfono",
    },
  },

  /* ── Curriculum Vitae (botón del pie + vista previa en una ventana) ──────────────────────────────────────────
     Para publicarlo: copiar el PDF a /public y escribir su ruta en `archivo` (por ejemplo "/Ana_Aragones_CV.pdf").
     Mientras sea null, la vista previa muestra un aviso de dato pendiente y no ofrece descarga. */
  cv: {
    rotulo: "Curriculum Vitae",
    revelar: "Ver y descargar",
    /* Texto del botón de la sección Contacto */
    ver: "Ver CV",
    titulo: "Curriculum Vitae",
    archivo: "/Ana_Aragones_CV.pdf" as string | null,
    nombreDescarga: "Ana_Aragones_CV.pdf",
    descargar: "Descargar PDF",
    cerrar: "Cerrar",
    sinVista: "¿No ve la vista previa? Use el botón de descarga.",
    pendiente: "[[Completar: archivo PDF del Curriculum Vitae]]",
  },

  /* ── Pie ─────────────────────────────────────────────────────────────────────────────────────────────────── */
  pie: {
    aviso:
      "Soy estudiante de Abogacía. Este sitio presenta mi perfil académico y profesional y no constituye asesoramiento jurídico ni oferta de servicios profesionales.",
    privacidad: "Este sitio no utiliza cookies, formularios ni herramientas de seguimiento.",
    volver: "Volver al inicio",
  },

  /* ── Textos de la interfaz (rótulos, aria-labels, avisos) ────────────────────────────────────────────────────
     Los componentes no llevan texto propio, tampoco el de accesibilidad: todo sale de acá, en cada idioma. */
  ui: {
    saltar: "Saltar al contenido",
    irInicio: "ir al inicio",
    navPrincipal: "Principal",
    navSecciones: "Secciones",
    abrirMenu: "Abrir el menú",
    cerrarMenu: "Cerrar el menú",
    cambiarIdioma: "ES / EN: cambiar idioma a inglés",
    titulo: "Título",
    periodo: "Período",
    promedio: "Promedio",
    principal: "Orientación principal",
    articulo: "Artículo",
    temas: "Temas",
    pieSecciones: "Secciones",
    pieContacto: "Contacto",
    nuevaPestana: "(se abre en una pestaña nueva)",
    nuevaPestanaCorreo: "(se abre Gmail en una pestaña nueva, con un mensaje ya redactado)",
    derechos: "Todos los derechos reservados.",
    de: "de",
    pendiente: "Dato a completar",
    copiarCorreo: "Copiar el correo: ",
    copiado: "Copiado",
    correoCopiado: "Correo copiado al portapapeles",
    verCertificado: "Ver certificado",
    certificadoDe: "Certificado",
    error404: "Error 404",
    certNoDisponible: "Certificado no disponible",
    certNoDisponibleTexto: "Este certificado todavía no está cargado. Estará disponible próximamente.",
    paginaNoEncontrada: "Página no encontrada",
    paginaNoEncontradaTexto: "La dirección que busca no existe o fue movida.",
    volverInicio: "Volver al inicio",
    cargando: "Cargando…",
    correoAsunto: "Consulta profesional – portfolio",
    correoCuerpo: [
      "Hola Ana,",
      "",
      "La contacto luego de ver su portfolio. Me interesa conversar sobre [una propuesta laboral / una consulta / un proyecto] vinculado a Derecho Civil.",
      "",
      "Quedo atenta a su respuesta para coordinar una llamada o una reunión breve.",
      "",
      "Saludos cordiales,",
    ],
  },
};

export type Site = typeof site;
