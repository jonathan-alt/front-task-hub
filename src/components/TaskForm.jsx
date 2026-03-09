import { useState, useEffect } from 'react'
import api from '../services/api'
import Alert from './ui/Alert'
import Button from './ui/Button'

const statusLabels = {
  WAITING: 'Em Espera',
  IN_PROGRESS: 'Em Andamento',
  DONE: 'Concluído',
}

export default function TaskForm({ task, onSubmit, onClose, organizationId }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState('WAITING')
  const [deadline, setDeadline] = useState('')
  const [assigneeId, setAssigneeId] = useState('')
  const [members, setMembers] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (task) {
      setTitle(task.title)
      setDescription(task.description || '')
      setStatus(task.status)
      setDeadline(task.deadline ? task.deadline.slice(0, 10) : '')
      setAssigneeId(task.assigneeId || '')
    }
  }, [task])

  useEffect(() => {
    if (organizationId) {
      api.get(`/organizations/${organizationId}/members`).then(({ data }) => {
        setMembers(data)
      }).catch(() => setMembers([]))
    }
  }, [organizationId])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!title.trim()) {
      setError('Título é obrigatório')
      return
    }

    setLoading(true)
    try {
      const data = {
        title: title.trim(),
        description: description.trim(),
        status,
        deadline: deadline || null,
      }

      if (organizationId && assigneeId) {
        data.assigneeId = Number(assigneeId)
      }

      await onSubmit(data)
      onClose()
    } catch {
      setError('Erro ao salvar tarefa')
    } finally {
      setLoading(false)
    }
  }

  const isEditing = !!task

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          {isEditing ? 'Editar Tarefa' : 'Nova Tarefa'}
        </h2>

        <Alert type="error" message={error} />

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
          <div>
            <label htmlFor="task-title" className="block text-sm font-medium text-gray-700 mb-1">
              Título <span className="text-red-500">*</span>
            </label>
            <input
              id="task-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
          </div>

          <div>
            <label htmlFor="task-description" className="block text-sm font-medium text-gray-700 mb-1">
              Descrição
            </label>
            <textarea
              id="task-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {isEditing && (
              <div>
                <label htmlFor="task-status" className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  id="task-status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {Object.entries(statusLabels).map(([key, label]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>
              </div>
            )}

            <div className={isEditing ? '' : 'col-span-2'}>
              <label htmlFor="task-deadline" className="block text-sm font-medium text-gray-700 mb-1">
                Prazo de entrega
              </label>
              <input
                id="task-deadline"
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {organizationId && (
            <div>
              <label htmlFor="task-assignee" className="block text-sm font-medium text-gray-700 mb-1">
                Responsável
              </label>
              <select
                id="task-assignee"
                value={assigneeId}
                onChange={(e) => setAssigneeId(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Eu mesmo</option>
                {members.map((m) => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>
          )}

          <div className="flex gap-2 justify-end pt-2">
            <Button variant="secondary" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" loading={loading}>
              {loading ? 'Salvando...' : 'Salvar'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
