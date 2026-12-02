import { useRef, useState } from 'react'
import type { Color } from '../data/disposicion'
import { Lazo } from './Lazo'

/** Toques necesarios para abrir el regalo. */
export const TOQUES = 10

const frases = [
  'Toca el regalo para abrirlo',
  'Eso es, sigue',
  'Algo se mueve ahí dentro',
  'No pares',
  'Ya casi...',
  'Un poco más',
  'Se está soltando el lazo',
  'Ahí, ahí',
  'Uno más y es tuyo',
  'Último toque',
]

type Props = {
  dia: number
  color: Color
  onAbrir: () => void
}

export function Regalo({ dia, color, onAbrir }: Props) {
  const [toques, setToques] = useState(0)
  const [abriendo, setAbriendo] = useState(false)
  const caja = useRef<HTMLButtonElement>(null)

  const tocar = () => {
    if (abriendo) return
    const n = toques + 1
    setToques(n)
    navigator.vibrate?.(n >= TOQUES ? [30, 40, 60] : 12)

    if (n >= TOQUES) {
      setAbriendo(true)
      // Con un temporizador y no con el fin de la animacion: si el movil
      // no anima, el contenido aparece igualmente.
      setTimeout(onAbrir, 650)
      return
    }

    // Sacudida, cada vez un poco mas fuerte.
    const giro = 4 + n * 1.2
    caja.current?.animate(
      [
        { transform: 'rotate(0deg) scale(1)' },
        { transform: `rotate(${-giro}deg) scale(1.06)` },
        { transform: `rotate(${giro}deg) scale(1.03)` },
        { transform: `rotate(${-giro / 2}deg) scale(1.01)` },
        { transform: 'rotate(0deg) scale(1)' },
      ],
      { duration: 320, easing: 'ease-out' },
    )
  }

  const restantes = TOQUES - toques

  return (
    <div className={`regalo regalo--${color} ${abriendo ? 'regalo--abriendo' : ''}`}>
      <p className="modal__dia">{dia} de diciembre</p>

      <button
        ref={caja}
        className="regalo__caja"
        onClick={tocar}
        aria-label={`Abrir el regalo del día ${dia}. Faltan ${restantes} toques`}
      >
        <span className="regalo__tapa">
          <Lazo className="regalo__lazo" />
        </span>
        <span className="regalo__cuerpo">
          <span className="regalo__numero">{dia}</span>
        </span>
      </button>

      <p className="regalo__frase" aria-live="polite">
        {abriendo ? '¡Sorpresa!' : frases[Math.min(toques, frases.length - 1)]}
      </p>
      <div className="regalo__progreso" aria-hidden="true">
        {Array.from({ length: TOQUES }, (_, i) => (
          <i key={i} className={i < toques ? 'lleno' : ''} />
        ))}
      </div>
    </div>
  )
}
