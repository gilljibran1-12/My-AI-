import express from 'express';
import { GoogleGenAI } from '@google/genai';

const app = express();
app.use(express.json());

const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Server is running');
});

app.post('/chat', async (req, res) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

    const result = await ai.models.generateContent({ model: 'gemini-1.5-flash', contents: req.body.message })
    res.json({ reply: result.text });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log('Server is running on port ' + port);
});


