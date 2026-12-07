# Upower — app de entrenamiento y nutrición

App personal de Unax (Alex) para entrenar, comer bien y ver su progreso como un juego.
Lema: «entrena · come · avanza». Idioma de la app: español (España).

## Estado actual

- Hechos los pasos 1 y 2 de la hoja de ruta: la app está en Vite + React + TypeScript y es una PWA instalable (ver `README.md` para la organización de carpetas).
- Los datos siguen en `localStorage` con la clave `fitapp` y el mismo formato que el prototipo. Perfil tiene exportar/importar copia (`.json`).
- Se publica en GitHub Pages con `.github/workflows/deploy.yml` al subir a `main`.
- Añadido después: en el modo entreno se pueden añadir y eliminar series; cada entreno de fuerza guarda kg y reps por serie (`det`) y se puede abrir desde el historial.
- Comandos: `npm run dev`, `npm run build` (incluye comprobación de tipos).

## Punto de partida

`prototipo/Upower.html` es el prototipo funcional hecho en Claude (un solo archivo HTML con CSS y JS, datos en `localStorage`).
Es la referencia de diseño y de funcionalidades: hay que conservar su aspecto y todo lo que hace, no reinventarlo.

## Diseño

- Tema oscuro: fondo `#0b0c0d`, tarjetas `#16181a`, acento verde lima `#b6f23a`, naranja `#ff8a3d`, violeta `#a37bff`, amarillo `#ffd24a`.
- Tipografías: Barlow Condensed (títulos y números, el logotipo en 800 cursiva) y Barlow (texto).
- Logo: cuadrado lima con una «U» negra inclinada y tres rayas de velocidad. Logotipo «U» + «POWER» (POWER en lima).
- Pensada para móvil primero; barra de pestañas inferior.

## Funcionalidades del prototipo

1. **Inicio**: progreso semanal (anillo), calorías del día, tiempo entrenado, tarjeta «Tu cuerpo» (nivel y rango), entreno sugerido, carrusel de motivación (ilustraciones + fotos que sube el usuario), accesos rápidos (agua, peso).
2. **Entrenos**:
   - Rutinas de fuerza con modo entreno: cronómetro, series con kg y reps editables, marcar series hechas.
   - Cardio y otros deportes (correr, natación, ciclismo, caminar, senderismo, elíptica, pádel, fútbol, yoga, otro): duración, distancia, pulso, desnivel; calcula ritmo y kcal (MET × peso × horas).
   - Importar actividades `.gpx` exportadas de Strava/Garmin (distancia, tiempo, desnivel, pulso medio, deporte).
   - Historial con borrado.
3. **Cuerpo (gamificación)**: figura de frente y espalda con 13 músculos (pecho, hombros, trapecio, espalda, lumbar, bíceps, tríceps, antebrazos, abdomen, glúteos, cuádriceps, femoral, gemelos) + Resistencia (cardio).
   - XP: 10 por serie al músculo principal, 4 a los secundarios; cardio suma por minuto según deporte.
   - Nivel 0–10, umbral `60 × L^1.8` XP; color por nivel (gris → verdes → lima → amarillo → naranja con brillo en nivel 10).
   - Nivel global = media; rangos: Novato, Aprendiz (1), Atleta (3), Guerrero (5), Titán (7), Leyenda (9).
   - Punto débil, músculo olvidado (≥8 días), ficha por músculo, pantalla «¡Subes de nivel!».
4. **Comida**: anillo de kcal, barras de proteína/carbos/grasas, agua por vasos, 4 comidas (desayuno, comida, merienda, cena), buscador de alimentos con macros por 100 g y gramos.
5. **Progreso**: frecuencia semanal, kcal quemadas, tiempo activo, resumen por deporte, gráfico y registro de peso corporal.
6. **Perfil** (desde el avatar): nombre, objetivos (kcal, macros, entrenos/semana, agua), borrar datos.

## Rutinas de Unax (gimnasio Fitness Park)

**Empuje** — Press inclinado 40 kg · Aperturas 35 · Press militar 40 · Elevaciones laterales · Extensión de tríceps en polea 32,5 · Máquina de tríceps 110 · Dragon flags 3 × 10-12.

**Tirón** — Jalón al pecho agarre medio (polea) 75 · Dorsal unilateral (Hammer) 45 · Remo en T abierto 50 · Apertura reversa 20 · Curl de bíceps 30 · Curl bayesian · Dominadas 3-7 reps (objetivo 2027).

**Pierna atlética** (estilo futbolista, tríseries):
- A1 Sentadilla pesada talones elevados 4×5 · A2 Peso muerto rumano 4×6 · A3 Drop jump 4×4
- B1 Sentadilla búlgara 3×8/pierna (15 kg por mancuerna) · B2 Salto al cajón desde rodilla 3×3/pierna · B3 Zancadas reactivas 3×6/pierna
- C1 Sóleo sentado 3×15

**Core y cardio** — se mantiene como cuarta rutina.

Series y repeticiones de empuje y tirón son provisionales (3 × 10-12, 15 en aislamiento) hasta que Unax confirme.

## Hoja de ruta (en este orden)

1. Montar el proyecto con un stack moderno (propuesta: Vite + React + TypeScript), migrando el prototipo por pantallas sin perder nada.
2. Convertirla en **PWA instalable** (manifest con el logo, service worker, funciona sin conexión).
3. **Cuentas y sincronización** entre dispositivos (propuesta: Supabase), migrando los datos de `localStorage`.
4. Editor de rutinas dentro de la app (crear/editar ejercicios, series, reps, peso, músculos que trabaja).
5. **Strava** (API OAuth, app personal) y **Garmin** (clave de API personal, solo lectura) para importar actividades automáticamente. Necesita backend para guardar y renovar tokens.
6. Fotos motivadoras reales (banco de imágenes libre o fotos propias).
7. Más adelante: publicar en App Store / Google Play (p. ej. con Capacitor).

## Normas

- Explicar las cosas a Unax en español y en lenguaje sencillo: no es programador.
- Antes de cambios grandes, enseñar el plan; probar cada pantalla en tamaño móvil.
- No subir claves ni tokens al repositorio (usar `.env`).
