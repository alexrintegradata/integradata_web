# integradata_web

## Web Impact Agent

Se creo un agente especialista en web premium estilo Apple en:

- `agents/web-impact-apple/AGENT_SPEC.md`
- `agents/web-impact-apple/SKILLS_PROTOCOL.md`
- `agents/web-impact-apple/skills/skills.manifest.json`
- `agents/web-impact-apple/templates/skill-brief.template.md`
- `agents/web-impact-apple/skills/skills.manifest.json` (incluye todos los skills instalados)

## Ejecutar local

1. `pnpm install`
2. `pnpm dev`
3. Abrir `http://localhost:5173`

## Estructura Astro

- `src/layouts/BaseLayout.astro`
- `src/pages/index.astro`
- `src/styles/global.css`
- `public/logo.png`
- `public/dash-web-central.webp`
- `public/orbit-excel.svg`

## Como agregar nuevos skills

1. Completa `agents/web-impact-apple/templates/skill-brief.template.md`.
2. Registra el skill en `agents/web-impact-apple/skills/skills.manifest.json`.
3. Respeta las reglas de `AGENT_SPEC.md` y `SKILLS_PROTOCOL.md`.
4. Define prioridad para resolver conflictos entre skills.

## Template web

`https://html.rometheme.net/bitelo/index.html`

## React y componentes 21st.dev

La portada usa islas de React dentro de Astro (`@astrojs/react`) con Tailwind v4 y `motion`.

- `src/components/ui/`: piezas base adaptadas de 21st.dev (`number-ticker`, `spotlight-card`). Se copian y ajustan a mano, igual que con shadcn.
- `src/components/react/`: secciones de la portada (métricas, servicios, proceso, nosotros, FAQ).
- `src/data/home.ts`: textos de esas secciones. El FAQ del JSON-LD sale de aquí.
- `src/styles/tailwind.css`: Tailwind sin preflight, para no pisar `global.css`. Como `global.css` va sin capa, sus reglas por etiqueta (por ejemplo `h3 { margin: 0 }`) ganan a las utilidades; en esos casos se usa `!` (por ejemplo `!mb-2`).
- Alias `@/` apunta a `src/`.

Para sumar un componente de 21st.dev: copiar su código a `src/components/ui/`, cambiar `framer-motion` por `motion/react`, ajustar colores a `brand` y usarlo con `client:visible` si necesita interacción.
