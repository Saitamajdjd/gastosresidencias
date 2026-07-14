import api from './api';
import { Transacao, CriarTransacaoRequest } from '../types';

export const transacaoService = {
  listar: (): Promise<Transacao[]> =>
    api.get<Transacao[]>('/transacoes').then(res => res.data),

  criar: (dados: CriarTransacaoRequest): Promise<Transacao> =>
    api.post<Transacao>('/transacoes', dados).then(res => res.data),
};
