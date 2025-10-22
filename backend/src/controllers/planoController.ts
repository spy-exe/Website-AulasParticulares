import { Request, Response } from 'express';
import Plano from '../models/Plano';

export const getPlanos = async (req: Request, res: Response): Promise<void> => {
  try {
    const planos = await Plano.find().sort({ preco: 1 });
    res.json({ planos });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getPlano = async (req: Request, res: Response): Promise<void> => {
  try {
    const plano = await Plano.findById(req.params.id);

    if (!plano) {
      res.status(404).json({ error: 'Plano não encontrado' });
      return;
    }

    res.json({ plano });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createPlano = async (req: Request, res: Response): Promise<void> => {
  try {
    const plano = await Plano.create(req.body);
    res.status(201).json({ message: 'Plano criado com sucesso', plano });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updatePlano = async (req: Request, res: Response): Promise<void> => {
  try {
    const plano = await Plano.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!plano) {
      res.status(404).json({ error: 'Plano não encontrado' });
      return;
    }

    res.json({ message: 'Plano atualizado com sucesso', plano });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deletePlano = async (req: Request, res: Response): Promise<void> => {
  try {
    const plano = await Plano.findByIdAndDelete(req.params.id);

    if (!plano) {
      res.status(404).json({ error: 'Plano não encontrado' });
      return;
    }

    res.json({ message: 'Plano deletado com sucesso' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
