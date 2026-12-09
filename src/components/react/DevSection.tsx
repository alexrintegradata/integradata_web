// Desarrollo personalizado: terminal animada (21st.dev "Terminal"), qué construimos y franja de tecnologías (21st.dev "Marquee").
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Check, ClipboardCheck, Plug, Settings, Sparkles, Tablet, Workflow } from "lucide-react";
import type { queConstruimos as Q } from "@/data/home";

const icons = { clipboard: ClipboardCheck, tablet: Tablet, settings: Settings, plug: Plug, workflow: Workflow, sparkles: Sparkles };

const lines = [
  { t: "$ integradata deploy --cliente tu-empresa", c: "text-[#cfe0ff]" },
  { t: "✓ Base de datos PostgreSQL lista", c: "text-emerald-300" },
  { t: "✓ API desplegada y probada", c: "text-emerald-300" },
  { t: "✓ App web publicada con HTTPS", c: "text-emerald-300" },
  { t: "✓ Roles, auditoría y respaldos diarios activos", c: "text-emerald-300" },
  { t: "→ https://app.tuempresa.cl en producción", c: "text-[#7aa7ff] font-bold" }
];

function Terminal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? lines.length : 0);

  useEffect(() => {
    if (!inView || reduce || n >= lines.length) return;
    const t = window.setTimeout(() => setN((v) => v + 1), n === 0 ? 400 : 650);
    return () => window.clearTimeout(t);
  }, [inView, n, reduce]);

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl border border-white/10 bg-[#050d24] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs text-[#8ea2cc]">despliegue</span>
      </div>
      <div role="log" aria-label="Ejemplo de despliegue de una aplicación" className="min-h-[220px] p-5 font-mono text-[0.8rem] leading-7 sm:text-sm">
        {lines.slice(0, n).map((l, i) => (
          <motion.div key={i} initial={reduce ? false : { opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className={l.c}>
            {l.t}
          </motion.div>
        ))}
        {n < lines.length && <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-[#7aa7ff]" />}
      </div>
    </div>
  );
}

export default function DevSection({ items, pasos, tech }: { items: typeof Q; pasos: string[]; tech: string[] }) {
  return (
    <div className="overflow-hidden rounded-[30px] bg-[#071433] bg-[image:radial-gradient(50rem_30rem_at_100%_0%,rgba(46,99,223,0.4),transparent_60%)] text-white">
      <div className="grid gap-10 p-7 sm:p-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <p className="kicker" style={{ color: "#9fc0ff" }}>Desarrollo personalizado</p>
          <h2 className="!max-w-[10.4em] text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-tight">
            Software hecho para tu proceso, no al revés
          </h2>
          <p className="mt-4 max-w-[30.2em] text-lg text-[#b9c8ea]">
            Cuando una planilla o un sistema genérico ya no alcanza, construimos la herramienta exacta que tu equipo necesita y la dejamos funcionando.
          </p>
          <ul className="mt-6 mb-0 grid list-none gap-2.5 p-0">
            {pasos.map((p) => (
              <li key={p} className="flex gap-2.5 font-semibold">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-md bg-[#2e63df]">
                  <Check className="size-3.5" aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <Terminal />
      </div>

      <div className="grid gap-px border-y border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => {
          const Icon = icons[it.icon];
          return (
            <motion.div
              key={it.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group bg-[#071433] p-6 transition-colors hover:bg-[#0b1d4a]"
            >
              <Icon className="size-6 text-[#7aa7ff] transition-transform group-hover:scale-110" aria-hidden />
              <h3 className="!mt-3 !mb-1 text-lg font-bold">{it.title}</h3>
              <p className="m-0 text-sm text-[#b9c8ea]">{it.text}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="relative overflow-hidden py-6 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max animate-[marquee_40s_linear_infinite] gap-3 motion-reduce:animate-none">
          {[...tech, ...tech].map((t, i) => (
            <span key={i} aria-hidden={i >= tech.length} className="whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-[#cfe0ff]">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
