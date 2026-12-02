// Utilidades de PWA: registro del service worker, deteccion de instalacion y notificaciones.

export function registrarSW() {
  if ('serviceWorker' in navigator && import.meta.env.PROD) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {})
    })
  }
}

/** true si la app se esta ejecutando desde la pantalla de inicio. */
export function esInstalada(): boolean {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  )
}

export type Plataforma = 'ios' | 'android' | 'otra'

export function plataforma(): Plataforma {
  const ua = navigator.userAgent
  const ipadModerno = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1
  if (/iPhone|iPad|iPod/.test(ua) || ipadModerno) return 'ios'
  if (/Android/.test(ua)) return 'android'
  return 'otra'
}

export function soportaNotificaciones(): boolean {
  return 'Notification' in window && 'serviceWorker' in navigator
}

export async function pedirPermiso(): Promise<NotificationPermission> {
  if (!soportaNotificaciones()) return 'denied'
  return Notification.requestPermission()
}

export async function notificar(titulo: string, texto: string) {
  if (!soportaNotificaciones() || Notification.permission !== 'granted') return
  const reg = await navigator.serviceWorker.getRegistration()
  if (reg) reg.showNotification(titulo, { body: texto, icon: '/favicon.svg', tag: 'adviento' })
  else new Notification(titulo, { body: texto, icon: '/favicon.svg' })
}
