
import { Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import InvoiceDetails from "./pages/InvoiceDetails";
import Dashboard from "./pages/Dashboard";
import UploadInvoice from "./pages/UploadInvoice";

import "./App.css";

function App() {
  return (
    <div className="app">
      <Sidebar />

      <main className="main-content">
        <Topbar />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/upload" element={<UploadInvoice />} />
          <Route path="*" element={<Navigate to="/" replace />} />
          <Route path="/invoices/:id" element={<InvoiceDetails />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
