// components/SearchBar.js
import { useState } from "react";

export default function SearchBar({ onSearch, placeholder = "Cari: futsal, badminton, gym..." }) {
  const [q, setQ] = useState("");
  const submit = (e) => { e?.preventDefault(); if (!q.trim()) return; onSearch({ q: q.trim() }); };
  return (
    <form onSubmit={submit} className="mb-3">
      <div className="flex gap-2">
        <input value={q} onChange={e => setQ(e.target.value)} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder={placeholder} />
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md">Cari</button>
      </div>
    </form>
  );
}
