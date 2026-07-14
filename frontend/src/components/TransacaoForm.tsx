import { useState } from 'react'
import { CriarTransacaoRequest, Pessoa, TipoTransacao } from '../types'

interface Props {
  pessoas: Pessoa[]
  onCriar: (dados: CriarTransacaoRequest) => Promise<void>
  carregando: boolean
}

export default function TransacaoForm({ pessoas, onCriar, carregando }: Props) {
  const [descricao, setDescricao] = useState('')
  const [valor, setValor] = useState('')
  const [tipo, setTipo] = useState<TipoTransacao>('Despesa')
  const [pessoaId, setPessoaId] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    const valorNum = parseFloat(valor)
    const pessoaIdNum = parseInt(pessoaId)

    if (!descricao.trim() || isNaN(valorNum) || valorNum <= 0 || isNaN(pessoaIdNum)) return

    await onCriar({
      descricao: descricao.trim(),
      valor: valorNum,
      tipo,
      pessoaId: pessoaIdNum,
    })

    setDescricao('')
    setValor('')
    setTipo('Despesa')
    setPessoaId('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label" htmlFor="trans-pessoa">Pessoa</label>
        <select
          id="trans-pessoa"
          className="form-select"
          value={pessoaId}
          onChange={e => setPessoaId(e.target.value)}
          required
        >
          <option value="">Selecione uma pessoa...</option>
          {pessoas.map(p => (
            <option key={p.id} value={p.id}>
              {p.nome} ({p.idade} anos)
            </option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="trans-descricao">Descrição</label>
        <input
          id="trans-descricao"
          type="text"
          className="form-input"
          placeholder="Ex: Aluguel, Salário..."
          value={descricao}
          onChange={e => setDescricao(e.target.value)}
          maxLength={200}
          required
        />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="trans-valor">Valor (R$)</label>
        <input
          id="trans-valor"
          type="number"
          className="form-input"
          placeholder="Ex: 1500.00"
          value={valor}
          onChange={e => setValor(e.target.value)}
          min={0.01}
          step={0.01}
          required
        />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="trans-tipo">Tipo</label>
        <select
          id="trans-tipo"
          className="form-select"
          value={tipo}
          onChange={e => setTipo(e.target.value as TipoTransacao)}
        >
          <option value="Despesa">Despesa</option>
          <option value="Receita">Receita</option>
        </select>
      </div>
      <button
        type="submit"
        className="btn btn-primary"
        disabled={carregando || !descricao.trim() || !valor || !pessoaId}
      >
        {carregando ? 'Salvando...' : '+ Adicionar Transação'}
      </button>
    </form>
  )
}
