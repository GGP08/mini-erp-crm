import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Plus,
  Search,
  Users,
  X,
  Eye,
  Edit,
  Trash2,
} from "lucide-react";

import api from "./api";

function Customers({ onBack }: { onBack: () => void }) {
  const [customers, setCustomers] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCustomer, setSelectedCustomer] =
    useState<any | null>(null);

  const [openMenuId, setOpenMenuId] =
    useState<number | null>(null);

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

  const viewCustomer = async (customerId: number) => {
    try {
      const response = await api.get(
        `/customers/${customerId}`
      );

      setSelectedCustomer(response.data);
    } catch (error) {
      console.error("Customer details error:", error);
    }
  };

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      customer.businessName
        .toLowerCase()
        .includes(search.toLowerCase()) ||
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

            <strong>
              {customers.length}
            </strong>

          </div>

        </div>

        <div className="mini-stat-card">

          <div className="mini-stat-icon">
            <Users size={20} />
          </div>

          <div>

            <span>Active Customers</span>

            <strong>
              {
                customers.filter(
                  (customer) =>
                    customer.status === "ACTIVE"
                ).length
              }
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
              {
                customers.filter(
                  (customer) =>
                    customer.status === "LEAD"
                ).length
              }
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
              onChange={(e) =>
                setSearch(e.target.value)
              }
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

              {filteredCustomers.map(
                (customer) => (

                  <tr
                    key={customer.id}
                  >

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
                            {
                              customer.email ||
                              "No email"
                            }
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

                    <td className="actions-cell">

                      <button
                        className="actions-button"
                        onClick={() =>
                          setOpenMenuId(
                            openMenuId === customer.id
                              ? null
                              : customer.id
                          )
                        }
                      >
                        ⋮
                      </button>

                      {openMenuId === customer.id && (

                        <div className="actions-menu">

                          <button
                            onClick={() => {
                              viewCustomer(
                                customer.id
                              );

                              setOpenMenuId(null);
                            }}
                          >
                            <Eye size={15} />

                            View Details
                          </button>

                          <button
                            onClick={() => {
                              alert(
                                "Edit customer feature coming next"
                              );

                              setOpenMenuId(null);
                            }}
                          >
                            <Edit size={15} />

                            Edit
                          </button>

                          <button
                            className="delete-action"
                            onClick={() => {
                              alert(
                                "Delete customer feature coming next"
                              );

                              setOpenMenuId(null);
                            }}
                          >
                            <Trash2 size={15} />

                            Delete
                          </button>

                        </div>

                      )}

                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

          {filteredCustomers.length === 0 && (

            <div className="empty-state">
              No customers found
            </div>

          )}

        </div>

      </div>

      {/* CUSTOMER DETAILS MODAL */}

      {selectedCustomer && (

        <div
          className="modal-overlay"
          onClick={() =>
            setSelectedCustomer(null)
          }
        >

          <div
            className="modal-card"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="modal-header">

              <div>

                <h2>
                  Customer Details
                </h2>

                <p>
                  Complete customer information
                </p>

              </div>

              <button
                className="close-button"
                onClick={() =>
                  setSelectedCustomer(null)
                }
              >
                <X size={22} />
              </button>

            </div>

            {/* CUSTOMER HEADER */}

            <div className="customer-details-header">

              <div className="customer-details-avatar">

                {selectedCustomer.name.charAt(0)}

              </div>

              <div>

                <h2>
                  {selectedCustomer.name}
                </h2>

                <p>
                  {selectedCustomer.businessName}
                </p>

              </div>

            </div>

            {/* CUSTOMER INFORMATION */}

            <div className="customer-details-grid">

              <div className="detail-item">

                <label>Mobile</label>

                <strong>
                  {selectedCustomer.mobile}
                </strong>

              </div>

              <div className="detail-item">

                <label>Email</label>

                <strong>
                  {
                    selectedCustomer.email ||
                    "Not provided"
                  }
                </strong>

              </div>

              <div className="detail-item">

                <label>Customer Type</label>

                <strong>
                  {selectedCustomer.customerType}
                </strong>

              </div>

              <div className="detail-item">

                <label>Status</label>

                <strong>
                  {selectedCustomer.status}
                </strong>

              </div>

              <div className="detail-item">

                <label>GST Number</label>

                <strong>
                  {
                    selectedCustomer.gstNumber ||
                    "Not provided"
                  }
                </strong>

              </div>

              <div className="detail-item">

                <label>Follow-up Date</label>

                <strong>

                  {
                    selectedCustomer.followUpDate
                      ? new Date(
                          selectedCustomer.followUpDate
                        ).toLocaleDateString()
                      : "Not scheduled"
                  }

                </strong>

              </div>

              <div className="detail-item detail-full">

                <label>Address</label>

                <strong>
                  {
                    selectedCustomer.address ||
                    "Not provided"
                  }
                </strong>

              </div>

              <div className="detail-item detail-full">

                <label>Notes</label>

                <strong>
                  {
                    selectedCustomer.notes ||
                    "No notes"
                  }
                </strong>

              </div>

            </div>

            {/* FOLLOW-UP HISTORY */}

            <div className="followup-section">

              <h3>
                Follow-up History
              </h3>

              {
                selectedCustomer.followUps &&
                selectedCustomer.followUps.length > 0 ? (

                  selectedCustomer.followUps.map(
                    (followUp: any) => (

                      <div
                        className="followup-item"
                        key={followUp.id}
                      >

                        <p>
                          {followUp.note}
                        </p>

                        <small>
                          {
                            new Date(
                              followUp.createdAt
                            ).toLocaleDateString()
                          }
                        </small>

                      </div>

                    )
                  )

                ) : (

                  <div className="empty-state">
                    No follow-ups recorded
                  </div>

                )
              }

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Customers;