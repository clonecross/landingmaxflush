
import { useState, useEffect, useRef } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { Globe } from "lucide-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import footerLogo from "./assets/maxflush.png";
import bgRumah from "./assets/rumah.jpg";
import bgKost from "./assets/kost.jpg";
import bgRuko from "./assets/ruko.jpg";
import mesin1 from "./assets/mesin1.png";
import frp1 from "./assets/frp1.png";
import pompa1 from "./assets/pompa1.png";
import pipa1 from "./assets/pipa1.jpeg";
import filter1 from "./assets/filter1.jpeg";
import pompa2 from "./assets/pompa2.jpg";
import mesin2 from "./assets/mesin2.jpeg";
import filter2 from "./assets/filter2.jpeg";
import beforeImage from "./assets/before.jpeg";
import afterImage from "./assets/after.jpeg";
import before2 from "./assets/before2.jpeg";
import after2 from "./assets/after2.jpeg";
import branchLampung from "./assets/lampung.jpg";
import branchSerpong from "./assets/kab-tangerang.jpg";
import branchBali from "./assets/bali.jpg";
import branchSurabaya from "./assets/surabaya.jpg";
import branchCimone from "./assets/kota-tangerang.jpg";
import branchKenari from "./assets/jakarta.jpg";
import headerImage from "./assets/header-maxflush.png";
import {
  Menu, X, ArrowRight, Phone, CheckCircle2,
  Droplets, ShieldCheck, Waves, Clock
} from "lucide-react";
import "./App.css";


