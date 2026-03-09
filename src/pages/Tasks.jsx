import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useOrganization } from '../contexts/OrganizationContext'
import { useTasks } from '../hooks/useTasks'
import KanbanBoard from '../components/KanbanBoard'
import TaskForm from '../components/TaskForm'
import TaskFilter from '../components/TaskFilter'
import OrganizationSwitcher from '../components/OrganizationSwitcher'
import OrganizationModal from '../components/OrganizationModal'
import Button from '../components/ui/Button'

export default function Tasks() {
  const { user, logout } = useAuth()
  const { activeOrg } = useOrganization()
  const { tasksByStatus, loading, filters, setFilters, createTask, updateTask, updateStatus, deleteTask } = useTasks(activeOrg?.id)
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [showOrgModal, setShowOrgModal] = useState(false)

  function handleEdit(task) {
    setEditingTask(task)
    setShowForm(true)
  }

  function handleCloseForm() {
    setShowForm(false)
    setEditingTask(null)
  }

  async function handleSubmit(data) {
    if (editingTask) {
      await updateTask(editingTask.id, data)
    } else {
      await createTask(data)
    }
  }

  function handleDelete(id) {
    if (window.confirm('Tem certeza que deseja excluir esta tarefa?')) {
      deleteTask(id)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-bold text-white">TaskHub</h1>
            <OrganizationSwitcher onOpenModal={() => setShowOrgModal(true)} />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-blue-100 hidden sm:block">{user?.name}</span>
            <button
              onClick={logout}
              className="px-3 py-1.5 text-sm bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors"
            >
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-5">
        <div className="flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center">
          <TaskFilter filters={filters} onChange={setFilters} />
          <Button onClick={() => setShowForm(true)} size="md">
            + Nova Tarefa
          </Button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="animate-spin h-8 w-8 border-4 border-blue-200 border-t-blue-600 rounded-full" />
          </div>
        ) : (
          <KanbanBoard
            tasksByStatus={tasksByStatus}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onStatusChange={updateStatus}
          />
        )}
      </main>

      {showForm && (
        <TaskForm
          task={editingTask}
          onSubmit={handleSubmit}
          onClose={handleCloseForm}
          organizationId={activeOrg?.id}
        />
      )}

      {showOrgModal && (
        <OrganizationModal onClose={() => setShowOrgModal(false)} />
      )}
    </div>
  )
}
