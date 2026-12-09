// Caso de estudio: IA generativa local (on-premise).
// Solo metodología, arquitectura general y resultados de las pruebas en el ambiente de Integradata.
// El contrato permite reutilizar metodología y arquitectura, no datos ni configuraciones del cliente.
// Para nombrar al cliente hace falta su autorización por escrito: completar `cliente.nombre`.

export const cliente = {
  nombre: null as string | null,
  descripcionAnonima: "Institución pública chilena con información reservada"
};

export type Stat = { value: number; prefix?: string; suffix?: string; label: string };
export const stats: Stat[] = [
  { value: 460, label: "solicitudes en la prueba de carga, sin un solo error" },
  { value: 32, label: "usuarios simultáneos cumpliendo todos los objetivos de servicio" },
  { value: 300, prefix: "~", suffix: " ms", label: "tiempo al primer token (P99) con 32 usuarios a la vez" },
  { value: 70, prefix: "50–", label: "usuarios activos de capacidad estimada con 4 GPU, según la prueba de estrés" }
];

export type Pillar = { icon: "shield" | "quote" | "code" | "mic" | "gauge" | "users"; title: string; text: string; span?: 2 | 3 };
export const pillars: Pillar[] = [
  {
    icon: "shield",
    title: "Tus datos no salen de tu red",
    text: "Modelo, documentos y conversaciones corren en servidores propios, en una red cerrada y sin depender de Internet.",
    span: 2
  },
  {
    icon: "quote",
    title: "Respuestas con fuente",
    text: "Cada respuesta cita el documento y el fragmento de donde sale, para revisarla antes de usarla."
  },
  {
    icon: "code",
    title: "Modelos open source",
    text: "Stack elegido con criterios de licencia, auditabilidad y operación local."
  },
  {
    icon: "mic",
    title: "Voz, texto y documentos",
    text: "Consulta y resume PDF, Word y PowerPoint. Suma voz a texto y texto a voz."
  },
  {
    icon: "users",
    title: "Equipos que la usan bien",
    text: "Capacitación presencial en IA generativa, prompting y uso de la plataforma."
  },
  {
    icon: "gauge",
    title: "Hardware dimensionado con datos",
    text: "Pruebas de carga y estrés en GPU antes de comprar: se invierte en lo que el uso real necesita.",
    span: 3
  }
];

export type Phase = { tag: string; title: string; text: string; bullets: string[] };
export const phases: Phase[] = [
  {
    tag: "Etapa 1",
    title: "Antecedentes y estudio de mercado",
    text: "Comparamos modelos y stacks de IA local y entregamos un informe técnico con la arquitectura recomendada.",
    bullets: ["Matriz de compatibilidad de modelos", "Criterios de licencia y auditabilidad", "Stack recomendado y firmado"]
  },
  {
    tag: "Etapa 2",
    title: "Ambiente de prueba con GPU",
    text: "Montamos la plataforma completa en un ambiente de pruebas con GPU de alto rendimiento, con la identidad visual del cliente.",
    bullets: ["Inferencia con vLLM", "Interfaz de chat personalizada", "Biblioteca inicial de documentos (RAG)"]
  },
  {
    tag: "Etapa 3",
    title: "Capacitación y uso asistido",
    text: "Sesiones presenciales para que los equipos usen la IA con criterio desde el primer día.",
    bullets: ["Introducción a la IA generativa", "Prompt engineering", "Uso de la plataforma"]
  },
  {
    tag: "Etapa 4",
    title: "Medición de adopción",
    text: "Comparamos un grupo que usó la plataforma con un grupo de control para fijar una línea base de adopción.",
    bullets: ["Encuesta inicial y comparativa", "Grupo experimental y de control", "Plan de seguimiento"]
  },
  {
    tag: "Etapa 5",
    title: "Pruebas de carga y estrés",
    text: "Simulamos usuarios concurrentes y medimos latencia, throughput y memoria de GPU hasta encontrar el límite real.",
    bullets: ["460 solicitudes, 0 errores", "Objetivos de servicio con 32 usuarios", "Pruebas con usuarios reales y con robot de carga"]
  },
  {
    tag: "Etapa 6",
    title: "Dimensionamiento e informe final",
    text: "Ficha técnica del servidor definitivo, hoja de ruta de instalación y criterios de aceptación para producción.",
    bullets: ["Escenarios de hardware con alternativas", "Manual de instalación", "Riesgos y recomendaciones"]
  }
];

export type Bench = { title: string; concurrency: number; throughput: string; ttft: string; tpot: string; note: string };
export const benchmarks: Bench[] = [
  {
    title: "Chat interactivo",
    concurrency: 32,
    throughput: "687–866 tok/s",
    ttft: "294–307 ms",
    tpot: "34–42 ms",
    note: "Conversaciones en vivo con el equipo"
  },
  {
    title: "API y procesos por lotes",
    concurrency: 64,
    throughput: "1.324–1.393 tok/s",
    ttft: "382–482 ms",
    tpot: "37–42 ms",
    note: "Integraciones y procesamiento masivo"
  }
];

export const stack = ["vLLM", "Open WebUI", "Gemma 4 31B", "RAG con base vectorial local", "Voz a texto", "Texto a voz", "OCR"];
