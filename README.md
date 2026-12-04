# Calendario de Adviento

React + Vite, sin dependencias aparte de React. Build de unos 75 KB gzip.

## Probar en local

```bash
npm install
npm run dev
```

Abre http://localhost:5173. Para simular otra fecha (solo en local, hora de Madrid):

```
http://localhost:5173/?ahora=2026-12-04T09:00
```

Para "cerrar" de nuevo las puertas que ya abriste al probar, en la consola del navegador:
`localStorage.clear()`

## Añadir un detalle nuevo

Solo hay que editar `src/data/detalles.ts` y añadir un bloque al array:

```ts
{
  dia: 5,
  titulo: 'Plan sorpresa',
  texto: 'Esta noche no hagas planes.',
  pista: 'Ponte guapa a las 21:00.',
},
```

Campos disponibles: `texto`, `imagen` (archivo en `public/detalles/`), `imagenes` (lista de fotos en carrusel), `spotify`
(enlace de cancion o playlist), `enlace` (`{ url, texto }`), `vale` y `pista`.
Si un dia se desbloquea y no tiene detalle, se muestra "Casi listo".

Textos de la cabecera, hora de apertura y zona horaria: `src/data/config.ts`.

## Subir a GitHub

1. Crea un repositorio vacio en https://github.com/new (privado, sin README).
2. En la carpeta del proyecto:

```bash
git init
git add .
git commit -m "Calendario de adviento"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/calendario-adviento.git
git push -u origin main
```

## Desplegar en Vercel

1. Entra en https://vercel.com con tu cuenta de GitHub.
2. Add New > Project > importa `calendario-adviento`.
3. Vercel detecta Vite solo (build `npm run build`, salida `dist`). Pulsa Deploy.
4. Te da una URL tipo `calendario-adviento.vercel.app`, que puedes renombrar en Settings > Domains.

A partir de ahi, cada `git push` a `main` redepliega automaticamente en ~20 s.
Flujo diario: editas `detalles.ts`, `git commit -am "Dia 5"`, `git push`.

## Limitaciones conocidas

- La hora se toma del movil. Si cambia la fecha del sistema podria abrir puertas antes.
- El contenido de todos los detalles va dentro del JavaScript publicado. Alguien
  con conocimientos podria leerlo inspeccionando el codigo. Si quieres evitarlo,
  sube cada detalle el mismo dia (o la noche antes).
