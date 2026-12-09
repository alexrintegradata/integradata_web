import { motion } from "motion/react";
import { NumberTicker } from "@/components/ui/number-ticker";
import type { Stat } from "@/data/ia-local";

export default function StatsBand({ items }: { items: Stat[] }) {
  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#dcdfe6] bg-surface shadow-[0_10px_24px_rgba(17,21,28,0.07)] sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="border-[#dcdfe6] p-7 max-sm:border-b max-sm:last:border-b-0 sm:max-lg:[&:nth-child(-n+2)]:border-b sm:max-lg:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0"
        >
          <NumberTicker
            value={s.value}
            prefix={s.prefix}
            suffix={s.suffix}
            className="block bg-gradient-to-br from-[#0b1f4d] to-brand bg-clip-text text-[2.7rem] font-extrabold leading-none tracking-tight text-transparent"
          />
          <p className="mt-3 mb-0 text-[0.95rem] text-muted">{s.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
