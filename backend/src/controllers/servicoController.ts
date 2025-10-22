import { Request, Response } from 'express';
import Servico from '../models/Servico';

export const getServicos = async (req: Request, res: Response): Promise<void> => {
  try {
    const servicos = await Servico.find().sort({ ordem: 1 });
    res.json({ servicos });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getServico = async (req: Request, res: Response): Promise<void> => {
  try {
    const servico = await Servico.findById(req.params.id);

    if (!servico) {
      res.status(404).json({ error: 'Serviço não encontrado' });
      return;
    }

    res.json({ servico });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createServico = async (req: Request, res: Response): Promise<void> => {
  try {
    const servico = await Servico.create(req.body);
    res.status(201).json({ message: 'Serviço criado com sucesso', servico });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateServico = async (req: Request, res: Response): Promise<void> => {
  try {
    const servico = await Servico.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!servico) {
      res.status(404).json({ error: 'Serviço não encontrado' });
      return;
    }

    res.json({ message: 'Serviço atualizado com sucesso', servico });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteServico = async (req: Request, res: Response): Promise<void> => {
  try {
    const servico = await Servico.findByIdAndDelete(req.params.id);

    if (!servico) {
      res.status(404).json({ error: 'Serviço não encontrado' });
      return;
    }

    res.json({ message: 'Serviço deletado com sucesso' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
