require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
app.use(express.json());
const allowedOrigin = process.env.ALLOWED_ORIGIN;
app.use(cors(allowedOrigin ? { origin: allowedOrigin } : {}));

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" });

app.post('/generate', async (req, res) => {
    const { topic } = req.body;

    try {
        console.log(`Requesting flashcards for: ${topic} using gemini-2.5-flash-lite`);

        const prompt = `
            You are a helpful tutor. Create 5 distinct study flashcards about "${topic}".
            Return the response STRICTLY as a JSON array of objects.
            Each object must have a "question" and an "answer" property.
            Do not include markdown formatting.
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Robust JSON extraction
        const jsonStartIndex = text.indexOf('[');
        const jsonEndIndex = text.lastIndexOf(']') + 1;

        if (jsonStartIndex === -1) {
            throw new Error("Invalid JSON format");
        }

        const cleanJson = text.substring(jsonStartIndex, jsonEndIndex);
        const flashcards = JSON.parse(cleanJson);
        
        res.json({ flashcards });

    } catch (error) {
        console.error("--- GENERATION ERROR ---");
        console.error(error);
        
        // Fallback: If 2.5 Lite fails, try the older reliable 2.0 Flash
        if (error.status === 503 || error.status === 404) {
             console.log("⚠️ 2.5 Lite failed. Attempting fallback to gemini-2.0-flash...");
             try {
                const fallbackModel = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
                const fallbackResult = await fallbackModel.generateContent(prompt);
                const fallbackText = fallbackResult.response.text();
                // We would parse this similarly, but for now let's just alert the user
                console.log("Fallback succeeded internally (parsing skipped for brevity)");
                res.status(500).json({ error: "Main model overloaded. Please click 'Create Cards' one more time." });
             } catch (fbError) {
                res.status(500).json({ error: "All models currently busy. Try again in 1 minute." });
             }
        } else {
            res.status(500).json({ error: "Failed to generate cards." });
        }
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));