import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

const kpis = [
  { to: '/livros',   color: 'bg-emerald-600', icon: 'ti-books',          val: '4.500', lbl: 'Livros no Acervo' },
  { to: '/alugueis', color: 'bg-brand',        icon: 'ti-refresh',        val: '127',   lbl: 'Aluguéis Ativos' },
  { to: '/alugueis', color: 'bg-sky-600',      icon: 'ti-alert-triangle', val: '14',    lbl: 'Aluguéis Vencidos' },
  { to: '/reservas', color: 'bg-amber-500',    icon: 'ti-bookmark',       val: '31',    lbl: 'Reservas Pendentes' },
  { to: '/clientes', color: 'bg-violet-600',   icon: 'ti-users',          val: '892',   lbl: 'Clientes Cadastrados' },
  { to: '/alugueis', color: 'bg-rose-700',     icon: 'ti-thumb-down',     val: '14',    lbl: 'Inadimplência' },
  { to: '/livros',   color: 'bg-teal-600',     icon: 'ti-basket',         val: '8',     lbl: 'Reposição de Livros' },
]

const navCards = [
  { to: '/clientes',         iconCls: 'bg-sky-100 text-sky-600',    icon: 'ti-users',     label: 'Clientes',     sub: 'Cadastro e gestão' },
  { to: '/livros',           iconCls: 'bg-red-100 text-red-600',    icon: 'ti-book',      label: 'Livros',       sub: 'Acervo completo' },
  { to: '/alugueis',         iconCls: 'bg-teal-100 text-teal-600',  icon: 'ti-clock',     label: 'Aluguéis',     sub: 'Ativos e histórico' },
  { to: '/reservas',         iconCls: 'bg-amber-100 text-amber-600',icon: 'ti-bookmark',  label: 'Reservas',     sub: 'Fila de espera' },
  { to: '/rankings',         iconCls: 'bg-violet-100 text-violet-600',icon:'ti-chart-bar',label: 'Rankings',     sub: 'Mais e menos alugados' },
  { to: '/promocoes',        iconCls: 'bg-emerald-100 text-emerald-600',icon:'ti-tag',    label: 'Promoções',    sub: 'Livros pouco alugados' },
  { to: '/cadastro-livro',   iconCls: 'bg-red-100 text-red-600',    icon: 'ti-book-plus', label: 'Novo Livro',   sub: 'Adicionar ao acervo' },
  { to: '/cadastro-cliente', iconCls: 'bg-violet-100 text-violet-600',icon:'ti-user-plus',label: 'Novo Cliente', sub: 'Cadastrar leitor' },
]

export default function Dashboard() {
  return (
    <Layout>
      <p className="text-sm text-gray-500 mb-6">
        Bem-vindo, <strong className="text-gray-700">Admin</strong>. Aqui está o resumo de hoje.
      </p>

      <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-3">Visão geral</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-8">
        {kpis.map((k, i) => (
          <Link key={i} to={k.to}
            className={`${k.color} text-white rounded-xl p-4 flex flex-col gap-1 hover:brightness-110 transition`}
          >
            <i className={`ti ${k.icon} text-3xl opacity-30`} />
            <div className="text-2xl font-bold">{k.val}</div>
            <div className="text-xs opacity-80">{k.lbl}</div>
            <span className="text-xs opacity-60 mt-1">Mais info →</span>
          </Link>
        ))}
      </div>

      <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-3">Navegação</p>
      <nav className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {navCards.map((c, i) => (
          <Link key={i} to={c.to}
            className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-3 hover:border-brand hover:shadow-sm transition group"
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl ${c.iconCls} group-hover:bg-brand group-hover:text-white transition`}>
              <i className={`ti ${c.icon}`} />
            </div>
            <div>
              <div className="font-semibold text-sm text-gray-800">{c.label}</div>
              <div className="text-xs text-gray-400">{c.sub}</div>
            </div>
          </Link>
        ))}
      </nav>
    </Layout>
  )
}
