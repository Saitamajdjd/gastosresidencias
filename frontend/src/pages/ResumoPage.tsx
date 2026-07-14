import { useState, useEffect, useCallback } from 'react'
import { ResumoGeral } from '../types'
import { resumoService } from '../services/resumoService'

const formatarMoeda = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

function classeSaldo(saldo: number) {
  if (saldo > 0) return 'valor-positivo'
  if (saldo < 0) return 'valor-negativo'
  return 'valor-neutro'
}

export default function ResumoPage() {
  const [resumo, setResumo] = useState<ResumoGeral | null>(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  const carregarResumo = useCallback(async () => {
    setCarregando(true)
    setErro('')
    try {
      const dados = await resumoService.obterResumo()
      setResumo(dados)
    } catch {
      setErro('Erro ao carregar o resumo financeiro.')
    } finally {
      setCarregando(false)
    }
  }, [])

  useEffect(() => {
    carregarResumo()
  }, [carregarResumo])

  if (carregando) {
    return (
      <>
        <div className="page-header">
          <h1>Resumo Financeiro</h1>
        </div>
        <div className="loading-state"><br />Calculando totais...</div>
      </>
    )
  }

  if (erro) {
    return (
      <>
        <div className="page-header"><h1>Resumo Financeiro</h1></div>
        <div className="card">
          <p style={{ color: 'var(--color-despesa)', textAlign: 'center' }}>{erro}</p>
          <button className="btn btn-primary" onClick={carregarResumo} style={{ marginTop: '1rem' }}>
            Tentar novamente
          </button>
        </div>
      </>
    )
  }

  if (!resumo || resumo.pessoas.length === 0) {
    return (
      <>
        <div className="page-header">
          <h1>Resumo Financeiro</h1>
          <p>Visão geral de receitas, despesas e saldo por pessoa.</p>
        </div>
        <div className="card">
          <div className="empty-state">
            <p>Nenhum dado disponível. Cadastre pessoas e transações primeiro.</p>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <div className="page-header">
        <h1>Resumo Financeiro</h1>
        <p>Visão geral de receitas, despesas e saldo por pessoa.</p>
      </div>

      {/* Totais gerais em destaque */}
      <div className="resumo-stats">
        <div className="stat-card">
          <div className="stat-card-label">Total de Receitas</div>
          <div className="stat-card-value valor-receita">
            {formatarMoeda(resumo.totalGeralReceitas)}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-label">Total de Despesas</div>
          <div className="stat-card-value valor-despesa">
            {formatarMoeda(resumo.totalGeralDespesas)}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-label">Saldo Líquido Geral</div>
          <div className={`stat-card-value ${classeSaldo(resumo.saldoLiquidoGeral)}`}>
            {formatarMoeda(resumo.saldoLiquidoGeral)}
          </div>
        </div>
      </div>

      {/* Detalhamento por pessoa */}
      <div className="card">
        <div className="card-title">Detalhamento por Pessoa</div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Idade</th>
                <th>Receitas</th>
                <th>Despesas</th>
                <th>Saldo</th>
              </tr>
            </thead>
            <tbody>
              {resumo.pessoas.map(p => (
                <tr key={p.id}>
                  <td><strong>{p.nome}</strong></td>
                  <td>{p.idade} anos</td>
                  <td className="valor-receita">{formatarMoeda(p.totalReceitas)}</td>
                  <td className="valor-despesa">{formatarMoeda(p.totalDespesas)}</td>
                  <td className={classeSaldo(p.saldo)}>{formatarMoeda(p.saldo)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="tfoot-row">
                <td colSpan={2}>Total Geral</td>
                <td className="valor-receita">{formatarMoeda(resumo.totalGeralReceitas)}</td>
                <td className="valor-despesa">{formatarMoeda(resumo.totalGeralDespesas)}</td>
                <td className={classeSaldo(resumo.saldoLiquidoGeral)}>
                  {formatarMoeda(resumo.saldoLiquidoGeral)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </>
  )
}
