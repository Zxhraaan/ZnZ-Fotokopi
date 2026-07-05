import React, { useState, useEffect } from 'react';
import {
  Menu, X, Printer, Copy, BookOpen, Layers, Scan,
  Image as ImageIcon, FileText, Keyboard, CheckCircle,
  MapPin, Phone, Clock, CreditCard, Wallet, Send, ChevronRight,
  Disc, Scissors, Globe, Monitor, ShoppingBag
} from 'lucide-react';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showQrisModal, setShowQrisModal] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  // Inject FreeCounterStat script
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = 'https://counter11.optistats.ovh/private/counter.js?c=fuk49hws9ghfnwxdwfhwprsy3wgds69c&down=async';
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#beranda' },
    { name: 'Tentang Kami', href: '#tentang' },
    { name: 'Layanan', href: '#layanan' },
    { name: 'Pembayaran', href: '#pembayaran' },
    { name: 'Kontak', href: '#kontak' },
    { name: 'Email', href: 'https://webmail.znzfotokopi.my.id' },
    { name: 'Registrasi', href: '#karir' },
  ];

  return (
    <div className="font-sans text-brand-text bg-brand-bg min-h-screen text-sm">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex-shrink-0 flex items-center">
              <a href="#beranda" className="flex items-center">
                <img src="/znzlogo.png" alt="ZnZ Fotokopi Logo" className="h-10 w-auto" />
              </a>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="nav-link relative text-gray-600 hover:text-brand-primary font-medium transition-colors duration-300 group py-1"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-brand-secondary rounded-full transition-all duration-300 ease-out group-hover:w-full"></span>
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={toggleMobileMenu}
                className="text-gray-600 hover:text-brand-primary focus:outline-none transition-all duration-200 hover:scale-110 active:scale-95 p-1 rounded-lg hover:bg-blue-50"
              >
                <span className={`block transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-90' : 'rotate-0'}`}>
                  {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-lg absolute w-full animate-mobile-menu">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link, idx) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl text-base font-medium text-gray-700 hover:text-brand-primary hover:bg-blue-50 transition-all duration-200 group border border-transparent hover:border-blue-100"
                  style={{ animationDelay: `${idx * 50}ms` }}
                >
                  <span>{link.name}</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-brand-secondary">›</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="beranda" className="pt-24 pb-20 lg:pt-32 lg:pb-28 bg-gradient-to-br from-brand-primary to-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M0 40L40 0H20L0 20M40 40V20L20 40" stroke="currentColor" strokeWidth="1" fill="none" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
                Solusi Cetak, <span className="text-brand-secondary">Fotokopi</span> Cepat, Mudah, dan Terpercaya
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto lg:mx-0">
                Kami siap membantu semua kebutuhan dokumen Anda, mulai dari print, jilid, dan cetak dengan hasil memuaskan. Dan menyelesaikan semua permasalahan dokumen anda.
              </p>
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                <a href="#layanan" className="bg-brand-secondary hover:bg-yellow-500 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center">
                  Lihat Layanan Kami <ChevronRight size={20} className="ml-1" />
                </a>
                <a href="#kontak" className="bg-white hover:bg-gray-100 text-brand-primary font-semibold py-3 px-8 rounded-full transition-all duration-300 shadow-lg flex items-center justify-center">
                  Hubungi Kami
                </a>
              </div>
            </div>
            <div className="lg:w-5/12 flex justify-center">
              <div className="relative w-72 h-72 md:w-96 md:h-96 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20 p-8 shadow-2xl">
                <Printer size={160} className="text-brand-secondary opacity-90" />
                <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3">
                  <CheckCircle className="text-green-500" size={24} />
                  <div className="text-brand-primary">
                    <p className="font-bold text-sm">Buka Setiap Hari</p>
                    <p className="text-xs text-gray-500">Siap Melayani</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tentang Kami Section */}
      <section id="tentang" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-4">Tentang Kami</h2>
            <div className="w-24 h-1 bg-brand-secondary mx-auto rounded-full mb-8"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              ZnZ Fotokopi adalah toko fotokopi dan percetakan yang melayani kebutuhan cetak dokumen, penjilidan, laminating, dan berbagai kebutuhan administrasi lainnya dengan cepat.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {[
              {
                title: "Cepat & Tepat Waktu",
                icon: <Clock size={40} className="text-brand-secondary mb-4" />,
                desc: "Pekerjaan diselesaikan dengan sigap tanpa mengorbankan kualitas.",
              },
              {
                title: "Layanan Ramah",
                icon: <CheckCircle size={40} className="text-brand-secondary mb-4" />,
                desc: "Kepuasan Anda adalah prioritas utama kami dengan pelayanan terbaik.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="w-full md:w-[350px] bg-brand-bg rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="flex justify-center">{item.icon}</div>
                <h3 className="text-xl font-bold text-brand-primary mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Layanan Section */}
      <section id="layanan" className="py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-4">Jasa Layanan Kami</h2>
            <div className="w-24 h-1 bg-brand-secondary mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Pengetikan & Edit Dokumen", icon: <Keyboard size={32} />, desc: "Ketik dokumen, Edit PDF, Desain Banner & CV" },
              { title: "Fotokopi", icon: <Copy size={32} />, desc: "Hitam Putih, Berwarna, Bolak-balik (A5 s/d A3)" },
              { title: "Print & Cetak Foto", icon: <Printer size={32} />, desc: "Cetak Dokumen & Foto dengan pilihan kertas lengkap" },
              { title: "Scan Dokumen", icon: <Scan size={32} />, desc: "Scan resolusi tinggi (Max A3) ke format JPG/PDF" },
              { title: "Laminating", icon: <Layers size={32} />, desc: "Laminating Max A3 & Pasang Anti Gores ID Card" },
              { title: "Penjilidan", icon: <BookOpen size={32} />, desc: "Jilid Lakban dan Jilid Spiral (Kawat & Plastik)" },
              { title: "Cetak ID Card", icon: <CreditCard size={32} />, desc: "Cetak KTP, BPJS, ATM, dan aneka kartu identitas" },
              { title: "Burning & Copy", icon: <Disc size={32} />, desc: "Burning CD/DVD & Pindah Data (HP/Flashdisk)" },
              { title: "Potong Kertas", icon: <Scissors size={32} />, desc: "Jasa potong menggunakan mesin untuk aneka ukuran" },
              { title: "Daftar Online", icon: <Globe size={32} />, desc: "Pembuatan NIB, NPWP, Daftar Sekolah, dll" },
              { title: "Rental & Service", icon: <Monitor size={32} />, desc: "Rental PC, Install Ulang, Servis & Upgrade PC" },
              { title: "ATK & Harian", icon: <ShoppingBag size={32} />, desc: "Menyediakan ATK, Snack, Minuman & Parfum" }
            ].map((service, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group border border-gray-100">
                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-brand-primary mb-4 group-hover:bg-brand-primary group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{service.title}</h3>
                <p className="text-sm text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pembayaran Section */}
      <section id="pembayaran" className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-4">Metode Pembayaran</h2>
            <div className="w-24 h-1 bg-brand-secondary mx-auto rounded-full mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kami menerima berbagai metode pembayaran untuk kemudahan transaksi Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* SeaBank */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center hover:border-brand-secondary transition-colors duration-300">
              <img src="/seabanklogo.png" alt="SeaBank" className="h-12 mx-auto mb-4 object-contain" />
              <h3 className="font-bold text-gray-800 text-lg mb-1">SeaBank</h3>
              <p className="text-gray-600 font-mono font-medium">9017 6053 6135</p>
              <p className="text-gray-500 text-sm mt-1">a.n. Desiana Wanti</p>
            </div>

            {/* BCA */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center hover:border-brand-secondary transition-colors duration-300">
              <img src="/bcalogo.png" alt="BCA" className="h-12 mx-auto mb-4 object-contain" />
              <h3 className="font-bold text-gray-800 text-lg mb-1">BCA</h3>
              <p className="text-gray-600 font-mono font-medium">661 089 7337</p>
              <p className="text-gray-500 text-sm mt-1">a.n. Desiana Wanti</p>
            </div>

            {/* Neobank */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center hover:border-brand-secondary transition-colors duration-300">
              <img src="/neobanklogo.png" alt="Neobank" className="h-12 mx-auto mb-4 object-contain" />
              <h3 className="font-bold text-gray-800 text-lg mb-1">Neobank</h3>
              <p className="text-gray-600 font-mono font-medium">5859 4594 0665 6578</p>
              <p className="text-gray-500 text-sm mt-1">a.n. Desiana Wanti</p>
            </div>

            {/* QRIS */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center hover:border-brand-secondary transition-colors duration-300 flex flex-col justify-between">
              <div>
                <img src="/qrislogo.png" alt="QRIS" className="h-12 mx-auto mb-4 object-contain" />
                <h3 className="font-bold text-gray-800 text-lg mb-1">All Variant QRIS</h3>
                <p className="text-gray-500 text-sm mb-4">Scan untuk semua e-Wallet</p>
              </div>
              <button
                onClick={() => setShowQrisModal(true)}
                className="w-full bg-brand-primary text-white py-2 rounded-lg font-semibold hover:bg-blue-900 transition-colors"
              >
                Tampilkan QR
              </button>
            </div>
          </div>
        </div>

        {/* QRIS Modal */}
        {showQrisModal && (
          <div className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl p-8 max-w-sm w-full relative shadow-2xl text-center">
              <button
                onClick={() => setShowQrisModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors"
              >
                <X size={24} />
              </button>
              <h3 className="text-2xl font-bold text-brand-primary mb-2">Scan QRIS</h3>
              <p className="text-gray-500 mb-6">Gunakan aplikasi e-Wallet atau m-Banking Anda</p>
              <div className="bg-gray-100 p-4 rounded-xl inline-block mb-6 border border-gray-200">
                <img src="/qrisznz.png" alt="QR Code QRIS" className="w-48 h-48 mx-auto object-contain" />
              </div>
              <p className="font-semibold text-gray-800 text-lg">ZnZ Fotokopi</p>
            </div>
          </div>
        )}
      </section>

      {/* Kontak Section */}
      <section id="kontak" className="py-20 bg-brand-bg relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-primary rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-10 md:p-16 text-white flex flex-col justify-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Hubungi Kami</h2>
              <p className="text-blue-100 mb-10 text-lg">Punya pertanyaan atau butuh layanan cepat? Jangan ragu untuk menghubungi kami melalui kontak di bawah ini.</p>

              <div className="space-y-6">
                <div className="flex items-start">
                  <Phone className="text-brand-secondary mt-1 mr-4 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold text-lg">Telepon & WhatsApp</h4>
                    <p className="text-blue-100 mt-1">+62 859 5936 8761</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Clock className="text-brand-secondary mt-1 mr-4 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold text-lg">Jam Operasional</h4>
                    <p className="text-blue-100 mt-1">Minggu - Jumat: 06.00 – 19.00 WIB<br />Sabtu: 08.00 – 19.00 WIB</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="text-brand-secondary mt-1 mr-4 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold text-lg">Lokasi Kami</h4>
                    <p className="text-blue-100 mt-1">Jl. Anantakupa Raya Komplek
                      Deppen HBTB Blok B3 No.5
                      RT.04/17 Sukatani, Tapos,
                      Depok, Indonesia</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <a
                  href="https://api.whatsapp.com/send/?phone=6285959368761&text&type=phone_number&app_absent=0"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full transition-colors duration-300"
                >
                  <Send className="mr-2" size={20} /> Chat via WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:w-1/2 bg-gray-200 min-h-[300px] relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.0565186633653!2d106.88857834471027!3d-6.386707963947051!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69eb7f4e782955%3A0xfa1f388203543b00!2sZnZ%20Fotokopi%20Deppen!5e0!3m2!1sen!2sid!4v1782747986693!5m2!1sen!2sid"
                className="absolute inset-0 w-full h-full"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Karir / Formulir Karyawan Section */}
      <section id="karir" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-4">Formulir Registrasi</h2>
            <div className="w-24 h-1 bg-brand-secondary mx-auto rounded-full mb-6"></div>
            <p className="text-gray-600 text-lg">Tertarik bergabung di ZnZ Fotokopi? Isi formulir di bawah ini</p>
          </div>

          <div className="bg-brand-bg p-8 md:p-10 rounded-xs shadow-lg border border-gray-100">
            <h3 className="text-2xl font-bold text-brand-primary mb-6 text-center">Keuntungan Bergabung Dengan Kami</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">




              <div className="flex items-start gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-50 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-50 text-brand-primary rounded-xl flex items-center justify-center flex-shrink-0">
                  <BookOpen size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1">Pengembangan Skill</h4>
                  <p className="text-sm text-gray-600">Kesempatan belajar mengoperasikan berbagai mesin cetak dan dasar-dasar desain.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-50 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-50 text-brand-primary rounded-xl flex items-center justify-center flex-shrink-0">
                  <CheckCircle size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1">Lingkungan Ramah</h4>
                  <p className="text-sm text-gray-600">Suasana kerja yang nyaman, suportif, dan mengedepankan rasa kekeluargaan.</p>
                </div>
              </div>
            </div>

            <div className="text-center bg-white p-8 rounded-2xl shadow-sm border border-brand-secondary/30 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-brand-secondary"></div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Siap untuk bergabung bersama ZnZ Fotokopi?</h3>
              <p className="text-gray-600 mb-8 max-w-lg mx-auto">Silakan isi formulir pendaftaran melalui tautan Google Form di bawah ini. Kami tunggu partisipasi Anda!</p>
              <a
                href="https://forms.gle/unC8AFBNjNj3aR6w8"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center bg-brand-primary hover:bg-blue-900 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-lg w-full sm:w-auto"
              >
                <FileText className="mr-3" size={24} /> Isi Formulir di Google Form
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-primary text-white pt-16 pb-8 border-t-4 border-brand-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6 text-center md:text-left">
            <div>
              <h3 className="text-2xl font-bold mb-2">ZnZ Fotokopi</h3>
              <p className="text-blue-200">Solusi Cetak & Fotokopi Terbaik Anda.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-blue-200 hover:text-white transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
          <div className="border-t border-blue-800 pt-8 flex flex-col items-center gap-4">
            {/* Visitor Counter */}
            <div className="flex flex-col items-center gap-2">
              <p className="text-blue-400 text-xs uppercase tracking-widest font-semibold">Jumlah Pengunjung</p>
              <div
                id="sfcfuk49hws9ghfnwxdwfhwprsy3wgds69c"
                className="opacity-90 hover:opacity-100 transition-opacity duration-300"
              ></div>
              <noscript>
                <a href="https://www.freecounterstat.com" title="counter for website">
                  <img
                    src="https://counter11.optistats.ovh/private/freecounterstat.php?c=fuk49hws9ghfnwxdwfhwprsy3wgds69c"
                    border="0"
                    title="counter for website"
                    alt="counter for website"
                  />
                </a>
              </noscript>
            </div>
            <p className="text-blue-300 text-sm">&copy; 2026 ZnZ Fotokopi. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
