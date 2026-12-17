
import { useState, useEffect } from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  ZoomControl,
  useMap
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./MapView.css";

const locations = [
  // TRAFFIC MONITORING
  {
    id: 1,
    name: "Central Traffic Monitoring",
    type: "Traffic",
    position: [13.0827, 80.2707],
    status: "Moderate traffic",
    color: "#f59e0b"
  },
  {
    id: 2,
    name: "North Chennai Traffic Zone",
    type: "Traffic",
    position: [13.1155, 80.2932],
    status: "Traffic flow monitoring",
    color: "#f59e0b"
  },
  {
    id: 3,
    name: "South Chennai Traffic Zone",
    type: "Traffic",
    position: [13.0358, 80.2209],
    status: "Traffic monitoring active",
    color: "#f59e0b"
  },
  {
    id: 4,
    name: "West Chennai Traffic Zone",
    type: "Traffic",
    position: [13.0752, 80.1852],
    status: "Moderate traffic",
    color: "#f59e0b"
  },
  {
    id: 5,
    name: "East Chennai Traffic Zone",
    type: "Traffic",
    position: [13.0938, 80.2924],
    status: "Traffic flow normal",
    color: "#f59e0b"
  },

  // SMART PARKING
  {
    id: 6,
    name: "Central Smart Parking",
    type: "Parking",
    position: [13.0674, 80.2376],
    status: "Parking available",
    color: "#22c55e"
  },
  {
    id: 7,
    name: "North Parking Zone",
    type: "Parking",
    position: [13.1264, 80.2791],
    status: "Parking spaces available",
    color: "#22c55e"
  },
  {
    id: 8,
    name: "West Parking Zone",
    type: "Parking",
    position: [13.0841, 80.1975],
    status: "Parking monitoring active",
    color: "#22c55e"
  },
  {
    id: 9,
    name: "South Parking Zone",
    type: "Parking",
    position: [13.0251, 80.2057],
    status: "Parking availability monitored",
    color: "#22c55e"
  },
  {
    id: 10,
    name: "East Parking Zone",
    type: "Parking",
    position: [13.0735, 80.2912],
    status: "Parking available",
    color: "#22c55e"
  },

  // POLLUTION MONITORING
  {
    id: 11,
    name: "Central Air Quality Zone",
    type: "Pollution",
    position: [13.0569, 80.2425],
    status: "Monitoring active",
    color: "#06b6d4"
  },
  {
    id: 12,
    name: "North Air Quality Zone",
    type: "Pollution",
    position: [13.1351, 80.2873],
    status: "Air quality monitoring",
    color: "#06b6d4"
  },
  {
    id: 13,
    name: "West Air Quality Zone",
    type: "Pollution",
    position: [13.1012, 80.1837],
    status: "Environmental monitoring active",
    color: "#06b6d4"
  },
  {
    id: 14,
    name: "South Air Quality Zone",
    type: "Pollution",
    position: [13.0185, 80.2324],
    status: "Air quality monitored",
    color: "#06b6d4"
  },
  {
    id: 15,
    name: "East Air Quality Zone",
    type: "Pollution",
    position: [13.0917, 80.3021],
    status: "Monitoring active",
    color: "#06b6d4"
  },

  // EMERGENCY RESPONSE
  {
    id: 16,
    name: "Central Emergency Response",
    type: "Emergency",
    position: [13.0475, 80.2090],
    status: "Response unit available",
    color: "#ef4444"
  },
  {
    id: 17,
    name: "North Emergency Point",
    type: "Emergency",
    position: [13.1452, 80.2993],
    status: "Emergency monitoring active",
    color: "#ef4444"
  },
  {
    id: 18,
    name: "West Emergency Point",
    type: "Emergency",
    position: [13.1123, 80.1705],
    status: "Response unit monitored",
    color: "#ef4444"
  },
  {
    id: 19,
    name: "South Emergency Point",
    type: "Emergency",
    position: [13.0097, 80.2151],
    status: "Response unit available",
    color: "#ef4444"
  },
  {
    id: 20,
    name: "East Emergency Point",
    type: "Emergency",
    position: [13.0823, 80.3065],
    status: "Emergency response monitored",
    color: "#ef4444"
  }
];

