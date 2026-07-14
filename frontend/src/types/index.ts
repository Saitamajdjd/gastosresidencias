// ── Pessoa ──────────────────────────────────────────────────────────────────

export interface Pessoa {
  id: number;
  nome: string;
  idade: number;
}

export interface CriarPessoaRequest {
  nome: string;
  idade: number;
}

// ── Transação ───────────────────────────────────────────────────────────────

export type TipoTransacao = 'Receita' | 'Despesa';

export interface Transacao {
  id: number;
  descricao: string;
  valor: number;
  tipo: TipoTransacao;
  pessoaId: number;
  nomePessoa: string;
}

export interface CriarTransacaoRequest {
  descricao: string;
  valor: number;
  tipo: TipoTransacao;
  pessoaId: number;
}

// ── Resumo ───────────────────────────────────────────────────────────────────

export interface ResumoPessoa {
  id: number;
  nome: string;
  idade: number;
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}

export interface ResumoGeral {
  pessoas: ResumoPessoa[];
  totalGeralReceitas: number;
  totalGeralDespesas: number;
  saldoLiquidoGeral: number;
}
