import { useEffect, useState } from 'react'
import type { Detalle } from '../data/detalles'
import type { Color } from '../data/disposicion'
import { Regalo } from './Regalo'
import { Carrusel } from './Carrusel'

type Props = {
  dia: number
  color: Color
  detalle?: Detalle
  canjeado: boolean
  /** true si aun no se ha abierto nunca: hay que desenvolver el regalo primero */
  envuelto: boolean
  onAbrir: () => void
  onCanjear: () => void
  onCerrar: () => void
}

function embedSpotify(url: string): string | null {
  const m = url.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|playlist|episode)\/([A-Za-z0-9]{22})/)
  return m ? `https://open.spotify.com/embed/${m[1]}/${m[2]}` : null
}

export function Modal({ dia, color, detalle, canjeado, envuelto, onAbrir, onCanjear, onCerrar }: Props) {
  const [abierto, setAbierto] = useState(!envuelto)
  // Se fija al montar: tras abrirlo, App cambia "envuelto" a false y los destellos no deben desaparecer.
  const [recienAbierto] = useState(envuelto)

  const abrir = () => {
    setAbierto(true)
    onAbrir()
  }

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && onCerrar()
    window.addEventListener('keydown', tecla)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', tecla)
      document.body.style.overflow = ''
    }
  }, [onCerrar])

  const spotify = detalle?.spotify ? embedSpotify(detalle.spotify) : null

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={`Detalle del día ${dia}`} onClick={onCerrar}>
      <div className="modal__tarjeta" onClick={(e) => e.stopPropagation()}>
        {abierto && recienAbierto && (
          <div className="destellos" aria-hidden="true">
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ '--a': `${(i * 360) / 14}deg`, '--r': `${90 + (i % 3) * 30}px` } as React.CSSProperties} />
            ))}
          </div>
        )}

        <button className="modal__cerrar" onClick={onCerrar} aria-label="Cerrar">
          <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>

        {!abierto ? (
          <Regalo dia={dia} color={color} onAbrir={abrir} />
        ) : (
        <div className="modal__contenido">
          <p className="modal__dia">{dia} de diciembre</p>
          {detalle ? (
            <>
              <h2 className="modal__titulo">{detalle.titulo}</h2>
              {detalle.imagen && <img className="modal__imagen" src={detalle.imagen} alt="" />}
              {detalle.imagenes && detalle.imagenes.length > 0 && <Carrusel imagenes={detalle.imagenes} />}
              {detalle.vale && (
                <div className={`vale ${canjeado ? 'vale--canjeado' : ''}`}>
                  <span className="vale__tipo">Vale por</span>
                  <span className="vale__texto">{detalle.vale}</span>
                  {canjeado ? (
                    <span className="vale__sello">Canjeado</span>
                  ) : (
                    <button className="boton boton--claro" onClick={onCanjear}>
                      Canjear ahora
                    </button>
                  )}
                </div>
              )}
              {detalle.texto?.split(/\n\s*\n/).map((p, i) => (
                <p key={i} className="modal__texto">
                  {p}
                </p>
              ))}
              {spotify && (
                <iframe
                  className="modal__spotify"
                  src={spotify}
                  height="152"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  title="Canción"
                />
              )}
              {detalle.enlace && (
                <a className="boton" href={detalle.enlace.url} target="_blank" rel="noreferrer">
                  {detalle.enlace.texto}
                </a>
              )}
              {detalle.pista && <p className="modal__pista">{detalle.pista}</p>}
            </>
          ) : (
            <>
              <h2 className="modal__titulo">Aún no</h2>
              <p className="modal__texto">Todavía lo estoy envolviendo. Vuelve en un rato.</p>
            </>
          )}
        </div>
        )}
      </div>
    </div>
  )
}
