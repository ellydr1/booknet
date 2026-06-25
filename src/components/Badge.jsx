const variants = {
  green:  'bg-emerald-100 text-emerald-700',
  red:    'bg-red-100 text-red-700',
  blue:   'bg-sky-100 text-sky-700',
  amber:  'bg-amber-100 text-amber-700',
  violet: 'bg-violet-100 text-violet-700',
  gray:   'bg-gray-100 text-gray-500',
  orange: 'bg-orange-100 text-orange-700',
}

export default function Badge({ label, variant = 'gray' }) {
  return (
    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${variants[variant]}`}>
      {label}
    </span>
  )
}
