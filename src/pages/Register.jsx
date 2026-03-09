import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { validateEmail, getPasswordStrength } from '../utils/validation'
import AuthLayout from '../components/auth/AuthLayout'
import AuthHeader from '../components/auth/AuthHeader'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import Alert from '../components/ui/Alert'
import PasswordStrengthMeter from '../components/ui/PasswordStrengthMeter'

function UserIcon({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  )
}

function MailIcon({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  )
}

function LockIcon({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  )
}

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const { score } = password ? getPasswordStrength(password) : { score: 0 }

  function validate() {
    const next = {}
    if (!name.trim()) next.name = 'Nome é obrigatório'
    if (!email) next.email = 'Email é obrigatório'
    else if (!validateEmail(email)) next.email = 'Email inválido'
    if (!password) next.password = 'Senha é obrigatória'
    else if (score < 3) next.password = 'Senha muito fraca. Atenda aos critérios abaixo.'
    if (!confirmPassword) next.confirmPassword = 'Confirme sua senha'
    else if (password !== confirmPassword) next.confirmPassword = 'As senhas não coincidem'
    return next
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setServerError('')

    const fieldErrors = validate()
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors)
      return
    }
    setErrors({})
    setLoading(true)

    try {
      await register(name.trim(), email, password)
      navigate('/login')
    } catch (err) {
      setServerError(err.response?.data?.error || 'Erro ao criar conta. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout>
      <AuthHeader title="Criar conta" subtitle="Preencha os dados abaixo para se cadastrar" />

      <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
        <Alert type="error" message={serverError} />

        <Input
          id="name"
          label="Nome completo"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Seu nome"
          icon={UserIcon}
          error={errors.name}
          autoComplete="name"
          required
        />

        <Input
          id="email"
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="voce@exemplo.com"
          icon={MailIcon}
          error={errors.email}
          autoComplete="email"
          required
        />

        <div className="flex flex-col gap-1.5">
          <Input
            id="password"
            label="Senha"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Crie uma senha forte"
            icon={LockIcon}
            error={errors.password}
            autoComplete="new-password"
            required
          />
          <PasswordStrengthMeter password={password} />
        </div>

        <Input
          id="confirmPassword"
          label="Confirmar senha"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Repita a senha"
          icon={LockIcon}
          error={errors.confirmPassword}
          autoComplete="new-password"
          required
        />

        <Button type="submit" fullWidth loading={loading} size="lg">
          {loading ? 'Cadastrando...' : 'Criar conta'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        Já tem conta?{' '}
        <Link to="/login" className="font-medium text-blue-600 hover:text-blue-700 hover:underline">
          Entrar
        </Link>
      </p>
    </AuthLayout>
  )
}
