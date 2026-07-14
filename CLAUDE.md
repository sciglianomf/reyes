# Tirar Reyes

Web interactiva de un solo dispositivo para armar equipos del Truco argentino repartiendo una baraja española de 40 cartas hasta que salen los Reyes necesarios.

## Commands

- `npm run dev` — Servidor de desarrollo (Vite)
- `npm run build` — Build de producción a `dist/`
- `npm run lint` — Linter
- `npm run test` — Tests unitarios (Vitest)

## Tech Stack

Vite + React 18 + TypeScript (strict) + Tailwind CSS v4 + Framer Motion + Zustand. Sin backend, sin base de datos, sin auth. Deploy a GitHub Pages vía GitHub Actions.

## Architecture

### Directory Structure
- `src/game/` — Lógica pura del juego: tipos, generación de mazo, reglas de reparto, store de Zustand. Sin JSX acá.
- `src/components/` — Componentes de UI. `Card`, `SuitIcon`, `Table`, `PlayerSeat`, `Deck`, `SetupForm`, `TeamResult`, `DealControls`, `seatPosition`.
- `src/hooks/` — `useDealAnimation` orquesta el timing del reparto automático.
- `public/assets/` — 3 imágenes generadas (dorso de carta, textura de mesa, fondo de inicio). No regenerar salvo pedido explícito.

### Data Flow
`SetupForm` → `useGameStore().startGame()` crea el mazo y jugadores → `phase = 'dealing'` → `useDealAnimation` (auto) o `DealControls` (manual) disparan `dealNext()` repetidamente contra el store → cuando `kingsFound === kingsNeeded`, `phase = 'finished'` → `TeamResult` calcula los equipos con `computeTeams()`.

### Key Patterns
- **Lógica de juego 100% pura y separada de la UI.** `src/game/dealLogic.ts` no importa React ni JSX — recibe `GameState`, devuelve `GameState`. Testeada en `dealLogic.test.ts`.
- **Un solo store de Zustand** (`src/game/store.ts`). No fragmentar el estado del juego.
- **Cartas como componentes parametrizados, no imágenes.** Las 40 caras de carta son `<Card card={} faceUp />` (SVG vía `SuitIcon`), nunca archivos de imagen. Solo el dorso es una imagen (`public/assets/card-back.png`).
- **Formación de equipos:** siempre parejas de 2. Cada Rey (en orden de asiento) se empareja con el jugador sin Rey más cercano en sentido horario que todavía no tenga pareja asignada (`computeTeams` en `dealLogic.ts`). Como la cantidad de Reyes siempre es igual a la cantidad de jugadores sin Rey, esto nunca deja equipos desparejos (nunca 3 vs 1) — si un cambio futuro produce un equipo de tamaño distinto a 2, es un bug.

## Code Organization Rules

1. **Un componente por archivo.** Máximo 300 líneas.
2. **Path alias:** usar `@/` para imports desde `src/`.
3. **Lógica de juego sin JSX.** Todo lo que esté en `src/game/` debe ser testeable sin renderizar React.
4. **Animaciones con Framer Motion**, no CSS transitions manuales, para todo lo relacionado al reparto de cartas.
5. **Mobile-first.** La mesa debe verse y funcionar bien desde 375px de ancho.

## Design System

### Colors
- Paño: `#0F5132` (`felt`), `#0A3D26` (`felt-dark`)
- Madera: `#6B3F1D` (`wood`), `#4A2A12` (`wood-dark`)
- Oro/acento: `#D4AF37` (`gold`)
- Rojo carta: `#8B1E2F` (`card-red`)
- Fondo: `#1A1A1A` (`bg`), Superficie carta: `#FFFFFF` (`surface`)
- Texto: `#F5F0E6` (`ink`), `#A89F8C` (`muted`)

Definidos como Tailwind v4 theme tokens en `src/index.css` (`@theme`).

### Typography
- Headings: Playfair Display, 700-800
- Body/UI: Inter, 400-600

### Style
- Border radius: `rounded-lg`/`rounded-xl` en cartas, `rounded-full` en botones y badges
- Sombras sutiles en cartas para sensación física
- Animaciones spring/ease-out, nunca instantáneas

## Environment Variables

Ninguna. Proyecto 100% estático, sin servicios externos en runtime.

## Reglas No Negociables

1. **Sin backend, sin base de datos, sin auth.** Si algo parece necesitar persistencia, es que se salió del alcance del proyecto.
2. **Las 40 caras de carta son componentes SVG parametrizados, nunca imágenes individuales.**
3. **`dealLogic.ts` debe seguir siendo puro y testeado** — es el corazón del proyecto.
4. **`base: '/reyes/'` en `vite.config.ts`** — necesario para que el deploy a GitHub Pages no rompa los assets.
5. **Mobile-first y táctil** — se usa apoyado en una mesa real, tocado por varias personas.
