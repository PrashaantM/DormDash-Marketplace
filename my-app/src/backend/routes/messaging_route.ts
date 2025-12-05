import express from 'express';
import type { Chat } from '../types/message_type';
import fs from 'fs';
import path from 'path';

const router = express.Router();

// GET /api/messages
router.get('/', (_req, res) => {
  const filePath = path.join(__dirname, '../data/message_data.json');
  const rawData = fs.readFileSync(filePath, 'utf-8');
  const messages: Chat[] = JSON.parse(rawData);

  res.json({
    success: true,
    data: messages
  });
});

export default router;
