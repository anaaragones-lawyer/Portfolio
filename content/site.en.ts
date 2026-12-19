/* ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
   ENGLISH VERSION of content/site.ts. Same shape (type Site): the components read one object or the other depending
   on the chosen language (components/LanguageProvider.tsx). Only text is translated here; data that does not change
   with the language (logos, email, LinkedIn, CV file, photo) is taken from the Spanish object so it never drifts.
   Anything Ana has not confirmed stays as  [[To complete: …]]  (same rule as the Spanish version): never invented.
   ───────────────────────────────────────────────────────────────────────────────────────────────────────────────── */
import { site, type Site } from "./site";

const es = site;

export const siteEn: Site = {
  nombre: es.nombre,
  titulo: "Law Student",
  orientacion: "Civil Law",
  lang: "en",

  meta: {
    titulo: "Ana Cecilia Aragonés — Law Student (UBA) · Private Law",
    descripcion:
      "Law student at the University of Buenos Aires (UBA) specializing in Private Law, with a clear path toward Civil Law. Experience in the judicial and private sectors; ready to join a law firm, a company's legal department or another professional opportunity.",
  },

  intro: es.intro,

  nav: [
    { id: "presentacion", label: "About" },
    { id: "formacion", label: "Education" },
    { id: "areas", label: "Areas" },
    { id: "experiencia", label: "Experience" },
    { id: "habilidades", label: "Skills" },
    { id: "contacto", label: "Contact" },
  ],

  portada: {
    eyebrow: "Law Student · University of Buenos Aires",
    lema: "I study Law at UBA, specializing in Private Law with a clear path toward Civil Law. I bring organization, rigor and professional manner from day one.",
    ctaPrincipal: "Get in touch",
    pilares: [
      {
        rotulo: "Focus",
        titulo: "Private Law",
        texto: "With a clear path toward Civil Law: contracts, obligations and family law.",
      },
      {
        rotulo: "Availability",
        titulo: "Ready to join",
        texto: "Law firms, corporate legal departments and any role where order and judgment make the difference.",
      },
    ],
  },

  presentacion: {
    titulo: "About me",
    intro: "Professional profile",
    parrafos: [
      "I study Law at the University of Buenos Aires, within the Professional Orientation Cycle (CPO) with a focus on Private Law. I specialize in Civil Law: contracts, obligations and family law, areas where a misreading or a formal mistake has concrete financial and personal consequences.",
      "My experience combines legal analysis with direct work with people. At the Federal Criminal and Correctional Prosecutor's Office No. 12 I analyzed more than five court rulings and helped with public service and the front desk, where inquiries are urgent and specific. In the private sector I worked in customer service, reception and administrative management.",
      "What I offer a legal team is careful reading of documentation, clear communication with clients and other departments, and handling of procedures and deadlines. I have an advanced level of English (C1) certified by Cambridge English, and command of Microsoft Office and Google Workspace.",
      "I am looking to join a law firm or a company's legal department, where I can apply this foundation to real contracts and obligations.",
    ],
    foto: es.presentacion.foto,
    fotoAlt: "Professional portrait of Ana Cecilia Aragonés",
    pie: es.presentacion.pie,
    pieDetalle: "Law Student · UBA",
  },

  recorrido: {
    titulo: "My path",
    intro: "Four stops, from my internship in the federal courts to my focus on Civil Law.",
    estaciones: [
      {
        id: "practica",
        etiqueta: "Internship",
        eyebrow: "Stop I · 2023",
        titulo: "First contact with the courts",
        cuerpo:
          "At the Federal Criminal and Correctional Prosecutor's Office No. 12 I worked the front desk and read rulings to understand how a decision is reasoned.",
        etiquetas: ["Judicial sector", "Front desk", "Ruling analysis"],
      },
      {
        id: "facultad",
        etiqueta: "University",
        eyebrow: "Stop II · 2024",
        titulo: "Law school",
        cuerpo: "I entered the University of Buenos Aires and I am now in the Professional Orientation Cycle, focused on Private Law.",
        etiquetas: ["UBA", "CPO", "Private Law"],
      },
      {
        id: "gestion",
        etiqueta: "Management",
        eyebrow: "Stop III · 2024 — 2026",
        titulo: "Management",
        cuerpo:
          "Between a clinic's reception desk, customer service and administrative support I learned to organize schedules, safeguard documentation and deal with the public.",
        etiquetas: ["Schedules and appointments", "Confidentiality", "Public service"],
      },
      {
        id: "civil",
        etiqueta: "Civil Law",
        eyebrow: "Stop IV · Today",
        titulo: "Civil Law",
        cuerpo:
          "My direction is Civil Law —contracts, obligations and family— and I am looking for the law firm or company where I can put it into practice.",
        etiquetas: ["Contracts", "Obligations", "Family"],
      },
    ],
  },

  formacion: {
    titulo: "Education",
    intro: "Degree, certifications and languages.",
    estudios: [
      {
        ...es.formacion.estudios[0],
        titulo: "Law (Abogacía)",
        institucion: "University of Buenos Aires",
        periodo: "2024 — 2028 (expected)",
        estado: "In progress",
        promedio: "8.50",
        detalle: "Professional Orientation Cycle (CPO), specializing in Private Law.",
      },
      {
        ...es.formacion.estudios[1],
        titulo: "High school diploma in Social Sciences and Humanities",
        institucion: "Colegio Santa Teresa de Jesús",
        periodo: "2011 — 2023",
        estado: "Completed",
        promedio: "8.70",
        detalle: "Complete secondary education.",
      },
    ],
    certificaciones: {
      titulo: "Certifications",
      items: [
        {
          ...es.formacion.certificaciones.items[0],
          nombre: "Debate and Legal Argumentation Program",
          emisor: "Faculty of Law, University of Buenos Aires",
        },
        {
          ...es.formacion.certificaciones.items[1],
          detalle: "Level C1 · grade A · 2022",
        },
        {
          ...es.formacion.certificaciones.items[2],
          detalle: "8 hours · December 2026",
        },
      ],
    },
    idiomas: {
      titulo: "Languages",
      items: ["Spanish — native", "English — full professional proficiency"],
    },
  },

  areas: {
    titulo: "Areas of interest",
    intro: "My focus within private law.",
    items: [
      {
        nombre: "Civil Law",
        referencia: "Argentine Civil and Commercial Code",
        descripcion:
          "The branch of private law that governs the person, the family, property and relations between individuals. It is the core of my education and the firm direction of my career.",
        principal: true,
      },
      {
        nombre: "Contracts",
        referencia: "CCyC, Book Three",
        descripcion:
          "Formation, interpretation, performance and termination of agreements between parties; clause analysis and drafting of instruments.",
      },
      {
        nombre: "Obligations",
        referencia: "CCyC, Book Three",
        descripcion: "The bond between creditor and debtor: its sources, effects, guarantees and ways of extinguishment.",
      },
      {
        nombre: "Family Law",
        referencia: "CCyC, Book Two",
        descripcion:
          "Personal and property relations within the family: marriage, cohabitation partnerships, parentage, parental responsibility and child support.",
      },
    ],
  },

  experiencia: {
    titulo: "Experience and internships",
    intro: "Judicial and private sectors: public service, administration and analysis of court rulings.",
    items: [
      {
        ...es.experiencia.items[0],
        ambito: "Private sector",
        periodo: "December 2025 — December 2026",
        duracion: "1 year 1 month",
        puesto: "Administrative Management Assistant",
        organizacion: "Bellido Asesoramientos",
        lugar: "Autonomous City of Buenos Aires",
        descripcion:
          "I managed administrative, academic and coordination processes for an educational services company, in an entrepreneurial setting that demands resolving issues with my own judgment.",
        funciones: [
          "I served and kept in touch with students, clients and collaborators.",
          "I coordinated academic activities: I planned classes and organized schedules.",
          "I drafted and reviewed communications, documents and institutional materials.",
          "I organized internal processes and handled day-to-day operational needs.",
        ],
        etiquetas: ["Coordination", "Institutional communication", "Schedule management"],
      },
      {
        ...es.experiencia.items[1],
        ambito: "Private sector",
        periodo: "November 2024 — October 2025",
        duracion: "1 year",
        puesto: "Customer service",
        organizacion: "Blue Star Group (Todomoda, Isadora)",
        lugar: "Argentina",
        descripcion: "I served the public every day in a high-traffic retail store, with constant direct contact.",
        funciones: [
          "I resolved complaints and returns while staying courteous, even under pressure.",
          "I handled the cash register and payments with strict control of funds and compliance with procedures.",
          "I organized and restocked merchandise.",
        ],
        etiquetas: ["Customer service", "Complaint resolution", "Cash handling"],
      },
      {
        ...es.experiencia.items[2],
        ambito: "Private sector",
        periodo: "February 2024 — March 2024",
        duracion: "2 months",
        puesto: "Reception and Patient Management Administrator",
        organizacion: "Dental clinic",
        lugar: "Argentina",
        descripcion:
          "I ran the reception of a dental clinic (temporary contract): I served patients and assisted the team of professionals.",
        funciones: [
          "I managed and updated paper and digital medical records, with strict confidentiality of patient data.",
          "I organized appointments and emergencies to make the professionals' time more efficient.",
          "I wrote basic reports, monitored supply stock and digitized documents.",
        ],
        etiquetas: ["Confidentiality", "Appointment management", "Document digitization"],
      },
      {
        ...es.experiencia.items[3],
        ambito: "Judicial sector",
        periodo: "April 2023",
        duracion: "1 month",
        puesto: "Intern",
        organizacion: "Federal Criminal and Correctional Prosecutor's Office No. 12",
        lugar: "Autonomous City of Buenos Aires",
        descripcion: "I completed an internship within the «Approach to the World of Work» program.",
        funciones: [
          "I served the public at the front desk, with a clear and respectful manner in every inquiry and procedure.",
          "I read and analyzed court rulings until I understood their structure, technical language and the reasoning behind each decision.",
          "I learned first-hand how the judicial system works, and the importance of precision and confidentiality when handling case information.",
        ],
        etiquetas: ["Ruling analysis", "Front desk", "Confidentiality of information"],
      },
    ],
  },

  habilidades: {
    titulo: "Skills",
    intro: "Competencies for legal and administrative work.",
    items: [
      {
        nombre: "Legal research",
        descripcion: "Searching for and organizing the sources of law.",
        items: ["Current legislation", "Legal scholarship", "Case law"],
      },
      {
        nombre: "Legal writing",
        descripcion: "Clear, precise and well-organized writing.",
        items: ["Reports", "Institutional communications and documents", "Text review"],
      },
      {
        nombre: "Negotiation",
        descripcion: "Resolving complaints and reaching agreements with the parties.",
        items: ["Handling complaints and returns", "Courtesy under pressure", "Clear communication with clients and collaborators"],
      },
      {
        nombre: "Analytical reading",
        descripcion: "Interpreting legal texts.",
        items: ["Analysis of rulings and judgments", "Structure, technical language and reasoning", "Identifying the relevant issue"],
      },
      {
        nombre: "Administrative management",
        descripcion: "Organizing work and information.",
        items: ["Front desk and public service", "Schedules, appointments and coordination", "Confidential handling of documents"],
      },
      {
        nombre: "Tools",
        descripcion: "Office software and collaborative work.",
        items: ["Microsoft Office", "Google Workspace", "Excel"],
      },
    ],
  },

  contacto: {
    ...es.contacto,
    titulo: "Contact",
    lema: "For interviews, job offers or any question about my profile, write to me directly.",
    ubicacion: "Autonomous City of Buenos Aires, Argentina",
    disponibilidad: "Full-time",
    rotulos: {
      email: "Email",
      ubicacion: "Location",
      disponibilidad: "Availability",
      telefono: "Phone",
    },
  },

  cv: {
    ...es.cv,
    rotulo: "Curriculum Vitae",
    revelar: "View and download",
    ver: "View CV",
    titulo: "Curriculum Vitae",
    descargar: "Download PDF",
    cerrar: "Close",
    sinVista: "Can't see the preview? Use the download button.",
    pendiente: "[[To complete: Curriculum Vitae PDF file]]",
  },

  pie: {
    aviso:
      "I am a law student. This site presents my academic and professional profile and does not constitute legal advice or an offer of professional services.",
    privacidad: "This site does not use cookies, forms or tracking tools.",
    volver: "Back to top",
  },

  ui: {
    saltar: "Skip to content",
    irInicio: "go to top",
    navPrincipal: "Main",
    navSecciones: "Sections",
    abrirMenu: "Open the menu",
    cerrarMenu: "Close the menu",
    cambiarIdioma: "ES / EN: switch language to Spanish",
    titulo: "Title",
    periodo: "Period",
    promedio: "GPA",
    principal: "Main focus",
    articulo: "Article",
    temas: "Topics",
    pieSecciones: "Sections",
    pieContacto: "Contact",
    nuevaPestana: "(opens in a new tab)",
    nuevaPestanaCorreo: "(opens Gmail in a new tab, with a message already written)",
    derechos: "All rights reserved.",
    de: "of",
    pendiente: "To be completed",
    copiarCorreo: "Copy the email: ",
    copiado: "Copied",
    correoCopiado: "Email copied to the clipboard",
    verCertificado: "View certificate",
    certificadoDe: "Certificate",
    error404: "Error 404",
    certNoDisponible: "Certificate not available",
    certNoDisponibleTexto: "This certificate has not been uploaded yet. It will be available soon.",
    paginaNoEncontrada: "Page not found",
    paginaNoEncontradaTexto: "The address you are looking for does not exist or has been moved.",
    volverInicio: "Back to home",
    cargando: "Loading…",
    correoAsunto: "Professional inquiry – portfolio",
    correoCuerpo: [
      "Hello Ana,",
      "",
      "I am reaching out after seeing your portfolio. I would like to talk about [a job opportunity / a question / a project] related to Civil Law.",
      "",
      "I look forward to your reply to arrange a call or a short meeting.",
      "",
      "Kind regards,",
    ],
  },
};
