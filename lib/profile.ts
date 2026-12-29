const github = "https://github.com/RuthJimenez309";

export const profile = {
  name: "Ruth Ayala",
  fullName: "Ruth Yamileth Ayala Jiménez",
  city: "Tegucigalpa, Honduras",
  email: "jimenezruth81@gmail.com",
  linkedin: "https://www.linkedin.com/in/ruthjimenez903/",
  github,
};

export const jobs = [
  {
    role: "Desarrolladora Full-Stack / Backend",
    place: "CityTours",
    mode: "Freelance, remoto",
    period: "2025 – 2026",
    points: [
      "Implementé una arquitectura serverless con Supabase y PostgreSQL, con consultas SQL para gestionar datos, roles y perfiles.",
      "Implementé control de accesos (IAM) para validar la consistencia de roles y perfiles dentro de la aplicación.",
      "Desarrollé validaciones con TypeScript y Zod para fortalecer la integridad de los datos.",
      "Probé endpoints con Postman para identificar errores y validar los servicios backend.",
      "Documenté flujos críticos, incidencias y procedimientos técnicos para facilitar la trazabilidad.",
      "Participé en la depuración y resolución de fallos durante el ciclo de desarrollo.",
    ],
  },
  {
    role: "Desarrolladora Full-Stack",
    place: "RDS-HN",
    mode: "Presencial",
    period: "2024 – 2025",
    points: [
      "Diseñé bases de datos orientadas a los requerimientos funcionales de los sistemas.",
      "Desarrollé endpoints backend con respuestas JSON para aplicaciones móviles.",
      "Ejecuté pruebas funcionales, de integración y no funcionales.",
      "Validé funcionalidades bajo políticas de seguridad y control de accesos.",
      "Elaboré reportes técnicos, manuales de procesos y evidencias de pruebas.",
    ],
  },
  {
    role: "Instructora de Laboratorios",
    place: "UNAH",
    mode: "Universidad Nacional Autónoma de Honduras",
    period: "2023 – 2024",
    points: [
      "Capacité a más de 150 estudiantes en programación y herramientas informáticas.",
      "Diagnostiqué y resolví incidencias de software, proyectos y equipos de laboratorio.",
      "Supervisé la infraestructura informática y ejecuté mantenimiento preventivo y correctivo.",
      "Guié a estudiantes en la resolución de problemas y la aplicación práctica de conceptos tecnológicos.",
    ],
  },
  {
    role: "Coordinadora de Proyectos",
    place: "INJ",
    mode: "Instituto Nacional de la Juventud",
    period: "2019 – 2020",
    points: [
      "Coordiné recursos y colaboración de más de 150 equipos multidisciplinarios.",
      "Planifiqué flujos de trabajo y cronogramas de proyectos.",
      "Identifiqué y mitigué riesgos operativos durante la ejecución.",
      "Monitoreé resultados mediante KPIs e informes estratégicos.",
    ],
  },
];

export const studies = [
  { title: "Maestría en Ciberseguridad", place: "", year: "En curso", active: true },
  { title: "Diplomado DU", place: "FundaUPN", year: "2026, en curso", active: true },
  { title: "Licenciatura en Ingeniería en Sistemas", place: "Universidad Nacional Autónoma de Honduras (UNAH)", year: "2025", active: false },
  { title: "Técnico en Páginas Web", place: "Centro Universitario Tecnológico (CEUTEC)", year: "2016", active: false },
  { title: "Técnico Bilingüe", place: "Centro Universitario Tecnológico (CEUTEC)", year: "2015", active: false },
];

export type Area = "Identidad" | "AppSec" | "Redes" | "Respuesta" | "GRC";

