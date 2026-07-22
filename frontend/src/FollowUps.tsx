import { useEffect, useState } from "react";
import api from "./api";

type FollowUpsProps = {
  onBack: () => void;
};

function FollowUps({ onBack }: FollowUpsProps) {
  const [customers, setCustomers] = useState<any[]>([]);
  const [followUps, setFollowUps] = useState<any[]>([]);

  const [selectedCustomer, setSelectedCustomer] =
    useState("");

  const [note, setNote] = useState("");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      const response = await api.get(
        "/customers"
      );

      setCustomers(
        response.data.customers
      );

    } catch (error) {
      console.error(
        "Customers error:",
        error
      );
    }
  };

  const loadFollowUps = async (
    customerId: string
  ) => {
    if (!customerId) {
      setFollowUps([]);
      return;
    }

    try {
      const response = await api.get(
        `/followups/customer/${customerId}`
      );

      setFollowUps(
        response.data.followUps
      );

    } catch (error) {
      console.error(
        "Follow-ups error:",
        error
      );
    }
  };

  const handleCustomerChange = (
    customerId: string
  ) => {
    setSelectedCustomer(
      customerId
    );

    loadFollowUps(
      customerId
    );
  };

  const createFollowUp = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (
      !selectedCustomer ||
      !note.trim()
    ) {
      alert(
        "Please select a customer and enter a note"
      );

      return;
    }

    try {
      setLoading(true);

      await api.post(
        "/followups",
        {
          customerId:
            Number(selectedCustomer),

          note: note.trim()
        }
      );

      alert(
        "Follow-up added successfully"
      );

      setNote("");

      loadFollowUps(
        selectedCustomer
      );

    } catch (error: any) {
      alert(
        error.response?.data?.message ||
        "Failed to create follow-up"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="content">

      {/* BACK BUTTON */}

      <button
        className="view-all"
        onClick={onBack}
      >
        ← Back to Dashboard
      </button>

      {/* PAGE HEADER */}

      <div className="page-heading-row">

        <div>

          <h1>
            Follow-ups
          </h1>

          <p>
            Track customer communication and follow-up activities
          </p>

        </div>

      </div>

      {/* CREATE FOLLOW-UP */}

      <div className="dashboard-panel">

        <div className="panel-header">

          <div>

            <h3>
              Add Follow-up
            </h3>

            <p>
              Record a customer interaction
            </p>

          </div>

        </div>

        <form
          onSubmit={createFollowUp}
        >

          <div className="form-grid">

            <div className="form-group">

              <label>
                Customer *
              </label>

              <select
                value={
                  selectedCustomer
                }
                onChange={(e) =>
                  handleCustomerChange(
                    e.target.value
                  )
                }
                required
              >

                <option value="">
                  Select customer
                </option>

                {customers.map(
                  (customer) => (

                    <option
                      key={
                        customer.id
                      }
                      value={
                        customer.id
                      }
                    >

                      {customer.name}
                      {" - "}
                      {
                        customer.businessName
                      }

                    </option>

                  )
                )}

              </select>

            </div>

            <div className="form-group">

              <label>
                Follow-up Note *
              </label>

              <input
                type="text"
                placeholder="Enter follow-up details..."
                value={note}
                onChange={(e) =>
                  setNote(
                    e.target.value
                  )
                }
                required
              />

            </div>

          </div>

          <div className="form-actions">

            <button
              type="submit"
              className="primary-button"
              disabled={loading}
            >

              {loading
                ? "Saving..."
                : "Add Follow-up"}

            </button>

          </div>

        </form>

      </div>

      {/* FOLLOW-UP HISTORY */}

      {selectedCustomer && (

        <div className="dashboard-panel">

          <div className="panel-header">

            <div>

              <h3>
                Follow-up History
              </h3>

              <p>
                Previous communication records
              </p>

            </div>

          </div>

          <div className="table-wrapper">

            <table className="data-table">

              <thead>

                <tr>

                  <th>
                    Customer
                  </th>

                  <th>
                    Note
                  </th>

                  <th>
                    Created By
                  </th>

                  <th>
                    Date
                  </th>

                </tr>

              </thead>

              <tbody>

                {followUps.map(
                  (followUp) => (

                    <tr
                      key={
                        followUp.id
                      }
                    >

                      <td>

                        {
                          customers.find(
                            (customer) =>
                              customer.id ===
                              Number(
                                selectedCustomer
                              )
                          )?.name
                        }

                      </td>

                      <td>
                        {
                          followUp.note
                        }
                      </td>

                      <td>

                        {
                          followUp.createdBy
                            ?.name
                        }

                      </td>

                      <td>

                        {new Date(
                          followUp.createdAt
                        ).toLocaleDateString()}

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

            {followUps.length ===
              0 && (

              <div className="empty-state">

                No follow-ups found for this customer

              </div>

            )}

          </div>

        </div>

      )}

    </div>
  );
}

export default FollowUps;