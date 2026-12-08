
const mongoose = require("mongoose");

const lineItemSchema = new mongoose.Schema({
    description: {
        type: String,
        default: ""
    },
    quantity: {
        type: Number,
        default: 0
    },
    unitPrice: {
        type: Number,
        default: 0
    },
    total: {
        type: Number,
        default: 0
    }
});

const invoiceSchema = new mongoose.Schema({
    // Extracted invoice information
    vendor: {
        type: String,
        default: ""
    },
    invoiceNumber: {
        type: String,
        default: ""
    },
    invoiceDate: {
        type: String,
        default: ""
    },
    dueDate: {
        type: String,
        default: ""
    },
    currency: {
        type: String,
        default: "INR"
    },

    lineItems: [lineItemSchema],

    subtotal: {
        type: Number,
        default: 0
    },
    tax: {
        type: Number,
        default: 0
    },
    grandTotal: {
        type: Number,
        default: 0
    },

    // File information
    originalFileName: {
        type: String,
        default: ""
    },
    storedFileName: {
        type: String,
        default: ""
    },
    mimeType: {
        type: String,
        default: ""
    },
    fileSize: {
        type: Number,
        default: 0
    },

    // Validation information
    isValid: {
        type: Boolean,
        default: false
    },
    validationIssues: {
        type: [String],
        default: []
    },

    // Duplicate detection
    vendorNormalized: {
        type: String,
        default: ""
    },
    invoiceNumberNormalized: {
        type: String,
        default: ""
    },
    isDuplicate: {
        type: Boolean,
        default: false
    },
    duplicateOf: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Invoice",
        default: null
    },

    // Human review
    reviewStatus: {
        type: String,
        enum: ["pending", "needs_review", "approved", "rejected"],
        default: "pending"
    }

}, { timestamps: true });

module.exports = mongoose.model("Invoice", invoiceSchema);
