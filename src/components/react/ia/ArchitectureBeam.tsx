// Arquitectura de la IA local con haces animados (21st.dev "Animated Beam").
import { forwardRef, useRef, type ReactNode } from "react";
import { BrainCircuit, Database, FileText, FileType, Presentation, MessageSquareText, Mic, WifiOff } from "lucide-react";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { cn } from "@/lib/utils";

const Node = forwardRef<HTMLDivElement, { children: ReactNode; label: string; big?: boolean; className?: string }>(
  ({ children, label, big, className }, ref) => (
    <div className="flex flex-col items-center gap-2 text-center">
      <div
        ref={ref}
        className={cn(
          "z-10 flex items-center justify-center rounded-2xl border border-white/15 bg-[#13285e] text-white shadow-[0_0_30px_-6px_rgba(46,99,223,0.7)]",
          big ? "size-16 sm:size-20" : "size-11 sm:size-14",
          className
        )}
      >
        {children}
      </div>
      <span className="max-w-[9rem] text-[0.7rem] font-semibold leading-tight text-[#b9c8ea] sm:text-xs">{label}</span>
    </div>
  )
);
Node.displayName = "Node";

export default function ArchitectureBeam() {
  const container = useRef<HTMLDivElement>(null);
  const pdf = useRef<HTMLDivElement>(null);
  const doc = useRef<HTMLDivElement>(null);
  const ppt = useRef<HTMLDivElement>(null);
  const rag = useRef<HTMLDivElement>(null);
  const llm = useRef<HTMLDivElement>(null);
  const chat = useRef<HTMLDivElement>(null);
  const voice = useRef<HTMLDivElement>(null);
  const ic = "size-5 sm:size-6";

  return (
    <div className="relative rounded-[28px] border border-dashed border-[#7aa7ff]/40 bg-[#0d1d47]/60 px-3 pb-8 pt-14 sm:px-10">
      <div className="absolute left-1/2 top-4 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-[#0b1838] px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[#9fc0ff] sm:text-xs">
        <WifiOff className="size-3.5" aria-hidden /> Tu red interna · sin Internet
      </div>
      <div ref={container} className="relative grid grid-cols-4 items-center gap-2 py-4 sm:gap-6">
        <div className="flex flex-col gap-5 sm:gap-7">
          <Node ref={pdf} label="PDF"><FileType className={ic} aria-hidden /></Node>
          <Node ref={doc} label="Word"><FileText className={ic} aria-hidden /></Node>
          <Node ref={ppt} label="PowerPoint"><Presentation className={ic} aria-hidden /></Node>
        </div>
        <Node ref={rag} big label="RAG · base vectorial local">
          <Database className="size-7 sm:size-8" aria-hidden />
        </Node>
        <Node ref={llm} big label="Modelo open source en GPU propias" className="bg-[#2e63df]">
          <BrainCircuit className="size-7 sm:size-8" aria-hidden />
        </Node>
        <div className="flex flex-col gap-8 sm:gap-12">
          <Node ref={chat} label="Chat con fuentes"><MessageSquareText className={ic} aria-hidden /></Node>
          <Node ref={voice} label="Voz a texto y texto a voz"><Mic className={ic} aria-hidden /></Node>
        </div>

        <AnimatedBeam containerRef={container} fromRef={pdf} toRef={rag} curvature={30} />
        <AnimatedBeam containerRef={container} fromRef={doc} toRef={rag} delay={0.4} />
        <AnimatedBeam containerRef={container} fromRef={ppt} toRef={rag} curvature={-30} delay={0.8} />
        <AnimatedBeam containerRef={container} fromRef={rag} toRef={llm} duration={2.4} delay={0.2} />
        <AnimatedBeam containerRef={container} fromRef={llm} toRef={chat} curvature={20} delay={0.6} />
        <AnimatedBeam containerRef={container} fromRef={llm} toRef={voice} curvature={-20} delay={1} />
      </div>
    </div>
  );
}
