import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import PessoasPage from './pages/PessoasPage'
import TransacoesPage from './pages/TransacoesPage'
import ResumoPage from './pages/ResumoPage'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/pessoas" replace />} />
          <Route path="/pessoas" element={<PessoasPage />} />
          <Route path="/transacoes" element={<TransacoesPage />} />
          <Route path="/resumo" element={<ResumoPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
