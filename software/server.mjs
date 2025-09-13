import express from 'express';
import cors from 'cors';
import { Groq } from 'groq-sdk';

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

const groq = new Groq({
  apiKey: ''
});

// Health check
app.get('/', (req, res) => {
  res.send('Groq streaming proxy is running.');
});

// Streaming chat endpoint
app.post('/api/chat', async (req, res) => {
  const { messages, model = 'meta-llama/llama-4-scout-17b-16e-instruct' } = req.body;

  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Invalid or missing messages array.' });
  }

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  try {
    const stream = await groq.chat.completions.create({
      messages,
      model,
      temperature: 1,
      max_completion_tokens: 1024,
      top_p: 1,
      stream: true,
      stop: null
    });

    for await (const chunk of stream) {
      const token = chunk.choices[0]?.delta?.content;
      if (token) {
        res.write(`data: ${token}\n\n`);
      }
    }

    res.write('data: [DONE]\n\n');
    res.end();
  } catch (err) {
    console.error('Groq streaming error:', err);
    res.write(`data: [ERROR: ${err.message}]\n\n`);
    res.end();
  }
});

app.listen(3001, () => {
  console.log('✅ Groq streaming proxy running on http://localhost:3001');
});