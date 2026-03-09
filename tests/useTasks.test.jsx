import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor, act } from '@testing-library/react'
import { useTasks } from '../src/hooks/useTasks'

vi.mock('../src/services/api', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  },
}))

import api from '../src/services/api'

const mockTasks = [
  { id: 1, title: 'Task 1', description: 'Desc 1', status: 'WAITING', author: { id: 1, name: 'User' }, assignee: { id: 1, name: 'User' } },
  { id: 2, title: 'Task 2', description: 'Desc 2', status: 'DONE', author: { id: 1, name: 'User' }, assignee: { id: 1, name: 'User' } },
  { id: 3, title: 'Task 3', description: 'Desc 3', status: 'IN_PROGRESS', author: { id: 1, name: 'User' }, assignee: { id: 1, name: 'User' } },
]

describe('useTasks', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    api.get.mockResolvedValue({ data: mockTasks })
  })

  it('fetches tasks on mount', async () => {
    const { result } = renderHook(() => useTasks())

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    expect(result.current.tasks).toEqual(mockTasks)
    expect(api.get).toHaveBeenCalledWith('/tasks', { params: {} })
  })

  it('groups tasks by status', async () => {
    const { result } = renderHook(() => useTasks())

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.tasksByStatus.WAITING).toHaveLength(1)
    expect(result.current.tasksByStatus.IN_PROGRESS).toHaveLength(1)
    expect(result.current.tasksByStatus.DONE).toHaveLength(1)
  })

  it('passes organizationId as query param', async () => {
    const { result } = renderHook(() => useTasks(5))

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(api.get).toHaveBeenCalledWith('/tasks', { params: { organizationId: 5 } })
  })

  it('creates a task and adds it to the list', async () => {
    const newTask = { id: 4, title: 'Task 4', description: '', status: 'WAITING' }
    api.post.mockResolvedValue({ data: newTask })

    const { result } = renderHook(() => useTasks())

    await waitFor(() => expect(result.current.loading).toBe(false))

    await act(async () => {
      await result.current.createTask({ title: 'Task 4' })
    })

    expect(api.post).toHaveBeenCalledWith('/tasks', { title: 'Task 4' })
    expect(result.current.tasks[0]).toEqual(newTask)
  })

  it('updates a task in the list', async () => {
    const updated = { ...mockTasks[0], title: 'Updated' }
    api.put.mockResolvedValue({ data: updated })

    const { result } = renderHook(() => useTasks())

    await waitFor(() => expect(result.current.loading).toBe(false))

    await act(async () => {
      await result.current.updateTask(1, { title: 'Updated' })
    })

    expect(api.put).toHaveBeenCalledWith('/tasks/1', { title: 'Updated' })
    expect(result.current.tasks.find((t) => t.id === 1).title).toBe('Updated')
  })

  it('updates task status', async () => {
    const updated = { ...mockTasks[0], status: 'IN_PROGRESS' }
    api.put.mockResolvedValue({ data: updated })

    const { result } = renderHook(() => useTasks())

    await waitFor(() => expect(result.current.loading).toBe(false))

    await act(async () => {
      await result.current.updateStatus(1, 'IN_PROGRESS')
    })

    expect(api.put).toHaveBeenCalledWith('/tasks/1', { status: 'IN_PROGRESS' })
  })

  it('deletes a task from the list', async () => {
    api.delete.mockResolvedValue({})

    const { result } = renderHook(() => useTasks())

    await waitFor(() => expect(result.current.loading).toBe(false))

    await act(async () => {
      await result.current.deleteTask(1)
    })

    expect(api.delete).toHaveBeenCalledWith('/tasks/1')
    expect(result.current.tasks.find((t) => t.id === 1)).toBeUndefined()
  })
})
