import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { ContainerScroll } from "./ContainerScroll";
import { DashboardScreen } from "./Screens";

export default function SaboccHero() {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;
  const fade = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: d, ease }
  });

  return (
    <section className="relative isolate overflow-hidden rounded-[30px] bg-gradient-to-b from-[#eaf0ff] via-[#f4f7ff] to-[#ececec] px-4 pb-6 pt-14 sm:px-10 lg:pt-20">
      <div aria-hidden className="absolute left-1/2 top-[-12rem] -z-10 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-[#2e63df]/20 blur-3xl" />
      <ContainerScroll
        header={
          <div className="mx-auto max-w-[56rem] text-center">
            <motion.span {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-[#cfdaf3] bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#2e63df]">
              <ShieldCheck className="size-3.5" aria-hidden /> SABOCC · Software de control de calidad
            </motion.span>
            <motion.h1 {...fade(0.1)} className="!mx-auto !mt-6 !max-w-[11.2em] text-[clamp(2.3rem,5.6vw,4.8rem)] font-extrabold leading-[1.02] tracking-tight text-[#0b1f4d]">
              Control de calidad <span className="!inline bg-gradient-to-r from-[#2e63df] to-[#00a3e0] bg-clip-text text-transparent">sin papel</span>, de la materia prima a la liberación.
            </motion.h1>
            <motion.p {...fade(0.2)} className="mx-auto mt-6 max-w-[44rem] text-lg text-[#4b5563]">
              SABOCC reemplaza los boletines en Word y Excel por un sistema web con validación automática, aprobación de jefatura,
              trazabilidad por lote y dashboard. Para laboratorios y plantas de nutracéuticos, alimentos, cosméticos y farmacia.
            </motion.p>
            <motion.div {...fade(0.3)} className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="#demo" className="group inline-flex items-center gap-2 rounded-full bg-[#2e63df] px-6 py-3.5 font-bold !text-white no-underline shadow-[0_12px_30px_-8px_rgba(46,99,223,0.7)] transition hover:bg-[#3a70f0]">
                Agenda una demo <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </a>
              <a href="#funciones" className="inline-flex items-center rounded-full border border-[#c9d3e6] bg-white px-6 py-3.5 font-bold !text-[#0b1f4d] no-underline transition hover:border-[#2e63df]">
                Ver el sistema
              </a>
            </motion.div>
          </div>
        }
      >
        <div className="mx-auto max-w-[64rem] rounded-[22px] border border-white/60 bg-white/40 p-2 shadow-[0_60px_120px_-40px_rgba(11,31,77,0.5)] backdrop-blur sm:p-3">
          <DashboardScreen />
        </div>
      </ContainerScroll>
    </section>
  );
}
