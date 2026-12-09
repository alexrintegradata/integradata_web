// Tarjetas con borde de luz que gira (21st.dev "Glowing / Shine Border Card").
import { motion } from "motion/react";
import type { Bench } from "@/data/ia-local";

export default function Benchmarks({ items, stack }: { items: Bench[]; stack: string[] }) {
  return (
    <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_1fr_0.9fr]">
      {items.map((b, i) => (
        <motion.div
          key={b.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="group relative overflow-hidden rounded-[24px] p-[1.5px]"
        >
          <div
            aria-hidden
            className="absolute inset-[-100%] animate-[spin_6s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,#00c0f0_60deg,#2e63df_120deg,transparent_180deg)] opacity-70 motion-reduce:animate-none"
          />
          <div className="relative h-full rounded-[23px] bg-[#071433] p-7 text-white">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-xl font-bold">{b.title}</h3>
              <span className="whitespace-nowrap rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-[#9fc0ff]">
                {b.concurrency} concurrentes
              </span>
            </div>
            <p className="mt-1 mb-6 text-sm text-[#8ea2cc]">{b.note}</p>
            <dl className="m-0 grid gap-4">
              {[
                ["Throughput", b.throughput],
                ["Primer token (P99)", b.ttft],
                ["Tiempo por token (P99)", b.tpot]
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3 last:border-0 last:pb-0">
                  <dt className="text-sm text-[#b9c8ea]">{k}</dt>
                  <dd className="m-0 text-lg font-extrabold tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      ))}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-[24px] border border-[#dcdfe6] bg-surface p-7 shadow-[0_10px_24px_rgba(17,21,28,0.07)]"
      >
        <h3 className="!mb-2 text-xl font-bold text-ink">Stack 100 % local</h3>
        <p className="mt-0 mb-5 text-sm text-muted">Componentes open source, probados en GPU antes de comprar el servidor definitivo.</p>
        <div className="flex flex-wrap gap-2">
          {stack.map((s) => (
            <span key={s} className="rounded-full border border-[#cfdaf3] bg-[#eef3fd] px-3 py-1.5 text-sm font-semibold text-[#1f53cc]">
              {s}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
