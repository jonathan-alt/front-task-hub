import TaskCard from './TaskCard'

const columnStyles = {
  WAITING: { bg: 'bg-blue-50', badge: 'bg-blue-100 text-blue-700' },
  IN_PROGRESS: { bg: 'bg-yellow-50', badge: 'bg-yellow-100 text-yellow-700' },
  DONE: { bg: 'bg-green-50', badge: 'bg-green-100 text-green-700' },
}

const columnLabels = {
  WAITING: 'Em Espera',
  IN_PROGRESS: 'Em Andamento',
  DONE: 'Concluído',
}

export default function KanbanColumn({ status, tasks, onEdit, onDelete, onStatusChange }) {
  const style = columnStyles[status]

  return (
    <div className={`${style.bg} rounded-xl p-3 min-w-[280px] flex flex-col`}>
      <div className="flex items-center justify-between mb-3 px-1">
        <h3 className="text-sm font-semibold text-gray-700">{columnLabels[status]}</h3>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${style.badge}`}>
          {tasks.length}
        </span>
      </div>
      <div className="flex flex-col gap-2 flex-1 overflow-y-auto">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onStatusChange={onStatusChange}
          />
        ))}
        {tasks.length === 0 && (
          <p className="text-center text-xs text-gray-400 py-8">Nenhuma tarefa</p>
        )}
      </div>
    </div>
  )
}
