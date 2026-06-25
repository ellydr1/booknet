export default function Pagination({ page, pages, total, label = 'item', onPage }) {
  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
      <span className="text-xs text-gray-400">
        {total} {label}{total !== 1 ? 's' : ''} encontrado{total !== 1 ? 's' : ''}
      </span>
      <div className="flex gap-1">
        {Array.from({ length: pages }, (_, i) => i + 1).map(i => (
          <button
            key={i}
            onClick={() => onPage(i)}
            className={`w-7 h-7 rounded text-xs font-semibold transition cursor-pointer
              ${i === page
                ? 'bg-brand text-white'
                : 'bg-white border border-gray-200 text-gray-500 hover:border-brand hover:text-brand'
              }`}
          >
            {i}
          </button>
        ))}
      </div>
    </div>
  )
}
