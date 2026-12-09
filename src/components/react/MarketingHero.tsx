// Hero de la portada: palabra que rota (21st.dev "Text Rotate"), collage de producto con tarjetas flotantes
// y franja de clientes (21st.dev "Logo Marquee").
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, CheckCircle2, Database, FileText, Sparkles } from "lucide-react";
import { DashboardScreen } from "./sabocc/Screens";

const words = ["software a medida", "datos confiables", "dashboards al día", "IA privada"];
const clientes = ["Caja Los Andes", "Nutrapharm", "ControlSure", "DBS store", "PainLand"];
const pruebas = [
  "Software de calidad en producción desde 2026",
  "IA local probada: 460 solicitudes, 0 errores",
  "Cierres mensuales que corren solos"
];

export default function MarketingHero() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const ease = [0.22, 1, 0.36, 1] as const;

  useEffect(() => {
    if (reduce) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % words.length), 2600);
    return () => window.clearInterval(t);
  }, [reduce]);

  const fade = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: d, ease }
  });
  const float = (d: number, amp = 8) => (reduce ? {} : { animate: { y: [0, -amp, 0] }, transition: { duration: 5, repeat: Infinity, ease: "easeInOut" as const, delay: d } });

  return (
    <section id="inicio" className="container !pt-3.5">
      <div className="relative isolate overflow-hidden rounded-[30px] border border-[#dbe3f3] bg-[linear-gradient(180deg,#f3f6ff_0%,#ececec_100%)] px-5 pb-8 pt-12 sm:px-10 lg:px-14 lg:pt-16">
        <div aria-hidden className="absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(rgba(46,99,223,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(46,99,223,0.08)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_80%_70%_at_70%_30%,#000_30%,transparent_100%)]" />
        <div aria-hidden className="absolute -right-40 -top-40 -z-10 h-[36rem] w-[36rem] rounded-full bg-[#2e63df]/25 blur-3xl" />
        <div aria-hidden className="absolute -bottom-40 left-0 -z-10 h-80 w-[30rem] rounded-full bg-[#00c0f0]/15 blur-3xl" />

        <div className="grid grid-cols-1 items-center gap-10 xl:grid-cols-[1.15fr_1fr]">
          <div>
            <motion.span {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-[#cfdaf3] bg-white/80 px-3.5 py-1.5 text-sm font-semibold text-[#2a303c] backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#2e63df] opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-[#2e63df]" />
              </span>
              Integradata, tu partner tecnológico
            </motion.span>

            <motion.h1 {...fade(0.08)} className="!mt-6 !max-w-none [container-type:inline-size] text-[clamp(2.3rem,3.8vw,3.9rem)] font-extrabold leading-[1.06] tracking-tight text-[#0b1f4d]">
              <span className="!block">Convierte tus procesos manuales en</span>{" "}
              <span className="relative !block h-[1.2em] overflow-hidden text-[min(1em,9.4cqw)]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={words[i]}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.5, ease }}
                    className="absolute inset-x-0 top-0 !block bg-gradient-to-r sm:whitespace-nowrap from-[#2e63df] to-[#00a3e0] bg-clip-text pb-1 text-transparent"
                  >
                    {words[i]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.h1>
            <span className="sr-only">Software a medida, datos confiables, dashboards al día e IA privada.</span>

            <motion.p {...fade(0.16)} className="mt-6 max-w-[36rem] text-lg leading-relaxed text-[#4b5563] sm:text-xl">
              Desarrollamos el software, automatizamos los datos y llevamos la IA a tu operación. Menos planillas y retrabajo,
              más decisiones con información en la que puedes confiar.
            </motion.p>

            <motion.div {...fade(0.24)} className="mt-8 flex flex-wrap gap-3">
              <a href="#contacto" className="group inline-flex items-center gap-2 rounded-full bg-[#2e63df] px-7 py-4 text-base font-bold !text-white no-underline shadow-[0_14px_34px_-8px_rgba(46,99,223,0.75)] transition hover:-translate-y-0.5 hover:bg-[#3a70f0]">
                Agenda una reunión
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </a>
              <a href="#servicios" className="inline-flex items-center rounded-full border border-[#c9d3e6] bg-white px-7 py-4 text-base font-bold !text-[#0b1f4d] no-underline transition hover:border-[#2e63df]">
                Ver qué hacemos
              </a>
            </motion.div>

            <motion.ul {...fade(0.32)} className="mt-8 mb-0 grid list-none gap-2 p-0">
              {pruebas.map((p) => (
                <li key={p} className="flex items-center gap-2 text-[0.95rem] font-semibold text-[#2a303c]">
                  <CheckCircle2 className="size-4 shrink-0 text-[#2e63df]" aria-hidden /> {p}
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="relative px-2 pb-10 pt-6 sm:px-6"
            aria-hidden
          >
            <div className="[perspective:1400px]">
              <div className="[transform:rotateY(-10deg)_rotateX(4deg)]">
                <DashboardScreen />
              </div>
            </div>

            <motion.div {...float(0)} className="absolute -left-2 top-0 hidden w-56 rounded-2xl border border-white/60 bg-white/90 p-3.5 shadow-[0_20px_40px_-12px_rgba(11,31,77,0.35)] backdrop-blur sm:block">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0b1f4d]">
                <span className="inline-flex size-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600"><Database className="size-4" /></span>
                Cierre mensual
              </div>
              <div className="mt-2 flex items-center justify-between text-[0.7rem] text-[#6b7280]">
                Proceso automático <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-bold text-emerald-700">Listo</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#eef1f7]">
                <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 2.2, delay: 0.8 }} className="h-full rounded-full bg-emerald-500" />
              </div>
            </motion.div>

            <motion.div {...float(1.2, 10)} className="absolute -bottom-2 right-0 w-64 rounded-2xl border border-white/10 bg-[#071433] p-3.5 text-white shadow-[0_24px_50px_-12px_rgba(7,20,51,0.6)] sm:-right-4">
              <div className="flex items-center gap-2 text-[0.7rem] font-bold text-[#9fc0ff]">
                <Sparkles className="size-3.5" /> Asistente IA privado
              </div>
              <p className="mt-2 mb-0 text-[0.75rem] leading-snug text-[#e6ecfa]">Según el procedimiento vigente, la renovación se solicita con 30 días de anticipación.</p>
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#2e63df]/25 px-2 py-0.5 text-[0.62rem] font-semibold text-[#b9cdfa]">
                <FileText className="size-3" /> Procedimiento interno · pág. 12
              </span>
            </motion.div>
          </motion.div>
        </div>

        <div className="mt-10 border-t border-[#d6deee] pt-6">
          <p className="m-0 text-center text-xs font-bold uppercase tracking-[0.16em] text-[#6b7280]">Empresas que trabajan con Integradata</p>
          <div className="relative mt-4 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
            <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-14 motion-reduce:animate-none">
              {[...clientes, ...clientes, ...clientes, ...clientes].map((c, k) => (
                <span key={k} aria-hidden={k >= clientes.length} className="whitespace-nowrap text-xl font-extrabold tracking-tight text-[#9aa5b8]">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
