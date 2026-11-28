
function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-10">
        SmartKadai
      </h1>

      <nav className="space-y-4">
        <p className="text-green-400 font-semibold">
          Dashboard
        </p>
        <p className="text-slate-300">Inventory</p>
        <p className="text-slate-300">Sales</p>
        <p className="text-slate-300">Reports</p>
        <p className="text-slate-300">Settings</p>
      </nav>
    </aside>
  )
}

export default Sidebar
