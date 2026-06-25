import { useState } from 'react'
import Layout from '../components/Layout'
import PageHeader from '../components/PageHeader'
import { rankingData } from '../data'

const medals = ['bg-amber-400', 'bg-gray-300', 'bg-orange-300']

function RankCard({ title, icon, colorBar, items, label }) {
  const max = items[0]?.qtd || 1
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 bg-gray-50">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${icon.bg}`}>
          <i className={`ti ${icon.name} ${icon.color}`} />
        </div>
        <div>
          <p className="font-semibold text-sm text-gray-800">{title}</p>
          <p className="text-xs text-gray-400">{items.length === 5 ? 'Top 5' : 'Bottom 5'}</p>
        </div>
      </div>
      <div className="divide-y divide-gray-50">
        {items.map((l, i) => (
          <div key={i} className="px-5 py-3 flex items-center gap-3">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 ${medals[i] || 'bg-gray-100 text-gray-500'}`}>
              {i + 1}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-gray-800 truncate">{l.titulo}</div>
              <div className="text-xs text-gray-400">{l.autor}</div>
              <div className="mt-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${colorBar}`} style={{ width: `${Math.round(l.qtd / max * 100)}%` }} />
              </div>
            </div>
            <div className="text-xs font-semibold text-gray-500 whitespace-nowrap">{l.qtd} {label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Rankings() {
  const [tab, setTab] = useState('vendas')
  const d = rankingData[tab]
  const label = tab === 'vendas' ? 'vendas' : 'aluguéis'

  return (
    <Layout>
      <PageHeader title="Rankings" sub="Livros mais e menos vendidos / alugados" />

      <div className="flex gap-2 mb-6">
        {['vendas', 'alugueis'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer capitalize
              ${tab === t ? 'bg-brand text-white' : 'bg-white border border-gray-200 text-gray-500 hover:border-brand hover:text-brand'}`}>
            {t === 'vendas' ? 'Vendas' : 'Aluguéis'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <RankCard
          title={`Mais ${label}`}
          icon={{ name: 'ti-trending-up', bg: 'bg-emerald-100', color: 'text-emerald-600' }}
          colorBar="bg-emerald-400"
          items={d.mais}
          label={label}
        />
        <RankCard
          title={`Menos ${label}`}
          icon={{ name: 'ti-trending-down', bg: 'bg-red-100', color: 'text-red-500' }}
          colorBar="bg-red-300"
          items={d.menos}
          label={label}
        />
      </div>
    </Layout>
  )
}
