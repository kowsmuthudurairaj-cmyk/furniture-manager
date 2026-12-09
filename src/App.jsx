
import { useEffect, useState } from "react";
import {
  LayoutDashboard, Package, ShoppingCart, Boxes,
  AlertTriangle, TrendingUp, Search, Bell,
  Plus, Armchair, Sofa, X
} from "lucide-react";
import "./App.css";

const initialProducts = [
  { id: 1, name: "Wooden Sofa", category: "Sofa", price: 25000, stock: 15 },
  { id: 2, name: "Dining Table", category: "Table", price: 18000, stock: 12 },
  { id: 3, name: "Office Chair", category: "Chair", price: 5000, stock: 3 },
  { id: 4, name: "Wooden Bed", category: "Bed", price: 30000, stock: 8 },
];

function App() {
  const [active, setActive] = useState("Dashboard");

  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem("furnistock-products");
      return saved ? JSON.parse(saved) : initialProducts;
    } catch {
      return initialProducts;
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    category: "Chair",
    price: "",
    stock: "",
  });

  useEffect(() => {
    localStorage.setItem("furnistock-products", JSON.stringify(products));
  }, [products]);

  const menu = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Products", icon: Package },
    { name: "Stock Management", icon: Boxes },
    { name: "Sales", icon: ShoppingCart },
    { name: "Low Stock", icon: AlertTriangle },
  ];

  const totalStock = products.reduce(
    (total, product) => total + product.stock, 0
  );

  const lowStock = products.filter(
    (product) => product.stock <= 5
  ).length;

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    if (active === "Low Stock") {
      return matchesSearch && product.stock <= 5;
    }

    return matchesSearch;
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleAddProduct = (e) => {
    e.preventDefault();

    const newProduct = {
      id: Date.now(),
      name: formData.name.trim(),
      category: formData.category,
      price: Number(formData.price),
      stock: Number(formData.stock),
    };

    setProducts((previous) => [...previous, newProduct]);

    setFormData({
      name: "",
      category: "Chair",
      price: "",
      stock: "",
    });

    setShowForm(false);
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <h2><Armchair /> FurniStock</h2>
        <p className="subtitle">INVENTORY MANAGEMENT</p>

        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={active === item.name ? "nav active" : "nav"}
              onClick={() => setActive(item.name)}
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
            <p>Welcome to your furniture inventory system</p>
          </div>

          <div className="profile">
            <Bell />
            <span>Admin</span>
          </div>
        </header>

        <div className="search">
          <Search size={19} />
          <input
            placeholder="Search furniture products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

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
            <h2>₹0</h2>
            <small>Sales overview</small>
          </div>

          <div className="card warning">
            <AlertTriangle />
            <p>Low Stock Items</p>
            <h2>{lowStock}</h2>
            <small>Need restocking</small>
          </div>
        </section>

        <section className="content">
          <div className="section-heading">
            <div>
              <h2>
                {active === "Low Stock" ? "Low Stock Products" : "Recent Products"}
              </h2>
              <p>Overview of your furniture inventory</p>
            </div>

            <button
              className="add-button"
              onClick={() => setShowForm(true)}
            >
              <Plus size={18} /> Add Product
            </button>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <tr key={product.id}>
                      <td>{product.name}</td>
                      <td>{product.category}</td>
                      <td>
                        ₹{product.price.toLocaleString("en-IN")}
                      </td>
                      <td>{product.stock}</td>
                      <td>
                        <span
                          className={
                            product.stock <= 5
                              ? "status low"
                              : "status available"
                          }
                        >
                          {product.stock <= 5 ? "Low Stock" : "Available"}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="empty-message">
                      No products found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {showForm && (
        <div className="modal-overlay">
          <div className="product-modal">
            <div className="modal-heading">
              <h2>Add New Product</h2>

              <button
                type="button"
                className="close-button"
                onClick={() => setShowForm(false)}
              >
                <X />
              </button>
            </div>

            <form onSubmit={handleAddProduct}>
              <label>Product Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter product name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />

              <label>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
              >
                <option value="Chair">Chair</option>
                <option value="Sofa">Sofa</option>
                <option value="Table">Table</option>
                <option value="Bed">Bed</option>
                <option value="Wardrobe">Wardrobe</option>
                <option value="Other">Other</option>
              </select>

              <label>Price (₹)</label>
              <input
                type="number"
                name="price"
                placeholder="Enter price"
                min="0.01"
                step="0.01"
                value={formData.price}
                onChange={handleInputChange}
                required
              />

              <label>Stock Quantity</label>
              <input
                type="number"
                name="stock"
                placeholder="Enter stock quantity"
                min="0"
                step="1"
                value={formData.stock}
                onChange={handleInputChange}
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
                  Save Product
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
