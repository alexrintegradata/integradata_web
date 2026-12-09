// Demo ilustrativa de chat con fuentes citadas: pregunta, "pensando", respuesta que se escribe sola
// y fuentes que aparecen. Basado en los "AI chat" / "Typewriter" de 21st.dev. Contenido de ejemplo.
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FileText, Lock, Sparkles } from "lucide-react";

const QUESTION = "¿Qué plazo tiene la renovación de un permiso según el procedimiento vigente?";
const ANSWER =
  "Según el procedimiento vigente, la renovación se solicita con al menos 30 días de anticipación, adjuntando el formulario firmado por la jefatura directa.";
const SOURCES = ["Procedimiento interno v3.pdf · pág. 12", "Circular de actualización.docx · pág. 2"];

type Stage = "ask" | "think" | "write" | "done";

export default function ChatDemo() {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState<Stage>(reduce ? "done" : "ask");
  const [chars, setChars] = useState(reduce ? ANSWER.length : 0);

  useEffect(() => {
    if (reduce) return;
    let t: number;
    if (stage === "ask") t = window.setTimeout(() => setStage("think"), 900);
    else if (stage === "think") t = window.setTimeout(() => setStage("write"), 1300);
    else if (stage === "write") {
      if (chars < ANSWER.length) t = window.setTimeout(() => setChars((c) => Math.min(ANSWER.length, c + 2)), 22);
      else t = window.setTimeout(() => setStage("done"), 200);
    } else {
      t = window.setTimeout(() => {
        setChars(0);
        setStage("ask");
      }, 6500);
    }
    return () => window.clearTimeout(t);
  }, [stage, chars, reduce]);

  const showAnswer = stage === "write" || stage === "done";

  return (
    <div className="relative w-full overflow-hidden rounded-[24px] border border-white/15 bg-[#0b1838]/80 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] backdrop-blur">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[0.68rem] font-bold text-emerald-300">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-300 opacity-75" />
            <span className="relative inline-flex size-1.5 rounded-full bg-emerald-300" />
          </span>
          Modelo local · sin Internet
        </span>
      </div>

      <div className="flex min-h-[300px] flex-col gap-4 p-4 sm:p-5" aria-live="polite">
        <motion.div
          key={`q-${stage === "ask"}`}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-[#2e63df] px-4 py-3 text-sm text-white"
        >
          {QUESTION}
        </motion.div>

        <AnimatePresence mode="wait">
          {stage === "think" && (
            <motion.div
              key="think"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-xs font-semibold text-[#9fb3dd]"
            >
              <Sparkles className="size-3.5 text-[#7aa7ff]" aria-hidden />
              Buscando en la biblioteca de documentos
              <span className="flex gap-1" aria-hidden>
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="size-1 rounded-full bg-[#7aa7ff]"
                    animate={{ opacity: [0.2, 1, 0.2] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </span>
            </motion.div>
          )}
          {showAnswer && (
            <motion.div key="answer" initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="max-w-[92%]">
              <div className="rounded-2xl rounded-bl-md border border-white/10 bg-white/5 px-4 py-3 text-sm leading-relaxed text-[#e6ecfa]">
                {ANSWER.slice(0, chars)}
                {stage === "write" && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-[#7aa7ff]" />}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {stage === "done" &&
                  SOURCES.map((s, i) => (
                    <motion.span
                      key={s}
                      initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.15 }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#7aa7ff]/30 bg-[#2e63df]/15 px-2.5 py-1 text-[0.7rem] font-semibold text-[#b9cdfa]"
                    >
                      <FileText className="size-3" aria-hidden /> {s}
                    </motion.span>
                  ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-2 border-t border-white/10 px-4 py-3 text-[0.7rem] text-[#8ea2cc]">
        <Lock className="size-3" aria-hidden /> Ejemplo ilustrativo. Documentos y respuestas quedan dentro de tu red.
      </div>
    </div>
  );
}
