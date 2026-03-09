import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TaskForm from '../src/components/TaskForm'

vi.mock('../src/services/api', () => ({
  default: {
    get: vi.fn().mockResolvedValue({ data: [] }),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  },
}))

describe('TaskForm', () => {
  it('renders empty form for new task', () => {
    render(<TaskForm task={null} onSubmit={vi.fn()} onClose={vi.fn()} />)

    expect(screen.getByText('Nova Tarefa')).toBeInTheDocument()
    expect(screen.getByLabelText(/Título/)).toHaveValue('')
    expect(screen.getByLabelText('Descrição')).toHaveValue('')
  })

  it('renders pre-filled form for editing', () => {
    const task = { title: 'My task', description: 'Some desc', status: 'WAITING', deadline: null, assigneeId: 1 }
    render(<TaskForm task={task} onSubmit={vi.fn()} onClose={vi.fn()} />)

    expect(screen.getByText('Editar Tarefa')).toBeInTheDocument()
    expect(screen.getByLabelText(/Título/)).toHaveValue('My task')
    expect(screen.getByLabelText('Descrição')).toHaveValue('Some desc')
  })

  it('shows error when submitting without title', async () => {
    const user = userEvent.setup()
    render(<TaskForm task={null} onSubmit={vi.fn()} onClose={vi.fn()} />)

    await user.click(screen.getByText('Salvar'))
    expect(screen.getByText('Título é obrigatório')).toBeInTheDocument()
  })

  it('calls onSubmit with form data', async () => {
    const onSubmit = vi.fn().mockResolvedValue()
    const onClose = vi.fn()
    const user = userEvent.setup()

    render(<TaskForm task={null} onSubmit={onSubmit} onClose={onClose} />)

    await user.type(screen.getByLabelText(/Título/), 'New task')
    await user.type(screen.getByLabelText('Descrição'), 'Description here')
    await user.click(screen.getByText('Salvar'))

    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({
      title: 'New task',
      description: 'Description here',
      status: 'WAITING',
    }))
    expect(onClose).toHaveBeenCalled()
  })

  it('calls onClose when cancel is clicked', async () => {
    const onClose = vi.fn()
    const user = userEvent.setup()

    render(<TaskForm task={null} onSubmit={vi.fn()} onClose={onClose} />)

    await user.click(screen.getByText('Cancelar'))
    expect(onClose).toHaveBeenCalled()
  })

  it('shows status dropdown only when editing', () => {
    const task = { title: 'Task', description: '', status: 'IN_PROGRESS', deadline: null, assigneeId: 1 }
    render(<TaskForm task={task} onSubmit={vi.fn()} onClose={vi.fn()} />)

    expect(screen.getByLabelText('Status')).toBeInTheDocument()
  })
})
