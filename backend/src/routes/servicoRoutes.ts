import express from 'express';
import {
  getServicos,
  getServico,
  createServico,
  updateServico,
  deleteServico,
} from '../controllers/servicoController';
import { authMiddleware, adminMiddleware } from '../middlewares/auth';

const router = express.Router();

router.get('/', getServicos);
router.get('/:id', getServico);
router.post('/', authMiddleware, adminMiddleware, createServico);
router.put('/:id', authMiddleware, adminMiddleware, updateServico);
router.delete('/:id', authMiddleware, adminMiddleware, deleteServico);

export default router;
