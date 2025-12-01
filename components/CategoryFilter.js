// components/CategoryFilter.js
import { useState } from "react";
const CATS = [
  { id: "futsal", name: "Futsal" },
  { id: "badminton", name: "Badminton" },
  { id: "basketball", name: "Basketball" },
  { id: "football", name: "Football" },
  { id: "gym", name: "Gym" },
  { id: "swimming", name: "Swimming" }
];

export default function CategoryFilter({ onChange }) {
  const [selected, setSelected] = useState([]);
  const toggle = id => {
    const nxt = selected.includes(id) ? selected.filter(s => s !== id) : [...selected, id];
    setSelected(nxt);
    onChange(nxt);
  };
  return (
    <div className="mt-4">
      <h3 className="text-sm font-semibold mb-2">Filter Kategori</h3>
      <div className="flex flex-wrap gap-2">
        {CATS.map(c => (
          <button key={c.id} type="button" onClick={() => toggle(c.id)} className={`px-3 py-1 rounded-md border ${selected.includes(c.id) ? "bg-blue-600 text-white" : "bg-white text-gray-700"}`}>
            {c.name}
          </button>
        ))}
      </div>
    </div>
  );
}
