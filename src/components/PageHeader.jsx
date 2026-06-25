import { Link } from 'react-router-dom'

export default function PageHeader({ title, sub, backTo = '/', backLabel = 'Voltar', action }) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="font-display text-3xl text-brand">{title}</h1>
        {sub && <p className="text-sm text-gray-400 mt-1">{sub}</p>}
      </div>
      <div className="flex items-center gap-2">
        {action}
        <Link
          to={backTo}
          className="text-sm text-gray-500 border border-gray-200 rounded-lg px-4 py-2 hover:border-gray-400 transition"
        >
          {backLabel}
        </Link>
      </div>
    </div>
  )
}
