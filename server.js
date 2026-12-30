const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Server is active!'))
app.get('/chat', (reg, res) => res.send('AI logic here'))
app.listen(3000, () => console.log('Server is ready'));
