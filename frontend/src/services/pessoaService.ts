import api from './api';
import { Pessoa, CriarPessoaRequest } from '../types';

export const pessoaService = {
  listar: (): Promise<Pessoa[]> =>
    api.get<Pessoa[]>('/pessoas').then(res => res.data),

  criar: (dados: CriarPessoaRequest): Promise<Pessoa> =>
    api.post<Pessoa>('/pessoas', dados).then(res => res.data),

  excluir: (id: number): Promise<void> =>
    api.delete(`/pessoas/${id}`).then(() => undefined),
};