// Summaries come from each repository's README.
export const projects: { name: string; repo: string; area: Area; tech: string; summary: string }[] = [
  { name: "AuthShield-JWT", repo: "-AuthShield-JWT", area: "Identidad", tech: "Node.js, JWT", summary: "API de autenticación con hashing de credenciales y tokens firmados. Mitiga control de acceso roto y fallos de autenticación del OWASP Top 10." },
  { name: "GuardRail-API", repo: "GuardRail_API", area: "AppSec", tech: "Node.js, Python, MySQL", summary: "Laboratorio para comprender, explotar y mitigar inyección SQL y XSS, con endpoints vulnerables y sus versiones seguras." },
  { name: "GuardRail-SAST", repo: "GuardRail-SAST", area: "AppSec", tech: "PowerShell, Bandit, Safety", summary: "Pipeline local que analiza código Python y sus dependencias en busca de fallas críticas y CVE conocidos." },
  { name: "Chronos-NetForensics", repo: "Chronos-NetForensics", area: "Respuesta", tech: "Python", summary: "Analizador forense de capturas .pcap que detecta escaneo de puertos y posible exfiltración de datos." },
  { name: "IDS-SocketSniffer", repo: "IDS-SocketSniffer", area: "Redes", tech: "Python, sockets TCP", summary: "Detector de intrusos con puerto trampa: registra conexiones, identifica escaneos y genera alertas estructuradas." },
  { name: "Network-Hardening-Scanner", repo: "Network-Hardening-Scanner", area: "Redes", tech: "Python", summary: "Escáner de puertos local que genera un reporte de exposición para aplicar políticas de hardening." },
  { name: "Endpoint Hardening", repo: "EndpointHardening", area: "Redes", tech: "PowerShell, CIS Benchmarks", summary: "Audita y corrige configuraciones de Windows según CIS, y centraliza eventos en un formato listo para SIEM." },
  { name: "AMID", repo: "AMID", area: "Respuesta", tech: "YARA, Sigma", summary: "Análisis estático simulado de malware, con reglas de detección para endpoints y SIEM y reporte de indicadores de compromiso." },
  { name: "Cyber Risk & GRC", repo: "GRC_Management", area: "GRC", tech: "PowerShell, CSV", summary: "Evaluador de riesgo por probabilidad e impacto, con registro de riesgos y guía para traducirlos a pérdida financiera." },
];

export const repoUrl = (repo: string) => `${github}/${repo}`;

export const skillGroups: { group: string; skills: { name: string; proof?: string }[] }[] = [
  {
    group: "Seguridad",
    skills: [
      { name: "IAM", proof: "Control de roles y perfiles en CityTours, y la API AuthShield-JWT." },
      { name: "Control de accesos", proof: "Validación de funcionalidades bajo políticas de acceso en RDS-HN." },
      { name: "Seguridad web", proof: "Laboratorio GuardRail-API: inyección SQL y XSS, del ataque a la mitigación." },
      { name: "Kali Linux" },
      { name: "Burp Suite" },
    ],
  },
  {
    group: "Programación",
    skills: [
      { name: "TypeScript", proof: "Validaciones con Zod en CityTours." },
      { name: "JavaScript", proof: "AuthShield-JWT y GuardRail-API." },
      { name: "Python", proof: "Chronos-NetForensics, IDS-SocketSniffer y Network-Hardening-Scanner." },
      { name: "PHP" },
    ],
  },
  { group: "Backend", skills: [{ name: "Node.js", proof: "AuthShield-JWT y GuardRail-API." }, { name: "Next.js", proof: "Este portafolio está construido con Next.js." }, { name: "Laravel" }] },
  {
    group: "Datos",
    skills: [
      { name: "PostgreSQL", proof: "Base de datos de CityTours sobre Supabase." },
      { name: "SQL", proof: "Consultas para datos, roles y perfiles en CityTours." },
      { name: "Oracle" },
      { name: "MongoDB" },
    ],
  },
  {
    group: "Pruebas",
    skills: [
      { name: "Postman", proof: "Pruebas de endpoints en CityTours." },
      { name: "Integración", proof: "Pruebas funcionales, no funcionales y de integración en RDS-HN." },
      { name: "Playwright" },
      { name: "E2E" },
      { name: "Regresión" },
      { name: "Manuales" },
    ],
  },
  {
    group: "Plataformas y gestión",
    skills: [
      { name: "Supabase", proof: "Arquitectura serverless de CityTours." },
      { name: "GitHub", proof: "Todos los laboratorios de la sala Proyectos." },
      { name: "Vercel" },
      { name: "Jira" },
      { name: "Trello" },
      { name: "Scrum / Agile" },
    ],
  },
];
