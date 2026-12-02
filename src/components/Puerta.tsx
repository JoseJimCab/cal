import type { Casilla } from '../data/disposicion'
import { Lazo } from './Lazo'

type Props = {
  casilla: Casilla
  desbloqueada: boolean
  abierta: boolean
  esHoy: boolean
  onClick: () => void
}

export function Puerta({ casilla, desbloqueada, abierta, esHoy, onClick }: Props) {
  const { dia, ancho, alto, color } = casilla
  const clases = [
    'puerta',
    `puerta--${color}`,
    desbloqueada ? 'puerta--disponible' : 'puerta--bloqueada',
    abierta && 'puerta--abierta',
    esHoy && !abierta && 'puerta--hoy',
  ]
    .filter(Boolean)
    .join(' ')

  const estado = !desbloqueada ? 'bloqueada' : abierta ? 'abierta' : 'sin abrir'

  return (
    <button
      className={clases}
      style={{
        gridColumn: `span ${ancho}`,
        gridRow: `span ${alto}`,
        animationDelay: `${(dia % 12) * 40}ms`,
      }}
      onClick={onClick}
      aria-label={`Día ${dia}, ${estado}`}
    >
      {color === 'oro' && (
        <>
          <span className="puerta__etiqueta">El gran día</span>
          <Lazo className="puerta__lazo" />
          <span className="puerta__brillo" />
        </>
      )}
      {esHoy && !abierta && <span className="puerta__hoy">Hoy</span>}
      {desbloqueada && !abierta && !esHoy && <span className="puerta__pendiente" aria-hidden="true" />}
      {abierta && (
        <svg className="puerta__corazon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.8 4.5c2.2 0 3.7 1.3 5.2 3 1.5-1.7 3-3 5.2-3 3.8 0 5.9 3.9 4.4 7.3C19.5 16.4 12 21 12 21z" />
        </svg>
      )}
      {!desbloqueada && (
        <svg className="puerta__candado" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V7a3 3 0 0 0-6 0z" />
        </svg>
      )}
      <span className="puerta__numero">{dia}</span>
    </button>
  )
}
