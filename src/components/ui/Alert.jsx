const styles = {
  error: {
    wrapper: 'bg-red-50 border-red-200 text-red-700',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
      </svg>
    ),
  },
  success: {
    wrapper: 'bg-green-50 border-green-200 text-green-700',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
}

export default function Alert({ type = 'error', message }) {
  if (!message) return null
  const { wrapper, icon } = styles[type]

  return (
    <div className={`flex items-start gap-2 rounded-xl border px-4 py-3 text-sm ${wrapper}`}>
      {icon}
      <span>{message}</span>
    </div>
  )
}
