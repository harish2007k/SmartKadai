
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  ChartNoAxesCombined,
  Settings,
  Search,
  Bell,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  TrendingUp,
  IndianRupee,
  AlertTriangle,
  Boxes,
  Menu,
  ChevronDown,
  Clock,
  CheckCircle2,
} from "lucide-react";

const products = [
  { name: "Aashirvaad Atta", category: "Staples", stock: 8, price: "₹245", status: "Low Stock", color: "#e8a34b" },
  { name: "Tata Salt", category: "Essentials", stock: 42, price: "₹28", status: "In Stock", color: "#6595d4" },
  { name: "Fortune Sunflower Oil", category: "Oils", stock: 5, price: "₹145", status: "Low Stock", color: "#d99c39" },
  { name: "Amul Butter", category: "Dairy", stock: 0, price: "₹58", status: "Out of Stock", color: "#79a66b" },
];

const transactions = [
  { id: "#SK1024", customer: "Walk-in Customer", items: "5 items", amount: "₹640", time: "10:42 AM", status: "Completed" },
  { id: "#SK1023", customer: "Ravi Kumar", items: "3 items", amount: "₹285", time: "10:18 AM", status: "Completed" },
  { id: "#SK1022", customer: "Walk-in Customer", items: "8 items", amount: "₹1,240", time: "09:56 AM", status: "Completed" },
  { id: "#SK1021", customer: "Priya", items: "2 items", amount: "₹156", time: "09:32 AM", status: "Completed" },
];

const sales = [
  { day: "Mon", value: 48 },
  { day: "Tue", value: 68 },
  { day: "Wed", value: 54 },
  { day: "Thu", value: 83 },
  { day: "Fri", value: 62 },
  { day: "Sat", value: 95 },
  { day: "Sun", value: 74 },
];

function Sidebar({onNavigate}) {
  const navigation = [
    { label: "Dashboard", icon: LayoutDashboard, active: true },
    { label: "Inventory", icon: Package },
    { label: "Sales", icon: ShoppingCart },
    { label: "Reports", icon: ChartNoAxesCombined },
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">S</div>
        <div>
          <h2>smartkadai</h2>
          <span>STORE MANAGEMENT</span>
        </div>
      </div>

      <div className="store-switcher">
        <div className="store-avatar">SK</div>
        <div className="store-info">
          <strong>My Provision Store</strong>
          <span>Chennai, Tamil Nadu</span>
        </div>
        <ChevronDown size={16} />
      </div>

      <span className="nav-heading">WORKSPACE</span>
      <nav className="navigation">
        {navigation.map(({ label, icon: Icon, active }) => (
         <button
  key={label}
  onClick={() => onNavigate(label.toLowerCase())}
  className={`nav-link ${active ? "active" : ""}`}
>
            <Icon size={19} />
            <span>{label}</span>
            {label === "Inventory" && <span className="nav-count">4</span>}
          </button>
        ))}
      </nav>

      <span className="nav-heading tools-heading">PREFERENCES</span>
      <button className="nav-link">
        <Settings size={19} />
        <span>Settings</span>
      </button>

      <div className="sidebar-bottom">
        <div className="help-card">
          <div className="help-icon">?</div>
          <strong>Need a hand?</strong>
          <p>We're here to help you manage your store.</p>
          <button>Visit Help Centre <ArrowUpRight size={14} /></button>
        </div>
        <div className="user-profile">
          <div className="profile-avatar">HK</div>
          <div>
            <strong>Store Owner</strong>
            <span>Administrator</span>
          </div>
          <MoreHorizontal size={19} />
        </div>
      </div>
    </aside>
  );
}

function Header() {
  return (
    <header className="topbar">
      <div className="mobile-brand">
        <Menu size={22} />
        <strong>smartkadai</strong>
      </div>
      <div className="breadcrumb">
        Workspace <span>/</span> <strong>Dashboard</strong>
      </div>
      <div className="topbar-actions">
        <label className="search-box">
          <Search size={17} />
          <input placeholder="Search anything..." />
          <kbd>⌘ K</kbd>
        </label>
        <button className="icon-button notification-button" aria-label="Notifications">
          <Bell size={19} />
          <i />
        </button>
        <div className="topbar-date">
          <Clock size={15} /> Today
        </div>
      </div>
    </header>
  );
}

