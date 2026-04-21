import express from 'express';
import axios from 'axios';
import Translation from '../models/Translation.js';

const router = express.Router();

// POST /api/translate — translate text and save to DB
router.post('/', async (req, res) => {
  const { text, source, target } = req.body;

  if (!text || !target) {
    return res.status(400).json({ error: 'text and target language are required' });
  }

  try {
    const response = await axios.post(`${process.env.LIBRETRANSLATE_URL}/translate`, {
      q: text,
      source: source || 'auto',
      target,
      api_key: process.env.LIBRETRANSLATE_API_KEY
    });

    const translatedText = response.data.translatedText;

    const saved = await Translation.create({
      sourceText: text,
      translatedText,
      sourceLang: source || 'auto',
      targetLang: target
    });

    res.json({ translatedText, id: saved._id });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: 'Translation failed' });
  }
});

// GET /api/translate/history — fetch past translations
router.get('/history', async (req, res) => {
  try {
    const history = await Translation.find()
      .sort({ createdAt: -1 })
      .limit(20);
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

// DELETE /api/translate/:id — delete a translation
router.delete('/:id', async (req, res) => {
  try {
    await Translation.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Delete failed' });
  }
});

export default router;