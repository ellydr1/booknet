import { useState } from 'react'
import Layout from '../components/Layout'
import PageHeader from '../components/PageHeader'
import Toast from '../components/Toast'
import { promocoesData } from '../data'

const medals = ['bg-amber-400', 'bg-gray-300', 'bg-orange-300']

function fmt(n) { return n.toFixed(2).replace('.', ',') }

export default function Promocoes() {
  const [descontos, setDescontos] = useState(
    Object.fromEntries(promocoesData.livros.map(l => [l.titulo, l.desconto]))
  )
  const [toast, setToast] = useState('')

  function setDesc(titulo, val) {
    setDescontos(prev => ({ ...prev, [titulo]: Math.min(90, Math.max(0, Number(val) || 0)) }))
  }

  const vipsSorted = [...promocoesData.vips].sort((a, b) => (b.alugueis + b.compras) - (a.alugueis + a.compras))

  return (
    <Layout>
      <PageHeader title="Promoções" sub="Livros pouco alugados e notificação de clientes VIP" />

      <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-3">
        Livros para promoção <span className="normal-case tracking-normal font-normal">(menos de 10 aluguéis)</span>
      </p>
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Título</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden sm:table-cell">Autor</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Aluguéis</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden md:table-cell">Preço atual</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Desconto</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody>
              {promocoesData.livros.map(l => {
                const desc = descontos[l.titulo] ?? l.desconto
                const novoPreco = fmt(l.preco * (1 - desc / 100))
                return (
                  <tr key={l.titulo} className="border-b border-gray-50 hover:bg-gray-50 transition">
                    <td className="px-4 py-3 font-medium max-w-[140px] truncate">{l.titulo}</td>
                    <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">{l.autor}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-semibold px-2 py-1 rounded-full bg-red-100 text-red-700">
                        {l.alugueis} aluguel{l.alugueis !== 1 ? 's' : ''}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-500 hidden md:table-cell">R$ {fmt(l.preco)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <input type="number" min="0" max="90" value={desc}
                          onChange={e => setDesc(l.titulo, e.target.value)}
                          className="w-14 h-7 border border-gray-200 rounded-md px-2 text-xs outline-none focus:border-brand transition" />
                        <span className="text-xs text-gray-400">% → R$ {novoPreco}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => setToast(`Todos notificados sobre "${l.titulo}"!`)}
                          className="flex items-center gap-1 text-xs font-medium text-sky-600 border border-sky-200 rounded-md px-2 py-1 hover:bg-sky-50 transition cursor-pointer">
                          <i className="ti ti-bell" /> Todos
                        </button>
                        <button onClick={() => setToast(`VIPs notificados sobre "${l.titulo}"!`)}
                          className="flex items-center gap-1 text-xs font-medium text-amber-600 border border-amber-200 rounded-md px-2 py-1 hover:bg-amber-50 transition cursor-pointer">
                          <i className="ti ti-star" /> VIPs
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-3">
        Clientes VIP <span className="normal-case tracking-normal font-normal">(notificados primeiro)</span>
      </p>
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Cliente</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Aluguéis</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Compras</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Total</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody>
              {vipsSorted.map((c, i) => (
                <tr key={c.nome} className="border-b border-gray-50 hover:bg-gray-50 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 ${medals[i] || 'bg-gray-200 text-gray-500'}`}>{i + 1}</div>
                      <span className="font-medium">{c.nome}</span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">VIP</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{c.alugueis}</td>
                  <td className="px-4 py-3 text-gray-500">{c.compras}</td>
                  <td className="px-4 py-3">
                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-emerald-100 text-emerald-700">{c.alugueis + c.compras} total</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => setToast(`${c.nome} foi notificado!`)}
                      className="flex items-center gap-1 text-xs font-medium text-emerald-600 border border-emerald-200 rounded-md px-2 py-1 hover:bg-emerald-50 transition cursor-pointer ml-auto">
                      <i className="ti ti-send" /> Notificar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {toast && <Toast message={toast} onHide={() => setToast('')} />}
    </Layout>
  )
}
