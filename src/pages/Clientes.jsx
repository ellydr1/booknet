import { useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import PageHeader from '../components/PageHeader'
import Badge from '../components/Badge'
import Pagination from '../components/Pagination'
import { clientes as initialClientes } from '../data'

const PER = 8
const statusVariant = { Regular: 'green', Inadimplente: 'red', Inativo: 'gray' }
const avatarColors = [
  'bg-sky-200 text-sky-700', 'bg-violet-200 text-violet-700',
  'bg-emerald-200 text-emerald-700', 'bg-amber-200 text-amber-700',
  'bg-rose-200 text-rose-700', 'bg-teal-200 text-teal-700',
]

function initials(nome) {
  return nome.split(' ').filter(Boolean).slice(0, 2).map(n => n[0]).join('').toUpperCase()
}

export default function Clientes() {
  const [clientes, setClientes] = useState(initialClientes)
  const [search, setSearch] = useState('')
  const [filtroStatus, setFiltroStatus] = useState('')
  const [page, setPage] = useState(1)

  const filtered = clientes.filter(c =>
    (!search || c.nome.toLowerCase().includes(search.toLowerCase()) || c.cpf.includes(search)) &&
    (!filtroStatus || c.status === filtroStatus)
  )

  const pages = Math.max(1, Math.ceil(filtered.length / PER))
  const slice = filtered.slice((page - 1) * PER, page * PER)

  function remover(id) {
    if (!confirm('Deseja realmente remover este cliente?')) return
    setClientes(prev => prev.filter(c => c.id !== id))
  }

  return (
    <Layout>
      <PageHeader
        title="Clientes"
        sub="Gestão de leitores cadastrados"
        action={
          <Link to="/cadastro-cliente"
            className="flex items-center gap-2 bg-brand text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-brand2 transition"
          >
            <i className="ti ti-plus" /> Novo Cliente
          </Link>
        }
      />

      <div className="flex flex-wrap gap-2 mb-4">
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 h-9 flex-1 min-w-[200px]">
          <i className="ti ti-search text-gray-400" />
          <input
            type="text" placeholder="Buscar por nome ou CPF..."
            className="text-sm outline-none bg-transparent w-full placeholder-gray-400"
            value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
          />
        </div>
        <select
          className="bg-white border border-gray-200 rounded-lg px-3 h-9 text-sm text-gray-600 outline-none cursor-pointer"
          value={filtroStatus} onChange={e => { setFiltroStatus(e.target.value); setPage(1) }}
        >
          <option value="">Status: Todos</option>
          <option>Regular</option><option>Inadimplente</option><option>Inativo</option>
        </select>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Nome</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden sm:table-cell">CPF</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden md:table-cell">Telefone</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Aluguéis</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody>
              {slice.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-10 text-gray-400">Nenhum cliente encontrado.</td></tr>
              ) : slice.map(c => (
                <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${avatarColors[c.id % avatarColors.length]}`}>
                        {initials(c.nome)}
                      </div>
                      <span className="font-medium text-gray-800">{c.nome}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-400 font-mono text-xs hidden sm:table-cell">{c.cpf}</td>
                  <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{c.tel}</td>
                  <td className="px-4 py-3 text-center">
                    <Badge label={c.alugueis} variant={c.alugueis > 0 ? 'blue' : 'gray'} />
                  </td>
                  <td className="px-4 py-3">
                    <Badge label={c.status} variant={statusVariant[c.status]} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link to="/cadastro-cliente" className="flex items-center gap-1 text-xs font-medium text-gray-500 border border-gray-200 rounded-md px-2 py-1 hover:border-brand hover:text-brand transition">
                        <i className="ti ti-edit" /> Editar
                      </Link>
                      <button onClick={() => remover(c.id)} className="flex items-center gap-1 text-xs font-medium text-red-400 border border-red-100 rounded-md px-2 py-1 hover:bg-red-50 transition cursor-pointer">
                        <i className="ti ti-trash" /> Remover
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination page={page} pages={pages} total={filtered.length} label="cliente" onPage={setPage} />
      </div>
    </Layout>
  )
}
