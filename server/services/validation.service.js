
const validateInvoice = (invoice) => {
    const issues = [];

    // 1. Check required fields
    if (!invoice.vendor) {
        issues.push("Vendor name is missing.");
    }

    if (!invoice.invoiceNumber) {
        issues.push("Invoice number is missing.");
    }

    if (!invoice.invoiceDate) {
        issues.push("Invoice date is missing.");
    }

    if (!invoice.lineItems || invoice.lineItems.length === 0) {
        issues.push("No line items found.");
    }

    // 2. Check line-item calculations
    let calculatedSubtotal = 0;

    if (Array.isArray(invoice.lineItems)) {
        invoice.lineItems.forEach((item, index) => {
            const expectedTotal =
                item.quantity * item.unitPrice;

            if (Math.abs(expectedTotal - item.total) > 0.01) {
                issues.push(
                    `Line item ${index + 1}: Total does not match quantity × unit price.`
                );
            }

            calculatedSubtotal += Number(item.total) || 0;
        });
    }

    // 3. Check subtotal
    if (
        Math.abs(calculatedSubtotal - Number(invoice.subtotal)) > 0.01
    ) {
        issues.push(
            "Subtotal does not match the sum of line items."
        );
    }

    // 4. Check grand total
    const expectedGrandTotal =
        Number(invoice.subtotal) + Number(invoice.tax);

    if (
        Math.abs(expectedGrandTotal - Number(invoice.grandTotal)) > 0.01
    ) {
        issues.push(
            "Grand total does not match subtotal plus tax."
        );
    }

    return {
        isValid: issues.length === 0,
        reviewStatus: issues.length === 0 ? "pending" : "needs_review",
        issues
    };
};

module.exports = { validateInvoice };
