: import express from 'express';
 import { GoogleGenAI } from '@google/genai';.
app.use(express.json());
app.get('/', (req, res) => res.send('Server is active!'))
app.post('/chat', async (req, res) => {
  import { GoogleGenAI } from '@google/genai
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

  const result = await model.generateContent(req.body.message);
  res.json({ reply: result.text });
});

app.get('/chat', (reg, res) => res.send('AI logic here'))
app.listen(3000, () => console.log('Server is ready'));
