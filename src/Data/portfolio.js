export const DEFAULT_LOCALE = "es";

export const CONTACT = {
  email: "hugolopezsanz08@gmail.com",
  linkedin: "https://www.linkedin.com/in/hugolopezsanz",
  github: "https://github.com/HuGoLppz",
  cv: "/cv-hugo-lopez-sanz.pdf",
  cvFileName: "CV-Hugo-Lopez-Sanz.pdf",
};

const es = {
  locale: "es",
  language: "Español",
  profile: {
    name: "Hugo López Sanz",
    role: "Desarrollador web",
    focus: "Análisis de datos",
    location: "Segovia, España",
    age: "22 años",
    degree: "Técnico Superior en Desarrollo de Aplicaciones Web",
    availability: "Disponible",
    photo: null,
    photoAlt: "Foto de Hugo López Sanz",
  },
  sections: [
    { id: "inicio", label: "Inicio" },
    { id: "sobre-mi", label: "Sobre mí" },
    { id: "experiencia", label: "Experiencia" },
    { id: "formacion", label: "Formación" },
    { id: "skills", label: "Skills" },
    { id: "proyectos", label: "Proyectos" },
    { id: "contacto", label: "Contacto" },
  ],
  hero: {
    roleConnector: "orientado a",
    intro:
      "Técnico Superior en Desarrollo de Aplicaciones Web, con base en JavaScript, Java, PHP y SQL. Ahora oriento mi perfil hacia el análisis de datos, formándome en 42 Madrid y en Inteligencia Artificial y Big Data, sin dejar de construir las interfaces interactivas que hacen que esos datos se entiendan.",
    viewProjects: "Ver proyectos",
    contactMe: "Contactar conmigo",
    downloadCv: "Descargar CV",
    profileCardLabel: "Ficha de perfil",
    addPhoto: "[AÑADIR FOTOGRAFÍA]",
    details: {
      location: "Ubicación",
      age: "Edad",
      degree: "Formación",
      focus: "Enfoque actual",
      availability: "Disponibilidad",
    },
  },
  about: {
    kicker: "Sobre mí",
    title: "Del desarrollo web al análisis de datos",
    paragraphs: [
      "Tengo 22 años y vivo en Segovia, España. Mi punto de partida es el Ciclo Formativo de Grado Superior en Desarrollo de Aplicaciones Web, donde construí la base con la que trabajo hoy: JavaScript, Java, PHP, SQL y el diseño de bases de datos.",
      "Trabajando con bases de datos descubrí lo que más me interesa: no solo guardar información, sino sacarle partido. Por eso estoy orientando mi perfil hacia el análisis de datos.",
      "Actualmente me formo en dos frentes. En 42 Madrid refuerzo la programación desde los fundamentos, con C, entornos Unix y algoritmia, en un modelo basado en proyectos y aprendizaje entre pares. En el Curso de Especialización en Inteligencia Artificial y Big Data de iLerna trabajo con Python, aprendizaje automático y tratamiento de grandes volúmenes de datos.",
      "No dejo de lado lo que ya sé hacer: crear interfaces interactivas. Me interesa justo el punto en que se unen ambas cosas, convertir datos en herramientas y visualizaciones que cualquiera pueda explorar.",
      "Mi objetivo ahora es incorporarme a un equipo donde aportar mi base de desarrollo, crecer en proyectos de datos y asumir responsabilidades reales.",
    ],
    pillars: [
      {
        icon: "book",
        title: "Base técnica",
        text: "Formación reglada en desarrollo web de cliente y servidor, programación orientada a objetos y bases de datos.",
      },
      {
        icon: "trend",
        title: "Enfoque en datos",
        text: "Me formo en Inteligencia Artificial y Big Data y refuerzo la programación desde la base en 42 Madrid.",
      },
      {
        icon: "layers",
        title: "Datos que se entienden",
        text: "Combino el análisis con interfaces interactivas para que los resultados se puedan explorar y comunicar.",
      },
    ],
  },
  experience: {
    kicker: "Experiencia",
    title: "Experiencia profesional",
    lead: "Mis prácticas en empresa, trabajando en proyectos reales dentro de un equipo de desarrollo.",
    items: [
      {
        role: "Desarrollador Full Stack en prácticas",
        company: "DataSolution",
        location: "Segovia",
        period: "Sep – Dic 2024",
        type: "Prácticas",
        tasks: [
          "Desarrollo de funcionalidades en aplicaciones web con React en el front-end y Node.js en el back-end.",
          "Creación y mantenimiento de sitios web con WordPress.",
          "Control de versiones y trabajo colaborativo con Git y GitHub.",
          "Redacción de documentación técnica de los proyectos.",
        ],
        tags: ["React", "Node.js", "WordPress", "Git", "GitHub", "Documentación técnica"],
      },
    ],
  },
  education: {
    kicker: "Formación",
    title: "Mi recorrido académico",
    lead: "Mi base en desarrollo web, mi certificación oficial de inglés y la formación que curso ahora, orientada a datos.",
    items: [
      {
        title: "Técnico Superior en Desarrollo de Aplicaciones Web",
        subtitle: "Formación Profesional",
        center: "IES María Moliner",
        period: "2022-2024",
        status: "done",
        statusText: "Formación completada",
        description:
          "Formación especializada en programación, desarrollo de aplicaciones web, desarrollo frontend y backend, y gestión de bases de datos.",
        tags: [
          "JavaScript",
          "Java",
          "PHP",
          "SQL",
          "Desarrollo web",
          "Bases de datos",
        ],
      },
      {
        title: "B2 First",
        subtitle: "Certificación de idiomas",
        center: "Cambridge English",
        period: "2026",
        status: "done",
        statusText: "Certificado obtenido",
        description:
          "Certificación oficial de inglés de nivel B2 del Marco Común Europeo de Referencia (MCER), que acredita la capacidad de comunicarse con soltura en contextos profesionales y académicos.",
        tags: ["Inglés", "B2", "MCER"],
      },
      {
        title: "Formación en programación",
        subtitle: "Formación en programación",
        center: "42 Madrid",
        period: "Actualidad",
        status: "next",
        statusText: "Cursando actualmente",
        description:
          "Formación en programación basada en proyectos y aprendizaje entre pares, sin clases magistrales. Trabajo en C y en entornos Unix, con foco en algoritmia, gestión de memoria y resolución autónoma de problemas.",
        tags: ["C", "Unix", "Shell", "Algoritmia", "Aprendizaje entre pares"],
      },
      {
        title: "Curso de Especialización en Inteligencia Artificial y Big Data",
        subtitle: "Formación Profesional",
        center: "iLerna",
        period: "Actualidad",
        status: "next",
        statusText: "Cursando actualmente",
        description:
          "Especialización oficial de Formación Profesional que amplía el ciclo de Desarrollo de Aplicaciones Web hacia el tratamiento y el análisis de datos: modelos de inteligencia artificial, aprendizaje automático, programación de IA y sistemas de Big Data.",
        tags: [
          "Python",
          "Análisis de datos",
          "Machine Learning",
          "Big Data",
          "Inteligencia Artificial",
        ],
      },
    ],
  },
  skills: {
    kicker: "Skills",
    title: "Qué domino y qué estoy aprendiendo",
    lead: "Separo de forma explícita lo que forma parte de mi base de lo que estoy incorporando ahora mismo.",
    baseLabel: "Base adquirida en mi formación",
    learningLabel: "En aprendizaje o actualización",
    baseAriaSuffix: ", base adquirida en mi formación",
    learningAriaSuffix: ", en aprendizaje o actualización",
    groups: [
      {
        group: "Análisis de datos",
        icon: "trend",
        items: [
          { name: "SQL", level: "base" },
          { name: "Modelado de bases de datos", level: "base" },
          { name: "Python", level: "learning" },
          { name: "Limpieza y tratamiento de datos", level: "learning" },
          { name: "Visualización de datos", level: "learning" },
        ],
      },
      {
        group: "IA y Big Data",
        icon: "spark",
        items: [
          { name: "Machine Learning", level: "learning" },
          { name: "Modelos de IA", level: "learning" },
          { name: "Big Data", level: "learning" },
        ],
      },
      {
        group: "Interfaces interactivas",
        icon: "code",
        items: [
          { name: "HTML", level: "base" },
          { name: "CSS", level: "base" },
          { name: "JavaScript", level: "base" },
          { name: "Responsive Design", level: "base" },
          { name: "React", level: "base" },
        ],
      },
      {
        group: "Programación y backend",
        icon: "server",
        items: [
          { name: "Java", level: "base" },
          { name: "PHP", level: "base" },
          { name: "Node.js", level: "base" },
          { name: "C", level: "learning" },
          { name: "Unix / Shell", level: "learning" },
        ],
      },
      {
        group: "Herramientas",
        icon: "layers",
        items: [
          { name: "Git", level: "base" },
          { name: "GitHub", level: "base" },
          { name: "VS Code", level: "base" },
          { name: "Inglés B2", level: "base" },
          { name: "npm", level: "base" },
          { name: "WordPress", level: "base" },
        ],
      },
    ],
  },
  projects: {
    kicker: "Proyectos",
    title: "Lo que he construido",
    lead: "Aplicaciones que he desarrollado para resolver necesidades concretas, desde la gestión de una empresa hasta las finanzas personales.",
    viewProject: "Ver proyecto",
    dialog: {
      close: "Cerrar",
      features: "Qué hace",
      platforms: "Plataformas",
      stack: "Tecnologías",
      visit: "Abrir web",
      repository: "GitHub",
      privateRepository: "Repositorio privado",
    },
    items: [
      {
        id: "insightflow",
        focus: "Análisis de datos",
        title: "InsightFlow",
        description:
          "Aplicación web para que una empresa analice sus ventas y sus clientes a partir de los archivos que ya exporta de su tienda online o su TPV.",
        tech: ["Análisis de ventas", "Segmentación de clientes", "Machine Learning"],
        detail:
          "Cada archivo se convierte a un mismo modelo de datos, así que los análisis sirven para orígenes distintos. La he probado con Online Retail, un conjunto de datos público de UCI con más de 540.000 líneas de venta.",
        features: [
          "Importa archivos CSV y Excel con un asistente que sugiere qué es cada columna y muestra las incidencias antes de confirmar la carga.",
          "Muestra ventas netas, pedidos, unidades e importe medio, con su evolución y la comparación con otros periodos.",
          "Analiza las ventas por producto, categoría, país y región, y exporta las tablas a Excel y CSV.",
          "Puntúa a los clientes con RFM y los agrupa en cuatro segmentos con K-Means.",
          "Mantiene separados los datos de cada empresa, con permisos distintos según el rol de cada miembro.",
        ],
        platforms: "Web, en ordenador y móvil",
        stack: [
          "Python",
          "FastAPI",
          "pandas",
          "scikit-learn",
          "PostgreSQL",
          "TypeScript",
          "React",
          "Docker",
        ],
        shotAlt:
          "Panel general de InsightFlow con las ventas netas, los pedidos y la evolución por meses del conjunto de datos público Online Retail.",
        url: "",
        repo: "https://github.com/HuGoLppz/InsightFlow",
      },
      {
        id: "gestor-horarios",
        focus: "Aplicación para empresas",
        title: "Gestor de Horarios",
        description:
          "Aplicación que he desarrollado para que una empresa gestione los fichajes de sus empleados. Está pensada para que fichar forme parte natural del día a día, sin pasos de más.",
        tech: ["Control horario", "Fichajes", "Gestión de empleados"],
        detail:
          "Todo funciona en la red del propio local. Un servidor en su ordenador guarda los datos, sin servicios en la nube y sin necesidad de Internet.",
        features: [
          "Los empleados fichan entradas, salidas y pausas desde el móvil o en un punto de fichaje a pantalla completa, con su código.",
          "Los encargados ven en directo quién trabaja, quién está en pausa y qué incidencias hay pendientes.",
          "Los fichajes no se pueden borrar: cada corrección conserva el original, con su motivo y su responsable.",
          "Los informes y los resúmenes mensuales se exportan a Excel y PDF.",
          "Hay copias de seguridad automáticas y permisos distintos para administración, encargados y empleados.",
        ],
        platforms: "Windows 10 y 11, con aplicación web instalable en el móvil",
        stack: ["Node.js", "Express", "Socket.IO", "SQLite", "React", "TypeScript", "Electron"],
        shotAlt:
          "Panel de Gestor de Horarios con el estado de cada empleado y los últimos fichajes, con datos de ejemplo.",
        url: "",
        repo: "",
      },
      {
        id: "fintrack",
        focus: "Aplicación web",
        title: "FinTrack",
        description:
          "Aplicación web para gestionar ingresos y gastos personales y mantener un control sencillo de las finanzas.",
        tech: ["Finanzas", "Gestión personal"],
        detail:
          "Los datos se quedan en el dispositivo: no hay cuentas de usuario ni servidor, y funciona sin conexión. El mismo código se empaqueta para escritorio y para móvil.",
        features: [
          "Registra ingresos y gastos en varias cuentas, con el saldo de cada una.",
          "Permite fijar presupuestos mensuales y objetivos de ahorro.",
          "Gestiona movimientos recurrentes y salarios en 12 o 14 pagas.",
          "Muestra informes con la evolución mensual, los gastos por categoría y la tasa de ahorro.",
          "Importa y exporta movimientos en CSV y guarda copias de seguridad.",
          "Cifra los datos con contraseña si se quiere, y en el móvil se desbloquea con huella o Face ID.",
        ],
        platforms: "Windows, macOS, Linux, Android e iOS",
        stack: ["TypeScript", "React", "Electron", "Capacitor", "Rsbuild", "Vitest"],
        shotAlt: "Pantalla de resumen de FinTrack con datos de ejemplo.",
        url: "",
        repo: "https://github.com/HuGoLppz/FinTrack",
      },
    ],
  },
  contact: {
    kicker: "Contacto",
    title: "Hablemos",
    lead: "Si buscas un perfil junior con base en desarrollo web, orientado al análisis de datos y capaz de construir las interfaces para presentarlos, escríbeme.",
    labels: { email: "Email", linkedin: "LinkedIn", github: "GitHub" },
    ctaTitle: "¿Trabajamos juntos?",
    ctaText:
      "Disponible para prácticas, primer empleo o proyectos en los que aportar y seguir aprendiendo.",
    sendEmail: "Enviar un email",
    downloadCv: "Descargar CV",
  },
  navigation: {
    mainLabel: "Navegación principal",
    languageSpanish: "Cambiar a español",
    languageEnglish: "Cambiar a inglés",
    lightTheme: "Activar tema claro",
    darkTheme: "Activar tema oscuro",
    closeMenu: "Cerrar menú",
    openMenu: "Abrir menú",
  },
};

