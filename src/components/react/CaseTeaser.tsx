// Tarjeta de caso destacado para la portada, con haz de luz en el borde (21st.dev "Border Beam").
import { motion } from "motion/react";
import { ArrowRight, Lock, ShieldCheck, Zap } from "lucide-react";

export default function CaseTeaser() {
  return (
    <motion.a
      href="/ia-local/"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group relative mt-7 block overflow-hidden rounded-[30px] p-[1.5px] !text-white no-underline"
    >
      <div
        aria-hidden
        className="absolute inset-[-150%] animate-[spin_8s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,#00c0f0_40deg,#2e63df_90deg,transparent_140deg)] motion-reduce:animate-none"
      />
      <div className="relative grid gap-8 overflow-hidden rounded-[29px] bg-[#071433] p-8 sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div aria-hidden className="absolute -left-20 -top-32 h-80 w-[36rem] rounded-full bg-[#2e63df]/40 blur-3xl" />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#9fc0ff]">
            Caso destacado · IA generativa local
          </span>
          <h3 className="!mt-5 text-[clamp(1.7rem,3.2vw,2.6rem)] font-extrabold leading-tight">
            IA generativa on-premise para una organización con información reservada
          </h3>
          <p className="mt-4 mb-0 max-w-[26.7em] text-[#b9c8ea]">
            Estudio empírico de punta a punta: stack open source, pruebas de carga en GPU, capacitación y dimensionamiento del servidor.
          </p>
          <span className="mt-7 inline-flex items-center gap-2 font-bold text-white">
            Ver el caso
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1.5" aria-hidden />
          </span>
        </div>
        <ul className="relative m-0 grid list-none gap-3 p-0">
          {[
            [ShieldCheck, "0 errores", "en 460 solicitudes de la prueba de carga"],
            [Zap, "~300 ms", "al primer token con 32 usuarios a la vez"],
            [Lock, "Sin Internet", "modelo, documentos y chat dentro de la red"]
          ].map(([Icon, big, small]) => {
            const I = Icon as typeof ShieldCheck;
            return (
              <li key={big as string} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#2e63df]/25 text-[#9fc0ff]">
                  <I className="size-5" aria-hidden />
                </span>
                <span>
                  <strong className="block text-lg font-extrabold">{big as string}</strong>
                  <span className="text-sm text-[#b9c8ea]">{small as string}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.a>
  );
}