function StatCard({ title, value, change, positive, icon: Icon, tone, note }) {
  return (
    <article className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className={`stat-icon ${tone}`}>
          <Icon size={19} />
        </div>
      </div>
      <h3>{value}</h3>
      <div className="stat-bottom">
        <span className={`stat-change ${positive ? "positive" : "negative"}`}>
          {positive ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
          {change}
        </span>
        <span className="stat-note">{note}</span>
      </div>
    </article>
  );
}

function SalesChart() {
  return (
    <section className="panel sales-panel">
      <div className="panel-heading">
        <div>
          <h3>Sales overview</h3>
          <p>Track how your store is performing</p>
        </div>
        <button className="period-select">This week <ChevronDown size={15} /></button>
      </div>

      <div className="chart-summary">
        <strong>₹42,850</strong>
        <span><TrendingUp size={15} /> 12.8% <small>vs last week</small></span>
      </div>

      <div className="chart">
        <div className="chart-grid">
          <span>₹10k</span>
          <span>₹7.5k</span>
          <span>₹5k</span>
          <span>₹2.5k</span>
          <span>₹0</span>
        </div>
        <div className="chart-bars">
          {sales.map((item) => (
            <div className="bar-column" key={item.day}>
              <div className="bar-track">
                <div
                  className={`bar ${item.day === "Sat" ? "highlight-bar" : ""}`}
                  style={{ height: `${item.value}%` }}
                  title={`${item.day}: ${item.value}%`}
                />
              </div>
              <span>{item.day}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StockPanel() {
  return (
    <section className="panel stock-panel">
      <div className="panel-heading">
        <div>
          <h3>Stock alerts</h3>
          <p>Products that need your attention</p>
        </div>
        <button className="text-action">View all <ArrowUpRight size={15} /></button>
      </div>

      <div className="stock-alert-summary">
        <div className="alert-symbol"><AlertTriangle size={19} /></div>
        <div><strong>4 products need attention</strong><span>Restock to avoid missed sales</span></div>
      </div>

      <div className="stock-list">
        {products.filter((p) => p.status !== "In Stock").map((product) => (
          <div className="stock-item" key={product.name}>
            <div className="product-symbol" style={{ background: `${product.color}20`, color: product.color }}>
              <Boxes size={19} />
            </div>
            <div className="stock-product">
              <strong>{product.name}</strong>
              <span>{product.category} · {product.price}</span>
            </div>
            <div className="stock-status">
              <strong>{product.stock} left</strong>
              <span className={`status-pill ${product.status === "Out of Stock" ? "out" : "low"}`}>
                {product.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function TransactionsPanel() {
  return (
    <section className="panel transactions-panel">
      <div className="panel-heading">
        <div>
          <h3>Recent transactions</h3>
          <p>Your latest store activity</p>
        </div>
        <button className="text-action">See all <ArrowUpRight size={15} /></button>
      </div>

      <div className="table-scroll">
        <table className="transaction-table">
          <thead>
            <tr>
              <th>TRANSACTION</th>
              <th>CUSTOMER</th>
              <th>ITEMS</th>
              <th>AMOUNT</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td><strong>{transaction.id}</strong><span className="table-time">{transaction.time}</span></td>
                <td>{transaction.customer}</td>
                <td>{transaction.items}</td>
                <td className="amount-cell">{transaction.amount}</td>
                <td><span className="completed-pill"><CheckCircle2 size={13} /> {transaction.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function Dashboard({onNavigate}) {
  return (
    <div className="app-layout">
      <Sidebar onNavigate={onNavigate} />
      <main className="main-area">
        <Header />
        <div className="dashboard-content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow">SATURDAY, NOVEMBER 28, 2026</div>
              <h1>Good morning, Store Owner <span>✦</span></h1>
              <p>Here's what's happening with your store today.</p>
            </div>
            <button className="primary-button"><Plus size={18} /> Add new product</button>
          </div>

          <div className="section-label">YOUR STORE AT A GLANCE</div>
          <div className="stats-grid">
            <StatCard title="Total products" value="248" change="+8.2%" positive icon={Package} tone="green" note="vs last month" />
            <StatCard title="Today's revenue" value="₹8,450" change="+12.5%" positive icon={IndianRupee} tone="blue" note="vs yesterday" />
            <StatCard title="Low stock items" value="12" change="+3 items" positive={false} icon={AlertTriangle} tone="orange" note="need restocking" />
            <StatCard title="Estimated profit" value="₹2,150" change="+6.4%" positive icon={TrendingUp} tone="purple" note="vs yesterday" />
          </div>

          <div className="content-grid">
            <SalesChart />
            <StockPanel />
          </div>

          <TransactionsPanel />

          <footer className="dashboard-footer">
            <span>© 2026 SmartKadai · Store management, made simple.</span>
            <span><span className="online-dot" /> All systems operational</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
