
import { useMemo, useState } from "react";
import {
  Search, Plus, Package, AlertTriangle, Boxes,
  Pencil, Trash2, X, Filter, ArrowUpDown
} from "lucide-react";
import "./Inventory.css";

const initialProducts = [
  { id: 1, name: "Aashirvaad Atta", category: "Staples", sku: "STP001", price: 245, quantity: 8, minimum: 10 },
  { id: 2, name: "Tata Salt", category: "Essentials", sku: "ESS001", price: 28, quantity: 42, minimum: 10 },
  { id: 3, name: "Fortune Sunflower Oil", category: "Oils", sku: "OIL001", price: 145, quantity: 5, minimum: 10 },
  { id: 4, name: "Amul Butter", category: "Dairy", sku: "DAI001", price: 58, quantity: 0, minimum: 5 },
  { id: 5, name: "Parle-G Biscuits", category: "Snacks", sku: "SNK001", price: 10, quantity: 120, minimum: 20 },
  { id: 6, name: "Toor Dal", category: "Staples", sku: "STP002", price: 160, quantity: 24, minimum: 10 },
  { id: 7, name: "Maggi Noodles", category: "Snacks", sku: "SNK002", price: 14, quantity: 6, minimum: 15 },
  { id: 8, name: "Lifebuoy Soap", category: "Personal Care", sku: "PER001", price: 35, quantity: 32, minimum: 10 },
];

const emptyForm = {
  name: "",
  category: "Staples",
  sku: "",
  price: "",
  quantity: "",
  minimum: "10",
};

function getStatus(product) {
  if (product.quantity === 0) return "Out of stock";
  if (product.quantity <= product.minimum) return "Low stock";
  return "In stock";
}

export default function Inventory({onNavigate}) {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const categories = [
    "All", "Staples", "Essentials", "Oils",
    "Dairy", "Snacks", "Personal Care"
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.sku.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, category]);

  const lowStock = products.filter(
    (product) => product.quantity > 0 && product.quantity <= product.minimum
  ).length;

  const outOfStock = products.filter(
    (product) => product.quantity === 0
  ).length;

  function openAddModal() {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  }

  function openEditModal(product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      sku: product.sku,
      price: String(product.price),
      quantity: String(product.quantity),
      minimum: String(product.minimum),
    });
    setModalOpen(true);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const updatedProduct = {
      ...form,
      id: editingId ?? Date.now(),
      price: Number(form.price),
      quantity: Number(form.quantity),
      minimum: Number(form.minimum),
    };

    if (editingId !== null) {
      setProducts((current) =>
        current.map((product) =>
          product.id === editingId ? updatedProduct : product
        )
      );
    } else {
      setProducts((current) => [updatedProduct, ...current]);
    }

    setModalOpen(false);
    setForm(emptyForm);
    setEditingId(null);
  }

  function deleteProduct(id) {
    const confirmed = window.confirm("Are you sure you want to delete this product?");
    if (confirmed) {
      setProducts((current) => current.filter((product) => product.id !== id));
    }
  }

  return (
    <div className="inventory-page">
      <div className="inventory-heading">
        <div>
          <div className="eyebrow">STORE MANAGEMENT / INVENTORY</div>
          <h1>Inventory</h1>
          <p>Manage your products, quantities and stock levels.</p>
        </div>
        <button
  className="cancel-button"
  onClick={() => onNavigate("dashboard")}
>
  ← Back to Dashboard
</button>
      </div>

      <div className="inventory-stats">
        <article className="inventory-stat">
          <div className="inventory-stat-icon green"><Package size={20} /></div>
          <div><span>Total products</span><strong>{products.length}</strong></div>
        </article>
        <article className="inventory-stat">
          <div className="inventory-stat-icon orange"><AlertTriangle size={20} /></div>
          <div><span>Low stock</span><strong>{lowStock}</strong></div>
        </article>
        <article className="inventory-stat">
          <div className="inventory-stat-icon red"><Boxes size={20} /></div>
          <div><span>Out of stock</span><strong>{outOfStock}</strong></div>
        </article>
        <article className="inventory-stat">
          <div className="inventory-stat-icon blue"><Package size={20} /></div>
          <div><span>Total units</span><strong>{products.reduce((sum, p) => sum + p.quantity, 0)}</strong></div>
        </article>
      </div>

      <section className="inventory-panel">
        <div className="inventory-toolbar">
          <div>
            <h2>All products</h2>
            <p>{filteredProducts.length} products displayed</p>
          </div>

          <div className="inventory-controls">
            <label className="inventory-search">
              <Search size={17} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search product or SKU..."
              />
            </label>

            <label className="category-select">
              <Filter size={15} />
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="inventory-table-scroll">
          <table className="inventory-table">
            <thead>
              <tr>
                <th>PRODUCT</th>
                <th>SKU</th>
                <th>CATEGORY</th>
                <th>PRICE</th>
                <th>QUANTITY</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => {
                const status = getStatus(product);

                return (
                  <tr key={product.id}>
                    <td><strong>{product.name}</strong></td>
                    <td>{product.sku}</td>
                    <td>{product.category}</td>
                    <td className="inventory-price">₹{product.price.toFixed(2)}</td>
                    <td>{product.quantity}</td>
                    <td>
                      <span className={`inventory-status ${status.toLowerCase().replaceAll(" ", "-")}`}>
                        {status}
                      </span>
                    </td>
                    <td>
                      <div className="inventory-actions">
                        <button aria-label="Edit product" onClick={() => openEditModal(product)}>
                          <Pencil size={15} />
                        </button>
                        <button aria-label="Delete product" onClick={() => deleteProduct(product.id)}>
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredProducts.length === 0 && (
                <tr><td colSpan="7" className="empty-products">No matching products found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {modalOpen && (
        <div className="inventory-modal-backdrop" onClick={() => setModalOpen(false)}>
          <section className="inventory-modal" onClick={(event) => event.stopPropagation()}>
            <div className="modal-heading">
              <div>
                <h2>{editingId ? "Edit product" : "Add new product"}</h2>
                <p>Enter the product details below.</p>
              </div>
              <button className="modal-close" onClick={() => setModalOpen(false)}><X size={19} /></button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Product name
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Aashirvaad Atta" />
              </label>

              <label>SKU
                <input required value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} placeholder="e.g. STP003" />
              </label>

              <label>Category
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {categories.filter((item) => item !== "All").map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>

              <div className="modal-fields">
                <label>Selling price (₹)
                  <input required type="number" min="0.01" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
                </label>
                <label>Quantity
                  <input required type="number" min="0" step="1" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
                </label>
              </div>

              <label>Minimum stock alert
                <input required type="number" min="0" step="1" value={form.minimum} onChange={(e) => setForm({ ...form, minimum: e.target.value })} />
              </label>

              <div className="modal-actions">
                <button type="button" className="cancel-button" onClick={() => setModalOpen(false)}>Cancel</button>
                <button type="submit" className="primary-button">
                  {editingId ? "Save changes" : "Add product"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
