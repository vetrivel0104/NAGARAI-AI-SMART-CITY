
import React, { useState } from "react";
import "./Emergency.css";

function Emergency() {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: "Traffic Accident",
      location: "Cuddalore Main Road",
      department: "Ambulance",
      status: "Pending",
      time: "10:30 AM",
    },
    {
      id: 2,
      type: "Fire Alert",
      location: "Zone B",
      department: "Fire Department",
      status: "Responding",
      time: "10:45 AM",
    },
    {
      id: 3,
      type: "Medical Emergency",
      location: "City Center",
      department: "Medical",
      status: "Resolved",
      time: "11:00 AM",
    },
  ]);

  const [search, setSearch] = useState("");

  const filteredAlerts = alerts.filter((alert) =>
    alert.type.toLowerCase().includes(search.toLowerCase()) ||
    alert.location.toLowerCase().includes(search.toLowerCase())
  );

  const updateStatus = (id) => {
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.id === id
          ? {
              ...alert,
              status:
                alert.status === "Pending"
                  ? "Responding"
                  : alert.status === "Responding"
                  ? "Resolved"
                  : "Pending",
            }
          : alert
      )
    );
  };

  const getStatusClass = (status) => {
    if (status === "Pending") return "pending";
    if (status === "Responding") return "responding";
    return "resolved";
  };

  return (
    <div className="emergency-page">
      <div className="emergency-header">
        <div>
          <h2>Emergency Management</h2>
          <p>Monitor and manage city emergency alerts</p>
        </div>
        <div className="emergency-badge">
          <span className="emergency-dot"></span>
          Emergency System Active
        </div>
      </div>

      <div className="emergency-stats">
        <div className="emergency-card">
          <h4>Total Alerts</h4>
          <h2>{alerts.length}</h2>
        </div>
        <div className="emergency-card">
          <h4>Pending</h4>
          <h2>
            {alerts.filter((a) => a.status === "Pending").length}
          </h2>
        </div>
        <div className="emergency-card">
          <h4>Responding</h4>
          <h2>
            {alerts.filter((a) => a.status === "Responding").length}
          </h2>
        </div>
        <div className="emergency-card">
          <h4>Resolved</h4>
          <h2>
            {alerts.filter((a) => a.status === "Resolved").length}
          </h2>
        </div>
      </div>

      <div className="emergency-services">
        <div className="service-card">
          <div className="service-icon ambulance">🚑</div>
          <h3>Ambulance</h3>
          <p>Medical emergency support</p>
          <strong>108</strong>
        </div>

        <div className="service-card">
          <div className="service-icon fire">🚒</div>
          <h3>Fire Department</h3>
          <p>Fire and rescue services</p>
          <strong>101</strong>
        </div>

        <div className="service-card">
          <div className="service-icon police">🚓</div>
          <h3>Police</h3>
          <p>Public safety and security</p>
          <strong>112</strong>
        </div>
      </div>

      <div className="emergency-alerts">
        <div className="alerts-header">
          <h3>Emergency Alerts</h3>
          <input
            type="text"
            placeholder="Search alerts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="alerts-list">
          {filteredAlerts.map((alert) => (
            <div className="alert-item" key={alert.id}>
              <div className="alert-info">
                <h4>{alert.type}</h4>
                <p>📍 {alert.location}</p>
                <p>Department: {alert.department}</p>
                <small>{alert.time}</small>
              </div>

              <div className="alert-actions">
                <span className={`alert-status ${getStatusClass(alert.status)}`}>
                  {alert.status}
                </span>

                <button onClick={() => updateStatus(alert.id)}>
                  Update Status
                </button>
              </div>
            </div>
          ))}

          {filteredAlerts.length === 0 && (
            <p className="no-alerts">No emergency alerts found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Emergency;
