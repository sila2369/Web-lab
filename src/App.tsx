import { useEffect, useState } from 'react'
import type { Category, Project, SortField, SortOrder } from './types/project'
import { fetchProjects } from './services/projectService'
import { applyFilters } from './utils/projectHelpers'
import Alert from './components/Alert'
import Button from './components/Button'
import Card from './components/Card'
import Input from './components/Input'
import UIKit from './pages/UIKit'

const CATEGORY_LABELS: Record<Category | 'all', string> = {
  all: 'Tümü',
  frontend: 'Frontend',
  fullstack: 'Fullstack',
  backend: 'Backend',
}

function App() {
  const [view, setView] = useState<'portfolio' | 'uikit'>(() => (window.location.hash === '#uikit' ? 'uikit' : 'portfolio'))
  const [showWelcome, setShowWelcome] = useState(true)

  const [projects, setProjects] = useState<Project[]>([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<Category | 'all'>('all')
  const [sortField, setSortField] = useState<SortField>('year')
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const onHashChange = () => {
      setView(window.location.hash === '#uikit' ? 'uikit' : 'portfolio')
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    async function load() {
      try {
        setLoading(true)
        setError(null)
        const data = await fetchProjects()
        setProjects(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Bilinmeyen hata')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const filtered = applyFilters(projects, search, category, sortField, sortOrder)
  const categories: (Category | 'all')[] = ['all', 'frontend', 'fullstack', 'backend']

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 bg-blue-800 text-white p-2 z-50"
      >
        Ana içeriğe atla
      </a>

      <button
        type="button"
        onClick={() => document.documentElement.classList.toggle('dark')}
        className="fixed top-4 right-4 z-50 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 p-2 rounded-full shadow-lg hover:scale-110 transition-transform"
        aria-label="Tema değiştir"
      >
        <span className="dark:hidden">&#9790;</span>
        <span className="hidden dark:inline">&#9728;</span>
      </button>

      <header className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row justify-between items-center gap-3">
          <h1 className="text-xl font-bold text-blue-800 dark:text-blue-300">Sıla Eraslan</h1>
          <nav aria-label="Ana navigasyon" className="w-full sm:w-auto">
            <ul className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <li>
                <a
                  href="#hakkimda"
                  className="block text-center sm:text-left px-3 py-2 rounded-lg hover:bg-blue-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:hover:bg-blue-600"
                >
                  Hakkımda
                </a>
              </li>
              <li>
                <a
                  href="#projeler"
                  className="block text-center sm:text-left px-3 py-2 rounded-lg hover:bg-blue-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:hover:bg-blue-600"
                >
                  Projeler
                </a>
              </li>
              <li>
                <a
                  href="#iletisim"
                  className="block text-center sm:text-left px-3 py-2 rounded-lg hover:bg-blue-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:hover:bg-blue-600"
                >
                  İletişim
                </a>
              </li>
              <li>
                <a
                  href="#uikit"
                  className="block text-center sm:text-left px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  UI Kit
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {view === 'uikit' ? (
        <main id="main-content">
          <UIKit />
        </main>
      ) : (
        <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
          <main id="main-content" className="max-w-6xl mx-auto">
            <section id="hakkimda" className="px-4 py-10 sm:py-14 space-y-6">
              <div className="space-y-2">
                <p className="text-sm text-gray-500 dark:text-gray-400">Kişisel Portföy</p>
                <h2 className="text-3xl sm:text-4xl font-bold">Sıla Eraslan</h2>
                <p className="text-gray-600 dark:text-gray-400 max-w-3xl">
                  Ben Sıla Eraslan, Fırat Üniversitesi Yazılım Mühendisliği öğrencisiyim. Özellikle bulut bilişim ve
                  veri alanındaki teknolojilerle çalışmaktan keyif alıyorum ve bu alanlarda kendimi geliştirmeyi
                  hedefliyorum.
                </p>
              </div>

              {showWelcome && (
                <Alert
                  variant="info"
                  title="Hoş geldiniz"
                  dismissible
                  onDismiss={() => {
                    setShowWelcome(false)
                  }}
                >
                  Bu sayfa Tailwind CSS ile yeniden stillendi. Sağ üstten tema değiştirebilirsin.
                </Alert>
              )}

              <div className="flex flex-col sm:flex-row gap-8 items-start">
                <figure className="w-40 shrink-0">
                  <img
                    src="/profil.jpg"
                    alt="Sıla Eraslan'ın vesikalık fotografı"
                    className="aspect-square w-full rounded-full object-cover border border-gray-200 dark:border-gray-800"
                  />
                  <figcaption className="mt-3 text-center text-sm text-gray-500 dark:text-gray-400">
                    Sıla Eraslan
                  </figcaption>
                </figure>

                <div className="flex-1 space-y-4">
                  <h3 className="text-xl font-semibold">İlgi Alanlarım ve Teknolojiler</h3>
                  <ul className="flex flex-wrap gap-2" role="list" aria-label="Beceri etiketleri">
                    {['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Bulut bilişim', 'Veri odaklı teknolojiler'].map(
                      (t) => (
                        <li
                          key={t}
                          className="px-3 py-1 rounded-full text-sm bg-blue-800 text-white dark:bg-blue-600"
                        >
                          {t}
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              </div>
            </section>

            <section id="projeler" className="px-4 py-10 sm:py-14 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-center text-blue-800 dark:text-blue-300">
                Projelerim
              </h2>

              {error && (
                <Alert variant="error" title="Hata">
                  {error}
                </Alert>
              )}

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="flex-1">
                  <Input
                    id="search"
                    placeholder="Proje ara..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <div className="flex gap-2 flex-wrap">
                  {categories.map((cat) => (
                    <Button
                      key={cat}
                      variant={category === cat ? 'primary' : 'ghost'}
                      size="sm"
                      onClick={() => setCategory(cat)}
                    >
                      {CATEGORY_LABELS[cat]}
                    </Button>
                  ))}
                </div>
                <div className="flex gap-2 items-center">
                  <select
                    value={sortField}
                    onChange={(e) => setSortField(e.target.value as SortField)}
                    className="border rounded-lg px-3 py-2 dark:bg-gray-800 dark:text-white dark:border-gray-700 bg-white text-gray-900"
                  >
                    <option value="year">Yıl</option>
                    <option value="title">Başlık</option>
                  </select>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSortOrder((o) => (o === 'asc' ? 'desc' : 'asc'))}
                  >
                    {sortOrder === 'asc' ? 'A-Z' : 'Z-A'}
                  </Button>
                </div>
              </div>

              {loading && (
                <p className="text-center text-gray-500 dark:text-gray-400">Yükleniyor...</p>
              )}

              {!loading && filtered.length === 0 && (
                <p className="text-center text-gray-500 dark:text-gray-400">Eşleşen proje bulunamadı.</p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((project) => (
                  <Card
                    key={project.id}
                    variant="elevated"
                    title={project.title}
                    image={project.image}
                    imageAlt={`${project.title} ekran görüntüsü`}
                  >
                    <p className="text-sm mb-3">{project.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs px-2 py-0.5 rounded-full"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                      {project.year} · {project.category}
                    </p>
                  </Card>
                ))}
              </div>

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 text-center">
                {filtered.length} / {projects.length} proje gösteriliyor
              </p>
            </section>

            <section id="iletisim" className="px-4 py-10 sm:py-14 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-center text-blue-800 dark:text-blue-300">
                İletişim
              </h2>

              <form className="max-w-2xl mx-auto space-y-4" noValidate>
                <fieldset className="space-y-4 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
                  <legend className="px-2 text-sm font-semibold text-gray-700 dark:text-gray-300">İletişim Formu</legend>

                  <Input id="name" name="name" label="Ad Soyad" placeholder="Adınız Soyadınız" required minLength={2} />
                  <Input
                    id="email"
                    name="email"
                    label="E-posta"
                    type="email"
                    placeholder="ad@mail.com"
                    helpText="Örnek: ad@mail.com"
                    required
                  />

                  <div className="space-y-1">
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Konu
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">-- Seçiniz --</option>
                      <option value="is">İş Teklifi</option>
                      <option value="soru">Soru</option>
                      <option value="oneri">Öneri</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Mesajınız
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      minLength={10}
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Mesajınızı yazın..."
                    />
                  </div>

                  <div className="flex justify-end">
                    <Button type="submit" variant="primary" size="md">
                      Gönder
                    </Button>
                  </div>
                </fieldset>
              </form>
            </section>
          </main>

          <footer className="text-center px-4 py-10 bg-white dark:bg-gray-950 text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-800">
            <p>&copy; 2025 Sıla Eraslan. Tüm hakları saklıdır.</p>
          </footer>
        </div>
      )}
    </>
  )
}

export default App
