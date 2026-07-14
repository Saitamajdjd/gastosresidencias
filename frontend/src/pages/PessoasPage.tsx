import { useState, useEffect, useCallback } from 'react'
import { Pessoa, CriarPessoaRequest } from '../types'
import { pessoaService } from '../services/pessoaService'
import PessoaForm from '../components/PessoaForm'
import PessoaList from '../components/PessoaList'
import ToastContainer, { Toast } from '../components/ToastContainer'
import axios from 'axios'

export default function PessoasPage() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([])
  const [carregando, setCarregando] = useState(true)
  const [salvando, setSalvando] = useState(false)
  const [excluindoId, setExcluindoId] = useState<number | null>(null)
  const [toasts, setToasts] = useState<Toast[]>([])

  const mostrarToast = (mensagem: string, tipo: 'success' | 'error') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, mensagem, tipo }])
    // Remove o toast automaticamente após 3.5 segundos
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500)
  }

  const carregarPessoas = useCallback(async () => {
    try {
      const dados = await pessoaService.listar()
      setPessoas(dados)
    } catch {
      mostrarToast('Erro ao carregar pessoas.', 'error')
    } finally {
      setCarregando(false)
    }
  }, [])

  useEffect(() => {
    carregarPessoas()
  }, [carregarPessoas])

  async function handleCriar(dados: CriarPessoaRequest) {
    setSalvando(true)
    try {
      const nova = await pessoaService.criar(dados)
      setPessoas(prev => [...prev, nova])
      mostrarToast(`${nova.nome} adicionada com sucesso!`, 'success')
    } catch {
      mostrarToast('Erro ao criar pessoa.', 'error')
    } finally {
      setSalvando(false)
    }
  }

  async function handleExcluir(id: number, nome: string) {
    if (!confirm(`Excluir ${nome}? Todas as transações desta pessoa também serão removidas.`)) return

    setExcluindoId(id)
    try {
      await pessoaService.excluir(id)
      setPessoas(prev => prev.filter(p => p.id !== id))
      mostrarToast(`${nome} excluída com sucesso.`, 'success')
    } catch (err) {
      const mensagem = axios.isAxiosError(err)
        ? err.response?.data?.mensagem ?? 'Erro ao excluir pessoa.'
        : 'Erro ao excluir pessoa.'
      mostrarToast(mensagem, 'error')
    } finally {
      setExcluindoId(null)
    }
  }

  return (
    <>
      <div className="page-header">
        <h1>Pessoas</h1>
        <p>Gerencie as pessoas do controle de gastos residenciais.</p>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-title">Nova Pessoa</div>
          <PessoaForm onCriar={handleCriar} carregando={salvando} />
        </div>

        <div className="card">
          <div className="card-title">
            Pessoas Cadastradas
            <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              {pessoas.length} {pessoas.length === 1 ? 'registro' : 'registros'}
            </span>
          </div>
          <PessoaList
            pessoas={pessoas}
            carregando={carregando}
            onExcluir={handleExcluir}
            excluindoId={excluindoId}
          />
        </div>
      </div>

      <ToastContainer toasts={toasts} />
    </>
  )
}
