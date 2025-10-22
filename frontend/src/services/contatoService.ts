import api from './api';
import { Contato } from '../types';

export const contatoService = {
  async createContato(contato: Contato): Promise<{ message: string }> {
    const response = await api.post<{ message: string }>('/contatos', contato);
    return response.data;
  },
};
