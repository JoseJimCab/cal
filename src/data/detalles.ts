// ============================================================
//  DETALLES DEL CALENDARIO
//  Para añadir un dia nuevo, copia un bloque y cambia el numero
//  de "dia" y los campos que quieras. Todos los campos salvo
//  "dia" y "titulo" son opcionales; se muestran los que pongas.
//
//  - texto:   parrafos separados por una linea en blanco
//  - imagen:  ruta a un archivo dentro de public/detalles/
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
    titulo: 'Un recuerdo',
    imagen: '/detalles/dia-4.svg',
    texto: 'Una de mis fotos favoritas. Tú sales genial; yo, como siempre.',
    pista: 'Hoy hay algo más: mira en el bolsillo de tu abrigo.',
  },
]
