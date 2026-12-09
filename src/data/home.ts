// Textos de la portada. Mismo contenido que la versión anterior en index.astro.

export type Metric = { value: number; suffix: string; label: string };
export const metrics: Metric[] = [
  { value: 85, suffix: "%", label: "Reducción potencial de trabajo manual repetitivo" },
  { value: 3, suffix: "+", label: "Etapas clave en nuestro proceso ETL" },
  { value: 100, suffix: "%", label: "Soluciones diseñadas según objetivos del cliente" },
  { value: 24, suffix: "+", label: "Decisiones más rápidas con información consolidada" }
];

export type Service = { icon: "chart" | "database" | "workflow" | "sparkles"; title: string; text: string };
export const services: Service[] = [
  {
    icon: "chart",
    title: "Data Analytics y Reportería",
    text: "Dashboards interactivos y KPIs accionables para ventas, asistencia, productividad y control operacional."
  },
  {
    icon: "database",
    title: "Gestión e Integración de Datos",
    text: "Procesos ETL para extraer, limpiar, transformar y cargar datos desde ERP, CRM, APIs, planillas y bases de datos."
  },
  {
    icon: "workflow",
    title: "Desarrollo y Automatización a Medida",
    text: "Aplicaciones y paneles para sistematizar flujos internos, eliminar tareas manuales y escalar sin fricción."
  },
  {
    icon: "sparkles",
    title: "Analítica con Inteligencia Artificial",
    text: "Capa de IA para resumir resultados, detectar patrones y apoyar decisiones estratégicas con contexto del negocio."
  }
];

export type Step = { title: string; text: string };
export const steps: Step[] = [
  {
    title: "Levantamiento y diagnóstico",
    text: "Mapeamos fuentes de datos, cuellos de botella y objetivos de cada área para diseñar una arquitectura útil para el negocio."
  },
  {
    title: "Integración y transformación ETL",
    text: "Consolidamos la información, estandarizamos reglas y dejamos datos consistentes listos para explotar en reportería."
  },
  {
    title: "Visualización y mejora continua",
    text: "Entregamos tableros claros para seguimiento en tiempo real y optimizamos continuamente según resultados."
  }
];

export type InfoCard = { icon: "target" | "eye" | "heart"; title: string; text: string };
export const about: InfoCard[] = [
  {
    icon: "target",
    title: "Misión",
    text: "Mejorar el desempeño y la rentabilidad de las organizaciones mediante inteligencia de negocio y soluciones tecnológicas personalizadas."
  },
  {
    icon: "eye",
    title: "Visión",
    text: "Ser referentes en soluciones innovadoras y efectivas para pymes y empresas que buscan decisiones basadas en información confiable."
  },
  {
    icon: "heart",
    title: "Valores",
    text: "Innovación, transparencia, mejora continua, trabajo colaborativo y compromiso real con cada cliente."
  }
];

export type Faq = { q: string; a: string; schema: string };
export const faqs: Faq[] = [
  {
    q: "¿Desarrollan software a medida?",
    a: "Sí. Construimos aplicaciones web y para tablet, integraciones y automatizaciones según tu proceso, y las dejamos funcionando en tu nube o en la nuestra.",
    schema:
      "Sí. Integradata desarrolla aplicaciones web y para tablet, integraciones y automatizaciones a medida, y las despliega en la nube del cliente (Azure o Google Cloud) o en la de Integradata."
  },
  {
    q: "¿Qué tipo de empresas pueden trabajar con Integradata?",
    a: "Trabajamos con pymes y empresas que tienen procesos manuales, información dispersa y necesidad de mayor control y visibilidad.",
    schema:
      "Trabajamos con pymes y empresas en Chile que tienen procesos manuales, información dispersa y necesidad de mayor control y visibilidad operacional."
  },
  {
    q: "¿Debo cambiar todos mis sistemas actuales?",
    a: "No. Nuestra propuesta se integra a tus herramientas actuales y las conecta para que tus datos fluyan de forma ordenada.",
    schema:
      "No. Integradata se integra a tus herramientas actuales (ERP, CRM, APIs y planillas) y las conecta para que tus datos fluyan de forma ordenada."
  },
  {
    q: "¿Cuánto tarda una implementación?",
    a: "Depende del alcance. Normalmente iniciamos con un diagnóstico y un primer entregable funcional en pocas semanas.",
    schema: "Depende del alcance. Normalmente iniciamos con un diagnóstico y un primer entregable funcional en pocas semanas."
  },
  {
    q: "¿Pueden crear dashboards por área?",
    a: "Sí. Diseñamos tableros específicos para gerencia, área comercial, operaciones, RR. HH. y cualquier unidad que requiera seguimiento.",
    schema:
      "Sí. Diseñamos tableros específicos para gerencia, área comercial, operaciones, RR. HH. y cualquier unidad que requiera seguimiento."
  }
];

