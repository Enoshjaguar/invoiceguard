
import { useEffect, useState } from "react";

import {
  FileText,
  Clock3,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Search
} from "lucide-react";

import API from "../services/api";

import StatCard from "../components/StatCard";
import InvoiceTable from "../components/InvoiceTable";

import {
  formatCurrency,
  formatDate,
  getStatusClass
} from "../utils/formatters";

function Dashboard() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Fetch invoices from backend
  const fetchInvoices = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/invoices");

      setInvoices(response.data.invoices || []);
      console.log("Invoices received by dashboard:", response.data.invoices);

    } catch (err) {
      console.error("Failed to fetch invoices:", err);

      setError(
        "Unable to load invoices. Please check your backend."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  // Calculate dashboard statistics
  const totalInvoices = invoices.length;

  const pendingInvoices = invoices.filter(
    (invoice) => invoice.reviewStatus === "pending"
  ).length;

  const reviewInvoices = invoices.filter(
    (invoice) => invoice.reviewStatus === "needs_review"
  ).length;

  const approvedInvoices = invoices.filter(
    (invoice) => invoice.reviewStatus === "approved"
  ).length;

  const duplicateInvoices = invoices.filter(
    (invoice) => invoice.isDuplicate
  ).length;

  // Search invoices
  const filteredInvoices = invoices.filter((invoice) => {
    const searchText = search.toLowerCase();

    return (
      (invoice.vendor || "").toLowerCase().includes(searchText) ||
      (invoice.invoiceNumber || "").toLowerCase().includes(searchText)
    );
  });

  return (
    <section className="dashboard-content">

      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>
            Monitor supplier invoices and identify
            those requiring attention.
          </p>
        </div>

        <button
          className="refresh-button"
          onClick={fetchInvoices}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <div className="stats-grid">

        <StatCard
          title="Total invoices"
          value={totalInvoices}
          description="All uploaded invoices"
          icon={FileText}
        />

        <StatCard
          title="Pending review"
          value={pendingInvoices}
          description="Awaiting human review"
          icon={Clock3}
        />

        <StatCard
          title="Needs attention"
          value={reviewInvoices}
          description="Validation or duplicate warnings"
          icon={AlertTriangle}
        />

        <StatCard
          title="Approved"
          value={approvedInvoices}
          description="Approved by accounts team"
          icon={CheckCircle2}
        />

      </div>

      <div className="invoice-section">

        <div className="section-heading">
          <div>
            <h2>Recent invoices</h2>
            <p>
              Review and monitor uploaded supplier invoices.
            </p>
          </div>

          <div className="search-box">
            <Search size={17} />

            <input
              type="text"
              placeholder="Search vendor or invoice..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {loading ? (
          <div className="empty-state">
            Loading invoices...
          </div>
        ) : filteredInvoices.length === 0 ? (
          <div className="empty-state">
            {search
              ? "No matching invoices found."
              : "No invoices uploaded yet."}
          </div>
        ) : (
          <InvoiceTable
            invoices={filteredInvoices}
            formatDate={formatDate}
            formatCurrency={formatCurrency}
            getStatusClass={getStatusClass}
          />
        )}

        <div className="table-footer">
          Showing {filteredInvoices.length} of {totalInvoices} invoices

          <span>
            {duplicateInvoices} possible duplicate(s)
          </span>
        </div>

      </div>

    </section>
  );
}

export default Dashboard;
