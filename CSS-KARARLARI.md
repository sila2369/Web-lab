# CSS Kararlari

## 1. Breakpoint Secimi

- Mobil, tablet ve masaustu icin 0–639px, 640px+ ve 1024px+ breakpoint'lerini kullandim.
- Icerik bu noktalarda duzeni degistiriyor: mobilde tek sutun, tablette hakkimda bolumu yatay duzene geciyor, masaustunde proje kartlari en az 3 sutuna cikiyor.

## 2. Layout Tercihleri

- Header ve navigasyon icin Flexbox sectim; cunku tek eksende (yatay) hizalama ve mobilde dikey yigina gecis icin fleksibel.
- Proje kartlari icin Grid kullandim; satir ve sutunlarda otomatik olarak hizalanan responsive kart duzeni icin ideal.
- Grid'de repeat(auto-fit, minmax(280px, 1fr)) kullanarak ekran genisligine gore kart sayisinin otomatik ayarlanmasini sagladim.

## 3. Design Tokens

- Renk paletinde koyu arka plan ve vurgu icin mavi tonlarini sectim; bu sayede metin kontrasti yuksek ve okunabilir kaldi.
- Spacing skalasini 4px tabanli (xs–3xl) olacak sekilde ayarladim; boylece bosluklari orantili ve tutarli kullanabildim.
- Fluid typography icin clamp degerlerini, mobilde rahat okunacak minimum ve masaustunde gorsel olarak dengeli maksimum degerler arasinda tanimladim.

## 4. Responsive Stratejiler

- Mobile-first yaklasimini uyguladim: once en kucuk ekran icin temel layout'u yazip, daha sonra min-width media query'leriyle tablet ve masaustune genislettim.
- Hakkimda bolumundeki layout, proje kartlari ve buton genislikleri breakpoint'lerde degisiyor; ornegin buton mobilde tam genislik, tablette ise icerige gore genislik aliyor.
- Gorsel boyutlarini max-width: 100% ve object-fit: cover ile yonettim; boylece farkli ekran genisliklerinde orantili ve responsive gorseller elde ettim.

