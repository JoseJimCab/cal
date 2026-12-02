import { useCallback, useEffect, useMemo, useState } from 'react'
import { config } from './data/config'
import { detalles } from './data/detalles'
import { disposicion } from './data/disposicion'
import { almacen } from './lib/almacen'
import { aperturaDia, ahoraReal, diaDeHoy, estaAbierto, formatoCuentaAtras, proximoDia } from './lib/tiempo'
import { Puerta } from './components/Puerta'
import { Modal } from './components/Modal'
import { Instalar } from './components/Instalar'
import { notificar } from './lib/pwa'

const horaTexto = `${config.hora}:${String(config.minuto).padStart(2, '0')}`

export default function App() {
  const [ahora, setAhora] = useState(ahoraReal)
  const [abiertos, setAbiertos] = useState<number[]>(almacen.abiertos)
  const [canjeados, setCanjeados] = useState<number[]>(almacen.canjeados)
  const [seleccionado, setSeleccionado] = useState<number | null>(null)
  const [aviso, setAviso] = useState<string | null>(null)

  useEffect(() => {
    const id = setInterval(() => setAhora(ahoraReal()), 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (!aviso) return
    const id = setTimeout(() => setAviso(null), 2600)
    return () => clearTimeout(id)
  }, [aviso])

  const hoy = diaDeHoy(ahora)
  const proximo = proximoDia(ahora)
  const porDia = useMemo(() => new Map(detalles.map((d) => [d.dia, d])), [])

  // Aviso cuando se abre la siguiente puerta mientras la app sigue abierta o en segundo plano.
  useEffect(() => {
    if (!proximo) return
    const falta = aperturaDia(proximo) - Date.now()
    if (falta <= 0 || falta > 2 ** 31 - 1) return
    const id = setTimeout(() => notificar(`Puerta ${proximo}`, 'Ya está abierta. Tú verás.'), falta)
    return () => clearTimeout(id)
  }, [proximo])

  const pulsar = (dia: number) => {
    if (!estaAbierto(dia, ahora)) {
      const falta = aperturaDia(dia) - ahora
      setAviso(
        falta < 86400000
          ? `Paciencia... se abre en ${formatoCuentaAtras(falta)}`
          : `Esta puerta se abre el ${dia} de diciembre a las ${horaTexto}`,
      )
      return
    }
    setSeleccionado(dia)
  }

  // Se marca como abierta cuando se desenvuelve el regalo, no al pulsar la casilla.
  const abrir = () => {
    if (seleccionado == null || abiertos.includes(seleccionado)) return
    const nuevos = [...abiertos, seleccionado]
    setAbiertos(nuevos)
    almacen.guardarAbiertos(nuevos)
  }

  const cerrar = useCallback(() => setSeleccionado(null), [])

  const canjear = () => {
    if (seleccionado == null || canjeados.includes(seleccionado)) return
    const nuevos = [...canjeados, seleccionado]
    setCanjeados(nuevos)
    almacen.guardarCanjeados(nuevos)
  }

  const casillaSel = disposicion.find((c) => c.dia === seleccionado)

  return (
    <main className="app">
      <header className="cabecera">
        <p className="cabecera__para">Para</p>
        <h1 className="cabecera__nombre">{config.para}</h1>
        <p className="cabecera__dedicatoria">{config.dedicatoria}</p>
        <p className="cabecera__firma">{config.firma}</p>
        <div className="cabecera__estado">
          {proximo ? (
            <>
              <span>{hoy ? 'Próxima sorpresa en' : 'Tu primera sorpresa llega en'}</span>
              <strong>{formatoCuentaAtras(aperturaDia(proximo) - ahora)}</strong>
            </>
          ) : (
            <span>Feliz Navidad. Todas las puertas están abiertas.</span>
          )}
        </div>
      </header>

      <section className="rejilla" aria-label="Calendario">
        {disposicion.map((c) => (
          <Puerta
            key={c.dia}
            casilla={c}
            desbloqueada={estaAbierto(c.dia, ahora)}
            abierta={abiertos.includes(c.dia)}
            esHoy={c.dia === hoy}
            onClick={() => pulsar(c.dia)}
          />
        ))}
      </section>

      <footer className="pie">
        Cada día a las {horaTexto} se abre una puerta nueva · {abiertos.length}/24 abiertas
      </footer>

      {aviso && (
        <div className="aviso" role="status">
          {aviso}
        </div>
      )}

      {seleccionado != null && casillaSel && (
        <Modal
          key={seleccionado}
          dia={seleccionado}
          color={casillaSel.color}
          detalle={porDia.get(seleccionado)}
          canjeado={canjeados.includes(seleccionado)}
          envuelto={!abiertos.includes(seleccionado)}
          onAbrir={abrir}
          onCanjear={canjear}
          onCerrar={cerrar}
        />
      )}

      <Instalar />
    </main>
  )
}
