
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import API from "../services/api";
import {
  formatCurrency,
  formatDate,
  getStatusClass
} from "../utils/formatters";

function InvoiceDetails() {
  const { id } = useParams();

  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
const [actionMessage, setActionMessage] = useState("");

  useEffect(() => {
    const fetchInvoice = async () => {
      try {
        const response = await API.get(`/invoices/${id}`);
        setInvoice(response.data.invoice);
      } catch (err) {
        setError("Unable to load invoice details.");
      } finally {
        setLoading(false);
      }
    };

    fetchInvoice();
  }, [id]);

  const handleApprove = async () => {
  try {
    setActionLoading(true);
    setActionMessage("");

    const response = await API.patch(`/invoices/${id}/approve`);

    setInvoice(response.data.invoice);
    setActionMessage("Invoice approved successfully.");
  } catch (err) {
    setActionMessage(
      err.response?.data?.message || "Failed to approve invoice."
    );
  } finally {
    setActionLoading(false);
  }
};

const handleReject = async () => {
  const confirmed = window.confirm(
    "Are you sure you want to reject this invoice?"
  );

  if (!confirmed) return;

  try {
    setActionLoading(true);
    setActionMessage("");

    const response = await API.patch(`/invoices/${id}/reject`);

    setInvoice(response.data.invoice);
    setActionMessage("Invoice rejected successfully.");
  } catch (err) {
    setActionMessage(
      err.response?.data?.message || "Failed to reject invoice."
    );
  } finally {
    setActionLoading(false);
  }
};

  if (loading) return <div className="dashboard-content">Loading invoice...</div>;

  if (error) return <div className="dashboard-content">{error}</div>;

  if (!invoice) return null;

  return (
    <section className="dashboard-content">
      <div className="page-heading">
        <div>
          <Link to="/" className="back-link">
            <ArrowLeft size={16} /> Back to Dashboard
          </Link>
          <h1>Invoice Details</h1>
          <p>Review extracted invoice information.</p>
        </div>
      </div>

      <div className="invoice-details-card">
        {actionMessage && (
  <div className="action-message">
    {actionMessage}
  </div>
)}

{invoice.reviewStatus === "pending" && (
  <div className="invoice-actions">
    {invoice.isValid &&
      !invoice.isDuplicate &&
      invoice.validationIssues?.length === 0 && (
        <button
          className="approve-button"
          onClick={handleApprove}
          disabled={actionLoading}
        >
          {actionLoading ? "Processing..." : "Approve Invoice"}
        </button>
      )}

    <button
      className="reject-button"
      onClick={handleReject}
      disabled={actionLoading}
    >
      {actionLoading ? "Processing..." : "Reject Invoice"}
    </button>
  </div>
)}

{invoice.reviewStatus === "needs_review" && (
  <div className="invoice-actions">
    <p>This invoice requires manual review before approval.</p>

    <button
      className="reject-button"
      onClick={handleReject}
      disabled={actionLoading}
    >
      {actionLoading ? "Processing..." : "Reject Invoice"}
    </button>
  </div>
)}
        <div className="details-header">
          <div>
            <h2>{invoice.vendor || "Vendor missing"}</h2>
            <p>{invoice.invoiceNumber || "Invoice number missing"}</p>
          </div>

          <span className={`status-badge ${getStatusClass(invoice.reviewStatus)}`}>
            {invoice.reviewStatus === "pending"
              ? "Ready for approval"
              : invoice.reviewStatus.replace("_", " ")}
          </span>
        </div>

        {invoice.validationIssues?.length > 0 && (
          <div className="details-warning">
            <h3>Issues requiring attention</h3>
            <ul>
              {invoice.validationIssues.map((issue, index) => (
                <li key={index}>{issue}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="details-grid">
          <div>
            <label>Invoice Date</label>
            <p>{formatDate(invoice.invoiceDate)}</p>
          </div>

          <div>
            <label>Due Date</label>
            <p>{formatDate(invoice.dueDate)}</p>
          </div>

          <div>
            <label>Currency</label>
            <p>{invoice.currency || "Not detected"}</p>
          </div>

          <div>
            <label>Possible Duplicate</label>
            <p>{invoice.isDuplicate ? "Yes" : "No"}</p>
          </div>
        </div>

        <h3 className="details-section-title">Line Items</h3>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Description</th>
                <th>Quantity</th>
                <th>Unit Price</th>
                <th>Total</th>
              </tr>
            </thead>

            <tbody>
              {invoice.lineItems?.map((item, index) => (
                <tr key={index}>
                  <td>{item.description}</td>
                  <td>{item.quantity}</td>
                  <td>{formatCurrency(item.unitPrice, invoice.currency)}</td>
                  <td>{formatCurrency(item.total, invoice.currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="invoice-totals">
          <p>
            Subtotal:
            <strong>{formatCurrency(invoice.subtotal, invoice.currency)}</strong>
          </p>

          <p>
            Tax:
            <strong>{formatCurrency(invoice.tax, invoice.currency)}</strong>
          </p>

          <p className="grand-total">
            Grand Total:
            <strong>{formatCurrency(invoice.grandTotal, invoice.currency)}</strong>
          </p>
        </div>
      </div>
    </section>
  );
}

export default InvoiceDetails;
