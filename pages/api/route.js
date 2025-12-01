// pages/api/route.js
import fetch from "node-fetch";

export default async function handler(req, res) {
  try {
    const src = req.query.src; // "lon,lat"
    const dst = req.query.dst; // "lon,lat"
    if (!src || !dst) return res.status(400).json({ error: "src and dst required" });

    const key = process.env.ORS_API_KEY;
    if (!key) return res.status(500).json({ error: "ORS_API_KEY not set" });

    const [sx, sy] = src.split(",").map(Number);
    const [dx, dy] = dst.split(",").map(Number);

    const url = "https://api.openrouteservice.org/v2/directions/driving-car/geojson";
    const body = {
      coordinates: [[sx, sy], [dx, dy]],
      options: { alternative_routes: { target_count: 3, share_factor: 0.6, weight_factor: 2.5 } }
    };

    const r = await fetch(url, {
      method: "POST",
      headers: { Authorization: key, "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    const js = await r.json();
    if (!js.features || js.features.length === 0) return res.status(500).json({ error: "ors empty", details: js });

    const routes = js.features.map(f => {
      const coords = f.geometry.coordinates.map(([lon, lat]) => ({ lat, lng: lon }));
      const summary = f.properties && f.properties.summary ? f.properties.summary : {};
      return { geometry: coords, summary };
    });

    routes.sort((a,b) => (a.summary.distance || Infinity) - (b.summary.distance || Infinity));

    res.json({ routes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}
