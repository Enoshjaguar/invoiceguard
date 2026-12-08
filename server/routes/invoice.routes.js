
const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");

const {
    uploadInvoice,
    getInvoices,
    getInvoiceById,
    approveInvoice,
    rejectInvoice
} = require("../controllers/invoice.controller");

router.post("/upload", upload.single("invoice"), uploadInvoice);

router.get("/", getInvoices);

router.get("/:id", getInvoiceById);

// Human review actions
router.patch("/:id/approve", approveInvoice);
router.patch("/:id/reject", rejectInvoice);

module.exports = router;