// SABOCC como producto SaaS. Solo hechos del sistema; sin datos del cliente de referencia.
// Para nombrar al cliente de referencia hace falta su autorización: completar `referencia.nombre`.

export const referencia = {
  nombre: null as string | null,
  descripcion: "laboratorio nutracéutico chileno"
};

export const stats = [
  { value: 6, label: "módulos que cubren desde la materia prima hasta la liberación del producto terminado" },
  { value: 1300, prefix: "+", label: "ensayos digitalizados en plantillas en la implementación de referencia" },
  { value: 9, label: "tipos de validación configurables por ensayo" },
  { value: 0, label: "registros borrados: todo se desactiva y queda en la auditoría" }
];

export const modules = [
  { code: "MP", title: "Materia prima", text: "Boletín de análisis por lote, con especificaciones, certificado del proveedor y decisión de jefatura." },
  { code: "EE", title: "Envase y empaque", text: "Inspecciones por muestreo con tablas AQL según NCh44, mediciones y dimensiones." },
  { code: "GR", title: "Granel", text: "Control en proceso con grillas de medición y vínculo a las materias primas usadas." },
  { code: "EP", title: "Envasado primario", text: "Valida el granel y el material de envase aprobados antes de registrar mediciones." },
  { code: "ES", title: "Envasado secundario", text: "Controles inspectivos, contra muestra y envases manuales o del sistema." },
  { code: "PT", title: "Producto terminado", text: "Plantillas por producto y liberación final con trazabilidad completa hacia atrás." }
];

export const tabs = [
  {
    key: "dashboard",
    label: "Dashboard",
    title: "La operación de Calidad en una pantalla",
    text: "Boletines del mes, rechazos con ranking de proveedores a 12 meses, tiempo medio de cierre y actividad por analista, día y módulo."
  },
  {
    key: "boletin",
    label: "Boletines",
    title: "Boletines que se validan solos",
    text: "Cada resultado se compara con su especificación al ingresarlo. Lo que no cumple se marca y pasa a la jefatura, con adjuntos y PDF."
  },
  {
    key: "trazabilidad",
    label: "Trazabilidad",
    title: "Del producto terminado a la materia prima en un clic",
    text: "Busca por lote o N° de análisis y recorre la cadena completa: materia prima, granel, envasado y liberación."
  },
  {
    key: "plantillas",
    label: "Plantillas",
    title: "Tus formularios, sin programar",
    text: "Convierte tus formularios en plantillas con ensayos, rangos y reglas de rechazo. Clona tests entre plantillas en segundos."
  },
  {
    key: "tablet",
    label: "Tablet",
    title: "Hecho para el piso de planta",
    text: "Los analistas registran mediciones desde la tablet, junto a la línea, sin papel ni transcripciones."
  }
] as const;

export const security = [
  { icon: "lock", title: "Acceso seguro", text: "Contraseñas cifradas, sesión con token y doble factor (2FA) opcional." },
  { icon: "users", title: "Roles y permisos", text: "Analista, inspector, jefatura de Calidad, dirección técnica y administrador, con menú por rol." },
  { icon: "history", title: "Auditoría completa", text: "Registro de auditoría, eventos del flujo y versiones de cada análisis." },
  { icon: "server", title: "Instancia dedicada", text: "Tu base de datos no se comparte con otros clientes. En nuestra nube o en la tuya." }
] as const;
