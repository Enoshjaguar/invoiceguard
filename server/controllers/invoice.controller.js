

const Invoice = require("../models/Invoice");

const { extractInvoice } = require("../services/gemini.service");
const { validateInvoice } = require("../services/validation.service");

// Upload, extract, validate, detect duplicates and save
const uploadInvoice = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an invoice."
            });
        }

        // 1. Extract invoice details using Gemini
        const extractedData = await extractInvoice(
            req.file.path,
            req.file.mimetype
        );

        // 2. Validate extracted information
        const validation = validateInvoice(extractedData);

        // 3. Normalize vendor and invoice number
        const vendorNormalized = (extractedData.vendor || "")
            .trim()
            .toLowerCase();

        const invoiceNumberNormalized = (extractedData.invoiceNumber || "")
            .trim()
            .toLowerCase();

        // 4. Check for an existing invoice
        let existingInvoice = null;

        if (vendorNormalized && invoiceNumberNormalized) {
            existingInvoice = await Invoice.findOne({
                vendorNormalized,
                invoiceNumberNormalized
            });
        }

        const isDuplicate = Boolean(existingInvoice);

        // 5. Combine validation and duplicate warnings
        const issues = [...validation.issues];

        if (isDuplicate) {
            issues.push(
                "Possible duplicate: an invoice with this vendor and invoice number already exists."
            );
        }

        const reviewStatus =
            issues.length > 0 ? "needs_review" : "pending";

        // 6. Save invoice in MongoDB
        const savedInvoice = await Invoice.create({
            ...extractedData,

            vendorNormalized,
            invoiceNumberNormalized,

            originalFileName: req.file.originalname,
            storedFileName: req.file.filename,
            mimeType: req.file.mimetype,
            fileSize: req.file.size,

            isValid: validation.isValid,
            validationIssues: issues,

            isDuplicate,
            duplicateOf: existingInvoice
                ? existingInvoice._id
                : null,

            reviewStatus
        });

        // 7. Send response
        return res.status(201).json({
            success: true,
            message: "Invoice processed and saved successfully.",

            invoiceId: savedInvoice._id,
            invoice: extractedData,

            validation: {
                isValid: validation.isValid,
                reviewStatus,
                issues,
                isDuplicate,
                duplicateOf: existingInvoice
                    ? existingInvoice._id
                    : null
            }
        });

    } catch (error) {
        console.error("Invoice processing error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to process invoice."
        });
    }
};


// Fetch all invoices
const getInvoices = async (req, res) => {
    try {
        const invoices = await Invoice.find()
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: invoices.length,
            invoices
        });

    } catch (error) {
        console.error("Fetch invoices error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch invoices."
        });
    }
};


// Fetch a single invoice by ID
const getInvoiceById = async (req, res) => {
    try {
        const invoice = await Invoice.findById(req.params.id);

        if (!invoice) {
            return res.status(404).json({
                success: false,
                message: "Invoice not found."
            });
        }

        return res.status(200).json({
            success: true,
            invoice
        });

    } catch (error) {
        console.error("Fetch invoice details error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch invoice details."
        });
    }
};


// Approve an invoice after human review
const approveInvoice = async (req, res) => {
    try {
        const invoice = await Invoice.findById(req.params.id);

        if (!invoice) {
            return res.status(404).json({
                success: false,
                message: "Invoice not found."
            });
        }

        // Only validated, non-duplicate invoices can be approved
        if (
            !invoice.isValid ||
            invoice.isDuplicate ||
            invoice.validationIssues.length > 0
        ) {
            return res.status(400).json({
                success: false,
                message: "This invoice has issues and cannot be approved."
            });
        }

        if (invoice.reviewStatus !== "pending") {
            return res.status(400).json({
                success: false,
                message: "This invoice is not awaiting approval."
            });
        }

        invoice.reviewStatus = "approved";
        await invoice.save();

        return res.status(200).json({
            success: true,
            message: "Invoice approved successfully.",
            invoice
        });

    } catch (error) {
        console.error("Approve invoice error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to approve invoice."
        });
    }
};


const rejectInvoice = async (req, res) => {
    try {
        const invoice = await Invoice.findById(req.params.id);

        if (!invoice) {
            return res.status(404).json({
                success: false,
                message: "Invoice not found."
            });
        }

        if (
            invoice.reviewStatus === "approved" ||
            invoice.reviewStatus === "rejected"
        ) {
            return res.status(400).json({
                success: false,
                message: "This invoice has already been reviewed."
            });
        }

        invoice.reviewStatus = "rejected";
        await invoice.save();

        return res.status(200).json({
            success: true,
            message: "Invoice rejected successfully.",
            invoice
        });

    } catch (error) {
        console.error("Reject invoice error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to reject invoice."
        });
    }
};

module.exports = {
    uploadInvoice,
    getInvoices,
    getInvoiceById,
    approveInvoice,
    rejectInvoice
};
