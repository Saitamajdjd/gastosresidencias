import { useState } from 'react'
import { CriarPessoaRequest } from '../types'

interface Props {
  onCriar: (dados: CriarPessoaRequest) => Promise<void>
  carregando: boolean
}

export default function PessoaForm({ onCriar, carregando }: Props) {
  const [nome, setNome] = useState('')
  const [idade, setIdade] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    // Validação simples no frontend antes de enviar
    if (!nome.trim()) return
    const idadeNum = parseInt(idade)
    if (isNaN(idadeNum) || idadeNum < 0 || idadeNum > 150) return

    await onCriar({ nome: nome.trim(), idade: idadeNum })
    setNome('')
    setIdade('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label" htmlFor="pessoa-nome">Nome</label>
        <input
          id="pessoa-nome"
          type="text"
          className="form-input"
          placeholder="Ex: João Silva"
          value={nome}
          onChange={e => setNome(e.target.value)}
          maxLength={100}
          required
        />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="pessoa-idade">Idade</label>
        <input
          id="pessoa-idade"
          type="number"
          className="form-input"
          placeholder="Ex: 30"
          value={idade}
          onChange={e => setIdade(e.target.value)}
          min={0}
          max={150}
          required
        />
      </div>
      <button
        type="submit"
        className="btn btn-primary"
        disabled={carregando || !nome.trim() || !idade}
      >
        {carregando ? 'Salvando...' : '+ Adicionar Pessoa'}
      </button>
    </form>
  )
}
