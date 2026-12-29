// Shows the notices that arrive while the site is closed, and opens the right page when one is pressed.
// It keeps nothing, and it does not stand between the site and the internet.
addEventListener('install', () => skipWaiting())
addEventListener('activate', (event) => event.waitUntil(clients.claim()))

const pageOf = (address) => new URL(address, registration.scope).href

addEventListener('push', (event) => {
  let note
  try {
    note = event.data.json()
  } catch {
    note = { title: 'Shadow Gaming', body: 'هناك جديد. افتح الموقع.', url: 'app.html' }
  }
  const { title, body, tag, at, urgent, url } = note
  const options = { body, tag, renotify: Boolean(tag), timestamp: at, icon: 'icon-192.png', badge: 'badge-96.png', lang: 'ar', dir: 'rtl', requireInteraction: Boolean(urgent), vibrate: urgent ? [220, 100, 220, 100, 220] : [140], data: { url } }
  event.waitUntil(registration.showNotification(title, options))
})

addEventListener('notificationclick', (event) => {
  event.notification.close()
  const wanted = pageOf(event.notification.data?.url ?? 'app.html')
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (windows) => {
      const same = windows.find(({ url }) => url.split('#')[0] === wanted.split('#')[0])
      if (!same) return clients.openWindow(wanted)
      const open = await same.focus()
      if (open.url !== wanted) await open.navigate(wanted).catch(() => {})
    }),
  )
})
