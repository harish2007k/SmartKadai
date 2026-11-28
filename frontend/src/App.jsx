
import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Inventory from "./pages/Inventory";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <>
      {activePage === "dashboard" && (
        <Dashboard onNavigate={setActivePage} />
      )}

      {activePage === "inventory" && (
        <Inventory onNavigate={setActivePage} />
      )}
    </>
  );
}

export default App;
