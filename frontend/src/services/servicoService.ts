import api from './api';
import { Servico } from '../types';

export const servicoService = {
  async getServicos(): Promise<Servico[]> {
    const response = await api.get<{ servicos: Servico[] }>('/servicos');
    return response.data.servicos;
  },
};
