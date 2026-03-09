import { useState, useRef, useEffect } from 'react'

const statusColors = {
  WAITING: 'border-l-blue-500',
  IN_PROGRESS: 'border-l-yellow-500',
  DONE: 'border-l-green-500',
}

const statusLabels = {
  WAITING: 'Em Espera',
  IN_PROGRESS: 'Em Andamento',
  DONE: 'Concluído',
}

function isOverdue(deadline, status) {
  if (!deadline || status === 'DONE') return false
  return new Date(deadline) < new Date()
}

function formatDate(dateStr) {
  if (!dateStr) return null
  return new Date(dateStr).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
  })
}

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPos, setMenuPos] = useState({ top: 0, left: 0 })
  const buttonRef = useRef(null)
  const overdue = isOverdue(task.deadline, task.status)

  const nextStatuses = Object.keys(statusLabels).filter((s) => s !== task.status)

  useEffect(() => {
    if (menuOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect()
      setMenuPos({
        top: Math.round(rect.bottom + 8),
        left: Math.round(rect.right - 160),
      })
    }
  }, [menuOpen])

  return (
    <div
      className={`bg-white rounded-lg shadow-sm border-l-4 ${statusColors[task.status]} p-3 hover:shadow-md transition-shadow`}
    >
      <div className="flex items-start justify-between gap-2">
        <h4 className={`text-sm font-medium text-gray-900 ${task.status === 'DONE' ? 'line-through opacity-60' : ''}`}>
          {task.title}
        </h4>
        <div className="shrink-0">
          <button
            ref={buttonRef}
            onClick={() => setMenuOpen((v) => !v)}
            className="text-gray-400 hover:text-gray-600 p-0.5 rounded"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01" />
            </svg>
          </button>
          {menuOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
              <div
                className="fixed z-50 bg-white rounded-lg shadow-xl border border-gray-200 py-1 min-w-[160px]"
                style={{ top: `${menuPos.top}px`, left: `${menuPos.left}px` }}
              >
                <button
                  onClick={() => { onEdit(task); setMenuOpen(false) }}
                  className="w-full text-left px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
                >
                  Editar
                </button>
                {nextStatuses.map((s) => (
                  <button
                    key={s}
                    onClick={() => { onStatusChange(task.id, s); setMenuOpen(false) }}
                    className="w-full text-left px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    Mover para {statusLabels[s]}
                  </button>
                ))}
                <hr className="my-1" />
                <button
                  onClick={() => { onDelete(task.id); setMenuOpen(false) }}
                  className="w-full text-left px-3 py-1.5 text-sm text-red-600 hover:bg-red-50"
                >
                  Excluir
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {task.description && (
        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{task.description}</p>
      )}

      <div className="flex items-center justify-between mt-3 text-xs text-gray-400">
        <div className="flex items-center gap-3">
          {task.deadline && (
            <span className={`flex items-center gap-1 ${overdue ? 'text-red-600 font-medium' : ''}`}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {formatDate(task.deadline)}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 truncate">
          <span className="truncate">{task.author?.name}</span>
          {task.author?.id !== task.assignee?.id && (
            <>
              <span>&rarr;</span>
              <span className="truncate font-medium text-gray-600">{task.assignee?.name}</span>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
