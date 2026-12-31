// Eski uygulamanın çevrimdışı kopyasını kaldırır. Kitap ve notlara dokunmaz.
const yeni = 'https://fmediastudio.github.io/kitaplarim/'
const git = () => location.replace(yeni)
navigator.serviceWorker?.getRegistrations().then(l => l.filter(r => r.scope.endsWith('/kitaplarim/')).forEach(r => r.unregister())).catch(() => {})
const r = indexedDB.open('kitaplarim')
r.onupgradeneeded = () => r.transaction.abort() // hiç kullanılmamış: boş veritabanı oluşturma
r.onerror = git
r.onsuccess = () => {
  if (!r.result.objectStoreNames.contains('books')) return git()
  const q = r.result.transaction('books').objectStore('books').getAll()
  q.onerror = git
  q.onsuccess = () => {
    const kitaplar = q.result.filter(b => !b.deleted)
    if (!kitaplar.length) return git()
    document.getElementById('bilgi').textContent = 'Uygulama yeni adresinde. Bu cihazda eski adrese eklediğin kitaplar aşağıda; yeni adreste onları yeniden eklemen gerekiyor.'
    for (const b of kitaplar) { const li = document.createElement('li'); li.textContent = b.title; document.getElementById('liste').append(li) }
  }
}
