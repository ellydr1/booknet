import { useState } from 'react'
import Layout from '../components/Layout'
import PageHeader from '../components/PageHeader'
import Badge from '../components/Badge'
import Pagination from '../components/Pagination'
import Toast from '../components/Toast'
import { alugueis as initialAlugueis } from '../data'

const PER = 6

export default function Alugueis() {
  const [alugueis, setAlugueis] = useState(initialAlugueis)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [modal, setModal] = useState(null) // livro name or null
  const [modalCliente, setModalCliente] = useState('')
  const [toast, setToast] = useState('')

  const filtered = alugueis.filter(a =>
    !search || a.cliente.toLowerCase().includes(search.toLowerCase()) || a.livro.toLowerCase().includes(search.toLowerCase())
  )
  const pages = Math.max(1, Math.ceil(filtered.length / PER))
  const slice = filtered.slice((page - 1) * PER, page * PER)

  function renovar() { setToast('Aluguel renovado! Nova taxa cobrada.') }
  function multar()  { setToast('Multa registrada na devolução.') }

  function confirmarReserva() {
    if (!modalCliente.trim()) return
    setToast(`Reserva de "${modal}" feita para ${modalCliente}!`)
    setModal(null)
    setModalCliente('')
  }

  return (
    <Layout>
      <PageHeader title="Aluguéis Ativos" sub="Controle de prazos e renovações" />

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
                {['Cliente','Livro','Retirada','Devolução','Status','Ações'].map((h, i) => (
                  <th key={h} className={`text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider ${i === 2 ? 'hidden sm:table-cell' : ''} ${i === 5 ? 'text-right' : ''}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {slice.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-10 text-gray-400">Nenhum aluguel encontrado.</td></tr>
              ) : slice.map(a => (
                <tr key={a.id} className={`border-b border-gray-50 transition ${a.status === 'Atrasado' ? 'bg-orange-50/40' : 'hover:bg-gray-50'}`}>
                  <td className="px-4 py-3 font-medium">{a.cliente}</td>
                  <td className="px-4 py-3 text-gray-500 max-w-[140px] truncate">{a.livro}</td>
                  <td className="px-4 py-3 text-gray-400 hidden sm:table-cell">{a.retirada}</td>
                  <td className="px-4 py-3 text-gray-600">{a.devolucao}</td>
                  <td className="px-4 py-3">
                    <Badge label={a.status} variant={a.status === 'Atrasado' ? 'red' : 'green'} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2 flex-wrap">
                      <button onClick={renovar} className="flex items-center gap-1 text-xs font-medium text-sky-600 border border-sky-200 rounded-md px-2 py-1 hover:bg-sky-50 transition cursor-pointer">
                        <i className="ti ti-refresh" /> Renovar
                      </button>
                      {a.status === 'Atrasado' && (
                        <button onClick={multar} className="flex items-center gap-1 text-xs font-medium text-red-500 border border-red-200 rounded-md px-2 py-1 hover:bg-red-50 transition cursor-pointer">
                          <i className="ti ti-receipt" /> Multar
                        </button>
                      )}
                      <button onClick={() => setModal(a.livro)} className="flex items-center gap-1 text-xs font-medium text-amber-600 border border-amber-200 rounded-md px-2 py-1 hover:bg-amber-50 transition cursor-pointer">
                        <i className="ti ti-bookmark" /> Reservar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination page={page} pages={pages} total={filtered.length} label="aluguel" onPage={setPage} />
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setModal(null)}>
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-xl text-brand">Fazer Reserva</h3>
              <button onClick={() => setModal(null)} className="text-gray-400 hover:text-gray-600 cursor-pointer"><i className="ti ti-x text-lg" /></button>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              O livro <strong className="text-gray-800">{modal}</strong> está alugado. Deseja reservá-lo?
            </p>
            <div className="mb-4">
              <label className="block text-xs font-semibold text-gray-500 mb-1">Cliente que deseja reservar</label>
              <input type="text" placeholder="Nome do cliente..."
                className="w-full h-9 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 transition placeholder-gray-300"
                value={modalCliente} onChange={e => setModalCliente(e.target.value)} />
            </div>
            <div className="flex justify-end gap-3">
              <button onClick={() => setModal(null)} className="text-sm text-gray-500 border border-gray-200 rounded-lg px-4 py-2 hover:border-gray-400 transition cursor-pointer">Cancelar</button>
              <button onClick={confirmarReserva} className="flex items-center gap-2 bg-brand text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-brand2 transition cursor-pointer">
                <i className="ti ti-bookmark" /> Confirmar Reserva
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && <Toast message={toast} onHide={() => setToast('')} />}
    </Layout>
  )
}
