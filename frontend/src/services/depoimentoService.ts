import api from './api';
import { Depoimento } from '../types';

export const depoimentoService = {
  async getDepoimentos(aprovados: boolean = true): Promise<Depoimento[]> {
    const response = await api.get<{ depoimentos: Depoimento[] }>('/depoimentos', {
      params: { aprovados },
    });
    return response.data.depoimentos;
  },

  async createDepoimento(depoimento: Partial<Depoimento>): Promise<Depoimento> {
    const response = await api.post<{ depoimento: Depoimento }>('/depoimentos', depoimento);
    return response.data.depoimento;
  },
};
