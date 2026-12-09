import { motion } from "motion/react";
import { History, Lock, Server, Users } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import type { security as SecurityData } from "@/data/sabocc";

const icons = { lock: Lock, users: Users, history: History, server: Server };

export default function SecurityGrid({ items }: { items: typeof SecurityData }) {
  return (
    <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => {
        const Icon = icons[s.icon];
        return (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <SpotlightCard className="h-full rounded-[22px] border border-[#1b3478] bg-[#0b1f4d] p-6 text-white" color="rgba(122,167,255,0.22)">
              <span className="mb-5 inline-flex size-11 items-center justify-center rounded-xl bg-white/10 text-[#9fc0ff]">
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="!mb-2 text-lg font-bold">{s.title}</h3>
              <p className="m-0 text-sm text-[#b9c8ea]">{s.text}</p>
            </SpotlightCard>
          </motion.div>
        );
      })}
    </div>
  );
}
