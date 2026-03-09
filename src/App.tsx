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
          <p className="site-title">[Ad Soyad]</p>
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
          <h1>[Ad Soyad] - Kisisel Portfolyo</h1>

          <h2>Hakkimda</h2>

          <figure>
            <img
              src="profil.jpg"
              alt="[Ad Soyad]'in vesikalik fotografi"
            />
            <figcaption>[Ad Soyad]</figcaption>
          </figure>

          <p>
            [Kendini tanitan 2–3 cumle: hangi bolumde okudugun, ilgi alanlarin,
            hedeflerin vb.]
          </p>

          <h3>Kullandigim Teknolojiler</h3>
          <ul>
            <li>HTML5 &amp; CSS3</li>
            <li>JavaScript / TypeScript</li>
            <li>React</li>
            <li>[Baska bir teknoloji]</li>
          </ul>
        </section>

        {/* Projelerim */}
        <section id="projeler">
          <h2>Projelerim</h2>

          <article>
            <h3>[Proje 1 Adi]</h3>
            <p>[Proje 1 icin kisa aciklama]</p>
            <p>Kullanilan teknolojiler: [HTML, CSS, JS ...]</p>
            {/* Varsa ekran goruntusu */}
            {/* <img src="proje1.png" alt="[Proje 1 ekran goruntusunun aciklamasi]" /> */}
          </article>

          <article>
            <h3>[Proje 2 Adi]</h3>
            <p>[Proje 2 icin kisa aciklama]</p>
            <p>Kullanilan teknolojiler: [React, TS ...]</p>
            {/* <img src="proje2.png" alt="[Proje 2 ekran goruntusunun aciklamasi]" /> */}
          </article>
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
        <p>&copy; 2025 [Ad Soyad]. Tum haklari saklidir.</p>
      </footer>
    </>
  )
}

export default App
