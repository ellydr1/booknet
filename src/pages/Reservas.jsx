import { useState } from 'react'
import Layout from '../components/Layout'
import PageHeader from '../components/PageHeader'
import Badge from '../components/Badge'
import Pagination from '../components/Pagination'
import { reservas as initialReservas } from '../data'

const PER = 6
const statusVariant = { Disponível: 'green', Aguardando: 'amber', Cancelada: 'gray' }

export default function Reservas() {
  const [reservas, setReservas] = useState(initialReservas)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const filtered = reservas.filter(r =>
    !search || r.cliente.toLowerCase().includes(search.toLowerCase()) || r.livro.toLowerCase().includes(search.toLowerCase())
  )
  const pages = Math.max(1, Math.ceil(filtered.length / PER))
  const slice = filtered.slice((page - 1) * PER, page * PER)

  function update(id, status) {
    setReservas(prev => prev.map(r => r.id === id ? { ...r, status } : r))
  }

  return (
    <Layout>
      <PageHeader title="Reservas" sub="Fila de espera por livros alugados" />

      <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 h-9 mb-4">
        <i className="ti ti-search text-gray-400" />
        <input type="text" placeholder="Buscar por cliente ou livro..."
          className="text-sm outline-none bg-transparent w-full placeholder-gray-400"
          value={search} onChange={e => { setSearch(e.target.value); setPage(1) }} />
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Cliente</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Livro</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden sm:table-cell">Data</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Pos.</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody>
              {slice.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-10 text-gray-400">Nenhuma reserva encontrada.</td></tr>
              ) : slice.map(r => (
                <tr key={r.id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                  <td className="px-4 py-3 font-medium">{r.cliente}</td>
                  <td className="px-4 py-3 text-gray-500 max-w-[140px] truncate">{r.livro}</td>
                  <td className="px-4 py-3 text-gray-400 hidden sm:table-cell">{r.data}</td>
                  <td className="px-4 py-3 text-center text-gray-600">{r.posicao}º</td>
                  <td className="px-4 py-3"><Badge label={r.status} variant={statusVariant[r.status]} /></td>
                  <td className="px-4 py-3 text-right">
                    {r.status !== 'Cancelada' ? (
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => update(r.id, 'Disponível')} className="flex items-center gap-1 text-xs font-medium text-emerald-600 border border-emerald-200 rounded-md px-2 py-1 hover:bg-emerald-50 transition cursor-pointer">
                          <i className="ti ti-check" /> Confirmar
                        </button>
                        <button onClick={() => update(r.id, 'Cancelada')} className="flex items-center gap-1 text-xs font-medium text-red-400 border border-red-100 rounded-md px-2 py-1 hover:bg-red-50 transition cursor-pointer">
                          <i className="ti ti-x" /> Cancelar
                        </button>
                      </div>
                    ) : <span className="text-xs text-gray-300">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination page={page} pages={pages} total={filtered.length} label="reserva" onPage={setPage} />
      </div>
    </Layout>
  )
}
