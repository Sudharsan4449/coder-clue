require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err));

// Schemas
const MemberSchema = new mongoose.Schema({
  email: String,
});
const CodeSchema = new mongoose.Schema({
  author: String,
  title: String,
  code: String
});

const Member = mongoose.model('Member', MemberSchema);
const Code = mongoose.model('Code', CodeSchema);

// Routes

// Submit a new member
app.post('/api/members', async (req, res) => {
  const { email } = req.body;
  const exists = await Member.findOne({ email });
  if (!exists) {
    await Member.create({ email });
  }
  res.json({ success: true });
});

// Get all members
app.get('/api/members', async (req, res) => {
  const members = await Member.find();
  res.json(members);
});

// Submit a code
app.post('/api/codes', async (req, res) => {
  const { author, title, code } = req.body;
  await Code.create({ author, title, code });
  res.json({ success: true });
});

// Get all codes
app.get('/api/codes', async (req, res) => {
  const codes = await Code.find();
  res.json(codes);
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
