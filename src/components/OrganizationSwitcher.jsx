import { useState } from 'react'
import { useOrganization } from '../contexts/OrganizationContext'

export default function OrganizationSwitcher({ onOpenModal }) {
  const { organizations, activeOrg, switchOrg } = useOrganization()
  const [open, setOpen] = useState(false)

  const label = activeOrg ? activeOrg.name : 'Pessoal'

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-medium bg-white/10 hover:bg-white/20 text-white transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
        {label}
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-3 w-3 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-full mt-1 z-20 bg-white rounded-xl shadow-lg border py-1 min-w-[200px]">
            <button
              onClick={() => { switchOrg(null); setOpen(false) }}
              className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${!activeOrg ? 'text-blue-600 font-medium' : 'text-gray-700'}`}
            >
              Pessoal
            </button>

            {organizations.length > 0 && <hr className="my-1" />}

            {organizations.map((org) => (
              <button
                key={org.id}
                onClick={() => { switchOrg(org.id); setOpen(false) }}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${activeOrg?.id === org.id ? 'text-blue-600 font-medium' : 'text-gray-700'}`}
              >
                {org.name}
                {org.role === 'OWNER' && (
                  <span className="ml-2 text-xs text-gray-400">dono</span>
                )}
              </button>
            ))}

            <hr className="my-1" />
            <button
              onClick={() => { onOpenModal(); setOpen(false) }}
              className="w-full text-left px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 font-medium"
            >
              + Criar ou Entrar
            </button>
          </div>
        </>
      )}
    </div>
  )
}
