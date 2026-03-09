import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TaskCard from '../src/components/TaskCard'

const mockTask = {
  id: 1,
  title: 'Study React',
  description: 'Learn hooks',
  status: 'WAITING',
  deadline: null,
  author: { id: 1, name: 'User' },
  assignee: { id: 1, name: 'User' },
}

const doneTask = {
  id: 2,
  title: 'Done task',
  description: 'Already completed',
  status: 'DONE',
  deadline: null,
  author: { id: 1, name: 'User' },
  assignee: { id: 1, name: 'User' },
}

describe('TaskCard (migrated from TaskItem)', () => {
  it('renders task title and description', () => {
    render(
      <TaskCard task={mockTask} onEdit={vi.fn()} onDelete={vi.fn()} onStatusChange={vi.fn()} />
    )

    expect(screen.getByText('Study React')).toBeInTheDocument()
    expect(screen.getByText('Learn hooks')).toBeInTheDocument()
  })

  it('applies line-through for done task', () => {
    render(
      <TaskCard task={doneTask} onEdit={vi.fn()} onDelete={vi.fn()} onStatusChange={vi.fn()} />
    )

    const title = screen.getByText('Done task')
    expect(title.className).toContain('line-through')
  })

  it('does not apply line-through for pending task', () => {
    render(
      <TaskCard task={mockTask} onEdit={vi.fn()} onDelete={vi.fn()} onStatusChange={vi.fn()} />
    )

    const title = screen.getByText('Study React')
    expect(title.className).not.toContain('line-through')
  })

  it('calls onEdit via menu', async () => {
    const onEdit = vi.fn()
    const user = userEvent.setup()

    render(
      <TaskCard task={mockTask} onEdit={onEdit} onDelete={vi.fn()} onStatusChange={vi.fn()} />
    )

    await user.click(screen.getByRole('button'))
    await user.click(screen.getByText('Editar'))
    expect(onEdit).toHaveBeenCalledWith(mockTask)
  })

  it('calls onDelete via menu', async () => {
    const onDelete = vi.fn()
    const user = userEvent.setup()

    render(
      <TaskCard task={mockTask} onEdit={vi.fn()} onDelete={onDelete} onStatusChange={vi.fn()} />
    )

    await user.click(screen.getByRole('button'))
    await user.click(screen.getByText('Excluir'))
    expect(onDelete).toHaveBeenCalledWith(1)
  })

  it('calls onStatusChange via menu', async () => {
    const onStatusChange = vi.fn()
    const user = userEvent.setup()

    render(
      <TaskCard task={mockTask} onEdit={vi.fn()} onDelete={vi.fn()} onStatusChange={onStatusChange} />
    )

    await user.click(screen.getByRole('button'))
    await user.click(screen.getByText('Mover para Em Andamento'))
    expect(onStatusChange).toHaveBeenCalledWith(1, 'IN_PROGRESS')
  })
})
