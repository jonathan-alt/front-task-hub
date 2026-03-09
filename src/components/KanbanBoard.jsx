import KanbanColumn from './KanbanColumn'

const columns = ['WAITING', 'IN_PROGRESS', 'DONE']

export default function KanbanBoard({ tasksByStatus, onEdit, onDelete, onStatusChange }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 overflow-x-auto">
      {columns.map((status) => (
        <KanbanColumn
          key={status}
          status={status}
          tasks={tasksByStatus[status]}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  )
}
