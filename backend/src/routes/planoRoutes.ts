import express from 'express';
import {
  getPlanos,
  getPlano,
  createPlano,
  updatePlano,
  deletePlano,
} from '../controllers/planoController';
import { authMiddleware, adminMiddleware } from '../middlewares/auth';

const router = express.Router();

router.get('/', getPlanos);
router.get('/:id', getPlano);
router.post('/', authMiddleware, adminMiddleware, createPlano);
router.put('/:id', authMiddleware, adminMiddleware, updatePlano);
router.delete('/:id', authMiddleware, adminMiddleware, deletePlano);

export default router;
