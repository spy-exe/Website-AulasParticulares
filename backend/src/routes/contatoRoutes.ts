import express from 'express';
import {
  getContatos,
  getContato,
  createContato,
  marcarRespondido,
  deleteContato,
} from '../controllers/contatoController';
import { authMiddleware, adminMiddleware } from '../middlewares/auth';

const router = express.Router();

router.get('/', authMiddleware, adminMiddleware, getContatos);
router.get('/:id', authMiddleware, adminMiddleware, getContato);
router.post('/', createContato);
router.patch('/:id/respondido', authMiddleware, adminMiddleware, marcarRespondido);
router.delete('/:id', authMiddleware, adminMiddleware, deleteContato);

export default router;
