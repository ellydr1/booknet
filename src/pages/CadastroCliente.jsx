import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import PageHeader from '../components/PageHeader'
import Toast from '../components/Toast'

const inputCls = 'w-full h-9 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 transition placeholder-gray-300'

function SectionHeader({ label }) {
  return (
    <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
      <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase">{label}</p>
    </div>
  )
}

function Field({ label, required, span2, children }) {
  return (
    <div className={span2 ? 'sm:col-span-2' : ''}>
      <label className="block text-xs font-semibold text-gray-500 mb-1">
        {label} {required && <span className="text-brand">*</span>}
      </label>
      {children}
    </div>
  )
}

export default function CadastroCliente() {
  const navigate = useNavigate()
  const [toast, setToast] = useState(false)
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({
    nome: '', cpf: '', rg: '', nascimento: '',
    cep: '', logradouro: '', numero: '', complemento: '', bairro: '', cidade: '',
    tel: '', tel2: '', email: '', site: '',
  })

  function set(field) {
    return e => setForm(prev => ({ ...prev, [field]: e.target.value }))
  }

  function salvar(e) {
    e.preventDefault()
    const required = ['nome','cpf','rg','nascimento','cep','logradouro','numero','bairro','cidade','tel']
    const newErrors = {}
    required.forEach(f => { if (!form[f].trim()) newErrors[f] = true })
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return
    setToast(true)
    setTimeout(() => navigate('/clientes'), 1800)
  }

  function cls(field) {
    return inputCls + (errors[field] ? ' border-brand' : '')
  }

  return (
    <Layout>
      <PageHeader title="Novo Cliente" sub="Cadastre um novo leitor no sistema" backTo="/clientes" backLabel="Cancelar" />

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <form onSubmit={salvar} noValidate>

          <SectionHeader label="Dados Pessoais" />
          <div className="px-6 py-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Nome Completo" required span2>
              <input className={cls('nome')} placeholder="Nome e sobrenome" value={form.nome} onChange={set('nome')} />
            </Field>
            <Field label="CPF" required>
              <input className={cls('cpf')} placeholder="000.000.000-00" value={form.cpf} onChange={set('cpf')} />
            </Field>
            <Field label="RG / Identidade" required>
              <input className={cls('rg')} placeholder="0000000 SSP/MA" value={form.rg} onChange={set('rg')} />
            </Field>
            <Field label="Data de Nascimento" required>
              <input type="date" className={cls('nascimento')} value={form.nascimento} onChange={set('nascimento')} />
            </Field>
          </div>

          <SectionHeader label="Endereço Completo" />
          <div className="px-6 py-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="CEP" required>
              <input className={cls('cep')} placeholder="00000-000" value={form.cep} onChange={set('cep')} />
            </Field>
            <Field label="Logradouro" required span2>
              <input className={cls('logradouro')} placeholder="Rua, Avenida..." value={form.logradouro} onChange={set('logradouro')} />
            </Field>
            <Field label="Número" required>
              <input className={cls('numero')} placeholder="Nº ou S/N" value={form.numero} onChange={set('numero')} />
            </Field>
            <Field label="Complemento">
              <input className={inputCls} placeholder="Apto, bloco..." value={form.complemento} onChange={set('complemento')} />
            </Field>
            <Field label="Bairro" required>
              <input className={cls('bairro')} placeholder="Nome do bairro" value={form.bairro} onChange={set('bairro')} />
            </Field>
            <Field label="Cidade" required>
              <input className={cls('cidade')} placeholder="Nome da cidade" value={form.cidade} onChange={set('cidade')} />
            </Field>
          </div>

          <SectionHeader label="Contato" />
          <div className="px-6 py-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Telefone Principal" required>
              <input type="tel" className={cls('tel')} placeholder="(00) 00000-0000" value={form.tel} onChange={set('tel')} />
            </Field>
            <Field label="Telefone Secundário">
              <input type="tel" className={inputCls} placeholder="(00) 00000-0000" value={form.tel2} onChange={set('tel2')} />
            </Field>
          </div>

          <SectionHeader label="Contatos Adicionais (Opcionais)" />
          <div className="px-6 py-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="E-mail">
              <input type="email" className={inputCls} placeholder="cliente@email.com" value={form.email} onChange={set('email')} />
            </Field>
            <Field label="Home-page">
              <input type="url" className={inputCls} placeholder="https://..." value={form.site} onChange={set('site')} />
            </Field>
          </div>

          <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
            <button type="button" onClick={() => navigate('/clientes')}
              className="text-sm text-gray-500 border border-gray-200 rounded-lg px-4 py-2 hover:border-gray-400 transition cursor-pointer">
              Cancelar
            </button>
            <button type="submit"
              className="flex items-center gap-2 bg-brand text-white text-sm font-semibold px-5 py-2 rounded-lg hover:bg-brand2 transition cursor-pointer">
              <i className="ti ti-check" /> Finalizar Cadastro
            </button>
          </div>
        </form>
      </div>

      {toast && <Toast message="Cliente cadastrado com sucesso!" onHide={() => setToast(false)} />}
    </Layout>
  )
}
