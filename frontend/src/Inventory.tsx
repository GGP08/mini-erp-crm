import { useEffect, useState } from "react";
import api from "./api";

type InventoryProps = {
  onBack: () => void;
};

function Inventory({ onBack }: InventoryProps) {
  const [products, setProducts] = useState<any[]>([]);
  const [movements, setMovements] = useState<any[]>([]);

  const [movementType, setMovementType] =
    useState<"IN" | "OUT">("IN");

  const [formData, setFormData] = useState({
    productId: "",
    quantity: "",
    reason: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadProducts();
    loadMovements();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await api.get("/products");
      setProducts(response.data.products);
    } catch (error) {
      console.error("Products error:", error);
    }
  };

  const loadMovements = async () => {
    try {
      const response = await api.get(
        "/stock/movements"
      );

      setMovements(response.data.movements);
    } catch (error) {
      console.error(
        "Stock movements error:",
        error
      );
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitMovement = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (
      !formData.productId ||
      !formData.quantity ||
      !formData.reason
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const endpoint =
        movementType === "IN"
          ? "/stock/in"
          : "/stock/out";

      await api.post(endpoint, {
        productId: Number(
          formData.productId
        ),
        quantity: Number(
          formData.quantity
        ),
        reason: formData.reason,
      });

      alert(
        movementType === "IN"
          ? "Stock added successfully"
          : "Stock removed successfully"
      );

      setFormData({
        productId: "",
        quantity: "",
        reason: "",
      });

      await loadProducts();
      await loadMovements();

    } catch (error: any) {
      alert(
        error.response?.data?.message ||
        "Stock movement failed"
      );
    } finally {
      setLoading(false);
    }
  };

  const totalStock = products.reduce(
    (total, product) =>
      total + product.currentStock,
    0
  );

  const lowStockCount = products.filter(
    (product) =>
      product.currentStock <=
      product.minimumStock
  ).length;

  return (
    <div className="content">

      {/* HEADER */}

      <button
        className="view-all"
        onClick={onBack}
      >
        ← Back to Dashboard
      </button>

      <div className="page-heading-row">

        <div>
          <h1>Inventory</h1>

          <p>
            Manage stock levels and movement history
          </p>
        </div>

      </div>

      {/* SUMMARY CARDS */}

      <div className="stats-grid">

        <div className="stat-card">
          <div>
            <span className="stat-label">
              Total Products
            </span>

            <div className="stat-value">
              {products.length}
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div>
            <span className="stat-label">
              Total Stock
            </span>

            <div className="stat-value">
              {totalStock}
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div>
            <span className="stat-label">
              Low Stock Products
            </span>

            <div className="stat-value">
              {lowStockCount}
            </div>
          </div>
        </div>

      </div>

      {/* STOCK MOVEMENT FORM */}

      <div className="dashboard-panel">

        <div className="panel-header">

          <div>
            <h3>
              Record Stock Movement
            </h3>

            <p>
              Add or remove inventory stock
            </p>
          </div>

        </div>

        <div className="movement-tabs">

          <button
            className={
              movementType === "IN"
                ? "movement-tab active-in"
                : "movement-tab"
            }
            onClick={() =>
              setMovementType("IN")
            }
          >
            Stock IN
          </button>

          <button
            className={
              movementType === "OUT"
                ? "movement-tab active-out"
                : "movement-tab"
            }
            onClick={() =>
              setMovementType("OUT")
            }
          >
            Stock OUT
          </button>

        </div>

        <form
          className="inventory-form"
          onSubmit={submitMovement}
        >

          <div className="form-group">

            <label>
              Product *
            </label>

            <select
              name="productId"
              value={formData.productId}
              onChange={handleChange}
              required
            >

              <option value="">
                Select product
              </option>

              {products.map((product) => (

                <option
                  key={product.id}
                  value={product.id}
                >
                  {product.name} -
                  {" "}
                  {product.sku}
                  {" "}
                  (Stock:{" "}
                  {product.currentStock})
                </option>

              ))}

            </select>

          </div>

          <div className="form-group">

            <label>
              Quantity *
            </label>

            <input
              type="number"
              name="quantity"
              min="1"
              value={formData.quantity}
              onChange={handleChange}
              required
            />

          </div>

          <div className="form-group">

            <label>
              Reason *
            </label>

            <input
              type="text"
              name="reason"
              placeholder={
                movementType === "IN"
                  ? "Example: New stock received"
                  : "Example: Customer order"
              }
              value={formData.reason}
              onChange={handleChange}
              required
            />

          </div>

          <button
            type="submit"
            className="primary-button"
            disabled={loading}
          >
            {loading
              ? "Processing..."
              : movementType === "IN"
              ? "Add Stock"
              : "Remove Stock"}
          </button>

        </form>

      </div>

      {/* MOVEMENT HISTORY */}

      <div className="dashboard-panel">

        <div className="panel-header">

          <div>
            <h3>
              Stock Movement History
            </h3>

            <p>
              {movements.length} movements recorded
            </p>
          </div>

        </div>

        <div className="table-wrapper">

          <table className="data-table">

            <thead>

              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Type</th>
                <th>Quantity</th>
                <th>Reason</th>
                <th>Date</th>
              </tr>

            </thead>

            <tbody>

              {movements.map((movement) => (

                <tr key={movement.id}>

                  <td>
                    <strong>
                      {movement.product.name}
                    </strong>
                  </td>

                  <td>
                    {movement.product.sku}
                  </td>

                  <td>

                    <span
                      className={
                        movement.type === "IN"
                          ? "badge badge-in"
                          : "badge badge-out"
                      }
                    >
                      {movement.type}
                    </span>

                  </td>

                  <td>
                    {movement.quantity}
                  </td>

                  <td>
                    {movement.reason}
                  </td>

                  <td>
                    {new Date(
                      movement.createdAt
                    ).toLocaleDateString()}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          {movements.length === 0 && (

            <div className="empty-state">
              No stock movements found
            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default Inventory;