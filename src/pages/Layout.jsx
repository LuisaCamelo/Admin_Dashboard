import { Outlet, Link } from "react-router-dom";
import { useState } from "react";
import "./Layout.css";
import { 
  FaChartBar, 
  FaUsers, 
  FaBoxOpen, 
  FaBoxes, 
  FaSignOutAlt,
  FaBars 
} from "react-icons/fa";

function Layout({ onLogout }) {
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);
  return (
    <div className="layout-container">
          <aside className={`sidebar 
            ${collapsed ? "collapsed" : ""} 
            ${isMobileOpen ? "mobile-open" : ""}`}>
            <div>
              <div className="top-section">
                <h2 className="logo">
                  {collapsed ? "AF" : "AdminFlow"}
                </h2>
    
                <button 
                  className="collapse-btn"
                  onClick={() => {
                    if (window.innerWidth <= 768) {
                      setIsMobileOpen(false);
                    } else {
                      setCollapsed(!collapsed);
                    }
                  }}
                >
                  <FaBars />
                </button>
              </div>
    
              <nav>
                <ul>
                  <li>
                    <Link to="/" className="nav-link">
                      <FaChartBar className="icon" />
                      {!collapsed && <span>Inicio</span>}
                    </Link>
                  </li>

                  <li>
                    <Link to="/users" className="nav-link">
                      <FaUsers className="icon" />
                      {!collapsed && <span>Usuarios</span>}
                    </Link>
                  </li>

                  <li>
                    <Link to="/products" className="nav-link">
                      <FaBoxOpen className="icon" />
                      {!collapsed && <span>Productos</span>}
                    </Link>
                  </li>

                  <li>
                    <Link to="/orders" className="nav-link">
                      <FaBoxes className="icon" />
                      {!collapsed && <span>Pedidos</span>}
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>
    
            <button className="logout-btn" onClick={onLogout}>
              <FaSignOutAlt className="icon" />
              {!collapsed && "  Cerrar Sesión"}
            </button>
          </aside>
          {isMobileOpen && (
            <div 
              className="overlay"
              onClick={() => setIsMobileOpen(false)}
            />
          )}
    
          <main className="main-content">
            <Outlet />
            <header className="topbar">
              <button 
                className="mobile-toggle"
                onClick={() => setIsMobileOpen(true)}
              >
                <FaBars />
              </button>
            </header>
        </main>
    </div>
        
  );
}

export default Layout;