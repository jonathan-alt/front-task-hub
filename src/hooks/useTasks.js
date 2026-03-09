import { useState, useEffect, useCallback, useMemo } from 'react'
import api from '../services/api'

export function useTasks(organizationId) {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ status: '', search: '' })

  const fetchTasks = useCallback(async () => {
    setLoading(true)
    try {
      const params = {}
      if (filters.status) params.status = filters.status
      if (filters.search) params.search = filters.search
      if (organizationId) params.organizationId = organizationId

      const { data } = await api.get('/tasks', { params })
      setTasks(data)
    } catch {
      setTasks([])
    } finally {
      setLoading(false)
    }
  }, [filters, organizationId])

  useEffect(() => {
    fetchTasks()
  }, [fetchTasks])

  const tasksByStatus = useMemo(() => {
    const grouped = { WAITING: [], IN_PROGRESS: [], DONE: [] }
    for (const task of tasks) {
      if (grouped[task.status]) {
        grouped[task.status].push(task)
      }
    }
    return grouped
  }, [tasks])

  async function createTask(taskData) {
    const payload = { ...taskData }
    if (organizationId) payload.organizationId = organizationId
    const { data } = await api.post('/tasks', payload)
    setTasks((prev) => [data, ...prev])
    return data
  }

  async function updateTask(id, taskData) {
    const { data } = await api.put(`/tasks/${id}`, taskData)
    setTasks((prev) => prev.map((t) => (t.id === id ? data : t)))
    return data
  }

  async function updateStatus(taskId, status) {
    return updateTask(taskId, { status })
  }

  async function deleteTask(id) {
    await api.delete(`/tasks/${id}`)
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  return {
    tasks,
    tasksByStatus,
    loading,
    filters,
    setFilters,
    createTask,
    updateTask,
    updateStatus,
    deleteTask,
  }
}
