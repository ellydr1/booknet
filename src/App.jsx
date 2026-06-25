import { Routes, Route } from 'react-router-dom'
import Dashboard       from './pages/Dashboard'
import Livros          from './pages/Livros'
import Clientes        from './pages/Clientes'
import CadastroLivro   from './pages/CadastroLivro'
import CadastroCliente from './pages/CadastroCliente'
import Alugueis        from './pages/Alugueis'
import Reservas        from './pages/Reservas'
import Rankings        from './pages/Rankings'
import Promocoes       from './pages/Promocoes'

export default function App() {
  return (
    <Routes>
      <Route path="/"                 element={<Dashboard />} />
      <Route path="/livros"           element={<Livros />} />
      <Route path="/clientes"         element={<Clientes />} />
      <Route path="/cadastro-livro"   element={<CadastroLivro />} />
      <Route path="/cadastro-cliente" element={<CadastroCliente />} />
      <Route path="/alugueis"         element={<Alugueis />} />
      <Route path="/reservas"         element={<Reservas />} />
      <Route path="/rankings"         element={<Rankings />} />
      <Route path="/promocoes"        element={<Promocoes />} />
    </Routes>
  )
}
