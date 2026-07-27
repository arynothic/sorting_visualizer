import { Router } from 'express';
import {
  getHistory,
  addHistory,
  clearHistory,
} from '../controllers/historyController.js';

const router = Router();

router.get('/', getHistory);
router.post('/', addHistory);
router.delete('/', clearHistory);

export default router;
