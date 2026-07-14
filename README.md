# Tirar Reyes 👑

Web interactiva para armar las parejas del Truco repartiendo una baraja española de 40 cartas hasta que salen los Reyes. Pensada para jugarse en **un solo dispositivo compartido** (tablet o celu en el centro de la mesa) — sin cuentas, sin backend, sin instalación.

🔗 **[Jugar](https://sciglianomf.github.io/reyes/)**

## Cómo se juega

1. Elegí 4 u 6 jugadores e ingresá los nombres en el orden en que están sentados.
2. La app reparte cartas boca arriba en sentido horario, una por una.
3. Cuando un jugador recibe un Rey, queda marcado y deja de recibir cartas.
4. El reparto sigue hasta que salen todos los Reyes necesarios (2 para 4 jugadores, 3 para 6).
5. Los jugadores sin Rey se unen al equipo del próximo Rey en sentido horario — así quedan formadas las parejas/equipos.

## Desarrollo

```bash
npm install
npm run dev       # http://localhost:5173
npm run test      # tests de la lógica de reparto
npm run build     # build de producción a dist/
```

## Stack

Vite + React + TypeScript + Tailwind CSS v4 + Framer Motion + Zustand. Deploy automático a GitHub Pages con cada push a `main` ([.github/workflows/deploy.yml](.github/workflows/deploy.yml)).
