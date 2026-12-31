// Eski çevrimdışı kopyayı kaldırıp açık sekmeleri taşınma sayfasına geçirir.
addEventListener('install', () => skipWaiting())
addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('kitaplarim')) await caches.delete(k)
  await registration.unregister()
  for (const c of await clients.matchAll({ type: 'window' })) if (new URL(c.url).pathname.startsWith('/kitaplarim/')) c.navigate('/kitaplarim/').catch(() => {})
})()))
