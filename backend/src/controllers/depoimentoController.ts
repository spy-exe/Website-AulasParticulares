import { Request, Response } from 'express';
import Depoimento from '../models/Depoimento';

export const getDepoimentos = async (req: Request, res: Response): Promise<void> => {
  try {
    const aprovados = req.query.aprovados === 'true';
    const filter = aprovados ? { aprovado: true } : {};

    const depoimentos = await Depoimento.find(filter).sort({ dataPublicacao: -1 });
    res.json({ depoimentos });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getDepoimento = async (req: Request, res: Response): Promise<void> => {
  try {
    const depoimento = await Depoimento.findById(req.params.id);

    if (!depoimento) {
      res.status(404).json({ error: 'Depoimento não encontrado' });
      return;
    }

    res.json({ depoimento });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createDepoimento = async (req: Request, res: Response): Promise<void> => {
  try {
    const depoimento = await Depoimento.create(req.body);
    res.status(201).json({ message: 'Depoimento criado com sucesso', depoimento });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateDepoimento = async (req: Request, res: Response): Promise<void> => {
  try {
    const depoimento = await Depoimento.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!depoimento) {
      res.status(404).json({ error: 'Depoimento não encontrado' });
      return;
    }

    res.json({ message: 'Depoimento atualizado com sucesso', depoimento });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteDepoimento = async (req: Request, res: Response): Promise<void> => {
  try {
    const depoimento = await Depoimento.findByIdAndDelete(req.params.id);

    if (!depoimento) {
      res.status(404).json({ error: 'Depoimento não encontrado' });
      return;
    }

    res.json({ message: 'Depoimento deletado com sucesso' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const aprovarDepoimento = async (req: Request, res: Response): Promise<void> => {
  try {
    const depoimento = await Depoimento.findByIdAndUpdate(
      req.params.id,
      { aprovado: true },
      { new: true }
    );

    if (!depoimento) {
      res.status(404).json({ error: 'Depoimento não encontrado' });
      return;
    }

    res.json({ message: 'Depoimento aprovado com sucesso', depoimento });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