function App() {
  
  const [menuOpen, setMenuOpen] = useState(false);
  const [bgIndex, setBgIndex] = useState(0);

  const backgrounds = [bgRumah, bgKost, bgRuko];

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % backgrounds.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const whatsapp = "https://wa.me/6281179738989";

  const navItems = [

    ["Layanan", "#layanan"],
    ["Detail", "#detail-detox"],
    ["Dokumentasi", "#dokumentasi"],
    ["Area Layanan", "#area"],
    ["Tentang Kami", "#tentang-kami"],
    
  ];
const documentationRef = useRef(null);

const documentationPhotos = [
  {
    image: beforeImage,
    title: "Dokumentasi 1",
    description: "Kondisi pipa Sebelum Pembersihan."
  },
  {
    image: before2,
    title: "Dokumentasi 2",
    description: "Kondisi air saat di flushing."
  },
  {
    image: afterImage,
    title: "Dokumentasi 3",
    description: "Kondisi pipa Setelah Pembersihan."
  },
  {
    image: after2,
    title: "Dokumentasi 4",
    description: "Hasil air setelah flushing."
  }
];

const scrollDocumentation = (direction) => {
  const container = documentationRef.current;
  if (!container) return;

  const card = container.querySelector(".comparison-card");
  if (!card) return;

  const distance = card.offsetWidth + 20;

  container.scrollBy({
    left: direction * distance,
    behavior: "smooth"
  });
};
useEffect(() => {
  const interval = setInterval(() => {
    const container = documentationRef.current;
    if (!container) return;

    const card = container.querySelector(".comparison-card");
    if (!card) return;

    const distance = card.offsetWidth + 20;
    const maxScroll = container.scrollWidth - container.clientWidth;

    if (container.scrollLeft >= maxScroll - 5) {
      container.scrollTo({
        left: 0,
        behavior: "smooth"
      });
    } else {
      container.scrollBy({
        left: distance,
        behavior: "smooth"
      });
    }
  }, 4000);

  return () => clearInterval(interval);
}, []);
  return (
    <div className="website">
      <div className="topbar">

        <span>PIPE FLUSHING & CLEANING SERVICE</span>
      </div>

      <header className="navbar">
        <a href="#beranda" className="brand">
          <img
            src={headerImage}
            alt="MAXFLUSH"
            className="brand-logo"
          />
        </a>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {navItems.map(([label, link]) => (
            <a key={link} href={link} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href={whatsapp} target="_blank" rel="noreferrer">
            Konsultasi <ArrowRight size={16} />
          </a>
        </nav>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>

        <section className="hero" id="beranda">

          <div className="hero-backgrounds">
            {backgrounds.map((image, index) => (
              <div
                key={index}
                className={`hero-background ${bgIndex === index ? "active" : ""
                  }`}
                style={{ backgroundImage: `url(${image})` }}
              />
            ))}
          </div>

          <div className="hero-content">

            <div className="hero-text">
              <span>PIPE FLUSHING & CLEANING SERVICE</span>

              <h1>
                Solusi Pembersihan
                <br />
                Instalasi Pipa Air
              </h1>

              <p>
                Membersihkan kerak dan endapan yang menghambat
                aliran air pada rumah tinggal, kost, apartemen,
                ruko, dan perkantoran.
              </p>

              <a
                href="https://wa.me/6281179738989?text=Halo%20MAXFLUSH%2C%20saya%20ingin%20konsultasi%20layanan%20Detox%20Pipa%20Air."
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <FaWhatsapp size={20} />
                Konsultasi Sekarang
              </a>
            </div>

            <div className="hero-products">
              <img className="product-mesin" src={mesin1} alt="Mesin Detox Pipa" />
              <img className="product-filter" src={frp1} alt="Filter Air" />
              <img className="product-pompa" src={pompa1} alt="Pompa Air" />
            </div>

          </div>

        </section>






        <section className="services-section" id="layanan">
          <div className="section-heading">
            <span>LAYANAN UTAMA MAXFLUSH</span>
            <h2>Layanan Pipa, Filter, dan Pompa Air</h2>
            <p>
              MAXFLUSH menyediakan jasa pembersihan instalasi pipa air (Pipe Flushing & Cleaning), pemasangan sistem filter air, serta penyediaan dan instalasi pompa air untuk kebutuhan rumah tinggal, kost, ruko, dan bangunan komersial.
            </p>
          </div>

          <div className="services-grid">

            {/* CARD 1 - DETOX PIPA */}
            <div className="service-card">
              <img
                src={pipa1}
                alt="Detox dan Flushing Pipa MAXFLUSH"
                className="service-image"
              />

              <h3>Detox / Flushing Pipa</h3>

              <p>
                Layanan pembersihan bagian dalam instalasi pipa air dari kerak,
                endapan mineral, dan kotoran yang dapat menyebabkan aliran air
                menjadi kecil atau tersumbat.
              </p>

              <a
                href="https://wa.me/6281179738989?text=Halo%20MAXFLUSH%2C%20saya%20ingin%20konsultasi%20layanan%20Detox%20Pipa."
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <FaWhatsapp size={18} />
                Konsultasi Sekarang
              </a>
            </div>

            {/* CARD 2 - FILTER AIR */}
            <div className="service-card">
              <img
                src={filter1}
                alt="Filter Air MAXFLUSH"
                className="service-image"
              />

              <h3>Filter Air</h3>

              <p>
                Melayani pemasangan sistem filter air baru serta penggantian
                media filter untuk membantu mengatasi berbagai permasalahan
                kualitas air, seperti air keruh, berwarna, berbau, dan
                kandungan zat tertentu sesuai kondisi air.
              </p>

              <a
                href="https://wa.me/6281179738989?text=Halo%20MAXFLUSH%2C%20saya%20ingin%20konsultasi%20layanan%20Filter%20Air."
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <FaWhatsapp size={18} />
                Konsultasi Sekarang
              </a>
            </div>

            {/* CARD 3 - POMPA AIR */}
            <div className="service-card">
              <img
                src={pompa1}
                alt="Pompa Air MAXFLUSH"
                className="service-image"
              />

              <h3>Pompa Air</h3>

              <p>
                Menyediakan berbagai kebutuhan pompa air untuk rumah tinggal
                dan bangunan komersial, termasuk konsultasi pemilihan serta
                pemasangan pompa sesuai kebutuhan.
              </p>

              <a
                href="https://wa.me/6281179738989?text=Halo%20MAXFLUSH%2C%20saya%20ingin%20konsultasi%20layanan%20Pompa%20Air."
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <FaWhatsapp size={18} />
                Konsultasi Sekarang
              </a>
            </div>

          </div>
        </section>


        {/* DETAIL LAYANAN DETOX PIPA */}
        <section className="service-detail-section" id="detail-detox">
          <div className="section-heading">
            <span>KENALI LAYANAN KAMI</span>
            <h2>Solusi Lengkap untuk Permasalahan Air Anda</h2>
            <p>
              Pelajari lebih lanjut layanan MAXFLUSH, mulai dari pembersihan
              instalasi pipa air, pemasangan sistem filter air, hingga
              penyediaan dan instalasi pompa air.
            </p>
          </div>
          <div className="service-detail-container">

            {/* BAGIAN KIRI */}
            <div className="service-detail-content">

              <div className="service-number">01</div>

              <h3>Keran Mengecil atau Aliran Air Tersumbat?</h3>

              <p className="service-detail-description">
                Penumpukan kerak, endapan mineral, dan kotoran di dalam
                instalasi pipa dapat menghambat aliran air. Melalui layanan
                Detox / Flushing Pipa, MAXFLUSH membantu membersihkan
                bagian dalam pipa tanpa perlu membongkar instalasi.
              </p>

              <div className="service-accordion">

                <details>
                  <summary>
                    Apa itu Detox / Flushing Pipa?
                  </summary>
                  <p>
                    Detox / Flushing Pipa merupakan layanan pembersihan
                    bagian dalam instalasi pipa air dari kerak, endapan
                    mineral, dan kotoran yang menumpuk sehingga dapat
                    menghambat aliran air.
                  </p>
                </details>

                <details>
                  <summary>
                    Kapan pipa perlu dibersihkan?
                  </summary>
                  <p>
                    Ketika aliran air mulai mengecil, debit air tidak
                    seperti biasanya, atau terdapat indikasi penumpukan
                    endapan di dalam instalasi pipa.
                  </p>
                </details>

                <details>
                  <summary>
                    Bagaimana proses pengerjaannya?
                  </summary>
                  <p>
                    Proses diawali dengan konsultasi dan pemeriksaan
                    kondisi instalasi pipa. Selanjutnya dilakukan
                    pembersihan menggunakan metode flushing sesuai
                    kondisi dan kebutuhan instalasi.
                  </p>
                </details>

                <details>
                  <summary>
                    Apakah perlu membongkar tembok?
                  </summary>
                  <p>
                    Layanan flushing dirancang untuk membersihkan
                    instalasi pipa melalui jalur pipa yang tersedia,
                    sehingga tidak memerlukan pembongkaran tembok
                    seperti pada pekerjaan penggantian pipa.
                  </p>
                </details>

              </div>

              <div className="service-detail-note">
                <strong>Tanda pipa perlu diperiksa:</strong>
                <p>
                  Aliran air mengecil atau air tidak keluar dengan lancar
                  meskipun sumber air dan pompa berfungsi.
                </p>
              </div>

              <div className="service-detail-buttons">
                <a
                  href="https://wa.me/6281179738989?text=Halo%20MAXFLUSH%2C%20saya%20ingin%20konsultasi%20layanan%20Detox%20Pipa%20Air."
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <FaWhatsapp size={18} />
                  Konsultasi Detox Pipa
                </a>
              </div>

            </div>

            {/* BAGIAN KANAN */}
            <div className="service-detail-visual">

              <img
                src={mesin2}
                alt="Ilustrasi kondisi pipa dengan endapan"
                className="service-detail-image"
              />

              <div className="service-image-caption">
                <strong>Detox / Flushing Pipa Air</strong>
                <p>
                  Pembersihan kerak dan endapan pada bagian dalam
                  instalasi pipa air.
                </p>
              </div>

            </div>

          </div>

        </section>


        {/* DETAIL LAYANAN FILTER AIR */}
        <section className="service-detail-section" id="detail-filter">

          <div className="service-detail-container">

            {/* BAGIAN KIRI */}
            <div className="service-detail-content">

              <div className="service-number">02</div>

              <h3>Air Keruh, Berwarna, atau Berbau?</h3>

              <p className="service-detail-description">
                Setiap sumber air memiliki karakteristik dan permasalahan
                yang berbeda. MAXFLUSH menyediakan layanan pemasangan
                sistem filter air baru serta penggantian media filter
                untuk membantu meningkatkan kualitas air sesuai kondisi
                dan kebutuhan pengguna.
              </p>

              <div className="service-accordion">

                <details>
                  <summary>
                    Apa itu sistem filter air?
                  </summary>
                  <p>
                    Sistem filter air merupakan rangkaian penyaringan
                    yang menggunakan media tertentu untuk membantu
                    mengurangi kandungan atau partikel yang memengaruhi
                    kualitas air.
                  </p>
                </details>

                <details>
                  <summary>
                    Permasalahan air apa yang bisa ditangani?
                  </summary>
                  <p>
                    Sistem filter dapat dirancang untuk menangani
                    permasalahan seperti air keruh, berwarna, berbau,
                    kandungan besi, mangan, dan permasalahan lainnya
                    sesuai kondisi sumber air.
                  </p>
                </details>

                <details>
                  <summary>
                    Apakah MAXFLUSH melayani pemasangan filter baru?
                  </summary>
                  <p>
                    Ya. MAXFLUSH melayani konsultasi, penyediaan,
                    dan pemasangan sistem filter air sesuai kebutuhan
                    rumah tinggal maupun bangunan komersial.
                  </p>
                </details>

                <details>
                  <summary>
                    Apakah melayani penggantian media filter?
                  </summary>
                  <p>
                    Ya. MAXFLUSH melayani penggantian media filter
                    pada tabung penyaringan, dengan jenis media yang
                    disesuaikan berdasarkan fungsi filter dan kondisi air.
                  </p>
                </details>

              </div>

              <div className="service-detail-note">
                <strong>Kapan filter air perlu diperiksa?</strong>
                <p>
                  Ketika kualitas air berubah, hasil penyaringan
                  tidak lagi optimal, atau media filter sudah perlu
                  dilakukan penggantian.
                </p>
              </div>

              <div className="service-detail-buttons">
                <a
                  href="https://wa.me/6281179738989?text=Halo%20MAXFLUSH%2C%20saya%20ingin%20konsultasi%20layanan%20Filter%20Air."
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <FaWhatsapp size={18} />
                  Konsultasi Filter Air
                </a>
              </div>

            </div>

            {/* BAGIAN KANAN */}
            <div className="service-detail-visual">

              <img
                src={filter2}
                alt="Instalasi Filter Air MAXFLUSH"
                className="service-detail-image"
              />

              <div className="service-image-caption">
                <strong>Instalasi dan Perawatan Filter Air</strong>
                <p>
                  Pemasangan sistem filter baru dan penggantian
                  media penyaringan sesuai kebutuhan air.
                </p>
              </div>

            </div>

          </div>

        </section>


        {/* DETAIL LAYANAN POMPA AIR */}
        <section className="service-detail-section" id="detail-pompa">

          <div className="service-detail-container">

            {/* BAGIAN KIRI */}
            <div className="service-detail-content">

              <div className="service-number">03</div>

              <h3>Membutuhkan Pompa Air untuk Kebutuhan Anda?</h3>

              <p className="service-detail-description">
                Pemilihan pompa air yang tepat berpengaruh terhadap
                kebutuhan distribusi dan tekanan air. MAXFLUSH menyediakan
                berbagai pilihan pompa air serta layanan konsultasi
                dan pemasangan sesuai kebutuhan rumah tinggal maupun
                bangunan komersial.
              </p>

              <div className="service-accordion">

                <details>
                  <summary>
                    Apa saja jenis pompa air yang tersedia?
                  </summary>
                  <p>
                    Tersedia berbagai jenis pompa air untuk kebutuhan
                    pengambilan air, distribusi air, peningkatan tekanan,
                    dan kebutuhan lainnya sesuai spesifikasi produk.
                  </p>
                </details>

                <details>
                  <summary>
                    Bagaimana memilih pompa air yang tepat?
                  </summary>
                  <p>
                    Pemilihan pompa perlu mempertimbangkan sumber air,
                    kedalaman atau ketinggian distribusi, kebutuhan debit,
                    tekanan air, serta kondisi instalasi.
                  </p>
                </details>

                <details>
                  <summary>
                    Apakah MAXFLUSH melayani pemasangan pompa?
                  </summary>
                  <p>
                    Ya. MAXFLUSH melayani konsultasi pemilihan pompa
                    dan pemasangan sesuai kebutuhan serta kondisi
                    instalasi di lokasi.
                  </p>
                </details>

                <details>
                  <summary>
                    Apakah bisa konsultasi penggantian pompa?
                  </summary>
                  <p>
                    Ya. Anda dapat berkonsultasi mengenai kebutuhan
                    penggantian pompa lama dengan pompa yang sesuai
                    dengan kondisi dan kebutuhan penggunaan air.
                  </p>
                </details>

              </div>

              <div className="service-detail-note">
                <strong>Kapan perlu mempertimbangkan pompa baru?</strong>
                <p>
                  Ketika kapasitas pompa tidak lagi mencukupi kebutuhan,
                  tekanan air kurang sesuai, atau pompa mengalami
                  gangguan yang membutuhkan penggantian.
                </p>
              </div>

              <div className="service-detail-buttons">
                <a
                  href="https://wa.me/6281179738989?text=Halo%20MAXFLUSH%2C%20saya%20ingin%20konsultasi%20kebutuhan%20Pompa%20Air."
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <FaWhatsapp size={18} />
                  Konsultasi Pompa Air
                </a>
              </div>

            </div>

            {/* BAGIAN KANAN */}
            <div className="service-detail-visual">

              <img
                src={pompa1}
                alt="Produk Pompa Air MAXFLUSH"
                className="service-detail-image"
              />

              <div className="service-image-caption">
                <strong>Penyediaan dan Instalasi Pompa Air</strong>
                <p>
                  Berbagai pilihan pompa air untuk kebutuhan
                  rumah tinggal dan bangunan komersial.
                </p>
              </div>

            </div>

          </div>

        </section>


        <section className="documentation-section" id="dokumentasi">
  <div className="section-heading">
    <span>DOKUMENTASI PEKERJAAN</span>
    <h2>Lihat Hasil Pekerjaan MAXFLUSH</h2>
    <p>
      Dokumentasi hasil pekerjaan pembersihan pipa air oleh tim MAXFLUSH.
    </p>
  </div>

  <div className="documentation-carousel">

    <button
      className="carousel-arrow"
      onClick={() => scrollDocumentation(-1)}
      aria-label="Foto sebelumnya"
    >
      <ChevronLeft size={26} />
    </button>

    <div className="comparison-grid" ref={documentationRef}>
      {documentationPhotos.map((photo, index) => (
        <div className="comparison-card" key={index}>
          <div className="comparison-image">
            <img src={photo.image} alt={photo.title} />
          </div>

          <h3>{photo.title}</h3>
          <p>{photo.description}</p>
        </div>
      ))}
    </div>

    <button
      className="carousel-arrow"
      onClick={() => scrollDocumentation(1)}
      aria-label="Foto berikutnya"
    >
      <ChevronRight size={26} />
    </button>

  </div>
</section>

        <section className="branches-section" id="area">
          <div className="section-heading">
            <span>AREA LAYANAN</span>
            <p>
              Hubungi MAXFLUSH terdekat untuk konsultasi dan informasi layanan pembersihan pipa air,
              pemasangan serta penggantian media filter air, dan kebutuhan pompa air.
            </p>
          </div>

          <div className="branch-grid">

            {/* CABANG KENARI */}
            <div className="branch-card">

              <div className="branch-header">
                <span>MAXFLUSH</span>
                <h3>Jakarta</h3>
              </div>

              <div className="branch-image">
                <img
                  src={branchKenari}
                  alt="Cabang Mitra Aer Solusi Kenari"
                />

                <div className="branch-overlay">
                  <a
                    href="https://wa.me/6282370711899"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaWhatsapp size={18} />
                    Konsultasi Sekarang
                  </a>
                </div>
              </div>
            </div>

            {/* CABANG CIMONE */}
            <div className="branch-card">

              <div className="branch-header">
                <span>MAXFLUSH</span>
                <h3>Kota Tangerang</h3>
              </div>

              <div className="branch-image">
                <img
                  src={branchCimone}
                  alt="Cabang Mitra Aer Solusi Cimone"
                />

                <div className="branch-overlay">

                  <a
                    href="https://wa.me/6281399065959"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaWhatsapp size={18} />
                    Konsultasi Sekarang
                  </a>
                </div>
              </div>

            </div>

            {/* CABANG SERPONG */}
            <div className="branch-card">

              <div className="branch-header">
                <span>MAXFLUSH</span>
                <h3>Kab Tangerang</h3>
              </div>

              <div className="branch-image">
                <img
                  src={branchSerpong}
                  alt="Cabang Mitra Aer Solusi Gading Serpong"
                />

                <div className="branch-overlay">

                  <a
                    href="https://wa.me/6281355008900"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaWhatsapp size={18} />
                    Konsultasi Sekarang
                  </a>
                </div>
              </div>

            </div>

            {/* CABANG SURABAYA */}
            <div className="branch-card">

              <div className="branch-header">
                <span>MAXFLUSH</span>
                <h3>Surabaya</h3>
              </div>

              <div className="branch-image">
                <img
                  src={branchSurabaya}
                  alt="Cabang Mitra Aer Solusi Surabaya"
                />

                <div className="branch-overlay">


                  <a
                    href="https://wa.me/62895419436600"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaWhatsapp size={18} />
                    Konsultasi Sekarang
                  </a>
                </div>
              </div>
            </div>

            {/* CABANG BALI */}
            <div className="branch-card">

              <div className="branch-header">
                <span>MAXFLUSH</span>
                <h3>Bali</h3>
              </div>

              <div className="branch-image">
                <img
                  src={branchBali}
                  alt="Cabang Mitra Aer Solusi Bali"
                />

                <div className="branch-overlay">

                  <a
                    href="https://wa.me/6282144418808"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaWhatsapp size={18} />
                    Konsultasi Sekarang
                  </a>
                </div>
              </div>
            </div>

            {/* CABANG BANDAR LAMPUNG */}
            <div className="branch-card">

              <div className="branch-header">
                <span>MAXFLUSH</span>
                <h3>Lampung</h3>
              </div>

              <div className="branch-image">
                <img
                  src={branchLampung}
                  alt="Cabang Mitra Aer Solusi Bandar Lampung"
                />

                <div className="branch-overlay">

                  <a
                    href="https://wa.me/6281179738989"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaWhatsapp size={18} />
                    Konsultasi Sekarang
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>





        <section className="about-section" id="tentang-kami">
          <div className="about-content">
            <span>TENTANG KAMI</span>
            <h2>Mengenal MAXFLUSH</h2>

            <p>
              MAXFLUSH merupakan layanan profesional yang berfokus pada
              pembersihan instalasi pipa air (Pipe Flushing & Cleaning Service)
              serta instalasi sistem filter air untuk berbagai kebutuhan.
              Kami hadir membantu mengatasi permasalahan aliran air akibat
              penumpukan kerak, endapan, dan kotoran di dalam saluran pipa.
            </p>

            <p>
              Selain layanan pembersihan pipa, MAXFLUSH juga menyediakan
              instalasi filter air untuk membantu meningkatkan kualitas air
              sesuai dengan kondisi dan kebutuhan pengguna.
            </p>

            <p>
              Layanan MAXFLUSH mencakup rumah tinggal, kost, apartemen,
              ruko, hingga gedung perkantoran. Setiap pengerjaan diawali
              dengan konsultasi untuk memahami kondisi instalasi dan
              menentukan solusi yang sesuai.
            </p>
          </div>
        </section>


      </main>


      <footer className="main-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <img
              src={footerLogo}
              alt="MAXFLUSH"
              className="footer-logo"
            />
          </div>



          <div className="footer-info">

            <div className="footer-services">
              <h3>Layanan Kami</h3>
              <p>Detox Pipa Air</p>
              <p>Pemasangan Filter Air</p>
              <p>Instalasi Pompa Air</p>
            </div>

            <div className="footer-contact">
              <h3>Hubungi Kami</h3>
              <p>MAXFLUSH</p>
              <p>0811-7973-8989</p>
              <a href="https://wa.me/6281179738989" target="_blank" rel="noreferrer">
                WhatsApp MAXFLUSH
              </a>
            </div>

          </div>
        </div>

        <div className="footer-bottom">
          © 2026 MAXFLUSH. All Rights Reserved.
        </div>
      </footer>

      <a
        href="https://wa.me/6281179738989?text=Halo%20MAXFLUSH%2C%20saya%20ingin%20konsultasi%20mengenai%20layanan%20Detox%20Pipa%20Air."
        className="floating-whatsapp"
        target="_blank"
        rel="noreferrer"
        aria-label="Hubungi MAXFLUSH melalui WhatsApp"
      >
        <Phone size={25} />
      </a>

    </div>
  );
}

export default App;
