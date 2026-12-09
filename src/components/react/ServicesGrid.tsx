// Basado en "Features Section With Hover Effects" (21st.dev / Aceternity):
// barra lateral que crece, degradado al pasar el mouse y título que se desplaza.
import { BarChart3, Database, Sparkles, Workflow } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Service } from "@/data/home";

const icons = { chart: BarChart3, database: Database, workflow: Workflow, sparkles: Sparkles };

export default function ServicesGrid({ items }: { items: Service[] }) {
  return (
    <div className="relative z-10 mt-7 grid grid-cols-1 overflow-hidden rounded-[22px] border border-[#dcdfe6] bg-surface shadow-[0_10px_24px_rgba(17,21,28,0.07)] md:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => {
        const Icon = icons[s.icon];
        return (
          <article
            key={s.title}
            className={cn(
              "group/feature relative flex flex-col py-10",
              "border-[#dcdfe6] max-md:border-b max-md:last:border-b-0",
              "md:max-lg:[&:nth-child(odd)]:border-r md:max-lg:[&:nth-child(-n+2)]:border-b",
              "lg:border-r lg:last:border-r-0"
            )}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 h-full w-full bg-gradient-to-t from-[#e5edff] to-transparent opacity-0 transition duration-300 group-hover/feature:opacity-100"
            />
            <div className="relative z-10 mb-4 flex items-center justify-between px-8">
              <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-[#e5edff] text-[#1f53cc] transition-colors duration-300 group-hover/feature:bg-brand group-hover/feature:text-white">
                <Icon className="size-5" strokeWidth={2} aria-hidden />
              </span>
              <span className="text-sm font-extrabold tracking-widest text-[#b9c3d6]">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div className="relative z-10 mb-2 px-8">
              <div
                aria-hidden
                className="absolute inset-y-0 left-0 h-6 w-1 origin-center rounded-r-full bg-[#cfd8ea] transition-all duration-300 group-hover/feature:h-8 group-hover/feature:bg-brand"
              />
              <h3 className="m-0 inline-block text-lg font-bold leading-snug text-ink transition duration-300 group-hover/feature:translate-x-2">
                {s.title}
              </h3>
            </div>
            <p className="relative z-10 m-0 px-8 text-[0.95rem] text-muted">{s.text}</p>
          </article>
        );
      })}
    </div>
  );
}
