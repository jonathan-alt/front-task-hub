import { useState } from 'react'
import { useOrganization } from '../contexts/OrganizationContext'
import Alert from './ui/Alert'
import Button from './ui/Button'

export default function OrganizationModal({ onClose }) {
  const { createOrganization, joinOrganization } = useOrganization()
  const [tab, setTab] = useState('create')
  const [name, setName] = useState('')
  const [accessKey, setAccessKey] = useState('')
  const [joinKey, setJoinKey] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleCreate(e) {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!name.trim() || !accessKey.trim()) {
      setError('Nome e chave de acesso são obrigatórios')
      return
    }

    setLoading(true)
    try {
      const org = await createOrganization(name.trim(), accessKey.trim())
      setSuccess(`Organização "${org.name}" criada com sucesso!`)
      setTimeout(onClose, 1000)
    } catch (err) {
      setError(err.response?.data?.error || 'Erro ao criar organização')
    } finally {
      setLoading(false)
    }
  }

  async function handleJoin(e) {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!joinKey.trim()) {
      setError('Chave de acesso é obrigatória')
      return
    }

    setLoading(true)
    try {
      const org = await joinOrganization(joinKey.trim())
      setSuccess(`Você entrou em "${org.name}"!`)
      setTimeout(onClose, 1000)
    } catch (err) {
      setError(err.response?.data?.error || 'Erro ao entrar na organização')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Organizações</h2>

        <div className="flex border-b mb-4">
          <button
            onClick={() => { setTab('create'); setError(''); setSuccess('') }}
            className={`flex-1 pb-2 text-sm font-medium border-b-2 transition-colors ${
              tab === 'create' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            Criar
          </button>
          <button
            onClick={() => { setTab('join'); setError(''); setSuccess('') }}
            className={`flex-1 pb-2 text-sm font-medium border-b-2 transition-colors ${
              tab === 'join' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            Entrar
          </button>
        </div>

        {success && <Alert type="success" message={success} />}
        {error && <Alert type="error" message={error} />}

        {tab === 'create' ? (
          <form onSubmit={handleCreate} className="flex flex-col gap-4 mt-2">
            <div>
              <label htmlFor="org-name" className="block text-sm font-medium text-gray-700 mb-1">
                Nome da organização
              </label>
              <input
                id="org-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Minha Equipe"
                className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
            </div>
            <div>
              <label htmlFor="org-key" className="block text-sm font-medium text-gray-700 mb-1">
                Chave de acesso
              </label>
              <input
                id="org-key"
                type="text"
                value={accessKey}
                onChange={(e) => setAccessKey(e.target.value)}
                placeholder="Ex: equipe-alpha-2024"
                className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-400 mt-1">Compartilhe essa chave para outros entrarem</p>
            </div>
            <div className="flex gap-2 justify-end pt-2">
              <Button variant="secondary" onClick={onClose}>Cancelar</Button>
              <Button type="submit" loading={loading}>Criar</Button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleJoin} className="flex flex-col gap-4 mt-2">
            <div>
              <label htmlFor="join-key" className="block text-sm font-medium text-gray-700 mb-1">
                Chave de acesso da organização
              </label>
              <input
                id="join-key"
                type="text"
                value={joinKey}
                onChange={(e) => setJoinKey(e.target.value)}
                placeholder="Cole a chave aqui"
                className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
            </div>
            <div className="flex gap-2 justify-end pt-2">
              <Button variant="secondary" onClick={onClose}>Cancelar</Button>
              <Button type="submit" loading={loading}>Entrar</Button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
