import { useEffect, useState } from "react";
import api from "./api";

type ProductsProps = {
  onBack: () => void;
};

function Products({ onBack }: ProductsProps) {
  const [products, setProducts] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);

  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    category: "",
    unitPrice: "",
    currentStock: "",
    minimumStock: "",
    warehouseLocation: "",
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await api.get("/products");
      setProducts(response.data.products);
    } catch (error) {
      console.error("Products error:", error);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const openAddForm = () => {
    setEditingProduct(null);

    setFormData({
      name: "",
      sku: "",
      category: "",
      unitPrice: "",
      currentStock: "",
      minimumStock: "",
      warehouseLocation: "",
    });

    setShowForm(true);
  };

  const openEditForm = (product: any) => {
    setEditingProduct(product);

    setFormData({
      name: product.name || "",
      sku: product.sku || "",
      category: product.category || "",
      unitPrice: product.unitPrice?.toString() || "",
      currentStock: product.currentStock?.toString() || "",
      minimumStock: product.minimumStock?.toString() || "",
      warehouseLocation: product.warehouseLocation || "",
    });

    setShowForm(true);
  };

  const saveProduct = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      if (editingProduct) {
        await api.put(
          `/products/${editingProduct.id}`,
          formData
        );

        alert("Product updated successfully");
      } else {
        await api.post(
          "/products",
          formData
        );

        alert("Product added successfully");
      }

      setShowForm(false);
      loadProducts();

    } catch (error: any) {
      console.error("Save product error:", error);

      alert(
        error.response?.data?.message ||
        "Failed to save product"
      );
    }
  };

  const deleteProduct = async (
    id: number
  ) => {
    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this product?"
      );

    if (!confirmDelete) {
      return;
    }

    try {
      await api.delete(
        `/products/${id}`
      );

      alert(
        "Product deleted successfully"
      );

      loadProducts();

    } catch (error: any) {
      console.error(
        "Delete product error:",
        error
      );

      alert(
        error.response?.data?.message ||
        "Failed to delete product"
      );
    }
  };

  const filteredProducts =
    products.filter((product) =>
      product.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||

      product.sku
        .toLowerCase()
        .includes(search.toLowerCase()) ||

      product.category
        .toLowerCase()
        .includes(search.toLowerCase())
    );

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

          <h1>Products</h1>

          <p>
            Manage products and inventory information
          </p>

        </div>

        <button
          className="primary-button"
          onClick={openAddForm}
        >
          + Add Product
        </button>

      </div>

      {/* PRODUCT TABLE */}

      <div className="dashboard-panel">

        <div className="panel-header">

          <div>

            <h3>
              All Products
            </h3>

            <p>
              {products.length} products in inventory
            </p>

          </div>

          <input
            className="search-input"
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>

        <div className="table-wrapper">

          <table className="data-table">

            <thead>

              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {filteredProducts.map(
                (product) => {

                  const isLowStock =
                    product.currentStock <=
                    product.minimumStock;

                  return (

                    <tr
                      key={product.id}
                    >

                      <td>

                        <strong>
                          {product.name}
                        </strong>

                      </td>

                      <td>
                        {product.sku}
                      </td>

                      <td>
                        {product.category}
                      </td>

                      <td>
                        ₹{product.unitPrice}
                      </td>

                      <td>
                        {product.currentStock}
                      </td>

                      <td>

                        <span
                          className={
                            isLowStock
                              ? "badge badge-out"
                              : "badge badge-in"
                          }
                        >

                          {isLowStock
                            ? "Low Stock"
                            : "In Stock"}

                        </span>

                      </td>

                      <td>

                        <button
                          className="action-button edit"
                          onClick={() =>
                            openEditForm(
                              product
                            )
                          }
                        >
                          Edit
                        </button>

                        <button
                          className="action-button delete"
                          onClick={() =>
                            deleteProduct(
                              product.id
                            )
                          }
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  );

                }
              )}

            </tbody>

          </table>

          {filteredProducts.length ===
            0 && (

            <div className="empty-state">
              No products found
            </div>

          )}

        </div>

      </div>

      {/* ADD / EDIT MODAL */}

      {showForm && (

        <div className="modal-overlay">

          <div className="modal-card">

            <div className="modal-header">

              <div>

                <h2>

                  {editingProduct
                    ? "Edit Product"
                    : "Add Product"}

                </h2>

                <p>
                  Enter product information below
                </p>

              </div>

              <button
                className="close-button"
                onClick={() =>
                  setShowForm(false)
                }
              >
                ×
              </button>

            </div>

            <form
              onSubmit={saveProduct}
            >

              <div className="form-grid">

                <div className="form-group">

                  <label>
                    Product Name *
                  </label>

                  <input
                    name="name"
                    value={formData.name}
                    onChange={
                      handleChange
                    }
                    required
                  />

                </div>

                <div className="form-group">

                  <label>
                    SKU *
                  </label>

                  <input
                    name="sku"
                    value={formData.sku}
                    onChange={
                      handleChange
                    }
                    required
                  />

                </div>

                <div className="form-group">

                  <label>
                    Category *
                  </label>

                  <input
                    name="category"
                    value={
                      formData.category
                    }
                    onChange={
                      handleChange
                    }
                    required
                  />

                </div>

                <div className="form-group">

                  <label>
                    Unit Price *
                  </label>

                  <input
                    type="number"
                    name="unitPrice"
                    value={
                      formData.unitPrice
                    }
                    onChange={
                      handleChange
                    }
                    required
                  />

                </div>

                <div className="form-group">

                  <label>
                    Current Stock
                  </label>

                  <input
                    type="number"
                    name="currentStock"
                    value={
                      formData.currentStock
                    }
                    onChange={
                      handleChange
                    }
                  />

                </div>

                <div className="form-group">

                  <label>
                    Minimum Stock
                  </label>

                  <input
                    type="number"
                    name="minimumStock"
                    value={
                      formData.minimumStock
                    }
                    onChange={
                      handleChange
                    }
                  />

                </div>

              </div>

              <div className="form-group">

                <label>
                  Warehouse Location *
                </label>

                <input
                  name="warehouseLocation"
                  value={
                    formData.warehouseLocation
                  }
                  onChange={
                    handleChange
                  }
                  required
                />

              </div>

              <div className="form-actions">

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() =>
                    setShowForm(false)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >

                  {editingProduct
                    ? "Update Product"
                    : "Save Product"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default Products;