import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import PageHeader from '../components/PageHeader'
import Toast from '../components/Toast'

const inputCls = 'w-full h-9 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 transition placeholder-gray-300'
const selectCls = inputCls + ' text-gray-600 cursor-pointer'

function SectionHeader({ label }) {
  return (
    <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
      <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase">{label}</p>
    </div>
  )
}

function Field({ label, required, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-500 mb-1">
        {label} {required && <span className="text-brand">*</span>}
      </label>
      {children}
    </div>
  )
}

export default function CadastroLivro() {
  const navigate = useNavigate()
  const [toast, setToast] = useState(false)
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({
    titulo: '', isbn: '', autor: '', editora: '', ano: '',
    assunto: '', tipo: '', origem: '', qtd: '',
    precoVenda: '', precoAluguel: '', precoRenovacao: '',
  })

  function set(field) {
    return e => setForm(prev => ({ ...prev, [field]: e.target.value }))
  }

  function salvar(e) {
    e.preventDefault()
    const required = ['titulo', 'isbn', 'autor', 'editora', 'ano', 'assunto', 'tipo', 'origem', 'qtd']
    const newErrors = {}
    required.forEach(f => { if (!form[f].trim()) newErrors[f] = true })
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return
    setToast(true)
    setTimeout(() => navigate('/livros'), 1800)
  }

  function fieldCls(field) {
    return inputCls + (errors[field] ? ' border-brand' : '')
  }

  return (
    <Layout>
      <PageHeader title="Novo Livro" sub="Adicione um exemplar ao acervo" backTo="/livros" backLabel="Cancelar" />

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <form onSubmit={salvar} noValidate>
          <SectionHeader label="Informações Obrigatórias" />
          <div className="px-6 py-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Nome do Livro" required><input className={`${fieldCls('titulo')} sm:col-span-2`} placeholder="Título completo" value={form.titulo} onChange={set('titulo')} /></Field>
            <div className="sm:col-span-2">
              <Field label="Nome do Livro" required>
                <input className={fieldCls('titulo')} placeholder="Título completo do livro" value={form.titulo} onChange={set('titulo')} />
              </Field>
            </div>
            <Field label="ISBN" required>
              <input className={fieldCls('isbn')} placeholder="978-85-000-0000-0" value={form.isbn} onChange={set('isbn')} />
            </Field>
            <Field label="Autor" required>
              <input className={fieldCls('autor')} placeholder="Nome do autor" value={form.autor} onChange={set('autor')} />
            </Field>
            <Field label="Editora" required>
              <input className={fieldCls('editora')} placeholder="Nome da editora" value={form.editora} onChange={set('editora')} />
            </Field>
            <Field label="Ano de Publicação" required>
              <input type="number" className={fieldCls('ano')} placeholder="2023" min="1900" max="2030" value={form.ano} onChange={set('ano')} />
            </Field>
            <Field label="Assunto" required>
              <select className={selectCls + (errors.assunto ? ' border-brand' : '')} value={form.assunto} onChange={set('assunto')}>
                <option value="">Selecione...</option>
                {['Desenvolvimento','Internet','Banco de Dados','Redes','Sistemas Operacionais','Segurança da Informação','Arquitetura','Infraestrutura','Engenharia','Boas Práticas'].map(o => <option key={o}>{o}</option>)}
              </select>
            </Field>
            <Field label="Disponível para" required>
              <select className={selectCls + (errors.tipo ? ' border-brand' : '')} value={form.tipo} onChange={set('tipo')}>
                <option value="">Selecione...</option>
                <option value="Venda">Venda</option>
                <option value="Aluguel">Aluguel</option>
                <option value="Ambos">Aluguel e Venda</option>
              </select>
            </Field>
            <Field label="Origem" required>
              <select className={selectCls + (errors.origem ? ' border-brand' : '')} value={form.origem} onChange={set('origem')}>
                <option value="">Selecione...</option>
                <option>Nacional</option>
                <option>Importado</option>
              </select>
            </Field>
            <Field label="Quantidade em Estoque" required>
              <input type="number" className={fieldCls('qtd')} placeholder="0" min="0" value={form.qtd} onChange={set('qtd')} />
            </Field>
          </div>

          <SectionHeader label={<>Preços e Taxas <span className="normal-case tracking-normal font-normal text-gray-300">(opcionais)</span></>} />
          <div className="px-6 py-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[['precoVenda','Venda'],['precoAluguel','Aluguel'],['precoRenovacao','Renovação']].map(([field, label]) => (
              <Field key={field} label={`${label} (R$)`}>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">R$</span>
                  <input type="number" step="0.01" min="0" placeholder="0,00"
                    className={inputCls + ' pl-8'}
                    value={form[field]} onChange={set(field)} />
                </div>
              </Field>
            ))}
          </div>

          <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
            <button type="button" onClick={() => navigate('/livros')}
              className="text-sm text-gray-500 border border-gray-200 rounded-lg px-4 py-2 hover:border-gray-400 transition cursor-pointer">
              Cancelar
            </button>
            <button type="submit"
              className="flex items-center gap-2 bg-brand text-white text-sm font-semibold px-5 py-2 rounded-lg hover:bg-brand2 transition cursor-pointer">
              <i className="ti ti-check" /> Salvar Livro
            </button>
          </div>
        </form>
      </div>

      {toast && <Toast message="Livro cadastrado com sucesso!" onHide={() => setToast(false)} />}
    </Layout>
  )
}
