
import { useState } from "react";
import {
  LayoutDashboard, Package, ShoppingCart, Boxes,
  AlertTriangle, TrendingUp, Search, Bell,
  Plus, Menu, Armchair, Sofa
} from "lucide-react";
import "./App.css";

function App() {
  const [active, setActive] = useState("Dashboard");

  const menu = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Products", icon: Package },
    { name: "Stock Management", icon: Boxes },
    { name: "Sales", icon: ShoppingCart },
    { name: "Low Stock", icon: AlertTriangle },
  ];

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
          <input placeholder="Search furniture products..." />
        </div>

        <section className="stats">
          <div className="card">
            <Package />
            <p>Total Products</p>
            <h2>125</h2>
            <small>Furniture items</small>
          </div>
          <div className="card">
            <Boxes />
            <p>Total Stock</p>
            <h2>850</h2>
            <small>Units available</small>
          </div>
          <div className="card">
            <TrendingUp />
            <p>Total Sales</p>
            <h2>₹1,25,000</h2>
            <small>Sales overview</small>
          </div>
          <div className="card warning">
            <AlertTriangle />
            <p>Low Stock Items</p>
            <h2>08</h2>
            <small>Need restocking</small>
          </div>
        </section>

        <section className="content">
          <div className="section-heading">
            <div>
              <h2>Recent Products</h2>
              <p>Overview of your furniture inventory</p>
            </div>
            <button className="add-button">
              <Plus size={18} /> Add Product
            </button>
          </div>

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
              <tr>
                <td>Wooden Sofa</td>
                <td>Sofa</td>
                <td>₹25,000</td>
                <td>15</td>
                <td><span className="status available">Available</span></td>
              </tr>
              <tr>
                <td>Dining Table</td>
                <td>Table</td>
                <td>₹18,000</td>
                <td>12</td>
                <td><span className="status available">Available</span></td>
              </tr>
              <tr>
                <td>Office Chair</td>
                <td>Chair</td>
                <td>₹5,000</td>
                <td>3</td>
                <td><span className="status low">Low Stock</span></td>
              </tr>
              <tr>
                <td>Wooden Bed</td>
                <td>Bed</td>
                <td>₹30,000</td>
                <td>8</td>
                <td><span className="status available">Available</span></td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}

export default App;
