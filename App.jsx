import "./App.css";

function App() {
  
  const products = [
  {
    id: 1,
    nama: "Atomic Habits",
    harga: "Rp95.000",
    grade: "A",
    kategori: "Buku",
    lokasi: "Bandung",
    gambar: "https://via.placeholder.com/400x300?text=Atomic+Habits",
  },
  {
    id: 2,
    nama: "ASUS Vivobook",
    harga: "Rp4.500.000",
    grade: "B",
    kategori: "Laptop",
    lokasi: "Kab. Bandung",
    gambar: "https://via.placeholder.com/400x300?text=ASUS+Vivobook",
  },
  {
    id: 3,
    nama: "iPhone XR",
    harga: "Rp5.700.000",
    grade: "A",
    kategori: "HP",
    lokasi: "Bandung",
    gambar: "https://via.placeholder.com/400x300?text=iPhone+XR",
  },
];

  return (
    <>
      <nav className="navbar">
  <div className="container nav-content">

    <h2 className="logo">OPER</h2>

    <ul className="menu">
      <li>Home</li>
      <li>Kategori</li>
      <li>Tentang</li>
      <li>Hubungi Admin</li>
    </ul>

    <button className="login-btn">
      Login
    </button>

  </div>
</nav>
      

      <section className="hero">

  <div className="container">

    <h1>
      Jual Beli Barang Bekas Berkualitas
    </h1>

    <p>
      Temukan buku, laptop, HP, dan barang bekas lainnya dengan mudah dan terpercaya.
    </p>

    <div className="search">

      <input
        type="text"
        placeholder="Cari buku, laptop atau HP..."
      />

      <button>
        Cari
      </button>

    </div>

  </div>

</section>
<section className="kategori">

  <h2>Kategori</h2>

  <div className="kategori-grid">

    <div className="kategori-card">
      <span>📚</span>
      <h3>Buku</h3>
    </div>

    <div className="kategori-card">
      <span>💻</span>
      <h3>Laptop</h3>
    </div>

    <div className="kategori-card">
      <span>📱</span>
      <h3>HP</h3>
    </div>

  </div>

</section>
<section className="produk">

  <h2>Produk Terbaru</h2>

  <div className="produk-grid">

    {products.map((item) => (

      <div className="produk-card" key={item.id}>

        <img src={item.gambar} alt={item.nama} />

        <span className="badge">
          Grade {item.grade}
        </span>

        <h3>{item.nama}</h3>

        <p>{item.harga}</p>

        <small>📍 {item.lokasi}</small>

        <button
          onClick={() =>
            window.open(
              `https://wa.me/6285173416684?text=Halo Admin OPER, saya tertarik dengan ${item.nama}`,
              "_blank"
            )
          }
        >
          Chat WhatsApp
        </button>

      </div>

    ))}

  </div>

</section>
<section className="why-oper">
  <div className="container">
    <h2>Kenapa Pilih Kami?</h2>

    <div className="why-grid">

      <div>
        <h3>📚 Produk Berkualitas</h3>
        <p>Semua produk dicek terlebih dahulu sebelum dijual.</p>
      </div>

      <div>
        <h3>💰 Harga Terjangkau</h3>
        <p>Barang bekas berkualitas dengan harga bersahabat.</p>
      </div>

      <div>
        <h3>🚀 Respon Cepat</h3>
        <p>Hubungi kami melalui WhatsApp dan admin siap membantu.</p>
      </div>

    </div>
  </div>
</section>
<section className="cta">

<div className="container">

<h2>Punya Barang Bekas?</h2>

<p>
Jual buku, laptop, Buku, HP, barang elektronikmu. apapun barang bekasnya kami tampung di OPER.
</p>

<button
onClick={()=>{
window.open(
"https://wa.me/6285173416684?text=Halo Admin OPER, saya ingin menjual barang.",
"_blank")
}}
>

Jual Barang Sekarang

</button>

</div>

</section>

<footer className="footer">
  <div className="container footer-content">

    <div className="footer-column">
      <h2>🟩 IOPER</h2>
      <p>
        Marketplace jual beli barang bekas berkualitas.
        Kami juga menerima kerja sama dan penitipan barang.
      </p>
    </div>

    <div className="footer-column">
      <h3>Kategori</h3>
      <ul>
        <li>Buku</li>
        <li>Laptop</li>
        <li>HP</li>
        <li>Lainnya</li>
      </ul>
    </div>

    <div className="footer-column">
      <h3>Hubungi Kami</h3>

      <a
        href="https://wa.me/6285173416684"
        target="_blank"
        rel="noreferrer"
      >
        📱 WhatsApp
      </a>

      <p>0851-7341-6684</p>

      <p>Email: coming soon</p>
    </div>

  </div>

  <hr />

  <p className="copyright">
    © 2026 IOPER. All Rights Reserved.
  </p>
</footer>

    </>

  );
}export default App;
