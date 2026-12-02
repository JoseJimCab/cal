// Guarda en el navegador que casillas ya se han abierto y que vales se han canjeado.
function leer(clave: string): number[] {
  try {
    const v = JSON.parse(localStorage.getItem(clave) ?? '[]')
    return Array.isArray(v) ? v.filter((n) => typeof n === 'number') : []
  } catch {
    return []
  }
}
function escribir(clave: string, valor: number[]) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor))
  } catch {
    /* modo privado: no pasa nada */
  }
}
export const almacen = {
  abiertos: () => leer('adviento:abiertos'),
  guardarAbiertos: (v: number[]) => escribir('adviento:abiertos', v),
  canjeados: () => leer('adviento:canjeados'),
  guardarCanjeados: (v: number[]) => escribir('adviento:canjeados', v),
}
