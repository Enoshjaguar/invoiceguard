# InvoiceGuard – Questions & Assumptions

## Questions I Would Ask the City Council

Before using InvoiceGuard in a real accounts department, I would like to clarify a few things:

1. **Invoice formats:** Do suppliers usually send digitally generated PDFs, scanned PDFs, or images of invoices?

2. **Required information:** Which invoice fields are compulsory before an invoice can be considered for approval?

3. **Duplicate invoices:** Should an invoice be treated as a duplicate only when both the vendor name and invoice number match, or should the system also compare invoice amounts and dates?

4. **Approval process:** Who is responsible for approving or rejecting an invoice? Should multiple people be involved in the approval process?

5. **Currencies and taxes:** Do suppliers use only INR, or should the application support multiple currencies and different tax formats?

6. **Data storage:** How long should uploaded invoices and their extracted information be stored? Are there any specific privacy or security requirements?

## Assumptions Made During Development

Since I did not have access to the actual council's business rules, I made the following assumptions while building the application:

- **Required fields:** Vendor name, invoice number and invoice date are treated as required information.

- **Financial validation:** The application checks whether each line-item amount matches quantity multiplied by unit price. It also checks whether the grand total matches the subtotal plus tax.

- **Duplicate detection:** For this version, an invoice is treated as a possible duplicate when the normalized vendor name and invoice number match an existing record.

- **Manual approval:** The application never approves an invoice automatically. A valid invoice is marked as pending until a clerk approves or rejects it.

- **Invoices requiring review:** Invoices with missing required fields, calculation errors or possible duplicates are marked for manual review. They cannot be approved through the normal approval workflow.

- **AI extraction:** Gemini is used to extract structured information from uploaded invoices. The extracted values are treated as data that must be validated, not as automatically trustworthy information.

- **Test data:** I used generated PDF invoices to test different scenarios because actual supplier invoices were not provided.

## Current Limitations

- Duplicate detection currently uses vendor name and invoice number matching. It may not identify every possible duplicate.
- AI extraction may make mistakes, especially with poor-quality scans or unusual invoice formats.
- The application checks invoice information and calculations but cannot confirm whether a supplier is genuine, goods were received, or a payment is authorized.
- The current version does not include a multi-user role-based approval process.
- Uploaded files are stored locally during development. Production deployment would require secure and persistent file storage.

## Future Improvements

- Improve duplicate detection using additional invoice information.
- Add authentication and role-based access for accounts staff.
- Support more invoice formats and currencies.
- Add secure cloud storage for uploaded documents.
- Improve extraction accuracy for scanned and low-quality invoices.
