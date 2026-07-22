import { useEffect, useState } from "react";
import api from "./api";

type ChallansProps = {
  onBack: () => void;
};

function Challans({ onBack }: ChallansProps) {
  const [customers, setCustomers] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [challans, setChallans] = useState<any[]>([]);

  const [customerId, setCustomerId] = useState("");
  const [selectedItems, setSelectedItems] = useState<any[]>([]);

  const [selectedProductId, setSelectedProductId] =
    useState("");

  const [quantity, setQuantity] = useState("");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCustomers();
    loadProducts();
    loadChallans();
  }, []);

  const loadCustomers = async () => {
    try {
      const response = await api.get("/customers");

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

  const loadProducts = async () => {
    try {
      const response = await api.get("/products");

      setProducts(
        response.data.products
      );

    } catch (error) {
      console.error(
        "Products error:",
        error
      );
    }
  };

  const loadChallans = async () => {
    try {
      const response = await api.get(
        "/challans"
      );

      setChallans(
        response.data.challans
      );

    } catch (error) {
      console.error(
        "Challans error:",
        error
      );
    }
  };

  const confirmChallan = async (
    challanId: number
  ) => {
    const confirm =
      window.confirm(
        "Confirm this challan? Stock will be deducted."
      );

    if (!confirm) {
      return;
    }

    try {
      await api.patch(
        `/challans/${challanId}/confirm`
      );

      alert(
        "Challan confirmed and stock deducted successfully"
      );

      loadChallans();
      loadProducts();

    } catch (error: any) {
      alert(
        error.response?.data?.message ||
        "Failed to confirm challan"
      );
    }
  };

  const addItem = () => {
    if (
      !selectedProductId ||
      !quantity
    ) {
      alert(
        "Select product and enter quantity"
      );

      return;
    }

    const product = products.find(
      (p) =>
        p.id ===
        Number(selectedProductId)
    );

    if (!product) {
      return;
    }

    const quantityNumber =
      Number(quantity);

    if (
      quantityNumber >
      product.currentStock
    ) {
      alert(
        "Quantity cannot be greater than available stock"
      );

      return;
    }

    const existingItem =
      selectedItems.find(
        (item) =>
          item.productId ===
          Number(selectedProductId)
      );

    if (existingItem) {
      alert(
        "Product already added"
      );

      return;
    }

    setSelectedItems([
      ...selectedItems,

      {
        productId: product.id,
        productName: product.name,
        sku: product.sku,
        quantity: quantityNumber,
        currentStock:
          product.currentStock,
      },
    ]);

    setSelectedProductId("");
    setQuantity("");
  };

  const removeItem = (
    productId: number
  ) => {
    setSelectedItems(
      selectedItems.filter(
        (item) =>
          item.productId !==
          productId
      )
    );
  };

  const createChallan = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!customerId) {
      alert(
        "Please select a customer"
      );

      return;
    }

    if (
      selectedItems.length === 0
    ) {
      alert(
        "Please add at least one product"
      );

      return;
    }

    try {
      setLoading(true);

      await api.post(
        "/challans",
        {
          customerId:
            Number(customerId),

          items:
            selectedItems.map(
              (item) => ({
                productId:
                  item.productId,

                quantity:
                  item.quantity,
              })
            ),
        }
      );

      alert(
        "Challan created successfully"
      );

      setCustomerId("");
      setSelectedItems([]);

      loadChallans();

    } catch (error: any) {
      alert(
        error.response?.data?.message ||
        "Failed to create challan"
      );

    } finally {
      setLoading(false);
    }
  };

  const totalQuantity =
    selectedItems.reduce(
      (total, item) =>
        total + item.quantity,
      0
    );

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
            Challans
          </h1>

          <p>
            Create and manage delivery challans
          </p>

        </div>

      </div>

      {/* CREATE CHALLAN */}

      <div className="dashboard-panel">

        <div className="panel-header">

          <div>

            <h3>
              Create New Challan
            </h3>

            <p>
              Select a customer and add products
            </p>

          </div>

        </div>

        <form
          onSubmit={createChallan}
          className="challan-form"
        >

          {/* CUSTOMER */}

          <div className="form-group">

            <label>
              Customer *
            </label>

            <select
              value={customerId}
              onChange={(e) =>
                setCustomerId(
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
                    key={customer.id}
                    value={customer.id}
                  >

                    {customer.name}
                    {" - "}
                    {customer.businessName}

                  </option>

                )
              )}

            </select>

          </div>

          {/* PRODUCT ADD ROW */}

          <div className="product-add-row">

            <div className="form-group">

              <label>
                Product
              </label>

              <select
                value={
                  selectedProductId
                }
                onChange={(e) =>
                  setSelectedProductId(
                    e.target.value
                  )
                }
              >

                <option value="">
                  Select product
                </option>

                {products.map(
                  (product) => (

                    <option
                      key={product.id}
                      value={product.id}
                    >

                      {product.name}
                      {" - "}
                      {product.sku}
                      {" "}
                      (Stock:
                      {" "}
                      {product.currentStock}
                      )

                    </option>

                  )
                )}

              </select>

            </div>

            <div className="form-group">

              <label>
                Quantity
              </label>

              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) =>
                  setQuantity(
                    e.target.value
                  )
                }
              />

            </div>

            <button
              type="button"
              className="secondary-button add-item-button"
              onClick={addItem}
            >

              + Add Item

            </button>

          </div>

          {/* SELECTED ITEMS */}

          {selectedItems.length >
            0 && (

            <div className="challan-items">

              <h3>
                Selected Items
              </h3>

              <table className="data-table">

                <thead>

                  <tr>

                    <th>
                      Product
                    </th>

                    <th>
                      SKU
                    </th>

                    <th>
                      Quantity
                    </th>

                    <th>
                      Action
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {selectedItems.map(
                    (item) => (

                      <tr
                        key={
                          item.productId
                        }
                      >

                        <td>
                          {item.productName}
                        </td>

                        <td>
                          {item.sku}
                        </td>

                        <td>
                          {item.quantity}
                        </td>

                        <td>

                          <button
                            type="button"
                            className="action-button delete"
                            onClick={() =>
                              removeItem(
                                item.productId
                              )
                            }
                          >

                            Remove

                          </button>

                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

              <div className="challan-total">

                <strong>

                  Total Quantity:
                  {" "}
                  {totalQuantity}

                </strong>

              </div>

            </div>

          )}

          {/* CREATE BUTTON */}

          <div className="form-actions">

            <button
              type="submit"
              className="primary-button"
              disabled={loading}
            >

              {loading
                ? "Creating..."
                : "Create Challan"}

            </button>

          </div>

        </form>

      </div>

      {/* CHALLAN HISTORY */}

      <div className="dashboard-panel">

        <div className="panel-header">

          <div>

            <h3>
              Challan History
            </h3>

            <p>
              View and manage all challans
            </p>

          </div>

        </div>

        <div className="table-wrapper">

          <table className="data-table">

            <thead>

              <tr>

                <th>
                  Challan Number
                </th>

                <th>
                  Customer
                </th>

                <th>
                  Items
                </th>

                <th>
                  Quantity
                </th>

                <th>
                  Status
                </th>

                <th>
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {challans.map(
                (challan) => (

                  <tr
                    key={
                      challan.id
                    }
                  >

                    <td>

                      <strong>
                        {
                          challan.challanNumber
                        }
                      </strong>

                    </td>

                    <td>

                      <strong>
                        {
                          challan.customer
                            ?.name
                        }
                      </strong>

                      <br />

                      <small>
                        {
                          challan.customer
                            ?.businessName
                        }
                      </small>

                    </td>

                    <td>

                      {challan.items
                        ?.map(
                          (
                            item: any
                          ) =>
                            item.productName
                        )
                        .join(", ")}

                    </td>

                    <td>

                      {
                        challan.totalQuantity
                      }

                    </td>

                    <td>

                      <span
                        className={
                          challan.status ===
                          "CONFIRMED"
                            ? "badge badge-in"
                            : "badge badge-pending"
                        }
                      >

                        {
                          challan.status
                        }

                      </span>

                    </td>

                    <td>

                      {challan.status ===
                        "DRAFT" && (

                        <button
                          className="action-button edit"
                          onClick={() =>
                            confirmChallan(
                              challan.id
                            )
                          }
                        >

                          Confirm

                        </button>

                      )}

                      {challan.status ===
                        "CONFIRMED" && (

                        <span>
                          Completed
                        </span>

                      )}

                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

          {challans.length ===
            0 && (

            <div className="empty-state">

              No challans found

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default Challans;