import { config } from '../data/config'

/** Offset (ms) de la zona horaria respecto a UTC en un instante dado. */
function offsetZona(instante: number, zona: string): number {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: zona,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(new Date(instante))
  const v = (t: string) => Number(partes.find((p) => p.type === t)?.value)
  const comoUtc = Date.UTC(v('year'), v('month') - 1, v('day'), v('hour'), v('minute'), v('second'))
  return comoUtc - Math.floor(instante / 1000) * 1000
}

/** Instante (ms UTC) de una hora de pared en la zona configurada. */
function instanteEnZona(anio: number, mes: number, dia: number, hora: number, minuto: number): number {
  const supuesto = Date.UTC(anio, mes - 1, dia, hora, minuto)
  const off = offsetZona(supuesto, config.zonaHoraria)
  return supuesto - off
}

/** Momento exacto en que se abre la casilla de un dia de diciembre. */
export function aperturaDia(dia: number): number {
  return instanteEnZona(config.anio, 12, dia, config.hora, config.minuto)
}

export function estaAbierto(dia: number, ahora: number): boolean {
  return ahora >= aperturaDia(dia)
}

/** Proximo dia aun cerrado (o null si ya estan todos abiertos). */
export function proximoDia(ahora: number): number | null {
  for (let d = 1; d <= 24; d++) if (!estaAbierto(d, ahora)) return d
  return null
}

/** Ultimo dia ya desbloqueado, para marcarlo como "Hoy". */
export function diaDeHoy(ahora: number): number | null {
  let ultimo: number | null = null
  for (let d = 1; d <= 24; d++) if (estaAbierto(d, ahora)) ultimo = d
  return ultimo
}

/**
 * Hora actual. En desarrollo se puede simular otra fecha con
 * ?ahora=2026-12-03T09:00 (hora de Madrid) para probar el calendario.
 */
export function ahoraReal(): number {
  if (import.meta.env.DEV) {
    const p = new URLSearchParams(window.location.search).get('ahora')
    const m = p?.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/)
    if (m) {
      const simulado = instanteEnZona(+m[1], +m[2], +m[3], +m[4], +m[5])
      return simulado + (Date.now() - arranque)
    }
  }
  return Date.now()
}
const arranque = Date.now()

export function formatoCuentaAtras(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000))
  const d = Math.floor(s / 86400)
  const h = Math.floor((s % 86400) / 3600)
  const m = Math.floor((s % 3600) / 60)
  const seg = s % 60
  const dos = (n: number) => String(n).padStart(2, '0')
  return d > 0 ? `${d}d ${dos(h)}h ${dos(m)}m` : `${dos(h)}:${dos(m)}:${dos(seg)}`
}
