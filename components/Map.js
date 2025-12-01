// components/Map.js
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
import { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// === CUSTOM MARKER ===
const customMarker = L.icon({
  iconUrl: "/icons/marker.png",   // pastikan file ini ada
  iconSize: [30, 45],
  iconAnchor: [15, 45],
});

// === RECENTER COMPONENT ===
function Recenter({ lat, lon }) {
  const map = useMap();
  useEffect(() => {
    if (lat && lon) map.setView([lat, lon], 14);
  }, [lat, lon]);
  return null;
}

export default function MapOSM({ userLocation, places = [], routes = [] }) {

  const center = userLocation
    ? [userLocation.lat, userLocation.lon]
    : [-7.7956, 110.3695];

  return (
    <div className="map-wrapper" style={{ height: "100%", width: "100%" }}>
      <MapContainer
        center={center}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
        className="map-full"
      >

        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {/* USER LOCATION */}
        {userLocation && (
          <>
            <Marker
              position={[userLocation.lat, userLocation.lon]}
              icon={customMarker}
            >
              <Popup>Lokasiku</Popup>
            </Marker>
            <Recenter lat={userLocation.lat} lon={userLocation.lon} />
          </>
        )}

        {/* PLACES */}
        {places.map((p) => (
          <Marker
            key={p.id || `${p.lat}-${p.lon}`}
            position={[p.lat, p.lon]}
            icon={customMarker}
          >
            <Popup>
              <div className="max-w-xs">
                <div className="font-semibold">{p.name}</div>
                <div className="text-xs text-gray-500">{p.category}</div>
                <div className="text-xs text-gray-400">
                  {p.description || p.display_name}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* ROUTES */}
        {routes.length > 0 &&
          routes.map((r, idx) => (
            <Polyline
              key={idx}
              positions={r.geometry.map((pt) => [pt.lat, pt.lng])}
              pathOptions={{
                color: idx === 0 ? "blue" : "#94a3b8",
                weight: idx === 0 ? 5 : 4,
              }}
            />
          ))}
      </MapContainer>
    </div>
  );
}
