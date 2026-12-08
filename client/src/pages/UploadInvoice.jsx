
import { useState } from "react";
import { FileUp, FileText } from "lucide-react";
import API from "../services/api";

function UploadInvoice() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const handleUpload = async (event) => {
    event.preventDefault();

    if (!file) {
      setError("Please select an invoice file.");
      return;
    }

    const formData = new FormData();
    formData.append("invoice", file);

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const response = await API.post("/invoices/upload", formData);

      setResult(response.data);
      setFile(null);
      event.target.reset();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Invoice upload failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="dashboard-content">
      <div className="page-heading">
        <div>
          <h1>Upload Invoice</h1>
          <p>Upload an invoice to extract and validate its details.</p>
        </div>
      </div>

      <div className="invoice-section upload-section">
        <form onSubmit={handleUpload} className="upload-form">

          <div className="upload-area">
            <FileUp size={32} className="upload-icon" />

            <h3>Upload your invoice</h3>
            <p>Choose a PDF or image file from your device</p>

            <label className="file-select-button">
              Choose File
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.webp"
                onChange={(event) => {
                  setFile(event.target.files[0] || null);
                  setError("");
                }}
                hidden
              />
            </label>

            {file && (
              <div className="selected-file">
                <FileText size={18} />
                <span>{file.name}</span>
              </div>
            )}

            <small>Supported formats: PDF, JPG, PNG and WebP</small>
          </div>

          <button
            type="submit"
            className="upload-submit-button"
            disabled={loading}
          >
            {loading ? "Processing invoice..." : "Upload Invoice"}
          </button>
        </form>

        {error && <p className="error-message">{error}</p>}

        {result && (
          <div className="upload-result">
            <h3>{result.message}</h3>

            <p>Vendor: {result.invoice?.vendor || "Not detected"}</p>
            <p>Invoice Number: {result.invoice?.invoiceNumber || "Not detected"}</p>
            <p>
              Grand Total: {result.invoice?.currency || "INR"}{" "}
              {result.invoice?.grandTotal ?? "Not detected"}
            </p>
            <p>Review Status: {result.validation?.reviewStatus}</p>

            {result.validation?.issues?.length > 0 && (
              <div>
                <h4>Issues found</h4>
                <ul>
                  {result.validation.issues.map((issue, index) => (
                    <li key={index}>{issue}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default UploadInvoice;
