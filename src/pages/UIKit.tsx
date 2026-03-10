import { useMemo, useState } from 'react'
import Alert from '../components/Alert'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'

export default function UIKit() {
  const [showErrorAlert, setShowErrorAlert] = useState(true)

  const footer = useMemo(() => <Button size="sm">Detay</Button>, [])

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 p-8 space-y-12">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white">UI Kit</h1>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2 text-gray-900 dark:text-gray-100">Buttons</h2>
        <div className="flex flex-wrap gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="ghost">Ghost</Button>
        </div>
        <div className="flex flex-wrap items-end gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button disabled>Disabled</Button>
        </div>
      </section>

      <section className="space-y-4 max-w-md">
        <h2 className="text-2xl font-semibold border-b pb-2 text-gray-900 dark:text-gray-100">Inputs</h2>
        <Input id="ui-name" label="Normal Input" placeholder="Bir şey yazın..." />
        <Input id="ui-err" label="Hatalı Input" error="Bu alan zorunludur" />
        <Input id="ui-help" label="Help Text" type="email" helpText="E-posta adresinizi girin" />
        <Input id="ui-dis" label="Disabled" disabled value="Düzenlenemez" />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2 text-gray-900 dark:text-gray-100">Cards</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card variant="elevated" title="Elevated Card">
            Gölge ile yükseltilmiş kart.
          </Card>
          <Card variant="outlined" title="Outlined Card">
            Çerçeveli kart.
          </Card>
          <Card variant="filled" title="Filled Card" footer={footer}>
            Dolu arka planlı kart.
          </Card>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2 text-gray-900 dark:text-gray-100">Alerts</h2>
        <div className="space-y-3 max-w-2xl">
          <Alert variant="info" title="Bilgi">
            Formunuz başarıyla kaydedildi.
          </Alert>
          <Alert variant="success" title="Başarılı">
            İşlem tamamlandı!
          </Alert>
          <Alert variant="warning" title="Uyarı">
            Oturum 5 dakika sonra sona erecek.
          </Alert>
          {showErrorAlert && (
            <Alert
              variant="error"
              title="Hata"
              dismissible
              onDismiss={() => {
                setShowErrorAlert(false)
              }}
            >
              Bağlantı kurulamadı. Tekrar deneyin.
            </Alert>
          )}
        </div>
      </section>
    </div>
  )
}
