// Pestañas con pantalla y barra de progreso que avanza sola (21st.dev "Feature Tabs" / "Feature Steps").
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BoletinScreen, DashboardScreen, PlantillasScreen, TabletScreen, TrazabilidadScreen } from "./Screens";
import { cn } from "@/lib/utils";
import type { tabs as TabsData } from "@/data/sabocc";

const screens = {
  dashboard: DashboardScreen,
  boletin: BoletinScreen,
  trazabilidad: TrazabilidadScreen,
  plantillas: PlantillasScreen,
  tablet: TabletScreen
};
const DURATION = 7000;

export default function FeatureTabs({ items }: { items: typeof TabsData }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const t = window.setTimeout(() => setI((v) => (v + 1) % items.length), DURATION);
    return () => window.clearTimeout(t);
  }, [i, paused, reduce, items.length]);

  const Screen = screens[items[i].key];

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div role="tablist" aria-label="Funciones de SABOCC" className="grid content-start gap-2 lg:min-h-[520px]">
        {items.map((t, idx) => {
          const active = idx === i;
          return (
            <button
              key={t.key}
              role="tab"
              aria-selected={active}
              onClick={() => setI(idx)}
              className={cn(
                "relative cursor-pointer overflow-hidden rounded-[18px] border px-5 py-4 text-left font-sans transition",
                active ? "border-[#cfdaf3] bg-white shadow-[0_10px_24px_rgba(17,21,28,0.08)]" : "border-transparent bg-transparent hover:bg-white/60"
              )}
            >
              <span className={cn("block text-xs font-extrabold uppercase tracking-[0.14em]", active ? "text-brand" : "text-[#8a94a6]")}>{t.label}</span>
              <span className="mt-1 block text-lg font-bold text-ink">{t.title}</span>
              <AnimatePresence initial={false}>
                {active && (
                  <motion.span
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="block overflow-hidden text-[0.95rem] text-muted"
                  >
                    <span className="block pt-1.5">{t.text}</span>
                  </motion.span>
                )}
              </AnimatePresence>
              {active && !reduce && (
                <motion.span
                  key={`bar-${i}-${paused}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: paused ? 0 : 1 }}
                  transition={{ duration: paused ? 0 : DURATION / 1000, ease: "linear" }}
                  className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-brand"
                />
              )}
            </button>
          );
        })}
      </div>
      <div className="relative flex min-h-[460px] items-center rounded-[26px] bg-gradient-to-br from-[#dfe8ff] to-[#f3f6ff] p-3 sm:min-h-[520px] sm:p-6 [&>*]:w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={items[i].key}
            initial={reduce ? false : { opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Screen />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
