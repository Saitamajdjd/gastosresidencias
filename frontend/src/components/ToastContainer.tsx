interface Toast {
  id: number
  mensagem: string
  tipo: 'success' | 'error'
}

interface Props {
  toasts: Toast[]
}

export default function ToastContainer({ toasts }: Props) {
  if (toasts.length === 0) return null

  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.tipo}`}>
          {t.mensagem}
        </div>
      ))}
    </div>
  )
}

export type { Toast }
