// pages/about.js
export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-2">About — Aplikasi Pencari Lapangan Jogja</h1>
        <p className="text-gray-600 mb-4">
          Aplikasi ini dibuat untuk tugas kuliah — menggunakan Google Maps (Places + Directions) untuk mencari lapangan olahraga, menampilkan rute alternatif, dan analisis spasial sederhana.
        </p>
        <h3 className="font-semibold">Fitur</h3>
        <ul className="list-disc pl-6 mt-2">
          <li>Ambil lokasi pengguna via GPS</li>
          <li>Pencarian lokasi lewat Google Places</li>
          <li>Filter kategori</li>
          <li>Rute alternatif & rute terpendek via Google Directions</li>
          <li>Analisis spasial: nearest & counts</li>
        </ul>
      </div>
    </div>
  );
}
