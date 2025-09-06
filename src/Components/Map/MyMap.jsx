import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import locations from "../alldata/mapData";
// Custom marker
const customIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Zoom üçün component
function MapSelector({ selectedCoords }) {
  const map = useMap();
  if (selectedCoords) {
    map.setView(selectedCoords, 14); // seçilmiş marker-ə zoom
  }
  return null;
}

export default function MyMap() {
  const [selectedLocation, setSelectedLocation] = useState(null);

  return (
    <div style={{ width: "90%", margin: "20px auto", textAlign: "center" }}>
      {/* Balaca dropdown */}
      <select
        value={selectedLocation?.id || ""}
        onChange={(e) => {
          const loc = locations.find((l) => l.id === Number(e.target.value));
          setSelectedLocation(loc);
        }}
        style={{
          width: "200px",
          padding: "5px 8px",
          fontSize: "14px",
          marginBottom: "15px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          outline: "none",
          backgroundColor: "#fff",
        }}
      >
        <option value="">Filial seçin</option>
        {locations.map((loc) => (
          <option key={loc.id} value={loc.id}>
            {loc.name}
          </option>
        ))}
      </select>

      {/* Xəritə */}
      <MapContainer
        center={[40.389, 49.845]} // Bakı mərkəz
        zoom={11}
        style={{ height: "400px", width: "100%", borderRadius: "12px" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {locations.map((loc) => (
          <Marker key={loc.id} position={loc.coords} icon={customIcon}>
            <Popup>
              <b>{loc.name}</b> <br />
              {loc.desc} <br />
              <a href={`tel:${loc.phone1}`}>{loc.phone1}</a> <br />
              <a href={`tel:${loc.phone2}`}>{loc.phone2}</a>
            </Popup>
          </Marker>
        ))}

        {/* Seçilmiş marker-ə zoom */}
        {selectedLocation && <MapSelector selectedCoords={selectedLocation.coords} />}
      </MapContainer>
    </div>
  );
}
