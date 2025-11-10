import React from "react";

// Font imports (Google Fonts)
const FONT_POPPINS =
  "https://fonts.googleapis.com/css2?family=Poppins:wght@700&display=swap";
const FONT_NUNITO =
  "https://fonts.googleapis.com/css2?family=Nunito:wght@600&display=swap";
const FONT_INTER =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400&display=swap";

// --- Warna
const COLORS = {
  red: "#E03C31",
  yellow: "#FFD166",
  white: "#FFF9F2",
  black: "#1A1A1A",
  shadow: "rgba(224, 60, 49, 0.08)"
};

// Style Helpers
const sectionPad = {
  padding: "48px 0",
};
const sectionTitle = {
  fontFamily: "Poppins, sans-serif",
  color: COLORS.red,
  fontWeight: 700,
  fontSize: "2.2rem",
  marginBottom: 16,
  letterSpacing: "-0.5px",
};

const sectionSub = {
  fontFamily: "Nunito, sans-serif",
  color: COLORS.black,
  fontWeight: 600,
  fontSize: "1.2rem",
  marginBottom: 12,
};

const bodyText = {
  fontFamily: "Inter, sans-serif",
  color: COLORS.black,
  fontSize: "1.07rem",
  lineHeight: 1.65,
};

const ctaBtnStyle = {
  border: "none",
  borderRadius: 999,
  background: `linear-gradient(90deg, ${COLORS.red} 80%, ${COLORS.yellow})`,
  color: COLORS.white,
  fontFamily: "Poppins, sans-serif",
  fontWeight: 700,
  padding: "0.9em 2.5em",
  marginTop: 18,
  fontSize: "1.18rem",
  letterSpacing: "2px",
  boxShadow: `0 4px 24px ${COLORS.shadow}`,
  cursor: "pointer",
  transition: "transform 0.08s, background 0.25s",
};

