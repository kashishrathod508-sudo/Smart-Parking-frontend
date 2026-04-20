import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import "../../assets/css/AdminLayout.css";

export default function AdminSidebar() {
  const [open, setOpen] = useState(true);

  const menus = [
    { name: "Dashboard", path: "/admin" },
    { name: "Parking Slots", path: "/admin/manageparkinglot" },
    { name: "Bookings", path: "/admin/bookingmanagement" },
    { name: "Users", path: "/admin/usermanagement" },
    { name: "Revenue",path:"/admin/revenuereport"},
    { name: "Settings", path: "/admin/setting" },
    
  
  ];

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside
        className={`admin-sidebar ${open ? "admin-sidebar-open" : "admin-sidebar-closed"}`}
      >
        {/* Logo & Toggle */}
        <div className="admin-sidebar-top">
          {open && <h1 className="admin-logo-text">Admin</h1>}
          <button
            onClick={() => setOpen(!open)}
            className="admin-toggle-btn"
          >
            {open ? "<" : ">"}
          </button>
        </div>

        {/* Menu List */}
        <nav className="admin-nav">
          {menus.map((menu, index) => (
            <Link
              key={index}
              to={menu.path}
              className="admin-nav-item"
            >
              {open ? menu.name : menu.name.charAt(0)}
            </Link>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="admin-logout-wrapper">
          <button className="admin-btn admin-btn-danger">
            {open ? "Logout" : "L"}
          </button>
        </div>
      </aside>

      {/* Right Content */}
      <main className="admin-main">
        {/* Yahan har page apna heading + content dikhayega */}
        <Outlet />
      </main>
    </div>
  );
}