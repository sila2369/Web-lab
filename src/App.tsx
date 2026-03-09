import './App.css'

function App() {
  return (
    <>
      {/* Skip link */}
      <a href="#main-content" className="skip-link">
        Ana icerige atla
      </a>

      <header>
        <div className="header-inner">
          <p className="site-title">Sila Eraslan</p>
          <nav aria-label="Ana navigasyon">
            <ul>
              <li>
                <a href="#hakkimda">Hakkimda</a>
              </li>
              <li>
                <a href="#projeler">Projeler</a>
              </li>
              <li>
                <a href="#iletisim">Iletisim</a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main-content">
        {/* Hakkımda */}
        <section id="hakkimda">
          <h1>Sila Eraslan - Kisisel Portfolyo</h1>

          <h2>Hakkimda</h2>

          <div className="about-content">
            <figure>
              <img
                src="profil.jpg"
                alt="Sila Eraslan'in vesikalik fotografi"
              />
              <figcaption>Sila Eraslan</figcaption>
            </figure>

            <div>
              <p>
                Ben Sila Eraslan, Firat Universitesi Yazilim Muhendisligi ogrencisiyim.
                Ozellikle bulut bilisim ve veri alanindaki teknolojilerle calismaktan keyif aliyorum
                ve bu alanlarda kendimi gelistirmeyi hedefliyorum.
              </p>

              <h3>Ilgi Alanlarim ve Teknolojiler</h3>
              <ul
                className="skill-tags"
                role="list"
                aria-label="Beceri etiketleri"
              >
                <li>HTML5</li>
                <li>CSS3</li>
                <li>JavaScript</li>
                <li>TypeScript</li>
                <li>React</li>
                <li>Bulut bilisim</li>
                <li>Veri odakli teknolojiler</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Projelerim */}
        <section id="projeler">
          <h2>Projelerim</h2>

          <div className="project-grid">
            <article className="project-card">
              {/* <img src="restoran-otomasyon.jpg" alt="Restoran otomasyon arayuzu ekran goruntusu" /> */}
              <h3>Restoran Otomasyonu</h3>
              <p>
                Restoran siparis ve masa yonetimini tek bir panelden takip etmeyi saglayan,
                garson ve mutfak arasindaki sureci hizlandiran bir otomasyon sistemi.
              </p>
              <ul className="skill-tags" role="list" aria-label="Restoran otomasyonu teknolojileri">
                <li>C#</li>
                <li>DevExpress</li>
              </ul>
            </article>

            <article className="project-card">
              {/* <img src="ikinci-el-kitap.jpg" alt="2. el kitap satis uygulamasi arayuzu" /> */}
              <h3>2. El Kitap Satis Uygulamasi</h3>
              <p>
                Kullanicilarin ellerindeki kitaplari ilana koyabildigi, diger kullanicilarin da
                bu kitaplari kategorilere gore arayip satin alabildigi bir web uygulamasi.
              </p>
              <ul className="skill-tags" role="list" aria-label="2. el kitap satis uygulamasi teknolojileri">
                <li>HTML</li>
                <li>CSS</li>
                <li>JavaScript</li>
              </ul>
            </article>

            <article className="project-card">
              {/* <img src="duygusal-navigasyon.jpg" alt="Duygusal navigasyon proje arayuzu" /> */}
              <h3>Duygusal Navigasyon Projesi</h3>
              <p>
                Kullanici duygu durumuna gore arayuzdeki renkleri, onerilen icerikleri ve
                yonlendirmeleri degistiren deneyim odakli bir navigasyon calismasi.
              </p>
              <ul className="skill-tags" role="list" aria-label="Duygusal navigasyon teknolojileri">
                <li>React</li>
                <li>TypeScript</li>
              </ul>
            </article>
          </div>
        </section>

        {/* Iletisim */}
        <section id="iletisim">
          <h2>Iletisim</h2>

          <form action="#" method="POST" noValidate>
            <fieldset>
              <legend>Iletisim Formu</legend>

              <div className="form-group">
                <label htmlFor="name">Ad Soyad:</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  minLength={2}
                  aria-describedby="name-error"
                />
                <small
                  id="name-error"
                  className="error-msg"
                  role="alert"
                ></small>
              </div>

              <div className="form-group">
                <label htmlFor="email">E-posta:</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  aria-describedby="email-error"
                />
                <small
                  id="email-error"
                  className="error-msg"
                  role="alert"
                ></small>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Konu:</label>
                <select
                  id="subject"
                  name="subject"
                  required
                  aria-describedby="subject-error"
                >
                  <option value="">-- Seciniz --</option>
                  <option value="is">Is Teklifi</option>
                  <option value="soru">Soru</option>
                  <option value="oneri">Oneri</option>
                </select>
                <small
                  id="subject-error"
                  className="error-msg"
                  role="alert"
                ></small>
              </div>

              <div className="form-group">
                <label htmlFor="message">Mesajiniz:</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  aria-describedby="message-error"
                ></textarea>
                <small
                  id="message-error"
                  className="error-msg"
                  role="alert"
                ></small>
              </div>

              <button type="submit">Gonder</button>
            </fieldset>
          </form>
        </section>
      </main>

      <footer>
        <p>&copy; 2025 Sila Eraslan. Tum haklari saklidir.</p>
      </footer>
    </>
  )
}

export default App
