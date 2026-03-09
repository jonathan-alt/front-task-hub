import { getPasswordStrength } from '../../utils/validation'

const barColors = [
  'bg-red-500',
  'bg-orange-500',
  'bg-yellow-500',
  'bg-green-500',
  'bg-green-700',
]

export default function PasswordStrengthMeter({ password }) {
  if (!password) return null

  const { score, criteria, level } = getPasswordStrength(password)

  return (
    <div className="flex flex-col gap-2 mt-1">
      <div className="flex items-center gap-2">
        <div className="flex flex-1 gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                i < score ? barColors[score - 1] : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
        <span className={`text-xs font-medium shrink-0 ${
          score <= 1 ? 'text-red-600' :
          score === 2 ? 'text-orange-600' :
          score === 3 ? 'text-yellow-600' :
          'text-green-700'
        }`}>
          {level?.label}
        </span>
      </div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
        {criteria.map((c) => (
          <li key={c.label} className={`flex items-center gap-1 text-xs ${c.met ? 'text-green-700' : 'text-gray-400'}`}>
            {c.met ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
            {c.label}
          </li>
        ))}
      </ul>
    </div>
  )
}
