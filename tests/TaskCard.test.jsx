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
  author: { id: 1, name: 'Maria' },
  assignee: { id: 1, name: 'Maria' },
}

const overdueTask = {
  id: 2,
  title: 'Overdue task',
  description: 'This is late',
  status: 'IN_PROGRESS',
  deadline: '2020-01-15T12:00:00.000Z',
  author: { id: 1, name: 'Maria' },
  assignee: { id: 2, name: 'João' },
}

const doneTask = {
  id: 3,
  title: 'Done task',
  description: null,
  status: 'DONE',
  deadline: '2020-01-01T00:00:00.000Z',
  author: { id: 1, name: 'Maria' },
  assignee: { id: 1, name: 'Maria' },
}

describe('TaskCard', () => {
  it('renders task title and description', () => {
    render(
      <TaskCard task={mockTask} onEdit={vi.fn()} onDelete={vi.fn()} onStatusChange={vi.fn()} />
    )

    expect(screen.getByText('Study React')).toBeInTheDocument()
    expect(screen.getByText('Learn hooks')).toBeInTheDocument()
  })

  it('shows author name', () => {
    render(
      <TaskCard task={mockTask} onEdit={vi.fn()} onDelete={vi.fn()} onStatusChange={vi.fn()} />
    )

    expect(screen.getByText('Maria')).toBeInTheDocument()
  })

  it('shows assignee when different from author', () => {
    render(
      <TaskCard task={overdueTask} onEdit={vi.fn()} onDelete={vi.fn()} onStatusChange={vi.fn()} />
    )

    expect(screen.getByText('Maria')).toBeInTheDocument()
    expect(screen.getByText('João')).toBeInTheDocument()
  })

  it('shows deadline date when set', () => {
    render(
      <TaskCard task={overdueTask} onEdit={vi.fn()} onDelete={vi.fn()} onStatusChange={vi.fn()} />
    )

    expect(screen.getByText(/15/)).toBeInTheDocument()
  })

  it('applies line-through on done tasks', () => {
    render(
      <TaskCard task={doneTask} onEdit={vi.fn()} onDelete={vi.fn()} onStatusChange={vi.fn()} />
    )

    const title = screen.getByText('Done task')
    expect(title.className).toContain('line-through')
  })

  it('opens menu and calls onEdit', async () => {
    const onEdit = vi.fn()
    const user = userEvent.setup()

    render(
      <TaskCard task={mockTask} onEdit={onEdit} onDelete={vi.fn()} onStatusChange={vi.fn()} />
    )

    await user.click(screen.getByRole('button'))
    await user.click(screen.getByText('Editar'))
    expect(onEdit).toHaveBeenCalledWith(mockTask)
  })

  it('opens menu and calls onDelete', async () => {
    const onDelete = vi.fn()
    const user = userEvent.setup()

    render(
      <TaskCard task={mockTask} onEdit={vi.fn()} onDelete={onDelete} onStatusChange={vi.fn()} />
    )

    await user.click(screen.getByRole('button'))
    await user.click(screen.getByText('Excluir'))
    expect(onDelete).toHaveBeenCalledWith(1)
  })

  it('shows status change options in menu', async () => {
    const user = userEvent.setup()

    render(
      <TaskCard task={mockTask} onEdit={vi.fn()} onDelete={vi.fn()} onStatusChange={vi.fn()} />
    )

    await user.click(screen.getByRole('button'))
    expect(screen.getByText('Mover para Em Andamento')).toBeInTheDocument()
    expect(screen.getByText('Mover para Concluído')).toBeInTheDocument()
  })
})
