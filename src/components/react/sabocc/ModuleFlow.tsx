// Flujo de los 6 módulos con línea que se dibuja al entrar en pantalla.
import { motion } from "motion/react";

type M = { code: string; title: string; text: string };

export default function ModuleFlow({ items }: { items: M[] }) {
  return (
    <div className="relative mt-8">
      <motion.div
        aria-hidden
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-[8%] right-[8%] top-[27px] hidden h-[2px] origin-left bg-gradient-to-r from-[#00a3e0] via-brand to-[#0b1f4d] lg:block"
      />
      <ol className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-6">
        {items.map((m, i) => (
          <motion.li
            key={m.code}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col lg:items-center lg:text-center"
          >
            <span className="relative z-10 inline-flex size-14 items-center justify-center rounded-2xl border-4 border-[#ececec] bg-[#0b1f4d] text-sm font-extrabold tracking-wider text-white shadow-[0_10px_24px_-8px_rgba(11,31,77,0.6)]">
              {m.code}
            </span>
            <h3 className="!mt-3 !mb-1 text-base font-bold text-ink">{m.title}</h3>
            <p className="m-0 text-sm text-muted">{m.text}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
