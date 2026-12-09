// Hero oscuro con spotlight y grilla (21st.dev "Spotlight" + "Grid background"), texto que entra por palabras.
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import ChatDemo from "./ChatDemo";

const words = ["IA", "generativa", "que", "nunca", "sale", "de", "tu", "red."];

export default function IaHero({ etiqueta }: { etiqueta: string }) {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section className="relative isolate overflow-hidden rounded-[30px] bg-[#071433] px-5 py-14 text-white sm:px-10 lg:px-14 lg:py-20">
      {/* Grilla */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.18] [background-image:linear-gradient(rgba(122,167,255,0.35)_1px,transparent_1px),linear-gradient(90deg,rgba(122,167,255,0.35)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_40%,transparent_100%)]"
      />
      {/* Spotlight */}
      <motion.div
        aria-hidden
        initial={reduce ? false : { opacity: 0, x: -120, y: -80 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1.8, ease }}
        className="absolute -left-40 -top-40 -z-10 h-[38rem] w-[60rem] rotate-[-20deg] rounded-full bg-[radial-gradient(closest-side,rgba(46,99,223,0.55),rgba(46,99,223,0.08)_60%,transparent)] blur-2xl"
      />
      <div aria-hidden className="absolute -bottom-40 right-0 -z-10 h-80 w-[40rem] rounded-full bg-[#00c0f0]/10 blur-3xl" />

      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.span
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#9fc0ff]"
          >
            <span className="size-1.5 rounded-full bg-[#00c0f0]" /> Caso de estudio · {etiqueta}
          </motion.span>

          <h1 className="!mt-6 !max-w-none text-[clamp(2.3rem,5.4vw,4.6rem)] font-extrabold leading-[1.02] tracking-tight">
            {words.map((w, i) => (
              <motion.span
                key={i}
                initial={reduce ? false : { opacity: 0, y: 24, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.07, ease }}
                className={`mr-[0.25em] !inline-block ${i >= 3 ? "bg-gradient-to-r from-[#7aa7ff] to-[#00c0f0] bg-clip-text text-transparent" : ""}`}
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75, ease }}
            className="mt-6 max-w-[34rem] text-lg leading-relaxed text-[#b9c8ea]"
          >
            Diseñamos, probamos y dimensionamos una plataforma de IA generativa <strong className="text-white">on-premise</strong> para
            una organización con información reservada: un chat que consulta y resume documentos internos, con fuentes
            citadas, sin enviar un solo dato a la nube.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9, ease }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#contacto-ia"
              className="group inline-flex items-center gap-2 rounded-full bg-[#2e63df] px-6 py-3.5 font-bold !text-white no-underline shadow-[0_10px_30px_-6px_rgba(46,99,223,0.8)] transition hover:bg-[#3a70f0]"
            >
              Quiero IA privada
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
            <a
              href="#resultados"
              className="inline-flex items-center rounded-full border border-white/25 px-6 py-3.5 font-bold !text-white no-underline transition hover:bg-white/10"
            >
              Ver resultados
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.4, ease }}
        >
          <ChatDemo />
        </motion.div>
      </div>
    </section>
  );
}
