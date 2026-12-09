// Marco de la app SABOCC (réplica de la interfaz real: menú lateral, encabezado). Datos ficticios.
import type { ReactNode } from "react";
import { ClipboardCheck, LayoutDashboard, Route, Settings, ShieldCheck, Search, Bell } from "lucide-react";
import { cn } from "@/lib/utils";

export type ScreenKey = "dashboard" | "boletin" | "trazabilidad" | "plantillas";

const items: { key: ScreenKey; label: string; Icon: typeof LayoutDashboard }[] = [
  { key: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { key: "trazabilidad", label: "Trazabilidad", Icon: Route },
  { key: "boletin", label: "Boletines", Icon: ClipboardCheck },
  { key: "plantillas", label: "Mantenedores", Icon: Settings }
];

export function AppFrame({ active, title, children }: { active: ScreenKey; title: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#d9dfeb] bg-white text-left text-[#1f2937] shadow-[0_40px_90px_-30px_rgba(11,31,77,0.45)]">
      <div className="flex items-center gap-2 border-b border-[#e7ebf3] bg-[#f6f8fc] px-3 py-2">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <div className="ml-3 hidden flex-1 truncate rounded-md bg-white px-3 py-1 text-[0.65rem] text-[#8a94a6] sm:block">
          https://calidad.tuempresa.cl/{active}
        </div>
      </div>
      <div className="flex min-h-[340px]">
        <aside className="hidden w-40 shrink-0 flex-col border-r border-[#eef1f7] bg-[#f8f9fc] px-3 py-4 sm:flex">
          <div className="mb-5 flex items-center gap-2 px-1">
            <ShieldCheck className="size-5 text-[#5b5bd6]" aria-hidden />
            <div className="leading-tight">
              <div className="text-sm font-extrabold">SABOCC</div>
              <div className="text-[0.6rem] text-[#8a94a6]">v.2026.12</div>
            </div>
          </div>
          {items.map(({ key, label, Icon }) => (
            <div
              key={key}
              className={cn(
                "mb-1 flex items-center gap-2 rounded-lg px-2 py-1.5 text-[0.72rem] font-semibold",
                key === active ? "bg-[#e8edfc] text-[#2e63df]" : "text-[#4b5563]"
              )}
            >
              <Icon className="size-3.5" aria-hidden /> {label}
            </div>
          ))}
        </aside>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between border-b border-[#eef1f7] px-4 py-2.5">
            <div className="truncate text-sm font-bold">{title}</div>
            <div className="flex items-center gap-3 text-[#8a94a6]">
              <Search className="size-3.5" aria-hidden />
              <Bell className="size-3.5" aria-hidden />
              <span className="inline-flex size-6 items-center justify-center rounded-full bg-[#2e63df] text-[0.6rem] font-bold text-white">JC</span>
            </div>
          </div>
          <div className="p-3 sm:p-4">{children}</div>
        </div>
      </div>
    </div>
  );
}
