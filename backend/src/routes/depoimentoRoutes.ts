import express from 'express';
import {
  getDepoimentos,
  getDepoimento,
  createDepoimento,
  updateDepoimento,
  deleteDepoimento,
  aprovarDepoimento,
} from '../controllers/depoimentoController';
import { authMiddleware, adminMiddleware } from '../middlewares/auth';

const router = express.Router();

router.get('/', getDepoimentos);
router.get('/:id', getDepoimento);
router.post('/', authMiddleware, createDepoimento);
router.put('/:id', authMiddleware, adminMiddleware, updateDepoimento);
router.delete('/:id', authMiddleware, adminMiddleware, deleteDepoimento);
router.patch('/:id/aprovar', authMiddleware, adminMiddleware, aprovarDepoimento);

export default router;
