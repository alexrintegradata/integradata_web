// Basado en los "Timeline" de 21st.dev: línea que se llena con el scroll y pasos que se encienden.
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { Step } from "@/data/home";

export default function ProcessTimeline({ items }: { items: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="relative mt-7">
      {/* Línea horizontal (escritorio) */}
      <div aria-hidden className="absolute left-[calc(16.66%)] right-[calc(16.66%)] top-[19px] hidden h-[2px] bg-[#dcdfe6] md:block">
        <motion.div style={{ scaleX: reduce ? 1 : scaleX }} className="h-full origin-left bg-brand" />
      </div>
      <ol className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-3">
        {items.map((s, i) => (
          <motion.li
            key={s.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-start md:items-center"
          >
            <span className="relative z-10 inline-flex size-10 items-center justify-center rounded-full border-4 border-[#ececec] bg-brand text-sm font-extrabold text-white shadow-[0_6px_16px_rgba(46,99,223,0.35)]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="mt-4 w-full rounded-[22px] border border-[#dcdfe6] bg-surface p-6 shadow-[0_10px_24px_rgba(17,21,28,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_54px_rgba(17,21,28,0.12)]">
              <h3 className="!mb-2 text-lg font-bold text-ink">{s.title}</h3>
              <p className="m-0 text-muted">{s.text}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
