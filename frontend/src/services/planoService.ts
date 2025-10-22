import api from './api';
import { Plano } from '../types';

export const planoService = {
  async getPlanos(): Promise<Plano[]> {
    const response = await api.get<{ planos: Plano[] }>('/planos');
    return response.data.planos;
  },

  async getPlano(id: string): Promise<Plano> {
    const response = await api.get<{ plano: Plano }>(`/planos/${id}`);
    return response.data.plano;
  },
};
