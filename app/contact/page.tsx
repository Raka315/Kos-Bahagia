import React from "react";

export default function ContactPage() {
  return (
    <div className="bg-[#FFF8EC] min-h-screen">
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-black text-[#546B41] mb-4">Hubungi Kami</h1>
        <p className="text-[#546B41]/70 text-lg max-w-2xl mx-auto">
          Punya pertanyaan seputar Kos Bahagia? Kami siap membantu kamu menemukan hunian terbaik di Kota Bandung.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <div className="bg-white p-10 rounded-[40px] border border-[#DCCCAC] shadow-sm">
              <h2 className="text-2xl font-bold text-[#546B41] mb-8">Informasi Kantor</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="text-2xl">📍</span>
                  <div>
                    <p className="font-bold text-[#546B41]">Alamat</p>
                    <p className="text-[#546B41]/70 text-sm">Jl. Gatot Subroto, Kota Bandung, Jawa Barat, Indonesia.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-2xl">📞</span>
                  <div>
                    <p className="font-bold text-[#546B41]">Telepon / WA</p>
                    <p className="text-[#546B41]/70 text-sm">+62 895-7030-57170</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-2xl">✉️</span>
                  <div>
                    <p className="font-bold text-[#546B41]">Email</p>
                    <p className="text-[#546B41]/70 text-sm">kosbahagia@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative rounded-[40px] overflow-hidden group">
              <img 
                src="/gambar/gambar-kos.png" 
                alt="Kantor Kos Bahagia" 
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[#546B41]/20 group-hover:bg-transparent transition-colors"></div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[40px] border border-[#DCCCAC] shadow-xl">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#546B41] ml-2">Nama Lengkap</label>
                  <input 
                    type="text" 
                    placeholder="Masukkan nama kamu"
                    className="w-full px-6 py-4 rounded-2xl bg-[#FFF8EC]/50 border border-[#DCCCAC] focus:outline-none focus:border-[#546B41] transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#546B41] ml-2">Alamat Email</label>
                  <input 
                    type="email" 
                    placeholder="email@contoh.com"
                    className="w-full px-6 py-4 rounded-2xl bg-[#FFF8EC]/50 border border-[#DCCCAC] focus:outline-none focus:border-[#546B41] transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-[#546B41] ml-2">Subjek</label>
                <select className="w-full px-6 py-4 rounded-2xl bg-[#FFF8EC]/50 border border-[#DCCCAC] focus:outline-none focus:border-[#546B41] transition-colors appearance-none">
                  <option>Tanya Ketersediaan Kamar</option>
                  <option>Keluhan Fasilitas</option>
                  <option>Kerja Sama Bisnis</option>
                  <option>Lainnya</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-[#546B41] ml-2">Pesan</label>
                <textarea 
                  rows={4}
                  placeholder="Apa yang ingin kamu tanyakan?"
                  className="w-full px-6 py-4 rounded-2xl bg-[#FFF8EC]/50 border border-[#DCCCAC] focus:outline-none focus:border-[#546B41] transition-colors resize-none"
                ></textarea>
              </div>

              <button className="w-full bg-[#546B41] text-[#FFF8EC] py-5 rounded-2xl font-bold hover:bg-[#99AD7A] transition-all transform hover:-translate-y-1 shadow-lg shadow-[#546B41]/20">
                Kirim Pesan Sekarang
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}