import express from 'express';
import OpenAI from 'openai';

const router = express.Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

router.post('/', async (req, res) => {
  try {
    const { message } = req.body;

    const completion = await openai.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant for Falcon Service, a home services platform in India. You help users with booking services, answering questions about services, and providing support. Keep responses concise and friendly."
        },
        {
          role: "user",
          content: message
        }
      ],
      model: "gpt-3.5-turbo",
    });

    res.json({ message: completion.choices[0].message.content });
  } catch (error) {
    console.error('Chat API error:', error);
    res.status(500).json({ message: 'An error occurred while processing your request.' });
  }
});

export default router;