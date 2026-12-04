import { useRef, useState } from 'react'

export function Carrusel({ imagenes }: { imagenes: string[] }) {
  const pista = useRef<HTMLDivElement>(null)
  const [actual, setActual] = useState(0)

  const alDesplazar = () => {
    const el = pista.current
    if (el) setActual(Math.round(el.scrollLeft / el.clientWidth))
  }
  const ir = (i: number) => {
    const el = pista.current
    if (!el) return
    const destino = (i + imagenes.length) % imagenes.length
    el.scrollTo({ left: destino * el.clientWidth, behavior: 'smooth' })
  }

  return (
    <div className="carrusel">
      <div className="carrusel__pista" ref={pista} onScroll={alDesplazar}>
        {imagenes.map((src, i) => (
          <figure className="carrusel__foto" key={src} style={{ '--fondo': `url(${src})` } as React.CSSProperties}>
            <img src={src} alt={`Foto ${i + 1} de ${imagenes.length}`} loading={i === 0 ? 'eager' : 'lazy'} draggable={false} />
          </figure>
        ))}
      </div>
      {imagenes.length > 1 && (
        <>
          <button className="carrusel__flecha carrusel__flecha--izq" onClick={() => ir(actual - 1)} aria-label="Foto anterior">
            <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button className="carrusel__flecha carrusel__flecha--der" onClick={() => ir(actual + 1)} aria-label="Foto siguiente">
            <svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg>
          </button>
          <div className="carrusel__puntos">
            {imagenes.map((_, i) => (
              <button key={i} className={i === actual ? 'activo' : ''} onClick={() => ir(i)} aria-label={`Ir a la foto ${i + 1}`} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
