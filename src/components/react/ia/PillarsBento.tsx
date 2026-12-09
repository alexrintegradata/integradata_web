// Bento grid con tarjetas spotlight (21st.dev "Bento Grid" + "Spotlight Card").
import { motion } from "motion/react";
import { CodeXml, Gauge, Mic, Quote, ShieldCheck, Users } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { cn } from "@/lib/utils";
import type { Pillar } from "@/data/ia-local";

const icons = { shield: ShieldCheck, quote: Quote, code: CodeXml, mic: Mic, gauge: Gauge, users: Users };

export default function PillarsBento({ items }: { items: Pillar[] }) {
  return (
    <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-3">
      {items.map((p, i) => {
        const Icon = icons[p.icon];
        return (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={cn(p.span === 2 && "md:col-span-2", p.span === 3 && "md:col-span-3")}
          >
            <SpotlightCard
              className={cn(
                "h-full rounded-[22px] border p-7 shadow-[0_10px_24px_rgba(17,21,28,0.07)]",
                !!p.span ? "border-[#1b3478] bg-[#0b1f4d] text-white" : "border-[#dcdfe6] bg-surface"
              )}
              color={!!p.span ? "rgba(122, 167, 255, 0.22)" : "rgba(46, 99, 223, 0.14)"}
            >
              <span
                className={cn(
                  "mb-6 inline-flex size-12 items-center justify-center rounded-2xl",
                  !!p.span ? "bg-white/10 text-[#9fc0ff]" : "bg-[#e5edff] text-[#1f53cc]"
                )}
              >
                <Icon className="size-6" aria-hidden />
              </span>
              <h3 className={cn("!mb-2 text-xl font-bold", !!p.span ? "text-white" : "text-ink")}>{p.title}</h3>
              <p className={cn("m-0 max-w-[23.2em]", !!p.span ? "text-[#b9c8ea]" : "text-muted")}>{p.text}</p>
            </SpotlightCard>
          </motion.div>
        );
      })}
    </div>
  );
}
