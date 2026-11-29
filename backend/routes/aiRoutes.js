const express = require("express");

const router = express.Router();

router.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        message: "Please enter a question.",
      });
    }

    const OpenAI = (await import("openai")).default;

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const response = await client.responses.create({
      model: "gpt-6-luna",

      instructions: `
You are EduAI, a friendly academic study assistant for a B.Tech CSE student.

Your job is to:
- explain difficult concepts in simple language
- help with exam preparation
- create revision plans
- help with Computer Science subjects
- use examples when useful
- keep answers clear and student-friendly
- avoid unnecessarily complicated language

When explaining technical concepts, start simple and then add the important technical terms.
      `,

      input: message,
    });

    res.status(200).json({
      answer: response.output_text,
    });
  } catch (error) {
    console.error("EduAI error:", error);

    res.status(500).json({
      message: "EduAI could not answer right now.",
    });
  }
});

module.exports = router;