import { Pessoa } from '../types'

interface Props {
  pessoas: Pessoa[]
  carregando: boolean
  onExcluir: (id: number, nome: string) => Promise<void>
  excluindoId: number | null
}

export default function PessoaList({ pessoas, carregando, onExcluir, excluindoId }: Props) {
  if (carregando) {
    return <div className="loading-state"><br />Carregando pessoas...</div>
  }

  if (pessoas.length === 0) {
    return (
      <div className="empty-state">
        <p>Nenhuma pessoa cadastrada ainda.</p>
      </div>
    )
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Nome</th>
            <th>Idade</th>
            <th>Ação</th>
          </tr>
        </thead>
        <tbody>
          {pessoas.map(p => (
            <tr key={p.id}>
              <td style={{ color: 'var(--text-muted)' }}>{p.id}</td>
              <td><strong>{p.nome}</strong></td>
              <td>{p.idade} anos</td>
              <td>
                <button
                  className="btn btn-danger"
                  onClick={() => onExcluir(p.id, p.nome)}
                  disabled={excluindoId === p.id}
                >
                  {excluindoId === p.id ? 'Removendo...' : 'Excluir'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
