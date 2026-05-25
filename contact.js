// ============================================================
//  HARIEN SWATHAYA K — PORTFOLIO  |  routes/contact.js
// ============================================================
const express  = require('express');
const router   = express.Router();
const fs       = require('fs');
const path     = require('path');

const dataFile = path.join(__dirname, '../data/messages.json');

// ── Helpers ──────────────────────────────────────────────────
function loadMessages() {
  try {
    if (fs.existsSync(dataFile)) {
      return JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    }
  } catch (e) { /* file missing or corrupt — start fresh */ }
  return [];
}

function saveMessages(messages) {
  try {
    fs.writeFileSync(dataFile, JSON.stringify(messages, null, 2));
  } catch (e) {
    console.error('Could not save messages:', e.message);
  }
}

// ── In-memory store (also persisted to JSON) ─────────────────
let messages = loadMessages();

// ── POST /api/contact ────────────────────────────────────────
router.post('/', (req, res) => {
  const { name, email, subject, message } = req.body;

  // Validate
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ success: false, error: 'All fields are required.' });
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, error: 'Invalid email address.' });
  }

  // Store
  const entry = {
    id:        Date.now(),
    name:      name.trim(),
    email:     email.trim(),
    subject:   subject.trim(),
    message:   message.trim(),
    timestamp: new Date().toISOString()
  };
  messages.push(entry);
  saveMessages(messages);

  console.log(`📩  New message from ${entry.name} <${entry.email}>`);
  res.json({ success: true, message: "Message received! I'll get back to you soon." });
});

// ── GET /api/contact  (admin preview) ────────────────────────
router.get('/', (req, res) => {
  res.json({ count: messages.length, messages });
});

module.exports = router;