// Custom Marker Icon
function createIcon(color) {
  return L.divIcon({
    className: "custom-map-marker",
    html: `<div style="
      width:18px;
      height:18px;
      background:${color};
      border:3px solid white;
      border-radius:50%;
      box-shadow:0 0 14px ${color};
    "></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9]
  });
}

// AUTO FIT BOUNDS
function FitBounds({ selected }) {
  const map = useMap();

  useEffect(() => {
    const filtered = locations.filter(
      (item) => selected === "All" || item.type === selected
    );

    if (filtered.length > 0) {
      const bounds = L.latLngBounds(
        filtered.map((item) => item.position)
      );

      map.fitBounds(bounds, {
        padding: [40, 40],
        maxZoom: 13,
        animate: true
      });
    }
  }, [map, selected]);

  return null;
}

// MAP RESET CONTROL
function MapControls() {
  const map = useMap();

  return (
    <button
      className="map-reset"
      onClick={() => {
        const bounds = L.latLngBounds(
          locations.map((item) => item.position)
        );

        map.fitBounds(bounds, {
          padding: [40, 40],
          maxZoom: 13,
          animate: true
        });
      }}
    >
      Reset Map
    </button>
  );
}

// MAIN MAP VIEW
export default function MapView() {
  const [selected, setSelected] = useState("All");

  const center = [13.0827, 80.2707];

  const filteredLocations = locations.filter(
    (item) => selected === "All" || item.type === selected
  );

  return (
    <div className="map-section">

      <div className="map-toolbar">
        <div>
          <span className="map-eyebrow">
            GEO INTELLIGENCE
          </span>

          <h2>Smart City Map</h2>

          <p>
            Explore city infrastructure and monitoring locations.
          </p>
        </div>

        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className="map-filter"
        >
          <option value="All">All Locations</option>
          <option value="Traffic">Traffic</option>
          <option value="Parking">Parking</option>
          <option value="Pollution">Pollution</option>
          <option value="Emergency">Emergency</option>
        </select>
      </div>

      <div className="map-layout">

        <div className="map-container">

          <MapContainer
            center={center}
            zoom={12}
            scrollWheelZoom={true}
            zoomControl={false}
            className="leaflet-map"
          >

            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* AUTO ZOOM TO SELECTED LOCATIONS */}
            <FitBounds selected={selected} />

            <ZoomControl position="bottomright" />

            {filteredLocations.map((item) => (
              <Marker
                key={item.id}
                position={item.position}
                icon={createIcon(item.color)}
              >
                <Popup>
                  <strong>{item.name}</strong>
                  <br />
                  Type: {item.type}
                  <br />
                  Status: {item.status}
                </Popup>
              </Marker>
            ))}

            {/* RESET TO ALL LOCATIONS */}
            <MapControls />

          </MapContainer>

        </div>

        <div className="location-list">

          <h3>Monitoring Locations</h3>

          <p>
            {filteredLocations.length} locations displayed
          </p>

          {filteredLocations.map((item) => (
            <div className="location-card" key={item.id}>

              <span
                className="location-dot"
                style={{ background: item.color }}
              />

              <div>
                <strong>{item.name}</strong>
                <small>{item.type}</small>
                <small>{item.status}</small>
              </div>

            </div>
          ))}

          {filteredLocations.length === 0 && (
            <p>No locations found.</p>
          )}

        </div>

      </div>

      <p className="map-disclaimer">
        Demo monitoring locations in Chennai.
        These are illustrative markers, not verified live city data.
      </p>

    </div>
  );
}
