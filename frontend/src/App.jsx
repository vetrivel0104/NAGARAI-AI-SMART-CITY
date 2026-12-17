
import Login from "./Login";
import SmartParking from "./SmartParking";
import Pollution from "./Pollution";
import Emergency from "./Emergency";

import { useState, useEffect } from "react";

import {
  LayoutDashboard,
  Car,
  ParkingSquare,
  Wind,
  Map,
  Bell,
  Search,
  Menu,
  Activity,
  BrainCircuit,
  AlertTriangle,
  CloudSun,
  ArrowUpRight,
  Users,
  Zap,
  ShieldCheck,
  X,
  LogOut
} from "lucide-react";

import Traffic from "./Traffic";
import MapView from "./MapView";

import "./App.css";

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Traffic", icon: Car },
  { name: "Smart Parking", icon: ParkingSquare },
  { name: "Pollution", icon: Wind },
  { name: "City Map", icon: Map },
  { name: "Emergency", icon: AlertTriangle },
];

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [active, setActive] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [toast, setToast] = useState(false);

  // LOGIN SUCCESS
  const handleLogin = () => {
    setIsLoggedIn(true);
    setActive("Dashboard");
  };

  // LOGOUT
  const handleLogout = () => {
    setIsLoggedIn(false);
    setActive("Dashboard");
    setToast(false);
    setMenuOpen(false);
  };

  // SHOW NOTIFICATION
  const showNotification = () => {
    setToast(true);
    setNotifications(false);
  };

  // AUTO CLOSE NOTIFICATION AFTER 3 SECONDS
  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast]);

  const stats = [
    {
      title: "Traffic Flow",
      value: "78%",
      change: "+12%",
      icon: Car,
      color: "blue"
    },
    {
      title: "Parking Spaces",
      value: "1,284",
      change: "Available",
      icon: ParkingSquare,
      color: "green"
    },
    {
      title: "Air Quality Index",
      value: "42",
      change: "Good",
      icon: Wind,
      color: "cyan"
    },
    {
      title: "Active Citizens",
      value: "24.8K",
      change: "+8.4%",
      icon: Users,
      color: "purple"
    },
  ];

  // SHOW LOGIN PAGE BEFORE DASHBOARD
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">

      {/* SIDEBAR */}

      <aside className={`sidebar ${menuOpen ? "show" : ""}`}>

        <div className="brand">

          <div className="brand-icon">
            <Zap size={24} />
          </div>

          <div>
            <h2>NAGAR<span>AI</span></h2>
            <small>SMART CITY SYSTEM</small>
          </div>

          <button
            className="close-menu"
            onClick={() => setMenuOpen(false)}
          >
            <X size={20} />
          </button>

        </div>

        <div className="nav-label">MAIN MENU</div>

        <nav>
          {navigation.map((item) => {

            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  active === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActive(item.name);
                  setMenuOpen(false);
                }}
              >

                <Icon size={19} />

                <span>{item.name}</span>

                {item.name === "Emergency" && (
                  <i className="nav-dot" />
                )}

              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">

          <ShieldCheck size={20} />

          <div>
            <strong>System Status</strong>

            <small>
              <span className="online-dot" />
              All systems operational
            </small>
          </div>

        </div>

      </aside>


      {/* MAIN CONTENT */}

      <main className="main">

        {/* TOPBAR */}

        <header className="topbar">

          <div className="top-left">

            <button
              className="menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Menu />
            </button>

            <div>
              <p className="breadcrumb">
                NAGARAI / OVERVIEW
              </p>

              <h1>{active}</h1>
            </div>

          </div>

          <div className="top-actions">

            <div className="search-box">
              <Search size={17} />

              <input
                placeholder="Search city data..."
              />
            </div>

            {/* NOTIFICATION BELL */}

            <button
              className="icon-btn notification-bell"
              onClick={showNotification}
              title="Show Notifications"
            >
              <Bell size={19} />

              {notifications && (
                <i className="notification-dot" />
              )}
            </button>

            {/* USER PROFILE AND LOGOUT */}

            <button
              className="icon-btn"
              onClick={handleLogout}
              title="Logout from NAGARAI"
              aria-label="Logout"
            >
              <div className="avatar">A</div>
            </button>

          </div>

        </header>


        {/* NOTIFICATION TOAST */}

        {toast && (
          <div className="toast-message">

            <div className="toast-icon">
              <ShieldCheck size={22} />
            </div>

            <div className="toast-text">

              <strong>NAGARAI Notification</strong>

              <p>
                Welcome! Your Smart City dashboard is ready.
              </p>

            </div>

            <button
              className="toast-close"
              onClick={() => setToast(false)}
            >
              <X size={17} />
            </button>

          </div>
        )}


        {/* PAGE CONTENT */}

        <section className="content">

          {/* TRAFFIC PAGE */}

          {active === "Traffic" ? (

            <Traffic />

          ) : active === "City Map" ? (

            /* CITY MAP WITH NAVIGATION */

            <MapView onNavigate={setActive} />

          ) : active === "Smart Parking" ? (

            <SmartParking />

          ) : active === "Pollution" ? (

            <Pollution />

          ) : active === "Emergency" ? (

            <Emergency />

          ) : active === "Dashboard" ? (

            <>

              {/* WELCOME SECTION */}

              <div className="welcome">

                <div>
                  <p className="eyebrow">
                    INTELLIGENT URBAN MANAGEMENT
                  </p>

                  <h2>
                    Welcome to <span>Smart City.</span>
                  </h2>

                  <p>
                    Monitor, analyze and manage your city
                    with AI-powered intelligence.
                  </p>
                </div>

                <div className="live-status">
                  <span className="online-dot" />
                  LIVE MONITORING
                </div>

              </div>


              {/* CITY OVERVIEW */}

              <div className="section-heading">

                <div>
                  <h3>City Overview</h3>
                  <p>Real-time city performance indicators</p>
                </div>

                <button className="date-button">
                  <Activity size={16} />
                  Live Data
                </button>

              </div>


              {/* STATISTICS */}

              <div className="stats-grid">

                {stats.map((stat) => {

                  const Icon = stat.icon;

                  return (
                    <div className="stat-card" key={stat.title}>

                      <div className="stat-top">

                        <div className={`stat-icon ${stat.color}`}>
                          <Icon size={21} />
                        </div>

                        <ArrowUpRight
                          size={17}
                          className="trend-icon"
                        />

                      </div>

                      <p>{stat.title}</p>

                      <h2>{stat.value}</h2>

                      <span className={`stat-change ${stat.color}`}>
                        {stat.change}
                      </span>

                    </div>
                  );
                })}

              </div>


              {/* INTERACTIVE CITY MAP WITH NAVIGATION */}

              <MapView onNavigate={setActive} />


              {/* DASHBOARD GRID */}

              <div className="dashboard-grid">

                <div className="panel city-panel">

                  <div className="panel-heading">

                    <div>
                      <h3>City Monitoring</h3>
                      <p>Smart infrastructure overview</p>
                    </div>

                    <span className="live-tag">
                      ● LIVE
                    </span>

                  </div>

                  <div className="city-visual">

                    <div className="city-overlay">

                      <Map size={32} />

                      <h3>Smart City Map</h3>

                      <p>
                        Interactive geographic monitoring
                      </p>

                      <button
                        onClick={() => setActive("City Map")}
                      >
                        Explore City Map
                        <ArrowUpRight size={16} />
                      </button>

                    </div>

                    <div className="map-pin pin-one">●</div>
                    <div className="map-pin pin-two">●</div>
                    <div className="map-pin pin-three">●</div>

                  </div>

                </div>


                {/* AI PANEL */}

                <div className="panel ai-panel">

                  <div className="ai-icon">
                    <BrainCircuit size={27} />
                  </div>

                  <span className="ai-label">
                    AI INTELLIGENCE
                  </span>

                  <h3>Smart City AI</h3>

                  <p>
                    AI-powered insights will help monitor
                    city activities and identify potential issues.
                  </p>

                  <div className="ai-feature">
                    <ShieldCheck size={17} />
                    Intelligent monitoring
                  </div>

                  <div className="ai-feature">
                    <Activity size={17} />
                    Predictive analytics
                  </div>

                  <button
                    onClick={() => setActive("AI Assistant")}
                  >
                    Explore AI Assistant
                    <ArrowUpRight size={16} />
                  </button>

                </div>

              </div>


              {/* INFRASTRUCTURE AND WEATHER */}

              <div className="bottom-grid">

                <div className="panel">

                  <div className="panel-heading">

                    <div>
                      <h3>Infrastructure Status</h3>
                      <p>City services overview</p>
                    </div>

                  </div>

                  {[
                    ["Traffic Management", "Operational", 85],
                    ["Smart Parking", "Operational", 72],
                    ["Air Monitoring", "Operational", 94],
                    ["Emergency Services", "Operational", 100]
                  ].map(([name, status, value]) => (

                    <div className="service-row" key={name}>

                      <div className="service-info">
                        <strong>{name}</strong>
                        <span>{status}</span>
                      </div>

                      <div className="progress">
                        <div style={{ width: `${value}%` }} />
                      </div>

                    </div>

                  ))}

                </div>


                {/* WEATHER */}

                <div className="panel weather-panel">

                  <div className="panel-heading">

                    <div>
                      <h3>Environment</h3>
                      <p>City weather overview</p>
                    </div>

                    <CloudSun size={25} />

                  </div>

                  <div className="weather-info">

                    <CloudSun size={48} />

                    <div>
                      <h2>--°C</h2>
                      <p>Weather data unavailable</p>
                    </div>

                  </div>

                  <p className="weather-note">
                    Connect a live weather API to display
                    current conditions.
                  </p>

                </div>

              </div>


              {/* FOOTER */}

              <footer>
                © 2026 NAGARAI · AI-POWERED SMART CITY
                MANAGEMENT SYSTEM
              </footer>

            </>

          ) : (

            /* OTHER MODULES - COMING SOON */

            <div className="panel">
              <div className="ai-icon">
                <BrainCircuit size={27} />
              </div>

              <h3>{active}</h3>

              <p>
                This module is under development.
                It will be connected in the upcoming project steps.
              </p>
            </div>

          )}

        </section>

      </main>

    </div>
  );
}

export default App;
