import express from 'express';
import { chats } from '../data/message_data';

const router = express.Router();

// GET /api/messages
router.get('/', (_req, res) => {
  res.json({
    success: true,
    data: chats,
  });
});

// GET /api/messages/:id
router.get('/:id', (req, res) => {
  const chat = chats.find(c => c.id === parseInt(req.params.id));
  if (chat) {
    res.json({ success: true, data: chat });
  } else {
    res.status(404).json({ success: false, message: 'Chat not found' });
  }
});

export default router;
