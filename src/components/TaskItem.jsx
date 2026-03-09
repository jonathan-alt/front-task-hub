export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  return (
    <div className={`flex items-center justify-between p-4 bg-white rounded-lg shadow-sm border-l-4 ${task.done ? 'border-green-500 opacity-70' : 'border-blue-500'}`}>
      <div className="flex items-center gap-3 flex-1">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task)}
          className="w-5 h-5 cursor-pointer"
        />
        <div>
          <h3 className={`font-medium ${task.done ? 'line-through text-gray-400' : 'text-gray-800'}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className="text-sm text-gray-500">{task.description}</p>
          )}
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onEdit(task)}
          className="px-3 py-1 text-sm bg-yellow-100 text-yellow-700 rounded hover:bg-yellow-200"
        >
          Editar
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200"
        >
          Excluir
        </button>
      </div>
    </div>
  )
}
