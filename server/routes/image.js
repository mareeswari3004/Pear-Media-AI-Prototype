import express from "express";
import OpenAI from "openai";

const router = express.Router();

// 🔥 lazy init
let openai;

function getOpenAI() {
  if (!openai) {
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
  }
  return openai;
}

// Analyze Image
router.post("/analyze", async (req, res) => {
  try {
    const { base64 } = req.body;

    const response = await getOpenAI().chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: "Describe objects, style, and colors." },
            {
              type: "image_url",
              image_url: { url: base64 }
            }
          ]
        }
      ]
    });

    res.json({ analysis: response.choices[0].message.content });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Generate Variation
router.post("/variation", async (req, res) => {
  try {
    const { description } = req.body;

    const image = await getOpenAI().images.generate({
      model: "gpt-image-1",
      prompt: `Create a variation of: ${description}`,
      size: "1024x1024"
    });

    res.json({ image: image.data[0].url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;