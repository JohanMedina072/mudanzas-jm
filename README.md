# Landing MUDANZAS JM

## Ejecutar el proyecto

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Editar contenido

- Número y nombre de empresa: `src/config.js`.
- Textos, servicios, distritos, testimonios y preguntas: componentes dentro de `src/components/`.
- Colores, tipografía y responsive: `src/styles.css` (variables al inicio).
- Logo: reemplaza `public/assets/logo-mudanzas-jm.png` conservando el nombre.
- Imagen principal: reemplaza `public/assets/cajas-mudanza.png` conservando el nombre.
- Los testimonios actuales están marcados como referenciales; sustitúyelos por reseñas verificadas.
- Los enlaces legales y redes del footer son placeholders editables.

## Publicar en Vercel

1. Sube esta carpeta a un repositorio de GitHub.
2. En Vercel, elige **Add New > Project** e importa el repositorio.
3. Vercel detectará Vite. Usa `npm run build` y la carpeta de salida `dist`.
4. Pulsa **Deploy**. `vercel.json` ya contiene la reescritura para la SPA.

También puedes instalar Vercel CLI y ejecutar `npx vercel` desde esta carpeta.
