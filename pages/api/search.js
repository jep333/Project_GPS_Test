// pages/api/search.js
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default async function handler(req, res) {
  const { q = "", categories = "" } = req.query;

  try {
    let query = supabase.from("places").select("*");

    if (q) {
      query = query.ilike("name", `%${q}%`);
    }

    if (categories) {
      const cats = categories.split(",").filter(Boolean);
      if (cats.length > 0) query = query.in("category", cats);
    }

    const { data, error } = await query;

    if (error) {
      console.error(error);
      return res.status(500).json({ error: error.message });
    }

    // pastikan data tidak undefined
    const safe = Array.isArray(data) ? data : [];

    return res.status(200).json({
      results: safe.map(p => ({
        id: p.id,
        name: p.name,
        category: p.category,
        description: p.description,
        lat: p.lat,
        lon: p.lon,
      })),
    });
  } catch (err) {
    console.error("SEARCH API ERROR:", err);
    res.status(500).json({ error: err.message });
  }
}
