import { Request, Response } from 'express';
import Contato from '../models/Contato';

export const getContatos = async (req: Request, res: Response): Promise<void> => {
  try {
    const contatos = await Contato.find().sort({ dataEnvio: -1 });
    res.json({ contatos });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getContato = async (req: Request, res: Response): Promise<void> => {
  try {
    const contato = await Contato.findById(req.params.id);

    if (!contato) {
      res.status(404).json({ error: 'Contato não encontrado' });
      return;
    }

    res.json({ contato });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createContato = async (req: Request, res: Response): Promise<void> => {
  try {
    const contato = await Contato.create(req.body);
    res.status(201).json({ message: 'Contato enviado com sucesso', contato });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const marcarRespondido = async (req: Request, res: Response): Promise<void> => {
  try {
    const contato = await Contato.findByIdAndUpdate(
      req.params.id,
      { respondido: true },
      { new: true }
    );

    if (!contato) {
      res.status(404).json({ error: 'Contato não encontrado' });
      return;
    }

    res.json({ message: 'Contato marcado como respondido', contato });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteContato = async (req: Request, res: Response): Promise<void> => {
  try {
    const contato = await Contato.findByIdAndDelete(req.params.id);

    if (!contato) {
      res.status(404).json({ error: 'Contato não encontrado' });
      return;
    }

    res.json({ message: 'Contato deletado com sucesso' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
