export default function TaskFilter({ filters, onChange }) {
  return (
    <div className="flex gap-3 flex-wrap">
      <select
        value={filters.status}
        onChange={(e) => onChange({ ...filters, status: e.target.value })}
        className="px-3 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Todos os status</option>
        <option value="WAITING">Em Espera</option>
        <option value="IN_PROGRESS">Em Andamento</option>
        <option value="DONE">Concluído</option>
      </select>

      <input
        type="text"
        placeholder="Buscar tarefas..."
        value={filters.search}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
        className="px-3 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1 min-w-48"
      />
    </div>
  )
}
