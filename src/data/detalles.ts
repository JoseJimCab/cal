// ============================================================
//  DETALLES DEL CALENDARIO
//  Para añadir un dia nuevo, copia un bloque y cambia el numero
//  de "dia" y los campos que quieras. Todos los campos salvo
//  "dia" y "titulo" son opcionales; se muestran los que pongas.
//
//  - texto:   parrafos separados por una linea en blanco
//  - imagen:  ruta a un archivo dentro de public/detalles/
//  - imagenes: varias fotos que se pasan deslizando (carrusel)
//  - spotify: enlace de una cancion/playlist de Spotify
//  - enlace:  boton a cualquier web { url, texto }
//  - vale:    convierte el detalle en un vale canjeable
//  - pista:   frase pequeña al final (p. ej. donde buscar un regalo)
// ============================================================

export type Detalle = {
  dia: number
  titulo: string
  texto?: string
  imagen?: string
  imagenes?: string[]
  spotify?: string
  enlace?: { url: string; texto: string }
  vale?: string
  pista?: string
}

export const detalles: Detalle[] = [
  {
    dia: 1,
    titulo: 'Arrancamos',
    texto: 'Para que tengas un día un poco más animado. Haz algo que te recuerde a Navidad y pon esta canción.',
    // Pega aqui el enlace de la cancion (Spotify > Compartir > Copiar enlace):
    spotify: 'https://open.spotify.com/intl-es/track/1FlxqJmoZWS2q1uRlyZVur?si=4f96d85de4c94a46',
    pista: 'Abre también el día 2, que hay un vale para ti.',
  },
  {
    dia: 2,
    titulo: 'Un vale',
    vale: 'Vale por ir un día a ver las luces de Navidad (puede ser hoy si quieres)',
    texto: 'Válido cualquier día de diciembre. Me enseñas la pantalla y listo.',
  },
  {
    dia: 3,
    titulo: 'Otro vale',
    vale: 'Ver Solo en casa sin que yo me quede dormido',
    texto: 'Válido cualquier día de diciembre. Me enseñas la pantalla, preparas unos churros con chocolate y listo.',
  },
  {
    dia: 4,
    titulo: 'Nuestro safari',
    imagenes: ['/detalles/safari-1.jpg', '/detalles/safari-2.jpg', '/detalles/safari-3.jpg'],
    texto: 'Fotos de safari, habrá que llenar el álbum con un viajecito nuevo en febrero.',
  },
  {
    dia: 5,
    titulo: 'Para completar el plan',
    vale: 'Una merienda de churros con chocolate',
    texto: 'Para rematar el plan del día 2: vemos las luces y luego churros. Válido cualquier día de diciembre.',
  },
  {
    dia: 6,
    titulo: 'Para el coche',
    texto: 'Una playlist para cuando nos vayamos los dos en el coche.',
    spotify: 'https://open.spotify.com/playlist/0pLW8I9DkD50EzJPL3HPTB',
  },
  {
    dia: 7,
    titulo: 'Otro vale',
    vale: 'Una tarde de hacer cookies juntos',
    texto: 'Válido cualquier día de diciembre. Tú pones la música, yo me encargo de no comerme la masa.',
  },
  {
    dia: 8,
    titulo: 'Feliz 8, cariño',
    texto:
      'Ya mañana nos vemos, tengo muchas ganas de estar contigo.\n\nGracias por todo este tiempo que parece ayer y ya son 28 meses, los 28 meses más bonitos de mi vida.',
  },
  {
    dia: 9,
    titulo: 'Por fin hoy',
    vale: 'Un plan chulo hoy',
    texto: 'Ya está reservado en un sitio que nos gusta. Estate lista para las 21:00.',
  },
  {
    dia: 10,
    titulo: 'Otro vale',
    vale: 'Un masaje de espalda',
    texto: 'Válido cualquier día de diciembre. Me enseñas la pantalla y listo.',
  },
]
