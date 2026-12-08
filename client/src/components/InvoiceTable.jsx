
import { Link } from "react-router-dom";

function InvoiceTable({
  invoices,
  formatDate,
  formatCurrency,
  getStatusClass
}) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>INVOICE</th>
            <th>VENDOR</th>
            <th>DATE</th>
            <th>AMOUNT</th>
            <th>STATUS</th>
            <th>ACTION</th>
          </tr>
        </thead>

        <tbody>
          {invoices.map((invoice) => (
            <tr key={invoice._id}>
              <td>
                <strong>
                  {invoice.invoiceNumber || "Missing"}
                </strong>

                {invoice.isDuplicate && (
                  <small className="duplicate-label">
                    Possible duplicate
                  </small>
                )}
              </td>

              <td>{invoice.vendor || "Vendor missing"}</td>

              <td>{formatDate(invoice.invoiceDate)}</td>

              <td className="amount">
                {formatCurrency(
                  invoice.grandTotal,
                  invoice.currency
                )}
              </td>

              <td>
                <span className={`status-badge ${getStatusClass(invoice.reviewStatus)}`}>
                  {invoice.reviewStatus === "pending"
                    ? "Ready for approval"
                    : invoice.reviewStatus.replace("_", " ")}
                </span>

                {invoice.validationIssues?.length > 0 ? (
                  <div className="validation-reason">
                    {invoice.validationIssues.map((issue, index) => (
                      <small key={index}>{issue}</small>
                    ))}
                  </div>
                ) : (
                  <div className="validation-reason">
                    <small>All validation checks passed.</small>
                  </div>
                )}
              </td>

              <td>
                <Link
                  to={`/invoices/${invoice._id}`}
                  className="view-details-link"
                >
                  View Details
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default InvoiceTable;
