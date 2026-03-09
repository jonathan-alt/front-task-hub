export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl px-8 py-10 sm:px-10">
          {children}
        </div>
        <p className="mt-6 text-center text-xs text-blue-200">
          &copy; {new Date().getFullYear()} TaskHub. Todos os direitos reservados.
        </p>
      </div>
    </div>
  )
}
