const express = require('express');
const cors = require('cors');
const app = express();

require('./db/seed');

app.use(cors({
  origin: process.env.FRONTEND_URL ? [process.env.FRONTEND_URL, 'http://localhost:5173'] : '*',
  credentials: true,
}));
app.use(express.json());

app.use('/api/tours', require('./routes/tours'));
app.use('/api/testimonials', require('./routes/testimonials'));
app.use('/api/contacts', require('./routes/contacts'));

app.get('/api/health', (req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));

const PORT = process.env.PORT || 5011;
app.listen(PORT, () => {
  console.log(`\n🌍 Webcake Backend running at http://localhost:${PORT}`);
  console.log(`📋 API Endpoints:`);
  console.log(`   GET  /api/tours`);
  console.log(`   GET  /api/tours/:id`);
  console.log(`   GET  /api/testimonials`);
  console.log(`   POST /api/contacts`);
  console.log(`   POST /api/contacts/subscribe\n`);
});
