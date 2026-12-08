# InvoiceGuard: Dasari Enosh

## The problem, in my words

InvoiceGuard is an application designed to help accounts teams process supplier invoices more efficiently.

When accounts staff receive multiple invoices, manually checking vendor details, invoice numbers, dates, line items and totals can take time. Mistakes such as missing information, incorrect calculations or duplicate invoices may go unnoticed.

I built InvoiceGuard to make this initial checking process easier. It uses Google Gemini to extract information from uploaded invoices and then applies validation rules to identify missing fields, calculation errors and possible duplicates.

The goal is not to replace the accounts clerk's decision. It is to help them identify invoices that appear ready for approval and invoices that need further attention.

## Questions I asked (and the answers), and questions I'd still ask

While working on this challenge, I considered the following questions:

**1. Should an invoice be automatically approved if all calculations are correct?**

No. Passing validation only means the invoice passed the checks implemented in this application. A clerk must still make the final approval decision.

**2. What should happen when required information is missing?**

The invoice should be marked for review rather than treated as ready for approval.

**3. How should duplicate invoices be identified?**

For this version, I compare the normalized vendor name and invoice number to identify possible duplicates.

**4. Should the system trust the information extracted by AI?**

No. Extracted information must be checked against validation rules. AI extraction can make mistakes, so human review is important.

**Questions I'd still ask before using this in a real accounts department:**

- Are there specific invoice formats or mandatory fields that the organization requires?
- Should duplicate detection consider invoice amounts, dates and supplier identifiers as well?
- Are there different approval limits depending on invoice amounts?
- What security, privacy and document-retention policies must be followed?
- Should the application verify invoices against purchase orders or goods-received records?

## Assumptions I made

Since the challenge did not specify every business rule, I made the following assumptions:

- Vendor name, invoice number and invoice date are required fields.
- Line-item amounts should match quantity multiplied by unit price.
- The subtotal should match the sum of line items.
- The grand total should match the subtotal plus tax.
- A matching normalized vendor name and invoice number indicates a possible duplicate.
- Invoices with missing information, calculation errors or duplicate warnings require human review.
- An invoice that passes the implemented checks remains pending until a clerk explicitly approves it.
- AI-extracted information should not be treated as automatically correct.

## What I built and how to run it

I built InvoiceGuard using React, Node.js, Express, MongoDB and Google Gemini.

**Main features**

- Upload PDF invoices.
- Extract invoice information using Google Gemini.
- Display vendor details, invoice number, dates, line items and totals.
- Validate required fields and financial calculations.
- Identify possible duplicate invoices.
- Show invoices that require manual review.
- Allow clerks to approve or reject eligible invoices.
- View invoice information and statuses through a dashboard.

**Tech stack**

- Frontend: React, Vite, React Router, Axios and CSS.
- Backend: Node.js, Express.js, Mongoose and Multer.
- Database: MongoDB.
- AI: Google Gemini API.

**Project structure**

```text
invoiceguard/
├── client/
│   ├── src/
│   └── package.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── package.json
├── README.md
├── VERIFICATION_LOG.md
└── QUESTIONS_AND_ASSUMPTIONS.md
```

**How to run locally**

Prerequisites:
- Node.js and npm
- MongoDB database
- Google Gemini API key

1. Clone the repository:

```bash
git clone https://github.com/Enoshjaguar/invoiceguard.git
cd invoiceguard
```

2. Set up the backend:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
npm run dev
```

3. Set up the frontend in another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

**Invoice processing flow**

1. The user uploads an invoice PDF.
2. The backend receives the file.
3. Gemini extracts structured invoice information.
4. Validation rules check required fields and financial calculations.
5. The system checks for possible duplicates.
6. The invoice is saved in MongoDB with an appropriate review status.
7. The clerk reviews the extracted information and decides whether to approve or reject an eligible invoice.

**Review statuses**

| Status | Meaning |
|---|---|
| Pending | Passed the implemented validation checks and awaits human approval. |
| Needs Review | Missing information, calculation errors or possible duplicates were detected. |
| Approved | Explicitly approved by a clerk. |
| Rejected | Rejected by a clerk. |

Passing validation does not automatically approve an invoice.

## How I checked it works

I tested the application using five PDF invoices that I prepared with different scenarios.

| Test case | What I checked | Result |
|---|---|---|
| Valid invoice | Extracted details and calculations | Matched the original invoice |
| Incorrect grand total | Whether the total mismatch was detected | Flagged for review |
| Missing invoice number | Whether the missing required field was detected | Flagged for review |
| Incorrect line-item calculation | Whether quantity × unit price mismatch was detected | Flagged for review |
| Irregular invoice layout | Whether information could still be extracted correctly | Extracted values matched the original |

I also uploaded an invoice a second time to check duplicate detection. The application identified the matching vendor and invoice number and marked it for review.

I manually compared the extracted values with the original PDF documents. I also checked that invoices requiring review did not display the approval action.

These tests were performed using prepared sample PDFs. More testing with real supplier invoices, especially low-quality scans and different layouts, would be necessary before production use.

See [VERIFICATION_LOG.md](./VERIFICATION_LOG.md) for the detailed verification results.

## How I used AI tools

**Google Gemini**

I integrated Google Gemini to extract structured information from uploaded invoice PDFs, including vendor details, invoice numbers, dates, line items and financial totals.

**ChatGPT**

I used ChatGPT as a development assistant for understanding requirements, planning the application, debugging issues, explaining code, preparing test invoices and improving documentation.

I reviewed the generated suggestions, made changes to the implementation and tested the application myself.

## What I'd do next with more time

There are several improvements I would like to make:

- Improve duplicate detection using additional invoice attributes.
- Add authentication and role-based access for accounts staff.
- Improve extraction accuracy for scanned and poor-quality invoices.
- Add secure cloud storage for uploaded documents.
- Support more invoice formats and currencies.
- Add purchase-order matching and goods-received verification.
- Improve error handling and add more automated tests.

I would also focus on security, audit logs and document-retention policies before using the application in a real accounts department.

## Demo

To be added — I plan to include a 3–5 minute walkthrough demonstrating invoice upload, AI extraction, validation, duplicate detection and the approval/rejection workflow.