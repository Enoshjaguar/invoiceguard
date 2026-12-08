const {GoogleGenAI} = require("@google/genai")
const fs = require("fs/promises")

const ai = new GoogleGenAI({
    apiKey:process.env.GEMINI_API_KEY
})

const extractInvoice = async(filePath, mimeType)=>{
    try{
        const fileBuffer = await fs.readFile(filePath)
        const base64File = fileBuffer.toString("base64")
        const prompt=`You are an invoice data extraction assistant.

Read the attached invoice and extract its information.

Return ONLY valid JSON in this exact structure:

{
  "vendor": "",
  "invoiceNumber": "",
  "invoiceDate": "",
  "dueDate": "",
  "currency": "INR",
  "lineItems": [
    {
      "description": "",
      "quantity": 0,
      "unitPrice": 0,
      "total": 0
    }
  ],
  "subtotal": 0,
  "tax": 0,
  "grandTotal": 0
}

Rules:
1. Do not invent missing information.
2. Use an empty string for missing text fields.
3. Use 0 for missing numeric fields.
4. Dates should use YYYY-MM-DD format when possible.
5. Preserve the actual values shown in the invoice.
6. Do not calculate or guess missing invoice values.
7. Return JSON only, without Markdown or explanations.
`

const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents:[
        {
            inlineData:{
                mimeType:mimeType,
                data:base64File
            }
        },prompt
    ],config:{
        responseMimeType:"application/json"
    }

})
const extractedText = response.text

if(!extractedText){
    throw new Error("Gemini returned an empty response")
}
return JSON.parse(extractedText)
}
    catch (error) {
        console.error("Invoice extraction error:", error.message);
        throw new Error("Failed to extract invoice details.");
    }
}

module.exports = {extractInvoice}