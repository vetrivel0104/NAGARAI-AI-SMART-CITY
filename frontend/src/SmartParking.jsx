
import { useState } from "react";
import {
  CarFront,
  ParkingCircle,
  Search,
  CheckCircle2,
  CircleAlert,
  MapPin,
  RefreshCw,
} from "lucide-react";
import "./SmartParking.css";

const initialSlots = [
  { id: "A01", zone: "Zone A", occupied: false },
  { id: "A02", zone: "Zone A", occupied: true },
  { id: "A03", zone: "Zone A", occupied: false },
  { id: "A04", zone: "Zone A", occupied: true },
  { id: "A05", zone: "Zone A", occupied: false },
  { id: "A06", zone: "Zone A", occupied: false },
  { id: "A07", zone: "Zone A", occupied: true },
  { id: "A08", zone: "Zone A", occupied: false },

  { id: "B01", zone: "Zone B", occupied: true },
  { id: "B02", zone: "Zone B", occupied: false },
  { id: "B03", zone: "Zone B", occupied: true },
  { id: "B04", zone: "Zone B", occupied: false },
  { id: "B05", zone: "Zone B", occupied: false },
  { id: "B06", zone: "Zone B", occupied: true },
  { id: "B07", zone: "Zone B", occupied: false },
  { id: "B08", zone: "Zone B", occupied: false },

  { id: "C01", zone: "Zone C", occupied: true },
  { id: "C02", zone: "Zone C", occupied: true },
  { id: "C03", zone: "Zone C", occupied: false },
  { id: "C04", zone: "Zone C", occupied: false },
  { id: "C05", zone: "Zone C", occupied: false },
  { id: "C06", zone: "Zone C", occupied: true },
  { id: "C07", zone: "Zone C", occupied: false },
  { id: "C08", zone: "Zone C", occupied: false },
];

export default function SmartParking() {
  const [slots, setSlots] = useState(initialSlots);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const total = slots.length;
  const occupied = slots.filter((s) => s.occupied).length;
  const available = total - occupied;
  const usage = Math.round((occupied / total) * 100);

  const filteredSlots = slots.filter((slot) => {
    const matchesSearch =
      slot.id.toLowerCase().includes(search.toLowerCase()) ||
      slot.zone.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Available" && !slot.occupied) ||
      (filter === "Occupied" && slot.occupied);

    return matchesSearch && matchesFilter;
  });

  const toggleSlot = (id) => {
    setSlots((prev) =>
      prev.map((slot) =>
        slot.id === id
          ? { ...slot, occupied: !slot.occupied }
          : slot
      )
    );
  };

  const resetSlots = () => {
    setSlots(initialSlots);
    setSearch("");
    setFilter("All");
  };

  return (
    <div className="parking-page">
      <div className="parking-header">
        <div>
          <h1>Smart Parking</h1>
          <p>Monitor parking availability across city zones.</p>
        </div>

        <button className="parking-reset" onClick={resetSlots}>
          <RefreshCw size={16} />
          Reset Demo
        </button>
      </div>

      <div className="parking-stats">
        <div className="parking-stat-card">
          <div className="parking-stat-icon blue">
            <ParkingCircle size={22} />
          </div>
          <div>
            <p>Total Slots</p>
            <h2>{total}</h2>
          </div>
        </div>

        <div className="parking-stat-card">
          <div className="parking-stat-icon green">
            <CheckCircle2 size={22} />
          </div>
          <div>
            <p>Available</p>
            <h2>{available}</h2>
          </div>
        </div>

        <div className="parking-stat-card">
          <div className="parking-stat-icon red">
            <CarFront size={22} />
          </div>
          <div>
            <p>Occupied</p>
            <h2>{occupied}</h2>
          </div>
        </div>

        <div className="parking-stat-card">
          <div className="parking-stat-icon purple">
            <CircleAlert size={22} />
          </div>
          <div>
            <p>Utilization</p>
            <h2>{usage}%</h2>
          </div>
        </div>
      </div>

      <div className="parking-main-card">
        <div className="parking-section-header">
          <div>
            <h2>Parking Slot Overview</h2>
            <p>Click any slot to change its demo status.</p>
          </div>

          <div className="parking-legend">
            <span><i className="legend-available" /> Available</span>
            <span><i className="legend-occupied" /> Occupied</span>
          </div>
        </div>

        <div className="parking-controls">
          <div className="parking-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search zone or slot..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Slots</option>
            <option value="Available">Available</option>
            <option value="Occupied">Occupied</option>
          </select>
        </div>

        {["Zone A", "Zone B", "Zone C"].map((zone) => {
          const zoneSlots = filteredSlots.filter(
            (slot) => slot.zone === zone
          );

          const zoneAvailable = slots.filter(
            (slot) => slot.zone === zone && !slot.occupied
          ).length;

          if (zoneSlots.length === 0) return null;

          return (
            <div className="parking-zone" key={zone}>
              <div className="parking-zone-header">
                <h3>
                  <MapPin size={17} />
                  {zone}
                </h3>
                <span>{zoneAvailable} slots available</span>
              </div>

              <div className="parking-slot-grid">
                {zoneSlots.map((slot) => (
                  <button
                    key={slot.id}
                    className={`parking-slot ${
                      slot.occupied ? "occupied" : "available"
                    }`}
                    onClick={() => toggleSlot(slot.id)}
                    title="Click to toggle demo status"
                  >
                    <CarFront size={21} />
                    <strong>{slot.id}</strong>
                    <small>
                      {slot.occupied ? "Occupied" : "Available"}
                    </small>
                  </button>
                ))}
              </div>
            </div>
          );
        })}

        {filteredSlots.length === 0 && (
          <div className="parking-empty">
            No parking slots found.
          </div>
        )}
      </div>

      <div className="parking-demo-note">
        <CircleAlert size={18} />
        Demo data only. Live parking sensor and backend integration
        are not connected yet.
      </div>
    </div>
  );
}
