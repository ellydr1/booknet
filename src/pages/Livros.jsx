import { useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import PageHeader from '../components/PageHeader'
import Badge from '../components/Badge'
import Pagination from '../components/Pagination'
import { livros as initialLivros } from '../data'

const PER = 8

const tipoBadge = { Venda: 'orange', Aluguel: 'blue', Ambos: 'green' }
const origemBadge = { Nacional: 'gray', Importado: 'violet' }

export default function Livros() {
  const [livros, setLivros] = useState(initialLivros)
  const [search, setSearch] = useState('')
  const [filtroTipo, setFiltroTipo] = useState('')
  const [filtroOrigem, setFiltroOrigem] = useState('')
  const [page, setPage] = useState(1)

  const filtered = livros.filter(l =>
    (!search || l.titulo.toLowerCase().includes(search.toLowerCase()) ||
      l.autor.toLowerCase().includes(search.toLowerCase()) || l.isbn.includes(search)) &&
    (!filtroTipo || l.tipo === filtroTipo) &&
    (!filtroOrigem || l.origem === filtroOrigem)
  )

  const pages = Math.max(1, Math.ceil(filtered.length / PER))
  const slice = filtered.slice((page - 1) * PER, page * PER)

  function remover(isbn) {
    if (!confirm('Deseja realmente remover este livro?')) return
    setLivros(prev => prev.filter(l => l.isbn !== isbn))
  }

  function handlePage(p) { setPage(p) }

  const inputCls = 'bg-white border border-gray-200 rounded-lg px-3 h-9 text-sm text-gray-600 outline-none cursor-pointer'

  return (
    <Layout>
      <PageHeader
        title="Livros"
        sub="Gerencie o acervo da livraria"
        action={
          <Link to="/cadastro-livro"
            className="flex items-center gap-2 bg-brand text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-brand2 transition"
          >
            <i className="ti ti-plus" /> Novo Livro
          </Link>
        }
      />

      <div className="flex flex-wrap gap-2 mb-4">
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 h-9 flex-1 min-w-[200px]">
          <i className="ti ti-search text-gray-400" />
          <input
            type="text" placeholder="Buscar por título, autor ou ISBN..."
            className="text-sm outline-none bg-transparent w-full placeholder-gray-400"
            value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
          />
        </div>
        <select className={inputCls} value={filtroTipo} onChange={e => { setFiltroTipo(e.target.value); setPage(1) }}>
          <option value="">Tipo: Todos</option>
          <option>Venda</option><option>Aluguel</option><option>Ambos</option>
        </select>
        <select className={inputCls} value={filtroOrigem} onChange={e => { setFiltroOrigem(e.target.value); setPage(1) }}>
          <option value="">Origem: Todos</option>
          <option>Nacional</option><option>Importado</option>
        </select>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Título','Autor','Editora','Assunto','Tipo','Origem','Ações'].map((h, i) => (
                  <th key={h} className={`text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider
                    ${i === 2 ? 'hidden md:table-cell' : ''}
                    ${i === 3 ? 'hidden lg:table-cell' : ''}
                    ${i === 5 ? 'hidden sm:table-cell' : ''}
                    ${i === 6 ? 'text-right' : ''}`}
                  >{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {slice.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-10 text-gray-400">Nenhum livro encontrado.</td></tr>
              ) : slice.map(l => (
                <tr key={l.isbn} className="border-b border-gray-50 hover:bg-gray-50 transition">
                  <td className="px-4 py-3 font-medium text-gray-800 max-w-[180px] truncate" title={l.titulo}>{l.titulo}</td>
                  <td className="px-4 py-3 text-gray-500 max-w-[140px] truncate">{l.autor}</td>
                  <td className="px-4 py-3 text-gray-400 hidden md:table-cell">{l.editora}</td>
                  <td className="px-4 py-3 text-gray-400 hidden lg:table-cell">{l.assunto}</td>
                  <td className="px-4 py-3"><Badge label={l.tipo} variant={tipoBadge[l.tipo]} /></td>
                  <td className="px-4 py-3 hidden sm:table-cell"><Badge label={l.origem} variant={origemBadge[l.origem]} /></td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link to="/cadastro-livro" className="flex items-center gap-1 text-xs font-medium text-gray-500 border border-gray-200 rounded-md px-2 py-1 hover:border-brand hover:text-brand transition">
                        <i className="ti ti-edit" /> Editar
                      </Link>
                      <button onClick={() => remover(l.isbn)} className="flex items-center gap-1 text-xs font-medium text-red-400 border border-red-100 rounded-md px-2 py-1 hover:bg-red-50 transition cursor-pointer">
                        <i className="ti ti-trash" /> Remover
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination page={page} pages={pages} total={filtered.length} label="livro" onPage={handlePage} />
      </div>
    </Layout>
  )
}
