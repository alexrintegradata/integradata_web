// Pantallas de SABOCC recreadas con datos ficticios, para mostrar el producto sin datos de clientes.
import { AlertTriangle, Check, CheckCircle2, ChevronRight, FileText, Paperclip, X } from "lucide-react";
import { AppFrame } from "./AppFrame";
import { cn } from "@/lib/utils";

function Kpi({ label, value, tone = "ink" }: { label: string; value: string; tone?: "ink" | "ok" | "bad" }) {
  return (
    <div className="rounded-xl border border-[#eef1f7] bg-white p-2.5">
      <div className="text-[0.6rem] font-semibold uppercase tracking-wide text-[#8a94a6]">{label}</div>
      <div className={cn("mt-1 text-lg font-extrabold", tone === "ok" && "text-emerald-600", tone === "bad" && "text-rose-600")}>{value}</div>
    </div>
  );
}

export function DashboardScreen() {
  const bars = [62, 74, 58, 81, 69, 88, 77, 92, 71, 85, 79, 94];
  const rank = [
    ["Proveedor C", 9],
    ["Proveedor A", 6],
    ["Proveedor F", 4],
    ["Proveedor B", 2]
  ] as const;
  const heat = [
    [3, 5, 2, 4, 6],
    [1, 4, 6, 3, 2],
    [5, 2, 3, 6, 4],
    [2, 6, 4, 1, 3]
  ];
  return (
    <AppFrame active="dashboard" title="Dashboard de Control de Calidad">
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        <Kpi label="Boletines del mes" value="248" />
        <Kpi label="Aprobados" value="231" tone="ok" />
        <Kpi label="Rechazados" value="17" tone="bad" />
        <Kpi label="Cierre medio" value="1,8 días" />
      </div>
      <div className="mt-2 grid gap-2 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-xl border border-[#eef1f7] p-3">
          <div className="mb-2 text-[0.68rem] font-bold">Boletines cerrados por mes</div>
          <div className="flex h-24 items-end gap-1">
            {bars.map((b, i) => (
              <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-[#2e63df] to-[#7aa7ff]" style={{ height: `${b}%` }} />
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-[#eef1f7] p-3">
          <div className="mb-2 text-[0.68rem] font-bold">Rechazos por proveedor · 12 meses</div>
          {rank.map(([n, v]) => (
            <div key={n} className="mb-1.5 flex items-center gap-2 text-[0.62rem]">
              <span className="w-16 shrink-0 truncate">{n}</span>
              <div className="h-2 flex-1 rounded-full bg-[#f1f3f8]">
                <div className="h-2 rounded-full bg-rose-400" style={{ width: `${v * 10}%` }} />
              </div>
              <span className="w-3 text-right font-bold">{v}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 rounded-xl border border-[#eef1f7] p-3">
        <div className="mb-2 text-[0.68rem] font-bold">Actividad por analista, día y módulo</div>
        <div className="grid grid-cols-[48px_repeat(5,1fr)] gap-1 text-[0.58rem]">
          <span />
          {["Lun", "Mar", "Mié", "Jue", "Vie"].map((d) => (
            <span key={d} className="text-center text-[#8a94a6]">{d}</span>
          ))}
          {heat.map((row, r) => (
            <div key={r} className="contents">
              <span className="text-[#4b5563]">Analista {r + 1}</span>
              {row.map((v, c) => (
                <span key={c} className="h-4 rounded" style={{ background: `rgba(46,99,223,${0.12 + v * 0.13})` }} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </AppFrame>
  );
}

export function BoletinScreen() {
  const tests = [
    ["Apariencia", "Polvo blanco cristalino", "Conforme", true],
    ["Humedad", "≤ 0,5 %", "0,32 %", true],
    ["pH (sol. 5 %)", "2,1 – 2,6", "2,4", true],
    ["Densidad aparente", "0,50 – 0,70 g/mL", "0,74 g/mL", false],
    ["Metales pesados", "≤ 10 ppm", "< 5 ppm", true]
  ] as const;
  return (
    <AppFrame active="boletin" title="Boletín de materia prima · BMP-2026-0418">
      <div className="mb-2 grid grid-cols-2 gap-2 text-[0.62rem] sm:grid-cols-4">
        {[
          ["Materia prima", "Ácido ascórbico"],
          ["Proveedor", "Proveedor A"],
          ["Lote bodega", "LB-26-1187"],
          ["Realizado por", "Analista 2"]
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-[#f6f8fc] px-2 py-1.5">
            <div className="text-[#8a94a6]">{k}</div>
            <div className="truncate font-bold">{v}</div>
          </div>
        ))}
      </div>
      <div className="overflow-hidden rounded-xl border border-[#eef1f7]">
        <div className="grid grid-cols-[1.2fr_1.2fr_0.9fr_28px] bg-[#f6f8fc] px-2.5 py-1.5 text-[0.6rem] font-bold uppercase tracking-wide text-[#8a94a6]">
          <span>Ensayo</span>
          <span>Especificación</span>
          <span>Resultado</span>
          <span />
        </div>
        {tests.map(([t, s, r, ok]) => (
          <div key={t} className={cn("grid grid-cols-[1.2fr_1.2fr_0.9fr_28px] items-center border-t border-[#eef1f7] px-2.5 py-1.5 text-[0.65rem]", !ok && "bg-rose-50")}>
            <span className="font-semibold">{t}</span>
            <span className="text-[#6b7280]">{s}</span>
            <span className={cn("font-bold", !ok && "text-rose-600")}>{r}</span>
            {ok ? <Check className="size-3.5 text-emerald-600" aria-hidden /> : <X className="size-3.5 text-rose-600" aria-hidden />}
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[0.62rem] text-amber-800">
        <AlertTriangle className="size-3.5 shrink-0" aria-hidden /> Densidad fuera de especificación: el boletín pasa a revisión de jefatura.
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5 text-[0.6rem]">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#f1f3f8] px-2 py-1"><Paperclip className="size-3" aria-hidden /> CoA proveedor.pdf</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#f1f3f8] px-2 py-1"><FileText className="size-3" aria-hidden /> PDF del boletín</span>
        </div>
        <div className="flex gap-1.5 text-[0.62rem] font-bold">
          <span className="rounded-lg bg-rose-600 px-2.5 py-1.5 text-white">Rechaza</span>
          <span className="rounded-lg border border-[#d9dfeb] px-2.5 py-1.5">Enviar a jefatura</span>
        </div>
      </div>
    </AppFrame>
  );
}

export function TrazabilidadScreen() {
  const chain = [
    ["Materia prima", "BMP-0418", "Aprobado"],
    ["Granel", "NG-0233", "Aprobado"],
    ["Envasado primario", "EP-0157", "Aprobado"],
    ["Envasado secundario", "ES-0091", "Aprobado"],
    ["Producto terminado", "PT-0064", "Liberado"]
  ];
  return (
    <AppFrame active="trazabilidad" title="Trazabilidad · Lote PT-26-0064">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-[0.62rem]">
        <span className="rounded-lg border border-[#d9dfeb] px-2 py-1">Buscar por N° de lote o de análisis</span>
        <span className="rounded-lg bg-[#e8edfc] px-2 py-1 font-bold text-[#2e63df]">01-07-2026 → 31-12-2026</span>
      </div>
      <ol className="m-0 grid list-none gap-1.5 p-0">
        {chain.map(([m, f, s], i) => (
          <li key={m} className="flex items-center gap-2">
            <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[#2e63df] text-[0.6rem] font-bold text-white">{i + 1}</span>
            <div className="flex flex-1 items-center justify-between rounded-xl border border-[#eef1f7] px-3 py-2">
              <div>
                <div className="text-[0.68rem] font-bold">{m}</div>
                <div className="text-[0.6rem] text-[#8a94a6]">Folio {f} · cerrado en {i + 1} día{i ? "s" : ""}</div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[0.6rem] font-bold text-emerald-700">
                <CheckCircle2 className="size-3" aria-hidden /> {s}
              </span>
            </div>
            {i < chain.length - 1 && <ChevronRight className="hidden size-3 text-[#c3cad8]" aria-hidden />}
          </li>
        ))}
      </ol>
    </AppFrame>
  );
}

export function PlantillasScreen() {
  const fields = ["Especificación", "Método", "Tipo de validación", "Mín / máx", "Nominal ± tolerancia", "Unidad", "Opciones", "Genera rechazo", "Laboratorio externo"];
  return (
    <AppFrame active="plantillas" title="Plantilla · Producto terminado · Cápsulas">
      <div className="grid gap-2 lg:grid-cols-[1.3fr_1fr]">
        <div className="rounded-xl border border-[#eef1f7] p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[0.68rem] font-bold">Ensayos de la plantilla</span>
            <span className="rounded-md bg-[#2e63df] px-2 py-1 text-[0.58rem] font-bold text-white">Clonar tests desde…</span>
          </div>
          {[
            ["Peso promedio", "Rango numérico", "480 – 520 mg"],
            ["Desintegración", "Genera rechazo", "≤ 30 min"],
            ["Aspecto", "Referencial", "Cápsula íntegra"],
            ["Hermeticidad del blíster", "Genera rechazo", "Conforme"]
          ].map(([n, t, s]) => (
            <div key={n} className="flex items-center justify-between border-t border-[#eef1f7] py-1.5 text-[0.62rem]">
              <span className="font-semibold">{n}</span>
              <span className="text-[#6b7280]">{s}</span>
              <span className="rounded-full bg-[#f1f3f8] px-2 py-0.5">{t}</span>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-[#eef1f7] p-3">
          <div className="mb-2 text-[0.68rem] font-bold">Cada ensayo se configura con</div>
          <div className="flex flex-wrap gap-1">
            {fields.map((t) => (
              <span key={t} className="rounded-full border border-[#d9dfeb] px-2 py-0.5 text-[0.58rem]">{t}</span>
            ))}
          </div>
          <div className="mt-3 rounded-lg bg-emerald-50 px-2 py-1.5 text-[0.6rem] font-semibold text-emerald-700">Plantilla validada por Calidad</div>
        </div>
      </div>
    </AppFrame>
  );
}

export function TabletScreen() {
  return (
    <div className="mx-auto w-full max-w-[280px] rounded-[28px] border-[10px] border-[#111827] bg-white p-3 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]">
      <div className="mb-2 text-[0.7rem] font-bold">Envasado primario · EP-0157</div>
      <div className="rounded-lg bg-emerald-50 px-2 py-1.5 text-[0.6rem] font-semibold text-emerald-700">✓ Granel NG-0233 aprobado</div>
      {[
        ["Peso 1", "502 mg"],
        ["Peso 2", "498 mg"],
        ["Peso 3", "505 mg"]
      ].map(([k, v]) => (
        <div key={k} className="mt-1.5 flex justify-between rounded-lg border border-[#eef1f7] px-2 py-1.5 text-[0.62rem]">
          <span>{k}</span>
          <b>{v}</b>
        </div>
      ))}
      <div className="mt-2 rounded-lg bg-[#2e63df] py-2 text-center text-[0.65rem] font-bold text-white">Guardar medición</div>
    </div>
  );
}
