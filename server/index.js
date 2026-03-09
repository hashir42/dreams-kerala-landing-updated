const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Dreams Kerala Server is running' });
});

// Waitlist submission endpoint
app.post('/api/waitlist', (req, res) => {
  const { email } = req.body;
  
  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  console.log(`New waitlist entry: ${email}`);
  
  // In a real app, you'd save this to a database (e.g., Supabase, MongoDB)
  // For now, we'll just return success
  res.status(201).json({ 
    message: 'Successfully joined the waitlist!',
    email: email
  });
});

// For local development
if (process.env.NODE_ENV !== 'production') {
  app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
  });
}

module.exports = app;
