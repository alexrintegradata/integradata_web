// Bento de competencias (21st.dev "Bento Grid" + "Spotlight Card"). El desarrollo a medida va destacado.
import { motion } from "motion/react";
import { ArrowRight, BarChart3, BrainCircuit, Code2, Database, LifeBuoy, Scale } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { cn } from "@/lib/utils";
import type { Competencia } from "@/data/home";

const icons = { code: Code2, database: Database, chart: BarChart3, scale: Scale, brain: BrainCircuit, lifebuoy: LifeBuoy };

function MiniApp() {
  return (
    <div aria-hidden className="relative mt-8 h-44 sm:h-52">
      <motion.div
        initial={{ opacity: 0, y: 20, rotate: -4 }}
        whileInView={{ opacity: 1, y: 0, rotate: -4 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="absolute left-0 top-4 w-[62%] rounded-xl border border-white/15 bg-[#0d1d47] p-3 shadow-2xl"
      >
        <div className="mb-2 flex gap-1">
          <span className="size-2 rounded-full bg-white/25" />
          <span className="size-2 rounded-full bg-white/25" />
          <span className="size-2 rounded-full bg-white/25" />
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[70, 45, 85].map((h, i) => (
            <div key={i} className="flex h-14 items-end rounded-md bg-white/5 p-1">
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
                className="w-full rounded-sm bg-gradient-to-t from-[#2e63df] to-[#7aa7ff]"
              />
            </div>
          ))}
        </div>
        <div className="mt-2 h-1.5 w-3/4 rounded bg-white/15" />
        <div className="mt-1 h-1.5 w-1/2 rounded bg-white/10" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 30, rotate: 5 }}
        whileInView={{ opacity: 1, y: 0, rotate: 5 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.35 }}
        className="absolute right-2 top-0 w-[44%] rounded-xl border border-white/15 bg-white p-3 text-[#0b1f4d] shadow-2xl"
      >
        <div className="text-[0.6rem] font-bold uppercase tracking-wider text-[#2e63df]">Boletín</div>
        {["Humedad", "pH", "Densidad"].map((t, i) => (
          <div key={t} className="mt-1.5 flex items-center justify-between rounded-md bg-[#f3f6fd] px-2 py-1 text-[0.62rem] font-semibold">
            {t}
            <span className={i === 2 ? "text-rose-600" : "text-emerald-600"}>{i === 2 ? "✗" : "✓"}</span>
          </div>
        ))}
        <div className="mt-2 rounded-md bg-[#2e63df] py-1 text-center text-[0.6rem] font-bold text-white">Enviar a jefatura</div>
      </motion.div>
    </div>
  );
}

export default function CompetenciasBento({ items }: { items: Competencia[] }) {
  return (
    <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
      {items.map((c, i) => {
        const Icon = icons[c.icon];
        const dark = c.featured;
        return (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: (i % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className={cn(c.featured && "md:col-span-2 lg:row-span-2")}
          >
            <SpotlightCard
              className={cn(
                "flex h-full flex-col rounded-[24px] border p-7",
                dark
                  ? "border-[#1b3478] bg-[#071433] bg-[image:radial-gradient(40rem_20rem_at_0%_0%,rgba(46,99,223,0.45),transparent_60%)] text-white"
                  : "border-[#dcdfe6] bg-surface shadow-[0_10px_24px_rgba(17,21,28,0.07)]"
              )}
              color={dark ? "rgba(122,167,255,0.2)" : "rgba(46,99,223,0.12)"}
            >
              <div className="flex items-start justify-between gap-4">
                <span className={cn("inline-flex size-12 items-center justify-center rounded-2xl", dark ? "bg-white/10 text-[#9fc0ff]" : "bg-[#e5edff] text-[#1f53cc]")}>
                  <Icon className="size-6" aria-hidden />
                </span>
                {dark && <span className="rounded-full bg-[#2e63df] px-3 py-1 text-xs font-bold">Nuestra especialidad</span>}
              </div>
              <h3 className={cn("!mt-5 !mb-2 font-bold", dark ? "text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight text-white" : "text-xl text-ink")}>{c.title}</h3>
              <p className={cn("m-0", dark ? "max-w-[26.7em] text-lg text-[#b9c8ea]" : "text-muted")}>{c.text}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {c.tags.map((t) => (
                  <span key={t} className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", dark ? "border border-white/15 bg-white/5 text-[#cfe0ff]" : "bg-[#eef3fd] text-[#1f53cc]")}>
                    {t}
                  </span>
                ))}
              </div>
              {c.featured && <MiniApp />}
              {c.href && (
                <a href={c.href} className={cn("group mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold no-underline", dark ? "!text-white" : "!text-brand")}>
                  {c.cta}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </a>
              )}
            </SpotlightCard>
          </motion.div>
        );
      })}
    </div>
  );
}
