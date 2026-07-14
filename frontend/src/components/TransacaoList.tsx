import { Transacao } from '../types'

interface Props {
  transacoes: Transacao[]
  carregando: boolean
}

// Formata valor para moeda brasileira
const formatarMoeda = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export default function TransacaoList({ transacoes, carregando }: Props) {
  if (carregando) {
    return <div className="loading-state"><br />Carregando transações...</div>
  }

  if (transacoes.length === 0) {
    return (
      <div className="empty-state">
        <p>Nenhuma transação cadastrada ainda.</p>
      </div>
    )
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Pessoa</th>
            <th>Descrição</th>
            <th>Tipo</th>
            <th>Valor</th>
          </tr>
        </thead>
        <tbody>
          {transacoes.map(t => (
            <tr key={t.id}>
              <td style={{ color: 'var(--text-muted)' }}>{t.id}</td>
              <td>{t.nomePessoa}</td>
              <td>{t.descricao}</td>
              <td>
                <span className={`badge badge-${t.tipo.toLowerCase()}`}>
                  {t.tipo}
                </span>
              </td>
              <td className={t.tipo === 'Receita' ? 'valor-receita' : 'valor-despesa'}>
                {formatarMoeda(t.valor)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
