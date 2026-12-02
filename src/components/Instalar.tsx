import { useEffect, useState } from 'react'
import { esInstalada, pedirPermiso, plataforma, soportaNotificaciones } from '../lib/pwa'

type EventoInstalar = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }

function leerSesion(clave: string) {
  try {
    return sessionStorage.getItem(clave) === '1'
  } catch {
    return false
  }
}
function guardarSesion(clave: string) {
  try {
    sessionStorage.setItem(clave, '1')
  } catch {
    /* sin almacenamiento: no pasa nada */
  }
}

/**
 * Al abrir la web en el navegador: explica como añadirla a la pantalla de inicio.
 * Ya instalada: ofrece activar las notificaciones si aun no se ha decidido.
 */
export function Instalar() {
  const instalada = esInstalada()
  const so = plataforma()
  const [evento, setEvento] = useState<EventoInstalar | null>(null)
  const [visible, setVisible] = useState(() => {
    if (instalada) return soportaNotificaciones() && Notification.permission === 'default'
    return !leerSesion('adviento:instalar-cerrado')
  })

  useEffect(() => {
    const capturar = (e: Event) => {
      e.preventDefault()
      setEvento(e as EventoInstalar)
    }
    window.addEventListener('beforeinstallprompt', capturar)
    return () => window.removeEventListener('beforeinstallprompt', capturar)
  }, [])

  if (!visible) return null

  const cerrar = () => {
    guardarSesion('adviento:instalar-cerrado')
    setVisible(false)
  }

  const instalarDirecto = async () => {
    if (!evento) return
    await evento.prompt()
    setEvento(null)
  }

  const activar = async () => {
    await pedirPermiso()
    setVisible(false)
  }

  return (
    <div className="instalar" role="dialog" aria-modal="true" aria-labelledby="instalar-titulo">
      <div className="instalar__tarjeta">
        {instalada ? (
          <>
            <h2 id="instalar-titulo" className="instalar__titulo">Un último paso</h2>
            <p className="instalar__texto">
              Activa los avisos y te escribo cada mañana cuando se abra una puerta nueva.
            </p>
            <button className="boton" onClick={activar}>Activar avisos</button>
            <button className="instalar__luego" onClick={() => setVisible(false)}>Ahora no</button>
          </>
        ) : (
          <>
            <h2 id="instalar-titulo" className="instalar__titulo">Antes de nada</h2>
            <p className="instalar__texto">
              Añade el calendario a tu pantalla de inicio. Así se abre como una app y te puede avisar cada
              mañana cuando haya puerta nueva.
            </p>

            {so === 'ios' && (
              <ol className="instalar__pasos">
                <li>Ábrelo en <b>Safari</b> (desde otro navegador no funciona).</li>
                <li>Toca el botón <b>Compartir</b>, el cuadrado con la flecha hacia arriba.</li>
                <li>Baja y elige <b>Añadir a pantalla de inicio</b>.</li>
                <li>Ábrelo desde el icono nuevo y acepta los avisos.</li>
              </ol>
            )}

            {so === 'android' &&
              (evento ? (
                <button className="boton" onClick={instalarDirecto}>Añadir a la pantalla de inicio</button>
              ) : (
                <ol className="instalar__pasos">
                  <li>Ábrelo en <b>Chrome</b>.</li>
                  <li>Toca el menú <b>⋮</b> de arriba a la derecha.</li>
                  <li>Elige <b>Añadir a pantalla de inicio</b> o <b>Instalar aplicación</b>.</li>
                  <li>Ábrelo desde el icono nuevo y acepta los avisos.</li>
                </ol>
              ))}

            {so === 'otra' &&
              (evento ? (
                <button className="boton" onClick={instalarDirecto}>Instalar</button>
              ) : (
                <p className="instalar__texto">
                  Mejor desde el móvil: ábrelo ahí y te explico cómo hacerlo.
                </p>
              ))}

            <button className="instalar__luego" onClick={cerrar}>Ahora no</button>
          </>
        )}
      </div>
    </div>
  )
}
