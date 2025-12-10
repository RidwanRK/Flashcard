require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function checkModels() {
  console.log("Checking your available models...");
  console.log("-----------------------------------");
  
  try {
    // We fetch the raw list from the API
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`
    );
    const data = await response.json();

    if (data.error) {
        console.error("❌ Error:", data.error.message);
        return;
    }

    // Filter for models that can generate content
    const workableModels = data.models.filter(m => 
        m.supportedGenerationMethods.includes("generateContent")
    );

    if (workableModels.length === 0) {
        console.log("⚠️ No models found! Your API key might be invalid or region-locked.");
    } else {
        workableModels.forEach(m => {
            const name = m.name.replace("models/", "");
            console.log(`✅ ${name}`);
        });
        
        console.log("\n👇 RECOMMENDED: Copy one of the names above into server.js");
    }

  } catch (error) {
    console.error("Script failed:", error);
  }
}

checkModels();