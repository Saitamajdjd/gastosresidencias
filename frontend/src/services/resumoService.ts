import api from './api';
import { ResumoGeral } from '../types';

export const resumoService = {
  obterResumo: (): Promise<ResumoGeral> =>
    api.get<ResumoGeral>('/resumo').then(res => res.data),
};
