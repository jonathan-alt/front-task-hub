export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function getPasswordStrength(password) {
  const criteria = [
    { label: 'Mínimo 8 caracteres', met: password.length >= 8 },
    { label: 'Letra maiúscula', met: /[A-Z]/.test(password) },
    { label: 'Letra minúscula', met: /[a-z]/.test(password) },
    { label: 'Número', met: /[0-9]/.test(password) },
    { label: 'Caractere especial (!@#$%...)', met: /[^A-Za-z0-9]/.test(password) },
  ]

  const score = criteria.filter((c) => c.met).length

  const levels = [
    { label: 'Muito fraca', color: 'bg-red-500' },
    { label: 'Fraca', color: 'bg-orange-500' },
    { label: 'Razoável', color: 'bg-yellow-500' },
    { label: 'Forte', color: 'bg-green-500' },
    { label: 'Muito forte', color: 'bg-green-700' },
  ]

  return { score, criteria, level: levels[Math.max(0, score - 1)] }
}
