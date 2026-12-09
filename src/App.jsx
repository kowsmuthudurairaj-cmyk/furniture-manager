
import { useEffect, useState } from "react";
import {
  LayoutDashboard, Package, ShoppingCart, Boxes,
  AlertTriangle, TrendingUp, Search, Bell,
  Plus, Armchair, Sofa, X, Pencil, Trash2,
  Save, IndianRupee
} from "lucide-react";
import "./App.css";

const initialProducts = [
  { id: 1, name: "Wooden Sofa", category: "Sofa", price: 25000, stock: 15 },
  { id: 2, name: "Dining Table", category: "Table", price: 18000, stock: 12 },
  { id: 3, name: "Office Chair", category: "Chair", price: 5000, stock: 3 },
  { id: 4, name: "Wooden Bed", category: "Bed", price: 30000, stock: 8 },
];

const readStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

function App() {
  const [active, setActive] = useState("Dashboard");

  const [products, setProducts] = useState(() =>
    readStorage("furnistock-products", initialProducts)
  );

  const [sales, setSales] = useState(() =>
    readStorage("furnistock-sales", [])
  );

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "Chair",
    price: "",
    stock: "",
  });

  const [stockDrafts, setStockDrafts] = useState({});
  const [saleData, setSaleData] = useState({
    productId: "",
    quantity: "1",
  });

  useEffect(() => {
    localStorage.setItem("furnistock-products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("furnistock-sales", JSON.stringify(sales));
  }, [sales]);

  const menu = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Products", icon: Package },
    { name: "Stock Management", icon: Boxes },
    { name: "Sales", icon: ShoppingCart },
    { name: "Low Stock", icon: AlertTriangle },
  ];

  const totalStock = products.reduce(
    (sum, p) => sum + Number(p.stock), 0
  );

  const lowStock = products.filter(p => p.stock <= 5);

  const totalSales = sales.reduce(
    (sum, sale) => sum + sale.total, 0
  );

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const formatPrice = value =>
    "₹" + Number(value).toLocaleString("en-IN");

  const openAddForm = () => {
    setEditingId(null);
    setFormData({
      name: "",
      category: "Chair",
      price: "",
      stock: "",
    });
    setShowForm(true);
  };

  const openEditForm = product => {
    setEditingId(product.id);
    setFormData({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
    });
    setShowForm(true);
  };

  const handleProductSubmit = e => {
    e.preventDefault();

    const updatedProduct = {
      id: editingId || Date.now(),
      name: formData.name.trim(),
      category: formData.category,
      price: Number(formData.price),
      stock: Number(formData.stock),
    };

    if (!updatedProduct.name ||
        updatedProduct.price <= 0 ||
        updatedProduct.stock < 0) {
      alert("Please enter valid product details.");
      return;
    }

    if (editingId) {
      setProducts(previous =>
        previous.map(p =>
          p.id === editingId ? updatedProduct : p
        )
      );
    } else {
      setProducts(previous => [...previous, updatedProduct]);
    }

    setShowForm(false);
    setEditingId(null);
  };

  const deleteProduct = id => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (confirmed) {
      setProducts(previous => previous.filter(p => p.id !== id));
    }
  };

  const updateStock = id => {
    const quantity = Number(stockDrafts[id]);

    if (!Number.isInteger(quantity) || quantity < 0) {
      alert("Enter a valid stock quantity.");
      return;
    }

    setProducts(previous =>
      previous.map(p =>
        p.id === id ? { ...p, stock: quantity } : p
      )
    );

    alert("Stock updated successfully!");
  };

  const recordSale = e => {
    e.preventDefault();

    const product = products.find(
      p => p.id === Number(saleData.productId)
    );

    const quantity = Number(saleData.quantity);

    if (!product || !Number.isInteger(quantity) || quantity <= 0) {
      alert("Please select a product and valid quantity.");
      return;
    }

    if (quantity > product.stock) {
      alert("Not enough stock available!");
      return;
    }

    const total = product.price * quantity;

    const newSale = {
      id: Date.now(),
      productName: product.name,
      quantity,
      total,
      date: new Date().toLocaleString("en-IN"),
    };

    setProducts(previous =>
      previous.map(p =>
        p.id === product.id
          ? { ...p, stock: p.stock - quantity }
          : p
      )
    );

    setSales(previous => [newSale, ...previous]);

    setSaleData({ productId: "", quantity: "1" });

    alert("Sale recorded successfully!");
  };

  const productTable = (items, showActions = false) => (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Status</th>
            {showActions && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {items.length ? items.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.category}</td>
              <td>{formatPrice(p.price)}</td>
              <td>{p.stock}</td>
              <td>
                <span className={
                  p.stock <= 5 ? "status low" : "status available"
                }>
                  {p.stock <= 5 ? "Low Stock" : "Available"}
                </span>
              </td>
              {showActions && (
                <td>
                  <button
                    className="action-button"
                    onClick={() => openEditForm(p)}
                    title="Edit product"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    className="action-button delete-action"
                    onClick={() => deleteProduct(p.id)}
                    title="Delete product"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              )}
            </tr>
          )) : (
            <tr>
              <td colSpan={showActions ? 6 : 5} className="empty-message">
                No products found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  const heading = {
    Dashboard: "Welcome to your furniture inventory system",
    Products: "View and manage all your furniture products",
    "Stock Management": "Manage and update product stock quantities",
    Sales: "Record sales and view your sales history",
    "Low Stock": "Products that need restocking",
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <h2><Armchair /> FurniStock</h2>
        <p className="subtitle">INVENTORY MANAGEMENT</p>

        {menu.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              className={active === item.name ? "nav active" : "nav"}
              onClick={() => {
                setActive(item.name);
                setSearch("");
              }}
            >
              <Icon size={19} /> {item.name}
            </button>
          );
        })}

        <div className="sidebar-bottom">
          <Sofa size={32} />
          <p>Manage your furniture business smarter.</p>
        </div>
      </aside>

      <main className="main">
        <header>
          <div>
            <h1>{active}</h1>
            <p>{heading[active]}</p>
          </div>
          <div className="profile">
            <Bell />
            <span>Admin</span>
          </div>
        </header>

        {active !== "Sales" && (
          <div className="search">
            <Search size={19} />
            <input
              placeholder="Search furniture products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        )}

        {active === "Dashboard" && (
          <>
            <section className="stats">
              <div className="card">
                <Package />
                <p>Total Products</p>
                <h2>{products.length}</h2>
                <small>Furniture items</small>
              </div>
              <div className="card">
                <Boxes />
                <p>Total Stock</p>
                <h2>{totalStock}</h2>
                <small>Units available</small>
              </div>
              <div className="card">
                <TrendingUp />
                <p>Total Sales</p>
                <h2>{formatPrice(totalSales)}</h2>
                <small>Recorded sales</small>
              </div>
              <div className="card warning">
                <AlertTriangle />
                <p>Low Stock Items</p>
                <h2>{lowStock.length}</h2>
                <small>Need restocking</small>
              </div>
            </section>

            <section className="content">
              <div className="section-heading">
                <div>
                  <h2>Recent Products</h2>
                  <p>Overview of your furniture inventory</p>
                </div>
                <button className="add-button" onClick={openAddForm}>
                  <Plus size={18} /> Add Product
                </button>
              </div>
              {productTable(filteredProducts.slice(-5).reverse())}
            </section>
          </>
        )}

        {active === "Products" && (
          <section className="content">
            <div className="section-heading">
              <div>
                <h2>All Products</h2>
                <p>{products.length} products in your inventory</p>
              </div>
              <button className="add-button" onClick={openAddForm}>
                <Plus size={18} /> Add Product
              </button>
            </div>
            {productTable(filteredProducts, true)}
          </section>
        )}

        {active === "Stock Management" && (
          <section className="content">
            <div className="section-heading">
              <div>
                <h2>Stock Management</h2>
                <p>Change the available quantity of each product</p>
              </div>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Current Stock</th>
                    <th>New Quantity</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map(p => (
                    <tr key={p.id}>
                      <td>{p.name}</td>
                      <td>{p.stock}</td>
                      <td>
                        <input
                          className="stock-input"
                          type="number"
                          min="0"
                          step="1"
                          value={stockDrafts[p.id] ?? p.stock}
                          onChange={e =>
                            setStockDrafts(previous => ({
                              ...previous,
                              [p.id]: e.target.value,
                            }))
                          }
                        />
                      </td>
                      <td>
                        <button
                          className="save-button"
                          onClick={() => updateStock(p.id)}
                        >
                          <Save size={15} /> Update
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!filteredProducts.length && (
                <p className="empty-message">No products found.</p>
              )}
            </div>
          </section>
        )}

        {active === "Sales" && (
          <>
            <section className="content sales-form">
              <h2>Record New Sale</h2>
              <p>Choose a product and enter the sold quantity.</p>

              <form onSubmit={recordSale}>
                <label>Select Product</label>
                <select
                  value={saleData.productId}
                  onChange={e =>
                    setSaleData(previous => ({
                      ...previous,
                      productId: e.target.value,
                    }))
                  }
                  required
                >
                  <option value="">Choose a product</option>
                  {products.map(p => (
                    <option key={p.id} value={p.id} disabled={p.stock === 0}>
                      {p.name} (Available: {p.stock})
                    </option>
                  ))}
                </select>

                <label>Quantity Sold</label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={saleData.quantity}
                  onChange={e =>
                    setSaleData(previous => ({
                      ...previous,
                      quantity: e.target.value,
                    }))
                  }
                  required
                />

                <button className="add-button" type="submit">
                  <ShoppingCart size={17} /> Record Sale
                </button>
              </form>
            </section>

            <section className="content sales-history">
              <h2>Sales History</h2>
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Product</th>
                      <th>Quantity</th>
                      <th>Total Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sales.length ? sales.map(s => (
                      <tr key={s.id}>
                        <td>{s.date}</td>
                        <td>{s.productName}</td>
                        <td>{s.quantity}</td>
                        <td>{formatPrice(s.total)}</td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan="4" className="empty-message">
                          No sales recorded yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {active === "Low Stock" && (
          <section className="content">
            <div className="section-heading">
              <div>
                <h2>Low Stock Products</h2>
                <p>{lowStock.length} products need restocking</p>
              </div>
            </div>
            {productTable(
              filteredProducts.filter(p => p.stock <= 5)
            )}
          </section>
        )}
      </main>

      {showForm && (
        <div className="modal-overlay">
          <div className="product-modal">
            <div className="modal-heading">
              <h2>{editingId ? "Edit Product" : "Add New Product"}</h2>
              <button
                type="button"
                className="close-button"
                onClick={() => setShowForm(false)}
              >
                <X />
              </button>
            </div>

            <form onSubmit={handleProductSubmit}>
              <label>Product Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={e =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Enter product name"
                required
              />

              <label>Category</label>
              <select
                value={formData.category}
                onChange={e =>
                  setFormData({ ...formData, category: e.target.value })
                }
              >
                {["Chair", "Sofa", "Table", "Bed", "Wardrobe", "Other"].map(c =>
                  <option key={c}>{c}</option>
                )}
              </select>

              <label>Price (₹)</label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={formData.price}
                onChange={e =>
                  setFormData({ ...formData, price: e.target.value })
                }
                required
              />

              <label>Stock Quantity</label>
              <input
                type="number"
                min="0"
                step="1"
                value={formData.stock}
                onChange={e =>
                  setFormData({ ...formData, stock: e.target.value })
                }
                required
              />

              <div className="form-buttons">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="save-button">
                  {editingId ? "Update Product" : "Save Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
