import { useState } from "react";
import "./App.css";
import fotoProfil from "./assets/foto.jpg";

// =============================================
// 1. VARIABEL PERKENALAN DIRI
// =============================================
const nama = "Ariyan Kusharthantho";
const pekerjaan = "Mahasiswa Teknik Informatika";
const tanggalLahir = new Date("2005-11-16"); // YYYY-MM-DD

// =============================================
// 2. FUNCTION CEK ZODIAC
// =============================================
function getZodiac(date) {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19))
    return { sign: "♈ Aries", desc: "Berani, Energik, dan Penuh Semangat!" };
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20))
    return { sign: "♉ Taurus", desc: "Setia, Sabar, dan Pekerja Keras!" };
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20))
    return { sign: "♊ Gemini", desc: "Cerdas, Adaptif, dan Komunikatif!" };
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22))
    return { sign: "♋ Cancer", desc: "Peka, Setia, dan Penuh Kasih!" };
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22))
    return { sign: "♌ Leo", desc: "Percaya Diri, Karismatik, dan Pemimpin!" };
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22))
    return { sign: "♍ Virgo", desc: "Teliti, Analitis, dan Perfeksionis!" };
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22))
    return { sign: "♎ Libra", desc: "Adil, Harmonis, dan Diplomatis!" };
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21))
    return { sign: "♏ Scorpio", desc: "Intens, Misterius, dan Berdedikasi!" };
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21))
    return { sign: "♐ Sagittarius", desc: "Bebas, Optimis, dan Petualang!" };
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19))
    return { sign: "♑ Capricorn", desc: "Ambisius, Disiplin, dan Bertanggung Jawab!" };
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18))
    return { sign: "♒ Aquarius", desc: "Inovatif, Independen, dan Visioner!" };
  return { sign: "♓ Pisces", desc: "Kreatif, Empatik, dan Intuitif!" };
}

// =============================================
// 3. DATA FILM FAVORIT (dummy dengan poster dari TMDB/public domain)
// =============================================
const filmFavorit = [
  {
    judul: "Titanic",
    tahun: 1997,
    genre: "Romance / Drama",
    rating: "8.5",
    poster: "https://image.tmdb.org/t/p/w300/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    emoji: "🚢",
  },
  {
    judul: "The Notebook",
    tahun: 2004,
    genre: "Romance / Drama",
    rating: "8.7",
    poster: "https://m.media-amazon.com/images/M/MV5BZjE0ZjgzMzYtMTAxYi00NGMzLThmZDktNzFlMzA2MWRmYWQ0XkEyXkFqcGc@._V1_.jpg",
    emoji: "📓",
  },
  {
    judul: "Dilan 1991",
    tahun: 2019,
    genre: "Romance / Drama",
    rating: "8.5",
    poster: "https://m.media-amazon.com/images/M/MV5BNjE1M2NkN2UtZjYzMS00ZjMyLWI2NDctYTFlMDg3MzI5MzJhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    emoji: "🌅",
  },
  {
    judul: "Sore: Istri dari Masa Depan",
    tahun: 2025,
    genre: "Romance / Drama",
    rating: "9.5",
    poster: "https://upload.wikimedia.org/wikipedia/id/a/ad/Poster_Film_Sore.jpg",
    emoji: "💌",
  },
  {
    judul: "Dear Nathan",
    tahun: 2017,
    genre: "Romance / Drama",
    rating: "8.7",
    poster: "https://upload.wikimedia.org/wikipedia/id/8/86/Dear_Nathan_%28poster%29.jpg",
    emoji: "💌",
  },
];
// =============================================
// KOMPONEN UTAMA
// =============================================
export default function App() {
  const [showZodiac, setShowZodiac] = useState(false);
  const zodiac = getZodiac(tanggalLahir);

  const formatTanggal = (date) =>
    date.toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  const handleCekZodiac = () => {
    setShowZodiac(true);
    alert(`🌟 Zodiak kamu adalah:\n\n${zodiac.sign}\n\n"${zodiac.desc}"`);
  };

  return (
    <div className="app">
      {/* BACKGROUND DECORATION */}
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="bg-orb orb-3" />

      {/* HERO SECTION */}
      <section className="hero">
        <div className="avatar-ring">
    <div className="avatar">
    <img src={fotoProfil} alt={nama} />
    </div>
  </div>


        <h1 className="hero-name">{nama}</h1>
        <p className="hero-job">{pekerjaan}</p>

        <div className="info-cards">
        <div className="info-card">
        <span className="info-icon">📅</span>
        <div>
        <div className="info-label">Tanggal Lahir</div>
        <div className="info-value">{formatTanggal(tanggalLahir)}</div>
      </div>
    </div>
        <div className="info-card">
        <span className="info-icon">🎂</span>
              <div>
              <div className="info-label">Umur</div>
              <div className="info-value">
                {new Date().getFullYear() - tanggalLahir.getFullYear()} Tahun
              </div>
            </div>
          </div>
        </div>

        {/* ZODIAC BUTTON */}
        <div className="zodiac-section">
          <button className="zodiac-btn" onClick={handleCekZodiac}>
            <span className="btn-icon">🔮</span>
            Cek Zodiakku
            <span className="btn-shine" />
          </button>
          {showZodiac && (
            <div className="zodiac-result">
              <span className="zodiac-sign">{zodiac.sign}</span>
              <span className="zodiac-desc">{zodiac.desc}</span>
            </div>
          )}
        </div>
      </section>

      {/* FILM FAVORIT SECTION */}
      <section className="films-section">
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-accent">🎬</span> Film Favorit
          </h2>
          <p className="section-sub">5 film yang selalu bikin baper</p>
        </div>

        <div className="films-grid">
          {filmFavorit.map((film, idx) => (
            <div className="film-card" key={idx} style={{ "--delay": `${idx * 0.1}s` }}>
              <div className="film-rank">#{idx + 1}</div>
              <div className="film-poster-wrap">
                <img
                  className="film-poster"
                  src={film.poster}
                  alt={film.judul}
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "flex";
                  }}
                />
                <div className="film-poster-fallback" style={{ display: "none" }}>
                  {film.emoji}
                </div>
                <div className="film-overlay">
                  <div className="film-rating">⭐ {film.rating}</div>
                </div>
              </div>
              <div className="film-info">
                <h3 className="film-title">{film.judul}</h3>
                <div className="film-meta">
                  <span className="film-year">{film.tahun}</span>
                  <span className="film-genre">{film.genre}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
      </footer>
    </div>
  );
}
