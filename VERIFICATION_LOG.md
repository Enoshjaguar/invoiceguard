# InvoiceGuard – Verification Log

## Test Environment
- Application: InvoiceGuard
- AI used for invoice extraction: Google Gemini
- Backend: Node.js and Express
- Database: MongoDB
- Test files: 5 sample PDF invoices created for testing

## Test Cases

| No. |          Invoice / Scenario |                   What I wanted to check |                        Result |

| 1 | Northstar Office Supplies – Valid Invoice | Whether all invoice details are extracted correctly | Passed |
| 2 | Cedarline Tech Mart – Incorrect Grand Total | Whether the system catches an incorrect grand total | Passed |
| 3 | Riverbend Office Mart – Missing Invoice Number | Whether the system identifies missing required fields | Passed |
| 4 | Blue Orchid Systems – Incorrect Line Item | Whether the system checks quantity and unit price calculations | Passed |
| 5 | Meadow Traders & Repairs – Messy Layout | Whether Gemini can extract details from an irregularly formatted invoice | Passed |
| 6 | Northstar Office Supplies – Duplicate Upload | Whether the system detects an invoice that has already been uploaded | Passed |

## What I Tested

### 1. Valid Invoice – Northstar Office Supplies
I uploaded a normal invoice and checked the extracted details against the original PDF. The vendor name, invoice number, dates, line items, subtotal, tax and grand total were all correct.

I also uploaded the same invoice again to check duplicate detection. The system identified it as a duplicate.

### 2. Incorrect Grand Total – Cedarline Tech Mart
For this invoice, I intentionally entered an incorrect grand total.

- Subtotal: ₹27,900
- GST: ₹5,022
- Expected total: ₹32,922
- Actual total in the invoice: ₹34,552

The system detected that the grand total did not match the subtotal plus tax and marked the invoice for review.

### 3. Missing Invoice Number – Riverbend Office Mart
I created an invoice without an invoice number to check how the system handles missing information.

Gemini extracted the other available details, and InvoiceGuard correctly identified that the invoice number was missing. It marked the invoice for review instead of allowing approval.

### 4. Incorrect Line Item – Blue Orchid Systems
I wanted to check whether the system could identify calculation mistakes within individual items.

For the Wi-Fi router:
- Quantity: 2
- Unit price: ₹2,500
- Expected amount: ₹5,000
- Amount mentioned in the invoice: ₹4,500

InvoiceGuard detected the mismatch and marked the invoice for review.

### 5. Messy Layout – Meadow Traders & Repairs
I used an invoice with a less structured layout to see how Gemini would handle it.

I compared the extracted information with the original PDF. The vendor name, invoice number, line items and total amounts matched correctly.

### 6. Duplicate Invoice Test
After uploading the valid Northstar invoice, I uploaded the exact same PDF again.

InvoiceGuard detected the matching vendor name and invoice number and flagged the new upload as a possible duplicate. The approval option was not available for that invoice.

## Final Observation

After testing these invoices, I was able to verify that the main features of InvoiceGuard were working as expected.

The application extracted invoice details, identified missing information, checked individual item calculations and grand totals, and detected duplicate uploads.

Invoices with validation errors or duplicate records were sent for review instead of being made available for approval. Valid invoices showed both approval and rejection options, leaving the final decision to the clerk.

These tests were performed using sample PDF invoices. More testing with real-world scanned invoices and different invoice formats would be needed to understand how the system performs in everyday use.