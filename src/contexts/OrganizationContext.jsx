import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import api from '../services/api'
import { useAuth } from './AuthContext'

const OrganizationContext = createContext()

export function OrganizationProvider({ children }) {
  const { authenticated } = useAuth()
  const [organizations, setOrganizations] = useState([])
  const [activeOrg, setActiveOrg] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchOrganizations = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/organizations')
      setOrganizations(data)
    } catch {
      setOrganizations([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (authenticated) {
      fetchOrganizations()
    } else {
      setOrganizations([])
      setActiveOrg(null)
    }
  }, [authenticated, fetchOrganizations])

  async function createOrganization(name, accessKey) {
    const { data } = await api.post('/organizations', { name, accessKey })
    await fetchOrganizations()
    return data
  }

  async function joinOrganization(accessKey) {
    const { data } = await api.post('/organizations/join', { accessKey })
    await fetchOrganizations()
    return data
  }

  async function leaveOrganization(orgId) {
    await api.post(`/organizations/${orgId}/leave`)
    if (activeOrg?.id === orgId) setActiveOrg(null)
    await fetchOrganizations()
  }

  function switchOrg(orgId) {
    if (!orgId) {
      setActiveOrg(null)
      return
    }
    const org = organizations.find((o) => o.id === orgId)
    setActiveOrg(org || null)
  }

  return (
    <OrganizationContext.Provider
      value={{
        organizations,
        activeOrg,
        loading,
        switchOrg,
        createOrganization,
        joinOrganization,
        leaveOrganization,
        fetchOrganizations,
      }}
    >
      {children}
    </OrganizationContext.Provider>
  )
}

export function useOrganization() {
  return useContext(OrganizationContext)
}
