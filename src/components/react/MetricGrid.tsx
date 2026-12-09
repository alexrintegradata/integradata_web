import { motion } from "motion/react";
import { NumberTicker } from "@/components/ui/number-ticker";
import type { Metric } from "@/data/home";

export default function MetricGrid({ items }: { items: Metric[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map((m, i) => (
        <motion.article
          key={m.label}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="group relative overflow-hidden rounded-[22px] border border-[#dcdfe6] bg-surface p-6 shadow-[0_10px_24px_rgba(17,21,28,0.07)]"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-brand/10 blur-2xl transition-transform duration-500 group-hover:scale-150"
          />
          <NumberTicker value={m.value} suffix={m.suffix} className="block text-[2.6rem] font-extrabold leading-none tracking-tight text-brand" />
          <p className="mt-3 mb-0 text-muted">{m.label}</p>
        </motion.article>
      ))}
    </div>
  );
}