// Competencias principales (portada). Cada una sale de proyectos reales de Integradata.
export type Competencia = {
  icon: "code" | "database" | "chart" | "scale" | "brain" | "lifebuoy";
  title: string;
  text: string;
  tags: string[];
  href?: string;
  cta?: string;
  featured?: boolean;
};
export const competencias: Competencia[] = [
  {
    icon: "code",
    title: "Desarrollo de software a medida",
    text: "Aplicaciones web y para tablet que digitalizan procesos completos: formularios, flujos de aprobación, trazabilidad, PDF y dashboard. Del levantamiento a producción, en tu nube o en la nuestra.",
    tags: ["React", "Next.js", "FastAPI", "PostgreSQL"],
    href: "#desarrollo",
    cta: "Cómo desarrollamos",
    featured: true
  },
  {
    icon: "database",
    title: "Ingeniería de datos y ETL",
    text: "Procesos que extraen, limpian y cargan datos desde ERP, CRM, APIs y planillas, y corren solos cada día o en cada cierre.",
    tags: ["BigQuery", "Dataform", "Dataflow"]
  },
  {
    icon: "chart",
    title: "Dashboards e inteligencia de negocios",
    text: "Paneles con una sola versión de la verdad: los indicadores llegan calculados desde la base, sin cuadraturas manuales.",
    tags: ["Looker Studio", "KPIs"]
  },
  {
    icon: "scale",
    title: "Conciliación y calidad de datos",
    text: "Cruzamos registros entre sistemas o con terceros, detectamos diferencias y las dejamos explicadas en reportes de cuadratura.",
    tags: ["Cuadraturas", "Reglas de negocio"]
  },
  {
    icon: "brain",
    title: "IA generativa privada",
    text: "Asistentes que consultan tus documentos y citan la fuente, en la nube o 100 % dentro de tu red.",
    tags: ["RAG", "On-premise"],
    href: "/ia-local/",
    cta: "Ver el caso"
  },
  {
    icon: "lifebuoy",
    title: "Soporte y evolución continua",
    text: "Bolsa de horas para operar, corregir y mejorar tus sistemas y procesos de datos mes a mes.",
    tags: ["Bolsa de horas", "Mejora continua"]
  }
];

export const queConstruimos = [
  { icon: "clipboard", title: "Sistemas de gestión y control", text: "Formularios, aprobaciones por rol, auditoría y reportes en PDF." },
  { icon: "tablet", title: "Apps para el piso de planta", text: "Registro en tablet junto a la línea, sin papel ni transcripciones." },
  { icon: "settings", title: "Portales de administración", text: "Mantenedores, cargas masivas de archivos y paneles internos." },
  { icon: "plug", title: "Integraciones y APIs", text: "Conectamos tus sistemas para eliminar la doble digitación." },
  { icon: "workflow", title: "Automatización de procesos", text: "Cargas, cierres y notificaciones que corren solos." },
  { icon: "sparkles", title: "Funciones con IA", text: "Búsqueda en documentos, resúmenes y asistentes dentro de tu app." }
] as const;

export const comoDesarrollamos = [
  "Levantamiento con las personas que usan el proceso",
  "Entregas por etapas, validadas con tus usuarios",
  "Despliegue en tu nube (Azure o Google Cloud) o en la nuestra",
  "Manual de usuario y garantía de soporte tras la puesta en marcha"
];

export const tecnologias = [
  "React", "Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "BigQuery", "Dataform",
  "Dataflow", "Looker Studio", "Google Cloud", "Azure", "Firebase", "Docker", "vLLM", "Tailwind CSS"
];
