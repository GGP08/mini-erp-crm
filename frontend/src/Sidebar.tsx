import {
  LayoutDashboard,
  Users,
  Package,
  Warehouse,
  FileText,
  Phone,
  LogOut,
} from "lucide-react";

type SidebarProps = {
  activePage: string;
  setActivePage: (page: string) => void;
  logout: () => void;
};

function Sidebar({
  activePage,
  setActivePage,
  logout,
}: SidebarProps) {
  return (
    <aside className="sidebar">

      {/* LOGO */}

      <div className="sidebar-logo">
        MINI ERP
      </div>

      {/* OVERVIEW */}

      <div className="sidebar-section">

        <div className="sidebar-section-title">
          Overview
        </div>

        <button
          className={`nav-item ${
            activePage === "dashboard"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActivePage("dashboard")
          }
        >

          <LayoutDashboard size={18} />

          Dashboard

        </button>

      </div>

      {/* OPERATIONS */}

      <div className="sidebar-section">

        <div className="sidebar-section-title">
          Operations
        </div>

        <button
          className={`nav-item ${
            activePage === "customers"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActivePage("customers")
          }
        >

          <Users size={18} />

          Customers

        </button>

        <button
          className={`nav-item ${
            activePage === "products"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActivePage("products")
          }
        >

          <Package size={18} />

          Products

        </button>

        <button
          className={`nav-item ${
            activePage === "inventory"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActivePage("inventory")
          }
        >

          <Warehouse size={18} />

          Inventory

        </button>

        <button
          className={`nav-item ${
            activePage === "challans"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActivePage("challans")
          }
        >

          <FileText size={18} />

          Challans

        </button>

      </div>

      {/* CRM */}

      <div className="sidebar-section">

        <div className="sidebar-section-title">
          CRM
        </div>

        <button
          className={`nav-item ${
            activePage === "followups"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActivePage("followups")
          }
        >

          <Phone size={18} />

          Follow-ups

        </button>

      </div>

      {/* LOGOUT */}

      <div className="sidebar-bottom">

        <button
          className="logout-button"
          onClick={logout}
        >

          <LogOut size={18} />

          Logout

        </button>

      </div>

    </aside>
  );
}

export default Sidebar;