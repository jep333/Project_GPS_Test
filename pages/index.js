// pages/index.js
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import InfoPanel from "../components/InfoPanel";

const MapNoSSR = dynamic(() => import("../components/Map"), { ssr: false });

export default function Home() {
  const [userLocation, setUserLocation] = useState(null);
  const [results, setResults] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [analysis, setAnalysis] = useState({});
  const [categoryFilter, setCategoryFilter] = useState([]);
  const [lastQuery, setLastQuery] = useState("");

  // get user GPS
  const getUserLocation = () => {
    if (!navigator.geolocation) return alert("Geolocation not supported");
    navigator.geolocation.getCurrentPosition(
      pos => setUserLocation({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      err => alert("Gagal ambil lokasi: " + err.message)
    );
  };

  const onSearch = async ({ q }) => {
    setLastQuery(q);
    const url = `/api/search?q=${encodeURIComponent(q)}&categories=${encodeURIComponent(categoryFilter.join(","))}`;
    const r = await fetch(url);
    const js = await r.json();
    setResults(js.results || []);
    computeAnalysis(js.results || []);
    console.log("API RESULTS: ", js.results);
  };

  const onFilterChange = async (cats) => {
    setCategoryFilter(cats);
    const url = lastQuery
      ? `/api/search?q=${encodeURIComponent(lastQuery)}&categories=${encodeURIComponent(cats.join(","))}`
      : `/api/search?categories=${encodeURIComponent(cats.join(","))}`;
    const r = await fetch(url);
    const js = await r.json();
    setResults(js.results || []);
    computeAnalysis(js.results || []);
  };

  const onSelectPlace = async (p) => {
    if (!userLocation) { alert("Klik 'Use my location' dulu untuk rute."); return; }
    const src = `${userLocation.lon},${userLocation.lat}`;
    const dst = `${p.lon},${p.lat}`;
    const r = await fetch(`/api/route?src=${encodeURIComponent(src)}&dst=${encodeURIComponent(dst)}`);
    const js = await r.json();
    setRoutes(js.routes || []);
  };

  function computeAnalysis(places) {
    if (!places || places.length === 0) return setAnalysis({});
    if (userLocation) {
      let nearest = null, minDist = Infinity;
      const counts = {};
      const toRad = x => x * Math.PI / 180;
      for (const p of places) {
        const dLat = toRad(p.lat - userLocation.lat);
        const dLon = toRad(p.lon - userLocation.lon);
        const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(userLocation.lat)) * Math.cos(toRad(p.lat)) * Math.sin(dLon / 2) ** 2;
        const dist = 2 * 6371 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        if (dist < minDist) { minDist = dist; nearest = p; }
        counts[p.category || "other"] = (counts[p.category] || 0) + 1;
      }
      setAnalysis({ nearest, minDist, counts });
    } else {
      const counts = {};
      places.forEach(p => counts[p.category || "other"] = (counts[p.category] || 0) + 1);
      setAnalysis({ counts });
    }
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <aside className="sidebar w-80 bg-white border-r p-5 flex flex-col">
        <h2 className="text-2xl font-bold mb-2">Cari Lapangan Jogja</h2>
        <p className="text-sm text-gray-500 mb-4">Cari lapangan olahraga berdasarkan kata kunci atau kategori.</p>

        <button onClick={getUserLocation} className="w-full mb-3 px-4 py-2 rounded-md bg-green-500 text-white hover:bg-green-600">Use my location (GPS)</button>

        <SearchBar onSearch={onSearch} />
        <CategoryFilter onChange={onFilterChange} />

        <div className="mt-4 space-y-2">
          <h3 className="text-sm font-semibold">Hasil Pencarian</h3>
          <div className="max-h-56 overflow-auto">
            {results.length === 0 && <p className="text-sm text-gray-400">Tidak ada hasil</p>}
            {results.map(r => (
              <div key={r.id || r.place_id} className="p-3 border rounded mb-2 hover:bg-slate-50 cursor-pointer" onClick={() => onSelectPlace(r)}>
                <div className="font-semibold">{r.name}</div>
                <div className="text-xs text-gray-500">{r.category}</div>
                <div className="text-xs text-gray-400">{r.description || r.display_name}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-auto"><InfoPanel analysis={analysis} /></div>
      </aside>

      <main className="flex-1 relative">
        <header className="bg-white border-b p-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold">Dashboard</h1>
            <div className="text-sm text-gray-500">Menampilkan lokasi & rute</div>
          </div>
          <div><a href="/about" className="text-sm text-gray-600 hover:text-blue-600">About</a></div>
        </header>

        <div className="p-4 h-[calc(100vh-72px)]">
          <MapNoSSR userLocation={userLocation} places={results} routes={routes} />
        </div>
      </main>
    </div>
  );
}
