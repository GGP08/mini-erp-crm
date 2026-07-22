import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Plus,
  Search,
  Users,
  MoreVertical,
} from "lucide-react";

import api from "./api";

function Customers({ onBack }: { onBack: () => void }) {
  const [customers, setCustomers] = useState<any[]>([]);
  const [search, setSearch] = useState("");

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

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(search.toLowerCase()) ||
    customer.businessName.toLowerCase().includes(search.toLowerCase()) ||
    customer.mobile.includes(search)
  );

  return (
    <div className="page-container">

      {/* PAGE HEADER */}
      <div className="page-header">

        <div>
          <button
            className="back-button"
            onClick={onBack}
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </button>

          <h1>Customers</h1>

          <p>
            Manage your customer relationships and follow-ups
          </p>
        </div>

        <button className="primary-button">
          <Plus size={18} />
          Add Customer
        </button>

      </div>

      {/* SUMMARY CARDS */}
      <div className="mini-stats">

        <div className="mini-stat-card">
          <div className="mini-stat-icon">
            <Users size={20} />
          </div>

          <div>
            <span>Total Customers</span>
            <strong>{customers.length}</strong>
          </div>
        </div>

        <div className="mini-stat-card">
          <div className="mini-stat-icon">
            <Users size={20} />
          </div>

          <div>
            <span>Active Customers</span>
            <strong>
              {customers.filter(
                (customer) => customer.status === "ACTIVE"
              ).length}
            </strong>
          </div>
        </div>

        <div className="mini-stat-card">
          <div className="mini-stat-icon">
            <Users size={20} />
          </div>

          <div>
            <span>Leads</span>
            <strong>
              {customers.filter(
                (customer) => customer.status === "LEAD"
              ).length}
            </strong>
          </div>
        </div>

      </div>

      {/* CUSTOMER TABLE */}
      <div className="page-panel">

        <div className="panel-toolbar">

          <div>
            <h3>All Customers</h3>
            <p>
              View and manage your customer database
            </p>
          </div>

          <div className="search-box">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search customers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

        </div>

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
                    <div className="customer-cell">

                      <div className="customer-avatar">
                        {customer.name.charAt(0)}
                      </div>

                      <div>
                        <strong>
                          {customer.name}
                        </strong>

                        <small>
                          {customer.email || "No email"}
                        </small>
                      </div>

                    </div>
                  </td>

                  <td>
                    {customer.businessName}
                  </td>

                  <td>
                    {customer.mobile}
                  </td>

                  <td>
                    <span className="type-text">
                      {customer.customerType}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`badge ${
                        customer.status === "ACTIVE"
                          ? "badge-active"
                          : customer.status === "INACTIVE"
                          ? "badge-inactive"
                          : "badge-pending"
                      }`}
                    >
                      {customer.status}
                    </span>
                  </td>

                  <td>
                    <button className="icon-button">
                      <MoreVertical size={18} />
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

    </div>
  );
}

export default Customers;