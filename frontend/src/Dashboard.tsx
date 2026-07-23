import { useEffect, useState } from "react";
import {
  Users,
  Package,
  Phone,
  ArrowDownToLine,
  ArrowUpFromLine,
  ClipboardList,
} from "lucide-react";

import api from "./api";
import Products from "./Products";
import Inventory from "./Inventory";
import Challans from "./Challans";
import FollowUps from "./FollowUps";
import Sidebar from "./Sidebar";

type CustomersProps = {
  onBack: () => void;
};


// function Customers({ onBack }: CustomersProps) {
//   return (
//     <div className="content">
//       <button className="view-all" onClick={onBack}>
//         Back to dashboard
//       </button>
//       <h1>Customers</h1>
//     </div>
//   );
// }

function Customers({ onBack }: CustomersProps) {
  const [customers, setCustomers] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<any>(null);

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    businessName: "",
    gstNumber: "",
    customerType: "WHOLESALE",
    address: "",
    status: "LEAD",
    followUpDate: "",
    notes: "",
  });

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      const response = await api.get("/customers");
      setCustomers(response.data.customers);
    } catch (error) {
      console.error("Customers error:", error);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const openAddForm = () => {
    setEditingCustomer(null);

    setFormData({
      name: "",
      mobile: "",
      email: "",
      businessName: "",
      gstNumber: "",
      customerType: "WHOLESALE",
      address: "",
      status: "LEAD",
      followUpDate: "",
      notes: "",
    });

    setShowForm(true);
  };

  const openEditForm = (customer: any) => {
    setEditingCustomer(customer);

    setFormData({
      name: customer.name || "",
      mobile: customer.mobile || "",
      email: customer.email || "",
      businessName: customer.businessName || "",
      gstNumber: customer.gstNumber || "",
      customerType: customer.customerType || "WHOLESALE",
      address: customer.address || "",
      status: customer.status || "LEAD",
      followUpDate: customer.followUpDate
        ? customer.followUpDate.split("T")[0]
        : "",
      notes: customer.notes || "",
    });

    setShowForm(true);
  };

  const saveCustomer = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingCustomer) {
        await api.put(
          `/customers/${editingCustomer.id}`,
          formData
        );

        alert("Customer updated successfully");
      } else {
        await api.post("/customers", formData);

        alert("Customer added successfully");
      }

      setShowForm(false);
      loadCustomers();

    } catch (error) {
      console.error("Save customer error:", error);
      alert("Failed to save customer");
    }
  };

  const deleteCustomer = async (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await api.delete(`/customers/${id}`);

      alert("Customer deleted successfully");

      loadCustomers();

    } catch (error) {
      console.error("Delete customer error:", error);
      alert("Failed to delete customer");
    }
  };

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(search.toLowerCase()) ||
    customer.businessName.toLowerCase().includes(search.toLowerCase()) ||
    customer.mobile.includes(search)
  );

  return (
    <div className="content">

      {/* HEADER */}

      <div className="dashboard-header">

        <button
          className="view-all"
          onClick={onBack}
        >
          ← Back to Dashboard
        </button>

        <div className="page-heading-row">

          <div>
            <h1>Customers</h1>

            <p>
              Manage your customer relationships and follow-ups
            </p>
          </div>

          <button
            className="primary-button"
            onClick={openAddForm}
          >
            + Add Customer
          </button>

        </div>

      </div>

      {/* SEARCH */}

      <div className="dashboard-panel">

        <div className="panel-header">

          <div>
            <h3>All Customers</h3>

            <p>
              {customers.length} customers in your database
            </p>
          </div>

          <input
            className="search-input"
            type="text"
            placeholder="Search customers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        {/* TABLE */}

        <div className="table-wrapper">

          <table className="data-table">

            <thead>

              <tr>
                <th>Customer</th>
                <th>Business</th>
                <th>Mobile</th>
                <th>Type</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {filteredCustomers.map((customer) => (

                <tr key={customer.id}>

                  <td>
                    <strong>
                      {customer.name}
                    </strong>

                    <br />

                    <small>
                      {customer.email}
                    </small>
                  </td>

                  <td>
                    {customer.businessName}
                  </td>

                  <td>
                    {customer.mobile}
                  </td>

                  <td>
                    <span className="badge badge-in">
                      {customer.customerType}
                    </span>
                  </td>

                  <td>
                    <span className="badge badge-pending">
                      {customer.status}
                    </span>
                  </td>

                  <td>

                    <button
                      className="action-button edit"
                      onClick={() =>
                        openEditForm(customer)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="action-button delete"
                      onClick={() =>
                        deleteCustomer(customer.id)
                      }
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          {filteredCustomers.length === 0 && (

            <div className="empty-state">
              No customers found
            </div>

          )}

        </div>

      </div>

      {/* ADD / EDIT FORM */}

      {showForm && (

        <div className="modal-overlay">

          <div className="modal-card">

            <div className="modal-header">

              <div>
                <h2>
                  {editingCustomer
                    ? "Edit Customer"
                    : "Add Customer"}
                </h2>

                <p>
                  Enter customer information below
                </p>
              </div>

              <button
                className="close-button"
                onClick={() => setShowForm(false)}
              >
                ×
              </button>

            </div>

            <form onSubmit={saveCustomer}>

              <div className="form-grid">

                <div className="form-group">

                  <label>Customer Name *</label>

                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="form-group">

                  <label>Mobile *</label>

                  <input
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="form-group">

                  <label>Email</label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />

                </div>

                <div className="form-group">

                  <label>Business Name</label>

                  <input
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleChange}
                  />

                </div>

                <div className="form-group">

                  <label>GST Number</label>

                  <input
                    name="gstNumber"
                    value={formData.gstNumber}
                    onChange={handleChange}
                  />

                </div>

                <div className="form-group">

                  <label>Customer Type</label>

                  <select
                    name="customerType"
                    value={formData.customerType}
                    onChange={handleChange}
                  >
                    <option value="WHOLESALE">
                      Wholesale
                    </option>

                    <option value="RETAIL">
                      Retail
                    </option>

                    <option value="DISTRIBUTOR">
                      Distributor
                    </option>
                  </select>

                </div>

                <div className="form-group">

                  <label>Status</label>

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="LEAD">Lead</option>
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                  </select>

                </div>

                <div className="form-group">

                  <label>Follow-up Date</label>

                  <input
                    type="date"
                    name="followUpDate"
                    value={formData.followUpDate}
                    onChange={handleChange}
                  />

                </div>

              </div>

              <div className="form-group">

                <label>Address</label>

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={3}
                />

              </div>

              <div className="form-group">

                <label>Notes</label>

                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows={3}
                />

              </div>

              <div className="form-actions">

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  {editingCustomer
                    ? "Update Customer"
                    : "Save Customer"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}


function Dashboard() {
    const [activePage, setActivePage] = useState("dashboard");
    const [data, setData] = useState<any>(null);

  const user = JSON.parse(
    localStorage.getItem("user") || '{"name":"Admin User","role":"ADMIN"}'
  );

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const response = await api.get("/dashboard");
      setData(response.data);
    } catch (error) {
      console.error("Dashboard error:", error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.reload();
  };


  if (activePage === "products") {
  return (
    <div className="app-layout">

      {/* Keep your existing sidebar here */}

      <Sidebar
      activePage={activePage}
      setActivePage={setActivePage}
      logout={logout}
      role={user.role}
      />

      <main className="main-area">

        <Products
          onBack={() =>
            setActivePage("dashboard")
          }
        />

      </main>

    </div>
  );
}


  if (activePage === "customers") {
  return (
    <div className="app-layout">

      <Sidebar
      activePage={activePage}
      setActivePage={setActivePage}
      logout={logout}
      role={user.role}
      />

      <main className="main-area">
        <Customers
          onBack={() => setActivePage("dashboard")}
        />
      </main>

    </div>
  );
}


if (activePage === "inventory") {
  return (
    <div className="app-layout">

      <Sidebar
      activePage={activePage}
      setActivePage={setActivePage}
      logout={logout}
      role={user.role}
      />

      <main className="main-area">

        <Inventory
          onBack={() =>
            setActivePage("dashboard")
          }
        />

      </main>

    </div>
  );
}



if (activePage === "challans") {
  return (
    <div className="app-layout">

      <Sidebar
      activePage={activePage}
      setActivePage={setActivePage}
      logout={logout}
      role={user.role}
      />

      <main className="main-area">

        <Challans
          onBack={() =>
            setActivePage("dashboard")
          }
          userRole={user.role}
        />

      </main>

    </div>
  );
}

if (activePage === "followups") {
  return (
    <div className="app-layout">

      <Sidebar
      activePage={activePage}
      setActivePage={setActivePage}
      logout={logout}
      role={user.role}
      />

      <main className="main-area">

        <FollowUps
          onBack={() =>
            setActivePage("dashboard")
          }
        />

      </main>

    </div>
  );
}


  if (!data) {
    return <div className="content">Loading dashboard...</div>;
  }

  return (
    <div className="app-layout">

      {/* SIDEBAR */}
      {/* { <aside className="sidebar">

        <div className="sidebar-logo">
          MINI ERP
        </div>

        <div className="sidebar-section">

          <div className="sidebar-section-title">
            Overview
          </div>

          <button
          className={`nav-item ${
            activePage === "dashboard" ? "active" : ""
        }`}
        onClick={() => setActivePage("dashboard")}>
            <LayoutDashboard size={18} />
            Dashboard
            </button>

        </div>

        <div className="sidebar-section">

          <div className="sidebar-section-title">
            Operations
          </div>

          <button
          className={`nav-item ${
            activePage === "customers" ? "active" : ""
        }`}
        onClick={() => setActivePage("customers")}>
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

        <div className="sidebar-bottom">

          <button
            className="logout-button"
            onClick={logout}
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>

      </aside> } */}

      <Sidebar
      activePage={activePage}
      setActivePage={setActivePage}
      logout={logout}
      role={user.role}
      />

      {/* MAIN AREA */}
      <main className="main-area">

        {/* TOPBAR */}
        <header className="topbar">

          <div>
            <div className="page-title">
              Dashboard
            </div>

            <div className="page-subtitle">
              Overview of your business operations
            </div>
          </div>

          <div className="user-profile">

            <div className="user-avatar">
              {user.name?.charAt(0)}
            </div>

            <div>
              <div className="user-name">
                {user.name}
              </div>

              <div className="user-role">
                {user.role}
              </div>
            </div>

          </div>

        </header>

        {/* CONTENT */}
        <div className="content">

          <div className="dashboard-header">

            <h1>Good morning, {user.name?.split(" ")[0]} 👋</h1>

            <p>
              Here's what's happening with your business today.
            </p>

          </div>

          {/* STAT CARDS */}
          <div className="stats-grid">

            <div className="stat-card">

              <div className="stat-card-header">

                <span className="stat-label">
                  Total Customers
                </span>

                <div className="stat-icon">
                  <Users size={20} />
                </div>

              </div>

              <div className="stat-value">
                {data.summary.totalCustomers}
              </div>

            </div>

            <div className="stat-card">

              <div className="stat-card-header">

                <span className="stat-label">
                  Total Products
                </span>

                <div className="stat-icon">
                  <Package size={20} />
                </div>

              </div>

              <div className="stat-value">
                {data.summary.totalProducts}
              </div>

            </div>

            <div className="stat-card">

              <div className="stat-card-header">

                <span className="stat-label">
                  Total Challans
                </span>

                <div className="stat-icon">
                  <ClipboardList size={20} />
                </div>

              </div>

              <div className="stat-value">
                {data.summary.totalChallans}
              </div>

            </div>

            <div className="stat-card">

              <div className="stat-card-header">

                <span className="stat-label">
                  Pending Follow-ups
                </span>

                <div className="stat-icon">
                  <Phone size={20} />
                </div>

              </div>

              <div className="stat-value">
                {data.summary.pendingFollowUps}
              </div>

            </div>

          </div>

          {/* TABLES */}
          <div className="dashboard-grid">

            {/* STOCK MOVEMENTS */}
            <div className="dashboard-panel">

              <div className="panel-header">

                <h3>
                  Recent Stock Movements
                </h3>

                <button className="view-all">
                  View all
                </button>

              </div>

              <table className="data-table">

                <thead>

                  <tr>
                    <th>Product</th>
                    <th>Type</th>
                    <th>Quantity</th>
                  </tr>

                </thead>

                <tbody>

                  {data.recentStockMovements.map(
                    (movement: any) => (

                      <tr key={movement.id}>

                        <td>
                          {movement.product.name}
                        </td>

                        <td>

                          <span
                            className={
                              movement.type === "IN"
                                ? "badge badge-in"
                                : "badge badge-out"
                            }
                          >

                            {movement.type === "IN" ? (
                              <ArrowDownToLine size={12} />
                            ) : (
                              <ArrowUpFromLine size={12} />
                            )}

                            {" "}{movement.type}

                          </span>

                        </td>

                        <td>
                          {movement.quantity}
                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            </div>

            {/* FOLLOW UPS */}
            <div className="dashboard-panel">

              <div className="panel-header">

                <h3>
                  Pending Follow-ups
                </h3>

                <button className="view-all">
                  View all
                </button>

              </div>

              <table className="data-table">

                <thead>

                  <tr>
                    <th>Customer</th>
                    <th>Business</th>
                    <th>Status</th>
                  </tr>

                </thead>

                <tbody>

                  {data.pendingFollowUps.map(
                    (customer: any) => (

                      <tr key={customer.id}>

                        <td>
                          {customer.name}
                        </td>

                        <td>
                          {customer.businessName}
                        </td>

                        <td>

                          <span className="badge badge-pending">
                            {customer.status}
                          </span>

                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;