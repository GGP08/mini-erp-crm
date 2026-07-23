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
  role: string;
};

function Sidebar({
  activePage,
  setActivePage,
  logout,
  role,
}: SidebarProps) {

  // Define which pages each role can access
  const permissions: Record<string, string[]> = {

    ADMIN: [
      "dashboard",
      "customers",
      "products",
      "inventory",
      "challans",
      "followups",
    ],

    SALES: [
      "dashboard",
      "customers",
      "challans",
      "followups",
    ],

    WAREHOUSE: [
      "dashboard",
      "products",
      "inventory",
      "challans",
    ],

    ACCOUNTS: [
      "dashboard",
      "challans",
    ],

  };

  const allowedPages =
    permissions[role] || ["dashboard"];

  const canAccess = (page: string) =>
    allowedPages.includes(page);

  return (

    <aside className="sidebar">

      {/* LOGO */}

      <div className="sidebar-logo">
        MINI ERP
      </div>


      {/* OVERVIEW */}

      {canAccess("dashboard") && (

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

      )}


      {/* OPERATIONS */}

      {(canAccess("customers") ||
        canAccess("products") ||
        canAccess("inventory") ||
        canAccess("challans")) && (

        <div className="sidebar-section">

          <div className="sidebar-section-title">
            Operations
          </div>


          {canAccess("customers") && (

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

          )}


          {canAccess("products") && (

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

          )}


          {canAccess("inventory") && (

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

          )}


          {canAccess("challans") && (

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

          )}

        </div>

      )}


      {/* CRM */}

      {canAccess("followups") && (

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

      )}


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