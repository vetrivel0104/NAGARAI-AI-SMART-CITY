
import { useState } from "react";
import {
  Car, Activity, AlertTriangle, Clock,
  Search, RefreshCw, MapPin, TrendingUp
} from "lucide-react";
import "./Traffic.css";

const trafficData = [
  { id: 1, road: "Anna Salai", zone: "Central", vehicles: 820, density: 82, status: "High", time: "2 min ago" },
  { id: 2, road: "OMR Road", zone: "South", vehicles: 540, density: 54, status: "Moderate", time: "4 min ago" },
  { id: 3, road: "Mount Road", zone: "Central", vehicles: 310, density: 31, status: "Low", time: "5 min ago" },
  { id: 4, road: "GST Road", zone: "South", vehicles: 760, density: 76, status: "High", time: "1 min ago" },
  { id: 5, road: "Poonamallee Road", zone: "West", vehicles: 420, density: 42, status: "Moderate", time: "3 min ago" },
  { id: 6, road: "ECR Road", zone: "East", vehicles: 190, density: 19, status: "Low", time: "6 min ago" }
];

export default function Traffic() {
  const [search, setSearch] = useState("");
  const [zone, setZone] = useState("All");
  const [status, setStatus] = useState("All");
  const [refreshed, setRefreshed] = useState(new Date().toLocaleTimeString());

  const filtered = trafficData.filter((item) =>
    item.road.toLowerCase().includes(search.toLowerCase()) &&
    (zone === "All" || item.zone === zone) &&
    (status === "All" || item.status === status)
  );

  const high = trafficData.filter(x => x.status === "High").length;
  const moderate = trafficData.filter(x => x.status === "Moderate").length;
  const low = trafficData.filter(x => x.status === "Low").length;

  return (
    <div className="traffic-page">
      <div className="traffic-heading">
        <div>
          <span className="traffic-eyebrow">INTELLIGENT TRANSPORTATION</span>
          <h2>Traffic Monitoring</h2>
          <p>Monitor road conditions and traffic density across city zones.</p>
        </div>
        <button
          className="refresh-button"
          onClick={() => setRefreshed(new Date().toLocaleTimeString())}
        >
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      <div className="traffic-live">
        <span className="traffic-live-dot" />
        MONITORING DASHBOARD
        <span className="updated-time">Last checked: {refreshed}</span>
      </div>

      <div className="traffic-stats">
        <div className="traffic-stat">
          <div className="traffic-stat-icon blue-bg"><Car /></div>
          <p>Vehicles monitored</p>
          <h2>3,040</h2>
          <small>Sample data</small>
        </div>
        <div className="traffic-stat">
          <div className="traffic-stat-icon red-bg"><AlertTriangle /></div>
          <p>High traffic roads</p>
          <h2>{high}</h2>
          <small>Requires attention</small>
        </div>
        <div className="traffic-stat">
          <div className="traffic-stat-icon orange-bg"><Activity /></div>
          <p>Moderate traffic</p>
          <h2>{moderate}</h2>
          <small>Normal monitoring</small>
        </div>
        <div className="traffic-stat">
          <div className="traffic-stat-icon green-bg"><TrendingUp /></div>
          <p>Low traffic roads</p>
          <h2>{low}</h2>
          <small>Clear conditions</small>
        </div>
      </div>

      <div className="traffic-panel">
        <div className="traffic-panel-heading">
          <div>
            <h3>Road Traffic Analysis</h3>
            <p>Road-wise traffic density and vehicle information</p>
          </div>
          <span className="sample-tag">DEMO DATA</span>
        </div>

        <div className="traffic-filters">
          <div className="traffic-search">
            <Search size={17} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search road name..."
            />
          </div>

          <select value={zone} onChange={e => setZone(e.target.value)}>
            <option value="All">All Zones</option>
            <option value="Central">Central</option>
            <option value="South">South</option>
            <option value="West">West</option>
            <option value="East">East</option>
          </select>

          <select value={status} onChange={e => setStatus(e.target.value)}>
            <option value="All">All Conditions</option>
            <option value="High">High</option>
            <option value="Moderate">Moderate</option>
            <option value="Low">Low</option>
          </select>
        </div>

        <div className="traffic-table-wrap">
          <table className="traffic-table">
            <thead>
              <tr>
                <th>ROAD NAME</th>
                <th>ZONE</th>
                <th>VEHICLES</th>
                <th>TRAFFIC DENSITY</th>
                <th>STATUS</th>
                <th>UPDATED</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(item => (
                <tr key={item.id}>
                  <td><MapPin size={14} /> {item.road}</td>
                  <td>{item.zone}</td>
                  <td>{item.vehicles}</td>
                  <td>
                    <div className="density-cell">
                      <div className="density-bar">
                        <div
                          className={`density-fill ${item.status.toLowerCase()}`}
                          style={{ width: `${item.density}%` }}
                        />
                      </div>
                      <span>{item.density}%</span>
                    </div>
                  </td>
                  <td>
                    <span className={`traffic-status ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>
                  <td><Clock size={13} /> {item.time}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <p className="no-traffic">No matching roads found.</p>
          )}
        </div>
        <p className="table-count">Showing {filtered.length} of {trafficData.length} roads</p>
      </div>

      <div className="traffic-note">
        <AlertTriangle size={18} />
        <div>
          <strong>Demo monitoring data</strong>
          <p>Vehicle counts and traffic density are illustrative values, not live sensor readings.</p>
        </div>
      </div>
    </div>
  );
}
