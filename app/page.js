'use client';
import Swal from 'sweetalert2';

export default function Home() {
  // Ganti link ini dengan URL Google Form masing-masing
  const linkPagi = 'https://forms.gle/Jms8HZcrrwM4nUwe9'; // Ganti dengan link form pagi
  const linkSore = 'https://forms.gle/76KMq6q6E2vKZx2HA'; // Ganti dengan link form sore

  // const handleClick = (link, shift) => {
  //   // Bisa tambahkan tracking atau konfirmasi sebelum redirect
  //   if (confirm(`Anda akan diarahkan ke form Daftar Hadir ${shift}. Lanjutkan?`)) {
  //     window.open(link, '_blank'); // Buka di tab baru
  //   }
  // };
  const handleClick = (link, shift) => {
    const icon = shift === 'Kedatangan' ? '☀️' : '🌙';
    
    Swal.fire({
      title: `Daftar Hadir ${shift}`,
      html: `
        <p class="text-[#3f5e7a]">Anda akan diarahkan ke form Google untuk mengisi daftar hadir ${shift}.</p>
        <p class="text-xs text-[#8a9fb5] mt-2">Pastikan Anda sudah login dengan akun Google</p>
      `,
      icon: 'info',
      iconColor: '#0b2b4b',
      showCancelButton: true,
      confirmButtonColor: '#0b2b4b',
      cancelButtonColor: '#95a9c0',
      confirmButtonText: 'Lanjutkan →',
      cancelButtonText: 'Batal',
      reverseButtons: false,
      background: '#ffffff',
      customClass: {
        popup: 'rounded-2xl',
        title: 'text-[#0b2b4b] text-xl font-bold',
        confirmButton: 'px-6 py-2.5 rounded-xl font-medium',
        cancelButton: 'px-6 py-2.5 rounded-xl font-medium',
      }
    }).then((result) => {
      if (result.isConfirmed) {
        window.open(link, '_blank');
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#f4f7fc] flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Kartu Utama */}
        <div className="bg-white rounded-3xl shadow-[0_20px_60px_rgba(0,20,50,0.12)] p-6 md:p-10">
          
          {/* Header */}
          <div className="text-center mb-10">
           <div className="flex justify-center mb-4">
              <div className="w-20 h-20 md:w-24 md:h-24 relative">
                <img
                  src="/PLN_Logo.png"
                  alt="Logo PLN"
                  width={75}
                  height={75}
                  className="object-contain"
                  
                />
              </div>
            </div>
            <br />
            <h1 className="text-2xl md:text-3xl font-bold text-[#0b2b4b]">
              Daftar Kehadiran Magang 
            </h1>
            <p className="text-sm md:text-base text-[#3f5e7a] font-medium mt-1">
              Elektrikal
            </p>
            <div className="mt-2 inline-block bg-[#eef4fa] px-4 py-1 rounded-full text-xs text-[#1d3e5e]">
              PT PLN (Persero) Pusharlis UP2WIII
            </div>
          </div>

          {/* Dua Tombol Besar */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Tombol Pagi */}
            <button
              onClick={() => handleClick(linkPagi, 'Kedatangan')}
              className="group relative overflow-hidden bg-gradient-to-br from-[#0b2b4b] to-[#1a3f5e] hover:from-[#1a3f5e] hover:to-[#0b2b4b] rounded-2xl p-8 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
              
              <div className="relative z-10 text-white text-left">
                <div className="text-5xl mb-3">🌤️</div>
                <h2 className="text-2xl font-bold">Kedatangan</h2>
                <p className="text-white/80 text-sm mt-1">Paling lambat 07.30</p>
                <div className="mt-4 flex items-center gap-2 text-sm text-white/70 group-hover:text-white/90 transition">
                  <span>Klik untuk isi form</span>
                  <span className="text-xl group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </button>

            {/* Tombol Sore */}
            <button
              onClick={() => handleClick(linkSore, 'Kepulangan')}
              className="group relative overflow-hidden bg-gradient-to-br from-[#1d3e5e] to-[#2c4b6e] hover:from-[#2c4b6e] hover:to-[#1d3e5e] rounded-2xl p-8 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
              
              <div className="relative z-10 text-white text-left">
                <div className="text-5xl mb-3">🌇</div>
                <h2 className="text-2xl font-bold">Kepulangan</h2>
                <p className="text-white/80 text-sm mt-1">Mulai dari 16.00</p>
                <div className="mt-4 flex items-center gap-2 text-sm text-white/70 group-hover:text-white/90 transition">
                  <span>Klik untuk isi form</span>
                  <span className="text-xl group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </button>
          </div>

          {/* Footer */}
          <div className="mt-10 pt-6 border-t border-[#e4ebf2] text-center text-xs text-[#5b7b99]">
            <p>Sistem Daftar Kehadiran Magang Elektrikal</p>
            <p className="mt-1">PT PLN (Persero) Pusharlis UP2WIII © {new Date().getFullYear()}</p>
          </div>
        </div>

        {/* Informasi Tambahan */}
        <div className="mt-6 text-center text-xs text-[#8a9fb5] flex flex-wrap justify-center gap-4">
          <span>📌 Pastikan Anda sudah login dengan akun Google</span>
          <span>•</span>
          <span>🔄 Form akan terbuka di tab baru</span>
        </div>
      </div>
    </div>
  );
}