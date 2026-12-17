
import { useState } from "react";

import {
  Wind,
  Activity,
  Search,
  MapPin,
  AlertTriangle,
  RefreshCw,
  ArrowUpRight,
  Leaf
} from "lucide-react";

import "./Pollution.css";

function Pollution() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const zones = [
    {
      id: 1,
      name: "City Center",
      location: "Zone A",
      aqi: 42,
      pm25: 18,
      pm10: 35,
      co2: 410,
      status: "Good"
    },
    {
      id: 2,
      name: "Industrial Area",
      location: "Zone B",
      aqi: 156,
      pm25: 68,
      pm10: 120,
      co2: 620,
      status: "Unhealthy"
    },
    {
      id: 3,
      name: "Residential Area",
      location: "Zone C",
      aqi: 75,
      pm25: 32,
      pm10: 60,
      co2: 450,
      status: "Moderate"
    },
    {
      id: 4,
      name: "Bus Stand",
      location: "Zone D",
      aqi: 112,
      pm25: 48,
      pm10: 95,
      co2: 560,
      status: "Poor"
    },
    {
      id: 5,
      name: "Green Park",
      location: "Zone E",
      aqi: 28,
      pm25: 10,
      pm10: 22,
      co2: 380,
      status: "Good"
    },
    {
      id: 6,
      name: "Highway Junction",
      location: "Zone F",
      aqi: 135,
      pm25: 55,
      pm10: 105,
      co2: 590,
      status: "Poor"
    }
  ];

  const getStatusColor = (status) => {
    if (status === "Good") return "good";
    if (status === "Moderate") return "moderate";
    if (status === "Poor") return "poor";
    return "unhealthy";
  };

  const filteredZones = zones.filter((zone) => {
    const matchesSearch =
      zone.name.toLowerCase().includes(search.toLowerCase()) ||
      zone.location.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || zone.status === filter;

    return matchesSearch && matchesFilter;
  });

  const averageAQI = Math.round(
    zones.reduce((total, zone) => total + zone.aqi, 0) /
      zones.length
  );

  const goodZones = zones.filter(
    (zone) => zone.status === "Good"
  ).length;

  const poorZones = zones.filter(
    (zone) =>
      zone.status === "Poor" ||
      zone.status === "Unhealthy"
  ).length;

  return (
    <div className="pollution-page">

      {/* PAGE INTRO */}

      <div className="pollution-welcome">

        <div>
          <p className="pollution-eyebrow">
            ENVIRONMENTAL INTELLIGENCE
          </p>

          <h2>
            Pollution <span>Monitoring</span>
          </h2>

          <p>
            Monitor air quality and environmental conditions
            across different city zones.
          </p>
        </div>

        <div className="pollution-live">
          <span />
          DEMO MONITORING
        </div>

      </div>


      {/* AQI OVERVIEW */}

      <div className="pollution-stats">

        <div className="pollution-stat-card">

          <div className="pollution-stat-icon green">
            <Wind size={22} />
          </div>

          <p>Average AQI</p>

          <h2>{averageAQI}</h2>

          <span className="pollution-good-text">
            Moderate
          </span>

        </div>

        <div className="pollution-stat-card">

          <div className="pollution-stat-icon blue">
            <Activity size={22} />
          </div>

          <p>Monitoring Zones</p>

          <h2>{zones.length}</h2>

          <span>City-wide coverage</span>

        </div>

        <div className="pollution-stat-card">

          <div className="pollution-stat-icon green">
            <Leaf size={22} />
          </div>

          <p>Good Air Quality</p>

          <h2>{goodZones}</h2>

          <span className="pollution-good-text">
            Healthy zones
          </span>

        </div>

        <div className="pollution-stat-card">

          <div className="pollution-stat-icon orange">
            <AlertTriangle size={22} />
          </div>

          <p>Poor Air Quality</p>

          <h2>{poorZones}</h2>

          <span className="pollution-warning-text">
            Requires attention
          </span>

        </div>

      </div>


      {/* AQI INFORMATION */}

      <div className="pollution-panel">

        <div className="pollution-panel-heading">

          <div>
            <h3>Air Quality Index</h3>
            <p>Understand the current AQI level</p>
          </div>

          <Wind size={25} />

        </div>

        <div className="aqi-scale">

          <div className="aqi-scale-item good">
            <strong>0 - 50</strong>
            <span>Good</span>
          </div>

          <div className="aqi-scale-item moderate">
            <strong>51 - 100</strong>
            <span>Moderate</span>
          </div>

          <div className="aqi-scale-item poor">
            <strong>101 - 150</strong>
            <span>Poor</span>
          </div>

          <div className="aqi-scale-item unhealthy">
            <strong>151 - 200</strong>
            <span>Unhealthy</span>
          </div>

        </div>

      </div>


      {/* ZONE MONITORING */}

      <div className="pollution-panel">

        <div className="pollution-panel-heading">

          <div>
            <h3>City Pollution Zones</h3>
            <p>Air quality readings by location</p>
          </div>

          <div className="pollution-zone-count">
            {filteredZones.length} Zones
          </div>

        </div>


        {/* SEARCH AND FILTER */}

        <div className="pollution-controls">

          <div className="pollution-search">

            <Search size={18} />

            <input
              type="text"
              placeholder="Search city zone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Good">Good</option>
            <option value="Moderate">Moderate</option>
            <option value="Poor">Poor</option>
            <option value="Unhealthy">Unhealthy</option>
          </select>

        </div>


        {/* POLLUTION CARDS */}

        <div className="pollution-zone-grid">

          {filteredZones.map((zone) => (

            <div className="pollution-zone-card" key={zone.id}>

              <div className="pollution-zone-top">

                <div className="pollution-zone-icon">
                  <MapPin size={20} />
                </div>

                <span
                  className={`pollution-status ${getStatusColor(
                    zone.status
                  )}`}
                >
                  {zone.status}
                </span>

              </div>

              <h3>{zone.name}</h3>

              <p className="pollution-zone-location">
                {zone.location}
              </p>

              <div className="pollution-aqi">

                <div>
                  <span>Air Quality Index</span>
                  <h2>{zone.aqi}</h2>
                </div>

                <div className="pollution-aqi-icon">
                  <Wind size={28} />
                </div>

              </div>

              <div className="pollution-divider" />

              <div className="pollution-measurements">

                <div>
                  <span>PM2.5</span>
                  <strong>{zone.pm25} µg/m³</strong>
                </div>

                <div>
                  <span>PM10</span>
                  <strong>{zone.pm10} µg/m³</strong>
                </div>

                <div>
                  <span>CO₂</span>
                  <strong>{zone.co2} ppm</strong>
                </div>

              </div>

              <div className="pollution-zone-footer">

                <span>
                  <Activity size={14} />
                  Sample reading
                </span>

                <ArrowUpRight size={16} />

              </div>

            </div>

          ))}

        </div>

        {filteredZones.length === 0 && (
          <div className="pollution-empty">
            <Search size={25} />
            <h3>No zones found</h3>
            <p>Try a different search or status filter.</p>
          </div>
        )}

      </div>


      {/* FOOTER */}

      <div className="pollution-footer">

        <RefreshCw size={15} />

        <span>
          Sample pollution data · Live sensors not connected
        </span>

      </div>

    </div>
  );
}

export default Pollution;
