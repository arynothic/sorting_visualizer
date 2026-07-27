import { Router } from 'express';
import {
  getCustomArrays,
  addCustomArray,
  removeCustomArray,
  clearCustomArrays,
} from '../controllers/customArraysController.js';

const router = Router();

router.get('/', getCustomArrays);
router.post('/', addCustomArray);
router.delete('/', clearCustomArrays);
router.delete('/:id', removeCustomArray);

export default router;
