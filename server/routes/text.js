import express from "express";
import OpenAI from "openai";

const router = express.Router();

// 🔥 lazy init (important fix)
let openai;

function getOpenAI() {
  if (!openai) {
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
  }
  return openai;
}

// Enhance Prompt
router.post("/enhance", async (req, res) => {
  try {
    const { prompt } = req.body;

    const response = await getOpenAI().chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an expert prompt engineer. Expand the input into a 50-word cinematic detailed prompt including lighting, camera angle, style."
        },
        { role: "user", content: prompt }
      ]
    });

    res.json({ result: response.choices[0].message.content });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Generate Image
router.post("/generate-image", async (req, res) => {
  try {
    const { prompt } = req.body;

    const image = await getOpenAI().images.generate({
      model: "gpt-image-1",
      prompt,
      size: "1024x1024"
    });

    res.json({ image: image.data[0].url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;