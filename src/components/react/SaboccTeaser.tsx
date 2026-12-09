// Tarjeta del producto SABOCC para la portada, con la pantalla real recreada.
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { BoletinScreen } from "./sabocc/Screens";

export default function SaboccTeaser() {
  return (
    <motion.a
      href="/sabocc/"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group mt-7 grid gap-8 overflow-hidden rounded-[30px] border border-[#cfdaf3] bg-gradient-to-br from-[#eaf0ff] to-[#f7f7f7] p-8 !text-ink no-underline sm:p-12 lg:grid-cols-[1fr_1.15fr] lg:items-center"
    >
      <div>
        <span className="inline-flex items-center rounded-full border border-[#cfdaf3] bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-brand">
          Producto · Software como servicio
        </span>
        <h3 className="!mt-5 text-[clamp(1.7rem,3.2vw,2.6rem)] font-extrabold leading-tight text-[#0b1f4d]">
          SABOCC: control de calidad sin papel
        </h3>
        <p className="mt-4 mb-0 max-w-[26.7em] text-muted">
          Boletines con validación automática, aprobación de jefatura, trazabilidad por lote y dashboard. En producción en un laboratorio nutracéutico chileno.
        </p>
        <span className="mt-7 inline-flex items-center gap-2 font-bold text-brand">
          Conocer SABOCC
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1.5" aria-hidden />
        </span>
      </div>
      <div className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-0.5deg]">
        <BoletinScreen />
      </div>
    </motion.a>
  );
}
