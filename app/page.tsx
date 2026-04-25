"use client";

import React, { useState, useEffect } from "react";
import {
  Calendar,
  User,
  ArrowRight,
  MapPin,
  Mail,
  Phone,
  // Instagram,
  // Facebook,
  // Youtube,
  Menu,
  X,
  Heart,
} from "lucide-react";

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Injeksi Font Plus Jakarta Sans secara dinamis
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const newsData = [
    {
      id: 1,
      category: "Event",
      date: "24 April 2024",
      author: "Admin FOJB",
      title: "Rapat Koordinasi Wilayah: Menuju Jabar Juara Lahir Batin",
      desc: "Forum OSIS Jawa Barat sukses menggelar rapat koordinasi yang dihadiri oleh perwakilan pengurus dari 27 kabupaten dan kota...",
      image:
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=600",
    },
    {
      id: 2,
      category: "Opini",
      date: "22 April 2024",
      author: "Duta Pelajar",
      title: "Pentingnya Karakter di Era Digital bagi Pelajar",
      desc: "Menghadapi tantangan teknologi yang semakin masif, karakter kepemimpinan harus tetap menjadi fondasi utama bagi setiap pengurus...",
      image:
        "https://images.unsplash.com/photo-1544531585-9847b68c8c86?auto=format&fit=crop&q=80&w=600",
    },
    {
      id: 3,
      category: "Prestasi",
      date: "20 April 2024",
      author: "Admin FOJB",
      title: "Delegasi FOJB Menangkan Lomba Inovasi Nasional",
      desc: "Kabar gembira datang dari tim riset Forum OSIS Jawa Barat yang berhasil membawa pulang medali emas dalam kompetisi...",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600",
    },
  ];

  return (
    <div
      className="min-h-screen bg-slate-50 text-slate-800 selection:bg-green-100 selection:text-green-700"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* Background Gradient Layer */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(135deg,rgba(46,204,113,0.1)_0%,rgba(241,196,15,0.05)_50%,rgba(41,128,185,0.1)_100%)]"></div>
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-green-200 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-blue-200 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
      </div>

      {/* Navigation */}
      <nav
        className={`fixed top-5 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl z-50 transition-all duration-500`}
      >
        <div
          className={`bg-white/70 backdrop-blur-xl border border-white/30 rounded-[24px] shadow-lg transition-all duration-500 ${isScrolled ? "py-3 px-6" : "py-4 px-6"}`}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm overflow-hidden p-1 border border-slate-100">
                <img
                  src="https://res.cloudinary.com/dkyrt7p6q/image/upload/v1740316447/fojb_logo.png"
                  alt="Logo FOJB"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h1 className="text-sm font-extrabold tracking-tight text-slate-800 leading-tight">
                  FORUM OSIS
                </h1>
                <p className="text-[10px] font-bold text-slate-500 tracking-widest uppercase">
                  Jawa Barat
                </p>
              </div>
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center space-x-8">
              {["Beranda", "Berita", "Program", "Wilayah"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-bold text-slate-600 hover:text-green-600 transition-colors tracking-tight"
                >
                  {item}
                </a>
              ))}
              <button className="bg-gradient-to-r from-[#2ecc71] to-[#27ae60] text-white px-6 py-2 rounded-xl text-sm font-extrabold shadow-lg shadow-green-500/20 hover:scale-105 active:scale-95 transition-all tracking-tight">
                Gabung
              </button>
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden text-slate-700 p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? "max-h-96 mt-4 opacity-100" : "max-h-0 opacity-0"}`}
          >
            <div className="flex flex-col space-y-4 py-4 border-t border-slate-100">
              {["Beranda", "Berita", "Program", "Wilayah"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-sm font-bold text-slate-600 px-2"
                >
                  {item}
                </a>
              ))}
              <button className="bg-gradient-to-r from-[#2ecc71] to-[#27ae60] text-white w-full py-3 rounded-xl font-extrabold shadow-lg">
                Daftar Sekarang
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative z-10 pt-48 pb-20 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="animate-in fade-in slide-in-from-bottom-5 duration-700">
            <span className="inline-block py-1.5 px-4 bg-green-100 text-green-700 rounded-full text-xs font-extrabold mb-6 tracking-wider uppercase">
              Membangun Kepemimpinan Muda
            </span>
            <h2 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-8 tracking-tighter">
              Wadah Kolaborasi <br />
              <span className="bg-gradient-to-r from-[#2ecc71] to-[#2980b9] bg-clip-text text-transparent">
                OSIS Se-Jawa Barat
              </span>
            </h2>
            <p className="text-slate-600 text-lg mb-10 max-w-lg leading-relaxed font-medium">
              Menjadi pusat informasi, koordinasi, dan inspirasi bagi seluruh
              pengurus OSIS di Tanah Pasundan. Maju bersama untuk generasi
              unggul.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-gradient-to-r from-[#2ecc71] to-[#27ae60] text-white px-8 py-4 rounded-2xl font-extrabold flex items-center gap-2 shadow-xl shadow-green-500/20 hover:scale-105 transition-all">
                Baca Berita Terbaru <ArrowRight size={18} />
              </button>
              <button className="bg-white border border-slate-200 px-8 py-4 rounded-2xl font-extrabold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
                Tentang Kami
              </button>
            </div>
          </div>

          <div className="relative animate-in zoom-in duration-1000 delay-200">
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl relative border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1523240715630-341624a99144?auto=format&fit=crop&q=80&w=800"
                alt="Siswa Berdiskusi"
                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </header>

      {/* News Section */}
      <section
        id="berita"
        className="relative z-10 py-24 bg-white/30 backdrop-blur-sm border-y border-white/20"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
              <h3 className="text-4xl font-extrabold text-slate-900 tracking-tight">
                Berita & Artikel
              </h3>
              <p className="text-slate-500 mt-3 text-lg font-medium">
                Update kegiatan terkini dari Forum OSIS Jawa Barat.
              </p>
            </div>
            <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
              {["Semua", "Event", "Edukasi", "Wilayah"].map((cat, idx) => (
                <button
                  key={cat}
                  className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all tracking-tight ${idx === 0 ? "bg-green-600 text-white shadow-lg shadow-green-600/20" : "bg-white text-slate-600 hover:bg-slate-100"}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {newsData.map((item) => (
              <div
                key={item.id}
                className="group bg-white/80 backdrop-blur-md rounded-[2.5rem] overflow-hidden border border-white/50 hover:border-green-400 hover:-translate-y-2 transition-all duration-500 shadow-sm hover:shadow-2xl hover:shadow-green-900/5"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    alt={item.title}
                  />
                  <span className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-1.5 rounded-xl text-[10px] font-extrabold uppercase tracking-widest text-green-700 shadow-sm">
                    {item.category}
                  </span>
                </div>
                <div className="p-8">
                  <div className="flex items-center text-[12px] text-slate-400 mb-4 space-x-4 font-bold tracking-tight">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-green-500" />{" "}
                      {item.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <User size={14} className="text-green-500" />{" "}
                      {item.author}
                    </span>
                  </div>
                  <h4 className="text-xl font-extrabold text-slate-800 mb-4 leading-tight group-hover:text-green-600 transition-colors line-clamp-2 tracking-tight">
                    {item.title}
                  </h4>
                  <p className="text-slate-500 text-sm leading-relaxed mb-8 line-clamp-3 font-medium">
                    {item.desc}
                  </p>
                  <a
                    href="#"
                    className="inline-flex items-center text-sm font-extrabold text-green-600 group/btn tracking-tight"
                  >
                    Baca Selengkapnya
                    <ArrowRight
                      size={16}
                      className="ml-2 transition-transform group-hover/btn:translate-x-2"
                    />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 flex justify-center">
            <button className="bg-slate-900 text-white px-12 py-4 rounded-2xl font-extrabold hover:shadow-2xl hover:scale-105 transition-all tracking-tight">
              Lihat Semua Arsip Berita
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-slate-900 text-slate-300 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-4 mb-8">
              <img
                src="https://res.cloudinary.com/dkyrt7p6q/image/upload/v1740316447/fojb_logo.png"
                className="w-14 h-14 grayscale brightness-[5] opacity-90"
                alt="Logo FOJB Footer"
              />
              <div>
                <h2 className="text-2xl font-extrabold text-white tracking-tighter">
                  FORUM OSIS JAWA BARAT
                </h2>
                <p className="text-[10px] text-slate-500 font-extrabold uppercase tracking-[0.2em] mt-1">
                  Wadah Persatuan Pelajar Jawa Barat
                </p>
              </div>
            </div>
            <p className="max-w-md text-slate-400 leading-relaxed text-lg mb-10 font-medium">
              Organisasi koordinasi resmi tingkat provinsi bagi pengurus OSIS
              SMA/SMK/MA se-Jawa Barat. Menjunjung tinggi kolaborasi, inovasi,
              dan integritas.
            </p>
            {/* <div className="flex space-x-5">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center hover:bg-green-600 hover:scale-110 transition-all"
                >
                  <Icon size={20} className="text-white" />
                </a>
              ))}
            </div> */}
          </div>

          <div>
            <h4 className="text-white font-extrabold text-lg mb-8 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-8 after:h-1 after:bg-green-500 after:rounded-full tracking-tight">
              Navigasi
            </h4>
            <ul className="space-y-5 text-sm font-bold tracking-tight">
              {[
                "Profil Organisasi",
                "Program Kerja",
                "Daftar Wilayah",
                "Hubungi Kami",
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="hover:text-green-500 transition-colors flex items-center gap-2"
                  >
                    {" "}
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-extrabold text-lg mb-8 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-8 after:h-1 after:bg-green-500 after:rounded-full tracking-tight">
              Kontak
            </h4>
            <ul className="space-y-6 text-sm font-medium">
              <li className="flex items-start space-x-4">
                <MapPin size={20} className="text-green-500 shrink-0" />
                <span className="leading-relaxed">
                  Bandung, Jawa Barat,
                  <br />
                  Indonesia
                </span>
              </li>
              <li className="flex items-center space-x-4">
                <Mail size={20} className="text-green-500 shrink-0" />
                <span>humas@fojb.or.id</span>
              </li>
              <li className="flex items-center space-x-4">
                <Phone size={20} className="text-green-500 shrink-0" />
                <span>+62 812-XXXX-XXXX</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-24 pt-10 border-t border-slate-800 text-center">
          <p className="text-sm text-slate-500 font-bold tracking-tight">
            © {new Date().getFullYear()} Forum OSIS Jawa Barat. Made with{" "}
            <Heart
              size={14}
              className="inline-block text-red-500 mx-1 fill-current"
            />{" "}
            for Jabar Juara.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
