# Upower

App personal de entrenamiento y nutrición. «entrena · come · avanza».

Se instala en el móvil como una app (PWA) y funciona sin conexión. Los datos se guardan en el propio dispositivo.

## Para trabajar en ella

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

## Cómo está organizada

- `prototipo/Upower.html` — el prototipo original. Es la referencia de diseño; no se toca.
- `src/data.ts` — rutinas, alimentos, deportes, músculos y dibujos de la figura.
- `src/logic.ts` — los cálculos (XP y niveles, kcal, macros, ritmos).
- `src/store.ts` — los datos del usuario y cómo se guardan.
- `src/views/` — una pantalla por archivo (Inicio, Entrenos, Cuerpo, Comida, Progreso, Perfil).
- `src/sheets/Sheets.tsx` — las ventanas que suben desde abajo (modo entreno, añadir comida, cardio…).
- `public/` — iconos de la app.
- `.github/workflows/deploy.yml` — publica la app en GitHub Pages al subir cambios a `main`.