const en = {
  ...es,
  locale: "en",
  language: "English",
  profile: {
    ...es.profile,
    role: "Web Developer",
    focus: "Data Analysis",
    location: "Segovia, Spain",
    age: "22 years old",
    degree: "Higher Technician in Web Application Development",
    availability: "Available",
    photoAlt: "Photo of Hugo López Sanz",
  },
  sections: [
    { id: "inicio", label: "Home" },
    { id: "sobre-mi", label: "About me" },
    { id: "experiencia", label: "Experience" },
    { id: "formacion", label: "Education" },
    { id: "skills", label: "Skills" },
    { id: "proyectos", label: "Projects" },
    { id: "contacto", label: "Contact" },
  ],
  hero: {
    ...es.hero,
    roleConnector: "focused on",
    intro:
      "Higher Technician in Web Application Development, with a foundation in JavaScript, Java, PHP, and SQL. I am now steering my profile towards data analysis, studying at 42 Madrid and specialising in Artificial Intelligence and Big Data, while still building the interactive interfaces that make that data easy to understand.",
    viewProjects: "View projects",
    contactMe: "Contact me",
    downloadCv: "Download CV (ES)",
    profileCardLabel: "Profile card",
    addPhoto: "[ADD PHOTO]",
    details: {
      location: "Location",
      age: "Age",
      degree: "Education",
      focus: "Current focus",
      availability: "Availability",
    },
  },
  about: {
    kicker: "About me",
    title: "From web development to data analysis",
    paragraphs: [
      "I am 22 years old and live in Segovia, Spain. My starting point was a Higher Vocational Training Diploma in Web Application Development, where I built the foundation I work with today: JavaScript, Java, PHP, SQL, and database design.",
      "Working with databases showed me what interests me most: not just storing information, but making use of it. That is why I am steering my profile towards data analysis.",
      "I am currently studying on two fronts. At 42 Madrid I am strengthening my programming from the fundamentals, with C, Unix environments, and algorithms, in a project-based, peer-to-peer model. In iLerna's Specialisation Course in Artificial Intelligence and Big Data I work with Python, machine learning, and the processing of large volumes of data.",
      "I am not leaving behind what I already know how to do: building interactive interfaces. What interests me is exactly where the two meet, turning data into tools and visualisations that anyone can explore.",
      "My goal now is to join a team where I can contribute my development foundation, grow in data projects, and take on real responsibilities.",
    ],
    pillars: [
      {
        icon: "book",
        title: "Technical foundation",
        text: "Formal training in client- and server-side web development, object-oriented programming, and databases.",
      },
      {
        icon: "trend",
        title: "Data focus",
        text: "I am training in Artificial Intelligence and Big Data and strengthening my programming fundamentals at 42 Madrid.",
      },
      {
        icon: "layers",
        title: "Data people understand",
        text: "I combine analysis with interactive interfaces so that results can be explored and communicated.",
      },
    ],
  },
  experience: {
    kicker: "Experience",
    title: "Professional experience",
    lead: "My work placement, working on real projects as part of a development team.",
    items: [
      {
        role: "Full Stack Developer Intern",
        company: "DataSolution",
        location: "Segovia",
        period: "Sep – Dec 2024",
        type: "Internship",
        tasks: [
          "Developed features for web applications with React on the front end and Node.js on the back end.",
          "Built and maintained websites with WordPress.",
          "Version control and collaborative work with Git and GitHub.",
          "Wrote technical documentation for the projects.",
        ],
        tags: ["React", "Node.js", "WordPress", "Git", "GitHub", "Technical Documentation"],
      },
    ],
  },
  education: {
    kicker: "Education",
    title: "My academic path",
    lead: "My foundation in web development, my official English certification, and the data-focused training I am currently studying.",
    items: [
      {
        title: "Higher Technician in Web Application Development",
        subtitle: "Vocational Training",
        center: "IES María Moliner",
        period: "2022-2024",
        status: "done",
        statusText: "Completed",
        description:
          "Specialized training in programming, web application development, frontend and backend development, and database management.",
        tags: [
          "JavaScript",
          "Java",
          "PHP",
          "SQL",
          "Web Development",
          "Databases",
        ],
      },
      {
        title: "B2 First",
        subtitle: "Language Certification",
        center: "Cambridge English",
        period: "2026",
        status: "done",
        statusText: "Certified",
        description:
          "Official B2-level English certification under the Common European Framework of Reference (CEFR), demonstrating the ability to communicate confidently in professional and academic settings.",
        tags: ["English", "B2", "CEFR"],
      },
      {
        title: "Programming Training",
        subtitle: "Programming Training",
        center: "42 Madrid",
        period: "Present",
        status: "next",
        statusText: "Currently studying",
        description:
          "Project-based programming training with peer-to-peer learning and no lectures. I work in C and Unix environments, focusing on algorithms, memory management, and independent problem solving.",
        tags: ["C", "Unix", "Shell", "Algorithms", "Peer Learning"],
      },
      {
        title: "Specialisation Course in Artificial Intelligence and Big Data",
        subtitle: "Vocational Training",
        center: "iLerna",
        period: "Present",
        status: "next",
        statusText: "Currently studying",
        description:
          "Official vocational specialisation that extends the Web Application Development diploma into data processing and analysis: artificial intelligence models, machine learning, AI programming, and Big Data systems.",
        tags: [
          "Python",
          "Data Analysis",
          "Machine Learning",
          "Big Data",
          "Artificial Intelligence",
        ],
      },
    ],
  },
  skills: {
    kicker: "Skills",
    title: "What I know and what I am learning",
    lead: "I explicitly distinguish between the skills that are part of my foundation and those I am currently adding.",
    baseLabel: "Foundation acquired during my education",
    learningLabel: "Learning or updating",
    baseAriaSuffix: ", foundation acquired during my education",
    learningAriaSuffix: ", learning or updating",
    groups: [
      {
        group: "Data Analysis",
        icon: "trend",
        items: [
          { name: "SQL", level: "base" },
          { name: "Database Modelling", level: "base" },
          { name: "Python", level: "learning" },
          { name: "Data Cleaning & Wrangling", level: "learning" },
          { name: "Data Visualisation", level: "learning" },
        ],
      },
      {
        group: "AI & Big Data",
        icon: "spark",
        items: [
          { name: "Machine Learning", level: "learning" },
          { name: "AI Models", level: "learning" },
          { name: "Big Data", level: "learning" },
        ],
      },
      {
        group: "Interactive Interfaces",
        icon: "code",
        items: [
          { name: "HTML", level: "base" },
          { name: "CSS", level: "base" },
          { name: "JavaScript", level: "base" },
          { name: "Responsive Design", level: "base" },
          { name: "React", level: "base" },
        ],
      },
      {
        group: "Programming & Backend",
        icon: "server",
        items: [
          { name: "Java", level: "base" },
          { name: "PHP", level: "base" },
          { name: "Node.js", level: "base" },
          { name: "C", level: "learning" },
          { name: "Unix / Shell", level: "learning" },
        ],
      },
      {
        group: "Tools",
        icon: "layers",
        items: [
          { name: "Git", level: "base" },
          { name: "GitHub", level: "base" },
          { name: "VS Code", level: "base" },
          { name: "English B2", level: "base" },
          { name: "npm", level: "base" },
          { name: "WordPress", level: "base" },
        ],
      },
    ],
  },
  projects: {
    kicker: "Projects",
    title: "What I've built",
    lead: "Applications I have developed to meet real needs, from running a business to managing personal finances.",
    viewProject: "View project",
    dialog: {
      close: "Close",
      features: "What it does",
      platforms: "Platforms",
      stack: "Technologies",
      visit: "Open website",
      repository: "GitHub",
      privateRepository: "Private repository",
    },
    items: [
      {
        id: "insightflow",
        focus: "Data Analysis",
        title: "InsightFlow",
        description:
          "Web application that lets a company analyse its sales and customers from the files it already exports from its online shop or point of sale.",
        tech: ["Sales Analysis", "Customer Segmentation", "Machine Learning"],
        detail:
          "Every file is converted to the same data model, so the analyses work across different sources. I have tested it with Online Retail, a public UCI dataset with more than 540,000 sales lines.",
        features: [
          "Imports CSV and Excel files with an assistant that suggests what each column is and shows any issues before the import is confirmed.",
          "Shows net sales, orders, units, and average order value, with their trend and a comparison with other periods.",
          "Breaks sales down by product, category, country, and region, and exports the tables to Excel and CSV.",
          "Scores customers with RFM and groups them into four segments with K-Means.",
          "Keeps each company's data separate, with different permissions depending on each member's role.",
        ],
        platforms: "Web, on desktop and mobile",
        stack: [
          "Python",
          "FastAPI",
          "pandas",
          "scikit-learn",
          "PostgreSQL",
          "TypeScript",
          "React",
          "Docker",
        ],
        shotAlt:
          "InsightFlow dashboard with net sales, orders, and the monthly trend of the public Online Retail dataset.",
        url: "",
        repo: "https://github.com/HuGoLppz/InsightFlow",
      },
      {
        id: "gestor-horarios",
        focus: "Business Application",
        title: "Gestor de Horarios",
        description:
          "An application I developed so that a company can manage its employees' clock-ins. It is designed to make clocking in a natural part of the working day, with no extra steps.",
        tech: ["Time Tracking", "Clock-ins", "Employee Management"],
        detail:
          "Everything runs on the venue's own network. A server on its computer stores the data, with no cloud services and no need for an Internet connection.",
        features: [
          "Employees record arrivals, departures, and breaks from their phone or at a full-screen clock-in point, using their code.",
          "Managers see live who is working, who is on a break, and which incidents are pending.",
          "Clock-ins cannot be deleted: every correction keeps the original, with its reason and the person responsible.",
          "Reports and monthly summaries export to Excel and PDF.",
          "Backups are automatic, and administrators, managers, and employees have different permissions.",
        ],
        platforms: "Windows 10 and 11, with an installable web app for phones",
        stack: ["Node.js", "Express", "Socket.IO", "SQLite", "React", "TypeScript", "Electron"],
        shotAlt:
          "Gestor de Horarios dashboard with each employee's status and the latest clock-ins, showing sample data.",
        url: "",
        repo: "",
      },
      {
        id: "fintrack",
        focus: "Web Application",
        title: "FinTrack",
        description:
          "Web application for managing personal income and expenses and keeping track of everyday finances.",
        tech: ["Finance", "Personal Management"],
        detail:
          "Data stays on the device: there are no user accounts and no server, and it works offline. The same code is packaged for desktop and mobile.",
        features: [
          "Records income and expenses across several accounts, with the balance of each one.",
          "Lets you set monthly budgets and savings goals.",
          "Handles recurring transactions and salaries paid in 12 or 14 instalments.",
          "Shows reports with the monthly trend, spending by category, and savings rate.",
          "Imports and exports transactions as CSV and keeps backups.",
          "Encrypts the data with an optional password, and unlocks with a fingerprint or Face ID on mobile.",
        ],
        platforms: "Windows, macOS, Linux, Android, and iOS",
        stack: ["TypeScript", "React", "Electron", "Capacitor", "Rsbuild", "Vitest"],
        shotAlt: "FinTrack overview screen with sample data.",
        url: "",
        repo: "https://github.com/HuGoLppz/FinTrack",
      },
    ],
  },
  contact: {
    kicker: "Contact",
    title: "Let's talk",
    lead: "If you are looking for a junior profile with a foundation in web development, focused on data analysis and able to build the interfaces that present it, get in touch.",
    labels: { email: "Email", linkedin: "LinkedIn", github: "GitHub" },
    ctaTitle: "Shall we work together?",
    ctaText:
      "Available for internships, a first role, or projects where I can contribute and keep learning.",
    sendEmail: "Send an email",
    downloadCv: "Download CV (ES)",
  },
  navigation: {
    mainLabel: "Main navigation",
    languageSpanish: "Switch to Spanish",
    languageEnglish: "Switch to English",
    lightTheme: "Switch to light theme",
    darkTheme: "Switch to dark theme",
    closeMenu: "Close menu",
    openMenu: "Open menu",
  },
};

export const PORTFOLIO = { es, en };
export const getPortfolio = (locale = DEFAULT_LOCALE) =>
  PORTFOLIO[locale] ?? PORTFOLIO[DEFAULT_LOCALE];

export const profileES = es.profile;
export const profileEN = en.profile;
export const EDUCATION_ES = es.education.items;
export const EDUCATION_EN = en.education.items;
export const SKILLS_ES = es.skills.groups;
export const SKILLS_EN = en.skills.groups;
export const PROJECTS_ES = es.projects.items;
export const PROJECTS_EN = en.projects.items;
export const SECTIONS_ES = es.sections;
export const SECTIONS_EN = en.sections;
export const PROFILE = es.profile;
export const EDUCATION = es.education.items;
export const SKILLS = es.skills.groups;
export const PROJECTS = es.projects.items;
export const SECTIONS = es.sections;
