// Forma y color de cada casilla en la cuadricula (4 columnas).
// No hace falta tocarlo para añadir detalles.
export type Color = 'rojo' | 'rosa' | 'crema' | 'vino' | 'oro'
export type Casilla = { dia: number; ancho: 1 | 2; alto: 1 | 2; color: Color }

export const disposicion: Casilla[] = [
  { dia: 1, ancho: 2, alto: 1, color: 'rojo' },
  { dia: 7, ancho: 1, alto: 1, color: 'rosa' },
  { dia: 15, ancho: 1, alto: 1, color: 'vino' },
  { dia: 24, ancho: 2, alto: 2, color: 'oro' },
  { dia: 22, ancho: 1, alto: 1, color: 'crema' },
  { dia: 10, ancho: 1, alto: 1, color: 'rojo' },
  { dia: 13, ancho: 1, alto: 2, color: 'rosa' },
  { dia: 4, ancho: 1, alto: 1, color: 'crema' },
  { dia: 9, ancho: 2, alto: 1, color: 'rojo' },
  { dia: 20, ancho: 1, alto: 1, color: 'vino' },
  { dia: 18, ancho: 1, alto: 1, color: 'rosa' },
  { dia: 2, ancho: 1, alto: 1, color: 'crema' },
  { dia: 11, ancho: 2, alto: 1, color: 'rojo' },
  { dia: 3, ancho: 1, alto: 2, color: 'vino' },
  { dia: 5, ancho: 1, alto: 1, color: 'rojo' },
  { dia: 16, ancho: 1, alto: 1, color: 'rosa' },
  { dia: 23, ancho: 1, alto: 1, color: 'crema' },
  { dia: 8, ancho: 1, alto: 1, color: 'crema' },
  { dia: 6, ancho: 2, alto: 1, color: 'rosa' },
  { dia: 12, ancho: 1, alto: 1, color: 'vino' },
  { dia: 14, ancho: 1, alto: 1, color: 'rojo' },
  { dia: 17, ancho: 2, alto: 1, color: 'crema' },
  { dia: 19, ancho: 2, alto: 1, color: 'vino' },
  { dia: 21, ancho: 2, alto: 1, color: 'rosa' },
]