function HeroSection() {
  return (
    <section
      style={{
        ...sectionPad,
        background: COLORS.white,
        minHeight: "440px",
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: 30,
      }}
      id="home"
    >
      {/* Left */}
      <div style={{ flex: 1, minWidth: 320 }}>
        <h1
          style={{
            fontFamily: "Poppins, sans-serif",
            color: COLORS.red,
            fontWeight: 700,
            fontSize: "2.8rem",
            marginBottom: 12,
            lineHeight: 1.07,
            textShadow: `0 3px 0 ${COLORS.shadow}`,
            letterSpacing: "-1px",
          }}
        >
          Mood Rusak? <span role="img" aria-label="">🌶️</span>
          <br />
          Seblak Dulu!
        </h1>
        <h2
          style={{
            ...sectionSub,
            color: COLORS.black,
            fontSize: "1.25rem",
            fontWeight: 400,
            fontFamily: "Nunito, sans-serif",
            marginBottom: 14,
          }}
        >
          Dari semangkuk seblak yang pedas, tumpah tawa, &amp; bikin hangat lagi.<br />
          Rasain vibes warung rame yang ngangenin — cuma di <span style={{ color: COLORS.red, fontWeight: 700 }}>Seblak Kak Ross!</span>
        </h2>
        <a
          href="https://gofood.link/seblakkakross"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button
            style={{
              ...ctaBtnStyle,
              fontFamily: "Poppins, sans-serif",
              fontSize: "1.18rem",
              textTransform: "uppercase",
              gap: 8,
            }}
            className="cta-hero"
          >
            🍜 Pesan Sekarang di GoFood/GrabFood
          </button>
        </a>
      </div>

      {/* Right - Gambar utama */}
      <div
        style={{
          minWidth: 240,
          maxWidth: 370,
          margin: "0 auto",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <img
          src="/hero-seblak.png"
          alt="Semangkuk seblak beruap + senyum"
          style={{
            width: "320px",
            borderRadius: "38px 60px 50px 35px/65px 40px 55px 40px",
            boxShadow: `0 7px 40px ${COLORS.shadow}`,
            marginBottom: -22,
            position: "relative",
            zIndex: 2,
          }}
        />
        {/* Uap animasi */}
        <div className="uap-animasi" />
        {/* Emoji dan bubble */}
        <div style={{
          position: "absolute",
          left: "58%",
          bottom: "10%",
          background: COLORS.yellow,
          borderRadius: 18,
          padding: "7px 15px",
          fontSize: 20,
          color: COLORS.red,
          fontFamily: "Nunito, sans-serif",
          boxShadow: `0 2px 12px ${COLORS.shadow}`,
          transform: "rotate(-7deg)",
          fontWeight: 700,
        }}>
          😋 <span style={{ color: COLORS.red }}>Pedasnya Mood Balik Lagi!</span>
        </div>
      </div>
    </section>
  );
}

function BrandStory() {
  return (
    <section style={{...sectionPad, background: COLORS.yellow}} id="story">
      <div className="container">
        <h2 style={sectionTitle}>
          Dari Cerita Kecil <span role="img" aria-label="">❤️</span>
          <br/>
          Jadi Hangat di Banyak Hati.
        </h2>
        <p style={{...bodyText, fontSize: "1.13rem", maxWidth: 560}}>
          Seblak Kak Ross lahir dari dapur sederhana penuh tawa.<br/>
          Setiap panci seblak kami bukan cuma soal rasa pedasnya, tapi tentang suasana hangat bareng teman di tengah hari yang sibuk.<br/>
          Karena buat kami, seblak bukan cuma makanan — tapi pelarian yang bikin kamu balik ceria.
        </p>
      </div>
    </section>
  );
}

function ProductCard({ img, title, desc, ctaLink }) {
  return (
    <div className="product-card">
      <img src={img} alt={title} className="product-img" />
      <div className="product-content">
        <div style={{
          fontFamily: "Nunito, sans-serif",
          color: COLORS.red,
          fontWeight: 700,
          fontSize: "1.15rem",
          marginBottom: 8,
        }}>{title}</div>
        <div style={{
          ...bodyText,
          color: COLORS.black,
          fontSize: "1rem",
          marginBottom: 10,
        }}>{desc}</div>
        <a href={ctaLink} target="_blank" rel="noopener noreferrer">
          <button className="cta-product">Pesan Sekarang 🔥</button>
        </a>
      </div>
    </div>
  );
}

function Products() {
  return (
    <section style={{...sectionPad, background: COLORS.white}} id="produk">
      <div className="container">
        <h2 style={sectionTitle}>
          Pilih Mood Kamu Hari Ini <span role="img" aria-label="">🌶️</span>
        </h2>
        <div className="product-group">
          <ProductCard
            img="/seblak-signature.png"
            title="Seblak Signature Kak Ross"
            desc="Pedas gurih, topping lengkap. Mood booster tiap suapan!"
            ctaLink="https://gofood.link/seblakkakross"
          />
          <ProductCard
            img="/seblak-bestie.png"
            title="Seblak Level Bestie"
            desc="Super pedas, nggak cuma menggoda lidah tapi juga memori 😋"
            ctaLink="https://gofood.link/seblakkakross"
          />
          <ProductCard
            img="/seblak-creamy.png"
            title="Seblak Creamy Mozarella"
            desc="Paduan pedas & lembut, bikin nagih setengah hidup 🤤"
            ctaLink="https://gofood.link/seblakkakross"
          />
        </div>
      </div>
    </section>
  );
}

function Testimoni() {
  const testimonials = [
    {
      name: "Mira, 19",
      text: "Seblaknya Kak Ross tuh kayak pelukan hangat, pedes tapi nagih!",
      img: "/mira-testimoni.jpg"
    },
    {
      name: "Gilang, 22",
      text: "Tempat nongkrong paling chill bareng bestie.",
      img: "/gilang-testimoni.jpg"
    },
    {
      name: "Salsa, 21",
      text: "Setiap suapan tuh kayak mood booster instan!",
      img: "/salsa-testimoni.jpg"
    }
  ];
  return (
    <section style={{ ...sectionPad, background: COLORS.yellow }} id="testimoni">
      <div className="container">
        <h2 style={sectionTitle}>
          Kata Mereka Setelah Coba <br />Seblak Kak Ross <span role="img" aria-label="">😍</span>
        </h2>
        <div className="testi-carousel">
          {testimonials.map((t, i) => (
            <div className="testi-card" key={i}>
              <img src={t.img} alt={t.name} className="testi-photo" />
              <div className="testi-bubble">{t.text}</div>
              <div className="testi-name">{t.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PromoCTA() {
  return (
    <section style={{
      ...sectionPad,
      background: COLORS.red,
      color: COLORS.white,
      textAlign: "center"
    }} id="promo">
      <h2 style={{
        ...sectionTitle,
        color: COLORS.white,
        fontFamily: "Poppins, sans-serif",
        marginBottom: 18,
      }}>
        Promo Spesial Buat Kamu 🔥
      </h2>
      <div style={{
        ...bodyText,
        color: COLORS.white,
        fontSize: "1.18rem",
        marginBottom: 15,
      }}>
        Beli <b>2 Seblak</b> – Gratis Es Teh<br />
        <span style={{ color: COLORS.yellow, fontWeight: 700 }}>
          Berlaku tiap Senin–Kamis di semua outlet!
        </span>
      </div>
      <div className="promo-cta-group" style={{
        display: "flex", justifyContent: "center", gap: 20
      }}>
        <a href="https://gofood.link/seblakkakross" target="_blank" rel="noopener noreferrer">
          <button style={{
            ...ctaBtnStyle,
            background: COLORS.yellow,
            color: COLORS.red,
            boxShadow: "0 2px 12px #fff2",
          }}>
            🍜 Pesan Sekarang via GoFood/GrabFood
          </button>
        </a>
        <a href="https://wa.me/62XXXXXXXXX" target="_blank" rel="noopener noreferrer">
          <button style={{
            ...ctaBtnStyle,
            background: COLORS.white,
            color: COLORS.red,
            border: `2px solid ${COLORS.yellow}`,
          }}>
            💬 Chat Admin di WhatsApp
          </button>
        </a>
      </div>
    </section>
  );
}

function Community() {
  return (
    <section style={{ ...sectionPad, background: COLORS.white }} id="komunitas">
      <div className="container">
        <h2 style={sectionTitle}>
          Gabung Jadi <span style={{ color: COLORS.red }}>#BestieRoss</span> 💬
        </h2>
        <div style={{
          ...bodyText,
          fontSize: "1.08rem",
          marginBottom: 18,
          maxWidth: 480,
        }}>
          Ikuti kami di Instagram & TikTok, dan jadi bagian dari komunitas pecinta seblak paling rame di kota kamu!
        </div>
        <div style={{
          display: "flex", gap: 18,
          alignItems: "center",
          justifyContent: "flex-start"
        }}>
          <a href="https://instagram.com/seblak_kak_ross" target="_blank" rel="noopener noreferrer"
            className="sosmed-link"
          >
            📸 <b>@seblak_kak_ross</b>
          </a>
          <a href="https://tiktok.com/@seblak.kak.ross" target="_blank" rel="noopener noreferrer"
            className="sosmed-link"
          >
            🎥 <b>@seblak.kak.ross</b>
          </a>
        </div>
      </div>
    </section>
  );
}

function LokasiOutlet() {
  return (
    <section style={{...sectionPad, background: COLORS.yellow}} id="lokasi">
      <div className="container">
        <h2 style={sectionTitle}>
          Temukan Seblak Kak Ross di Dekat Kamu <span role="img" aria-label="">📍</span>
        </h2>
        <div style={{
          display: "flex", flexDirection: "column", gap: 18,
          alignItems: "flex-start", maxWidth: 600,
        }}>
          <div style={{ minHeight: 220, width: "100%", borderRadius: 18, overflow: "hidden", boxShadow: `0 3px 18px ${COLORS.shadow}` }}>
            {/* Replace src with official Google Maps embed link */}
            <iframe
              title="Lokasi Outlet Seblak Kak Ross"
              src="https://www.google.com/maps/embed?pb=...replace-this-with-real-embed..."
              width="100%"
              height="220"
              style={{ border: 0, width: "100%", minHeight: 220 }}
              allowFullScreen=""
              loading="lazy"
            />
          </div>
          <div style={{
            display: "flex",
            gap: 24,
            fontFamily: "Nunito, sans-serif"
          }}>
            <div>
              <div style={{ fontWeight: 700, color: COLORS.red }}>
                Jl. Pedas Bahagia No. 23, Bandung
              </div>
              <div style={{fontSize: "0.98rem", fontWeight: 500, color: COLORS.black}}>
                Jam buka: 11.00 – 22.00 • Setiap hari
              </div>
            </div>
            <a
              href="https://maps.google.com/?q=Seblak Kak Ross" target="_blank" rel="noopener noreferrer"
              style={{
                ...ctaBtnStyle,
                background: COLORS.red,
                color: COLORS.white,
                boxShadow: "0 2px 8px #e03c3130",
                textDecoration: "none",
                fontSize: "1rem",
                padding: "0.6em 1.5em"
              }}
            >
              Arahkan ke Lokasi
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{
      background: COLORS.black,
      color: COLORS.white,
      fontFamily: "Inter, sans-serif",
      fontSize: "1rem",
      padding: "48px 0 22px",
      marginTop: 48,
      borderTopLeftRadius: 28,
      borderTopRightRadius: 28,
    }}>
      <div className="container" style={{
        display: "flex",
        flexDirection: "column",
        gap: 14,
        alignItems: "flex-start",
      }}>
        <div><b>Seblak Kak Ross © 2025</b> – Hangat, Pedas, dan Penuh Cerita</div>
        <div>
          <span role="img" aria-label="WhatsApp">📞</span> WhatsApp Admin: <b>08xx-xxxx-xxxx</b>
        </div>
        <div>
          <span role="img" aria-label="Email">📧</span> Email: <b>seblakkakross@gmail.com</b>
        </div>
        <div style={{display: "flex", gap: 16}}>
          <a href="https://instagram.com/seblak_kak_ross" target="_blank" rel="noopener noreferrer" className="footer-link">Instagram</a>
          <span>|</span>
          <a href="https://tiktok.com/@seblak.kak.ross" target="_blank" rel="noopener noreferrer" className="footer-link">TikTok</a>
          <span>|</span>
          <a href="https://gofood.link/seblakkakross" target="_blank" rel="noopener noreferrer" className="footer-link">GoFood</a>
        </div>
      </div>
    </footer>
  );
}

// Floating WhatsApp Button
function FloatingWA() {
  return (
    <a
      href="https://wa.me/62XXXXXXXXX"
      target="_blank"
      rel="noopener noreferrer"
      className="floating-wa-btn"
      aria-label="Hubungi Admin via WhatsApp"
    >
      <img src="/wa-logo.png" alt="Chat WA" style={{ width: 46, height: 46 }} />
    </a>
  );
}

// Sticky mobile order CTA
function StickyMobileCTA() {
  return (
    <a
      href="https://gofood.link/seblakkakross"
      className="sticky-mobile-cta"
      target="_blank"
      rel="noopener noreferrer"
    >
      🍜 Pesan Sekarang di GoFood
    </a>
  );
}

// Popup promo lucu
function PromoPopup() {
  // State, simple example (in real code use useState for show/hide)
  return (
    <div className="promo-popup">
      <div className="popup-bubble">
        Hai Bestie! Mau diskon seblak? <br />
        <a href="https://wa.me/62XXXXXXXXX" className="popup-link">Klik di sini <span role="img" aria-label="">😋</span></a>
      </div>
      <span className="popup-close-btn">×</span>
    </div>
  );
}

export default function LandingPageSeblakKakRoss() {
  // This code omits real interactivity for popup and animation for brevity.
  return (
    <>
      {/* Font links */}
      <link href={FONT_POPPINS} rel="stylesheet" />
      <link href={FONT_NUNITO} rel="stylesheet" />
      <link href={FONT_INTER} rel="stylesheet" />
      {/* Main */}
      <HeroSection />
      <BrandStory />
      <Products />
      <Testimoni />
      <PromoCTA />
      <Community />
      <LokasiOutlet />
      <Footer />
      <FloatingWA />
      <StickyMobileCTA />
      <PromoPopup />

      {/* Style */}
      <style>{`
        body, html {
          background: ${COLORS.white};
        }
        .container {
          max-width: 1040px;
          margin: 0 auto;
          padding: 0 18px;
        }
        .product-group {
          display: flex;
          gap: 28px;
          flex-wrap: wrap;
          justify-content: flex-start;
          margin-top: 24px;
        }
        .product-card {
          background: ${COLORS.yellow};
          border-radius: 28px;
          box-shadow: 0 2px 16px ${COLORS.shadow};
          min-width: 220px;
          max-width: 300px;
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 20px 18px 26px;
          transition: transform 0.13s;
          margin-bottom: 18px;
          position: relative;
        }
        .product-card:hover {
          transform: translateY(-9px) scale(1.03) rotate(-1deg);
          box-shadow: 0 8px 28px #e03c312d;
        }
        .product-img {
          width: 105px;
          margin-bottom: 12px;
          filter: drop-shadow(0 3px 10px #e03c3130);
          border-radius: 26px 32px 26px 21px;
        }
        .cta-product {
          ${Object.entries(ctaBtnStyle).map(([k,v]) => `${k}:${v}`).join(";")}
          background: ${COLORS.red};
          color: ${COLORS.white};
          padding: 0.7em 2em;
          font-size: 1em;
        }
        .cta-product:hover { background: #c13224;}
        .testi-carousel {
          display: flex;
          gap: 22px;
          margin-top: 20px;
          flex-wrap: wrap;
        }
        .testi-card {
          background: ${COLORS.white};
          border-radius: 24px;
          min-width: 220px;
          max-width: 330px;
          box-shadow: 0 2px 15px ${COLORS.shadow};
          padding: 24px 18px 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
        }
        .testi-photo {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          object-fit: cover;
          box-shadow: 0 2px 10px #ffd16688;
          margin-bottom: 13px;
        }
        .testi-bubble {
          font-family: "Nunito", sans-serif;
          background: ${COLORS.yellow};
          color: ${COLORS.red};
          border-radius: 16px;
          padding: 12px 20px;
          font-size: 1.03em;
          margin-bottom: 10px;
          text-align: center;
          box-shadow: 0 1px 7px #e03c3130;
        }
        .testi-name { color:${COLORS.black}; font-weight:600; font-size:14px;}
        .sosmed-link {
          background: ${COLORS.yellow};
          color: ${COLORS.red};
          border-radius: 24px;
          padding: 7px 18px;
          font-family: "Nunito", sans-serif;
          font-size: 1.09em;
          font-weight: bold;
          box-shadow: 0 1px 6px #0001;
          text-decoration: none;
          transition: background .12s;
        }
        .sosmed-link:hover { background:${COLORS.red}; color:${COLORS.white};}
        .footer-link {
          color: ${COLORS.yellow};
          text-decoration: underline;
          font-family: "Nunito", sans-serif;
          font-size: 1em;
        }
        .footer-link:hover {color: #fff;}
        /* Floating WhatsApp btn */
        .floating-wa-btn {
          position: fixed;
          z-index: 1235;
          right: 24px; bottom: 28px;
          border-radius: 50%;
          box-shadow: 0 4px 22px ${COLORS.shadow};
          background: #fff;
          padding: 4px;
          transition: box-shadow 0.16s;
        }
        .floating-wa-btn:hover {
          box-shadow: 0 6px 32px #25d36655;
        }
        /* Sticky mobile order CTA */
        .sticky-mobile-cta {
          display:none;
        }
        @media (max-width: 700px) {
          .sticky-mobile-cta {
            display: block;
            position: fixed;
            z-index: 1100;
            bottom: 0; left: 0; right: 0;
            background: linear-gradient(90deg, ${COLORS.red} 85%, ${COLORS.yellow});
            color: ${COLORS.white};
            font-family: "Poppins", sans-serif;
            font-weight: 700;
            font-size: 1.18rem;
            text-align: center;
            padding: 1em 0;
            letter-spacing: 2px;
            border-top-left-radius: 22px;
            border-top-right-radius: 22px;
            animation: ctaPopUp .6s;
          }
        }
        /* Bubble popup promo */
        .promo-popup {
          position: fixed;
          z-index: 1208;
          left: 14px; bottom: 82px;
          animation: popupBounce 0.36s;
        }
        .popup-bubble {
          background: ${COLORS.white};
          color: ${COLORS.red};
          font-family:"Nunito",sans-serif;
          padding: 19px 30px 14px 24px;
          border-radius: 22px 22px 22px 6px/22px 22px 22px 6px;
          font-size: 1.12em;
          box-shadow: 0 4px 26px #e03c312a;
          border:1.7px solid ${COLORS.yellow};
        }
        .popup-link {
          text-decoration: underline;
          color: ${COLORS.red};
          font-weight: bold;
        }
        .popup-link:hover { color:${COLORS.yellow}; }
        .popup-close-btn {
          position: absolute;
          top: 2px; right:14px;
          color: ${COLORS.black};
          font-size: 22px;
          font-weight: bold;
          cursor: pointer;
        }
        /* Animasi uap naik dari mangkuk */
        .uap-animasi {
          position: absolute;
          top: 12%;
          left: 57px;
          width: 38px; height: 80px;
          background: transparent;
        }
        .uap-animasi::before, .uap-animasi::after {
          content: '';
          position: absolute;
          left: 6px;
          top: 28px;
          border-radius: 50%;
          width: 24px; height: 72px;
          background: linear-gradient(180deg, #fff9f2cc 0%, #fff9f208 70%);
          filter: blur(3px);
          opacity: 0.8;
          animation: uapNaik 2.8s infinite cubic-bezier(.7, .01, .58, 1.14);
        }
        .uap-animasi::after {
          left: 18px;
          width: 14px; height:51px;
          animation-delay: 1.2s;
        }
        @keyframes uapNaik {
          0% { transform: translateY(15px) scaleX(1);}
          80% { opacity: 0.85;}
          100% { transform: translateY(-38px) scaleX(.86); opacity:.1 }
        }
        @keyframes ctaPopUp {
          0% { transform: translateY(100%);}
          100%{ transform: translateY(0);}
        }
        @keyframes popupBounce {
          0% {transform:translateY(60px) scale(0.9);}
          60%{transform:translateY(-4px) scale(1.04);}
          100%{transform:translateY(0) scale(1);}
        }
        /* Cabai terbang (optional, add as decoration png/svg absolute positioned & animated) */
        /* Responsive */
        @media (max-width: 850px){
          .container { max-width:92vw;}
          .product-group { flex-direction:column; align-items:stretch;}
        }
      `}</style>
    </>
  );
}

/*
Gambar ilustrasi/foto yang digunakan:
- "/hero-seblak.png" → foto utama seblak beruap + pelanggan senyum/tawa
- "/seblak-signature.png", "/seblak-bestie.png", "/seblak-creamy.png" → produk unggulan
- "/mira-testimoni.jpg", "/gilang-testimoni.jpg", "/salsa-testimoni.jpg" → testimoni pelanggan
- "/wa-logo.png" → icon WhatsApp
- Ganti src/link sesuai kebutuhan untuk pengunggahan web.
*/
