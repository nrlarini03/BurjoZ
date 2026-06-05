const menuItems = [
  { nama: "Indomie Telur Kornet", harga: "18K" },
  { nama: "Nasi Telur Crispy", harga: "15K" },
  { nama: "Es Kopi BurjoZ", harga: "12K" },
  { nama: "Teh Tarik", harga: "10K" }
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="overlay">
          <h1>BurjoZ</h1>
          <p>Burjo 24 Jam • Nongkrong • Wifi Kenceng • Gen Z Vibes</p>

          <div className="wifi-box">
            <p>Password Wifi</p>
            <strong>BURJOZ24JAM</strong>
          </div>

          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            className="wa-button"
          >
            Pesan via WhatsApp
          </a>
        </div>
      </section>

      <section className="menu-section">
        <h2>Menu Favorit</h2>

        <div className="menu-grid">
          {menuItems.map((item, index) => (
            <div key={index} className="menu-card">
              <h3>{item.nama}</h3>
              <p>{item.harga}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="info-section">
        <div className="info-card">
          <h2>Jam Operasional</h2>
          <p>24 Jam Nonstop</p>
        </div>

        <div className="info-card">
          <h2>Instagram</h2>
          <a href="https://instagram.com/burjoz" target="_blank">
            @burjoz
          </a>
        </div>

        <div className="info-card">
          <h2>TikTok</h2>
          <a href="https://tiktok.com/@burjoz" target="_blank">
            @burjoz
          </a>
        </div>
      </section>

      <section className="maps-section">
        <h2>Lokasi BurjoZ</h2>

        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126746.20781271147!2d110.34702535!3d-6.99039895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e708b1e4f3f3f3f%3A0x123456789!2sSemarang!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
          width="100%"
          height="350"
          style={{ border: 0, borderRadius: "20px" }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </section>

      <footer>
        <p>© 2026 BurjoZ • Tempat Nongkrong Anak Malam</p>
      </footer>
    </main>
  );
}