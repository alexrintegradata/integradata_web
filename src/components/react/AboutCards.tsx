import { motion } from "motion/react";
import { Eye, HeartHandshake, Target } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import type { InfoCard } from "@/data/home";

const icons = { target: Target, eye: Eye, heart: HeartHandshake };

export default function AboutCards({ items }: { items: InfoCard[] }) {
  return (
    <div className="mt-7 grid grid-cols-1 gap-3 md:grid-cols-3">
      {items.map((c, i) => {
        const Icon = icons[c.icon];
        return (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <SpotlightCard className="h-full rounded-[22px] border border-[#dcdfe6] bg-surface p-7 shadow-[0_10px_24px_rgba(17,21,28,0.07)]">
              <span className="mb-5 inline-flex size-11 items-center justify-center rounded-2xl bg-[#e5edff] text-[#1f53cc]">
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="!mb-2 text-xl font-bold text-ink">{c.title}</h3>
              <p className="m-0 text-muted">{c.text}</p>
            </SpotlightCard>
          </motion.div>
        );
      })}
    </div>
  );
}
