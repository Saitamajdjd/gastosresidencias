import { useState, useEffect, useCallback } from 'react'
import { Transacao, Pessoa, CriarTransacaoRequest } from '../types'
import { transacaoService } from '../services/transacaoService'
import { pessoaService } from '../services/pessoaService'
import TransacaoForm from '../components/TransacaoForm'
import TransacaoList from '../components/TransacaoList'
import ToastContainer, { Toast } from '../components/ToastContainer'
import axios from 'axios'

export default function TransacoesPage() {
  const [transacoes, setTransacoes] = useState<Transacao[]>([])
  const [pessoas, setPessoas] = useState<Pessoa[]>([])
  const [carregando, setCarregando] = useState(true)
  const [salvando, setSalvando] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])

  const mostrarToast = (mensagem: string, tipo: 'success' | 'error') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, mensagem, tipo }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500)
  }

  const carregarDados = useCallback(async () => {
    try {
      // Carrega pessoas e transações em paralelo para melhor performance
      const [transacoesData, pessoasData] = await Promise.all([
        transacaoService.listar(),
        pessoaService.listar(),
      ])
      setTransacoes(transacoesData)
      setPessoas(pessoasData)
    } catch {
      mostrarToast('Erro ao carregar dados.', 'error')
    } finally {
      setCarregando(false)
    }
  }, [])

  useEffect(() => {
    carregarDados()
  }, [carregarDados])

  async function handleCriar(dados: CriarTransacaoRequest) {
    setSalvando(true)
    try {
      const nova = await transacaoService.criar(dados)
      setTransacoes(prev => [...prev, nova])
      mostrarToast('Transação adicionada com sucesso!', 'success')
    } catch (err) {
      // Exibe a mensagem de erro do backend (ex: "Menores de idade só podem possuir despesas.")
      const mensagem = axios.isAxiosError(err)
        ? err.response?.data?.mensagem ?? 'Erro ao criar transação.'
        : 'Erro ao criar transação.'
      mostrarToast(mensagem, 'error')
    } finally {
      setSalvando(false)
    }
  }

  return (
    <>
      <div className="page-header">
        <h1>Transações</h1>
        <p>Registre receitas e despesas por pessoa.</p>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-title">Nova Transação</div>
          {pessoas.length === 0 && !carregando ? (
            <div className="empty-state" style={{ padding: '1.5rem' }}>
              <p>Cadastre pelo menos uma pessoa antes de adicionar transações.</p>
            </div>
          ) : (
            <TransacaoForm
              pessoas={pessoas}
              onCriar={handleCriar}
              carregando={salvando}
            />
          )}
        </div>

        <div className="card">
          <div className="card-title">
            Transações Registradas
            <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              {transacoes.length} {transacoes.length === 1 ? 'registro' : 'registros'}
            </span>
          </div>
          <TransacaoList transacoes={transacoes} carregando={carregando} />
        </div>
      </div>

      <ToastContainer toasts={toasts} />
    </>
  )
}
