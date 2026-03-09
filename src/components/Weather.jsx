import { useState } from 'react'
import api from '../services/api'

export default function Weather() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSearch(e) {
    e.preventDefault()
    if (!city.trim()) return

    setLoading(true)
    setError('')
    setWeather(null)

    try {
      const { data } = await api.get('/weather', { params: { city: city.trim() } })
      setWeather(data)
    } catch (err) {
      setError(err.response?.data?.error || 'Erro ao buscar clima')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-blue-50 rounded-lg p-4">
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          placeholder="Cidade..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? '...' : 'Ver clima'}
        </button>
      </form>

      {error && <p className="text-red-600 text-sm mt-2">{error}</p>}

      {weather && (
        <div className="mt-3 flex items-center gap-4 text-sm">
          <span className="font-medium">{weather.city}, {weather.country}</span>
          <span className="text-2xl font-bold">{Math.round(weather.temperature)}°C</span>
          <span className="text-gray-600 capitalize">{weather.description}</span>
          <span className="text-gray-500">Umidade: {weather.humidity}%</span>
        </div>
      )}
    </div>
  )
}
