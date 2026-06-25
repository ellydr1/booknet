export const livros = [
  { isbn: '978-85-508-0149-3', titulo: 'JavaScript: O Guia Definitivo', autor: 'David Flanagan', editora: "O'Reilly", assunto: 'Desenvolvimento', tipo: 'Ambos', origem: 'Importado', qtd: 3 },
  { isbn: '978-65-594-0022-1', titulo: 'Clean Code', autor: 'Robert C. Martin', editora: 'Alta Books', assunto: 'Boas Práticas', tipo: 'Venda', origem: 'Importado', qtd: 5 },
  { isbn: '978-85-762-1347-8', titulo: 'Banco de Dados Relacional', autor: 'Carlos Heuser', editora: 'Bookman', assunto: 'Banco de Dados', tipo: 'Aluguel', origem: 'Nacional', qtd: 4 },
  { isbn: '978-85-430-0867-2', titulo: 'Redes de Computadores', autor: 'Tanenbaum', editora: 'Pearson', assunto: 'Redes', tipo: 'Ambos', origem: 'Importado', qtd: 2 },
  { isbn: '978-85-762-1012-5', titulo: 'Sistemas Operacionais', autor: 'Silberschatz', editora: 'LTC', assunto: 'S. Operacionais', tipo: 'Aluguel', origem: 'Importado', qtd: 6 },
  { isbn: '978-65-594-1130-2', titulo: 'Python para Análise de Dados', autor: 'Wes McKinney', editora: "O'Reilly", assunto: 'Desenvolvimento', tipo: 'Venda', origem: 'Importado', qtd: 8 },
  { isbn: '978-85-508-0320-6', titulo: 'Arquitetura de Software', autor: 'Richards & Ford', editora: "O'Reilly", assunto: 'Arquitetura', tipo: 'Venda', origem: 'Importado', qtd: 3 },
  { isbn: '978-85-430-1122-1', titulo: 'Programação em C', autor: 'Brian Kernighan', editora: 'Campus', assunto: 'Desenvolvimento', tipo: 'Aluguel', origem: 'Nacional', qtd: 7 },
  { isbn: '978-65-594-0541-7', titulo: 'HTML5 e CSS3', autor: 'Maurício Samy', editora: 'Casa do Código', assunto: 'Internet', tipo: 'Ambos', origem: 'Nacional', qtd: 5 },
  { isbn: '978-85-762-1555-7', titulo: 'Engenharia de Software', autor: 'Sommerville', editora: 'Pearson', assunto: 'Engenharia', tipo: 'Aluguel', origem: 'Importado', qtd: 4 },
  { isbn: '978-65-594-0789-3', titulo: 'Docker para Desenvolvedores', autor: 'Rafael Gomes', editora: 'Casa do Código', assunto: 'Infraestrutura', tipo: 'Venda', origem: 'Nacional', qtd: 6 },
  { isbn: '978-85-508-0450-0', titulo: 'Design Patterns', autor: 'Gang of Four', editora: 'Bookman', assunto: 'Desenvolvimento', tipo: 'Ambos', origem: 'Importado', qtd: 2 },
  { isbn: '978-85-508-0551-4', titulo: 'Algoritmos em C', autor: 'Robert Sedgewick', editora: 'Bookman', assunto: 'Desenvolvimento', tipo: 'Aluguel', origem: 'Importado', qtd: 3 },
  { isbn: '978-85-430-0911-2', titulo: 'SQL para Iniciantes', autor: 'Alan Beaulieu', editora: 'Novatec', assunto: 'Banco de Dados', tipo: 'Aluguel', origem: 'Nacional', qtd: 5 },
]

export const clientes = [
  { id: 1, nome: 'Ana Paula Souza', cpf: '123.456.789-00', rg: '1234567 SSP/MA', nascimento: '1995-03-12', logradouro: 'Rua das Flores', numero: '100', bairro: 'Centro', cidade: 'São Luís', cep: '65000-000', tel: '(98) 98765-4321', email: 'ana@email.com', alugueis: 2, status: 'Regular' },
  { id: 2, nome: 'Carlos Eduardo Melo', cpf: '987.654.321-11', rg: '7654321 SSP/MA', nascimento: '1988-07-22', logradouro: 'Av. Principal', numero: '200', bairro: 'Jardim', cidade: 'São Luís', cep: '65010-000', tel: '(98) 91234-5678', email: 'carlos@email.com', alugueis: 1, status: 'Inadimplente' },
  { id: 3, nome: 'Fernanda Lima', cpf: '456.789.123-22', rg: '4567891 SSP/MA', nascimento: '1992-11-05', logradouro: 'Rua Nova', numero: '300', bairro: 'Vila Nova', cidade: 'São Luís', cep: '65020-000', tel: '(98) 99876-5432', email: 'fernanda@email.com', alugueis: 3, status: 'Regular' },
  { id: 4, nome: 'Ricardo Torres', cpf: '321.654.987-33', rg: '3216549 SSP/MA', nascimento: '1990-04-18', logradouro: 'Rua do Sol', numero: '400', bairro: 'Sol Nascente', cidade: 'São Luís', cep: '65030-000', tel: '(98) 98888-7777', email: 'ricardo@email.com', alugueis: 1, status: 'Regular' },
  { id: 5, nome: 'Mariana Costa', cpf: '654.321.000-44', rg: '6543210 SSP/MA', nascimento: '1997-09-30', logradouro: 'Rua das Palmeiras', numero: '500', bairro: 'Palmeiras', cidade: 'São Luís', cep: '65040-000', tel: '(98) 97777-6666', email: 'mariana@email.com', alugueis: 2, status: 'Inadimplente' },
  { id: 6, nome: 'Paulo Oliveira', cpf: '111.222.333-55', rg: '1112223 SSP/MA', nascimento: '1985-01-14', logradouro: 'Av. Central', numero: '600', bairro: 'Central', cidade: 'São Luís', cep: '65050-000', tel: '(98) 96666-5555', email: 'paulo@email.com', alugueis: 0, status: 'Inativo' },
  { id: 7, nome: 'Gabriel Silva', cpf: '222.333.444-66', rg: '2223334 SSP/MA', nascimento: '1993-06-25', logradouro: 'Rua dos Ipês', numero: '700', bairro: 'Ipês', cidade: 'São Luís', cep: '65060-000', tel: '(98) 95555-4444', email: 'gabriel@email.com', alugueis: 3, status: 'Regular' },
  { id: 8, nome: 'Lucia Ferraz', cpf: '333.444.555-77', rg: '3334445 SSP/MA', nascimento: '1991-12-08', logradouro: 'Rua das Acácias', numero: '800', bairro: 'Acácias', cidade: 'São Luís', cep: '65070-000', tel: '(98) 94444-3333', email: 'lucia@email.com', alugueis: 2, status: 'Regular' },
]

export const alugueis = [
  { id: 1, cliente: 'Gabriel Silva', livro: 'Algoritmos em C', retirada: '01/05/2026', devolucao: '15/05/2026', status: 'No Prazo' },
  { id: 2, cliente: 'Marcos Souza', livro: 'SQL para Iniciantes', retirada: '20/04/2026', devolucao: '04/05/2026', status: 'Atrasado' },
  { id: 3, cliente: 'Lucia Ferraz', livro: 'Sistemas Operacionais', retirada: '28/04/2026', devolucao: '12/05/2026', status: 'No Prazo' },
  { id: 4, cliente: 'Bruno Alves', livro: 'Clean Code', retirada: '05/05/2026', devolucao: '19/05/2026', status: 'No Prazo' },
  { id: 5, cliente: 'Carla Dias', livro: 'Banco de Dados Relacional', retirada: '25/04/2026', devolucao: '09/05/2026', status: 'Atrasado' },
]

export const reservas = [
  { id: 1, cliente: 'Ana Lima', livro: 'Sistemas Operacionais', data: '02/05/2026', posicao: 1, status: 'Disponível' },
  { id: 2, cliente: 'Carlos Mota', livro: 'Banco de Dados Relacional', data: '03/05/2026', posicao: 1, status: 'Aguardando' },
  { id: 3, cliente: 'Fernanda Reis', livro: 'Sistemas Operacionais', data: '04/05/2026', posicao: 2, status: 'Aguardando' },
  { id: 4, cliente: 'João Alves', livro: 'Programação em C', data: '05/05/2026', posicao: 1, status: 'Aguardando' },
  { id: 5, cliente: 'Maria Costa', livro: 'Banco de Dados Relacional', data: '06/05/2026', posicao: 2, status: 'Aguardando' },
  { id: 6, cliente: 'Pedro Nunes', livro: 'HTML5 e CSS3', data: '07/05/2026', posicao: 1, status: 'Cancelada' },
  { id: 7, cliente: 'Tatiane Souza', livro: 'Engenharia de Software', data: '07/05/2026', posicao: 1, status: 'Aguardando' },
  { id: 8, cliente: 'Rafael Gomes', livro: 'Clean Code', data: '08/05/2026', posicao: 1, status: 'Disponível' },
]

export const rankingData = {
  vendas: {
    mais:  [{ titulo: 'Clean Code', autor: 'Robert C. Martin', qtd: 42 }, { titulo: 'Python para Análise de Dados', autor: 'Wes McKinney', qtd: 38 }, { titulo: 'Arquitetura de Software', autor: 'Richards & Ford', qtd: 31 }, { titulo: 'Docker para Desenvolvedores', autor: 'Rafael Gomes', qtd: 27 }, { titulo: 'JavaScript: O Guia Definitivo', autor: 'David Flanagan', qtd: 19 }],
    menos: [{ titulo: 'Design Patterns', autor: 'Gang of Four', qtd: 2 }, { titulo: 'Redes de Computadores', autor: 'Tanenbaum', qtd: 4 }, { titulo: 'Engenharia de Software', autor: 'Sommerville', qtd: 5 }, { titulo: 'HTML5 e CSS3', autor: 'Maurício Samy', qtd: 6 }, { titulo: 'Programação em C', autor: 'Brian Kernighan', qtd: 7 }],
  },
  alugueis: {
    mais:  [{ titulo: 'Sistemas Operacionais', autor: 'Silberschatz', qtd: 67 }, { titulo: 'Banco de Dados Relacional', autor: 'Carlos Heuser', qtd: 54 }, { titulo: 'Programação em C', autor: 'Brian Kernighan', qtd: 48 }, { titulo: 'Engenharia de Software', autor: 'Sommerville', qtd: 39 }, { titulo: 'HTML5 e CSS3', autor: 'Maurício Samy', qtd: 22 }],
    menos: [{ titulo: 'Design Patterns', autor: 'Gang of Four', qtd: 1 }, { titulo: 'Redes de Computadores', autor: 'Tanenbaum', qtd: 3 }, { titulo: 'JavaScript: O Guia Definitivo', autor: 'David Flanagan', qtd: 5 }, { titulo: 'Arquitetura de Software', autor: 'Richards & Ford', qtd: 7 }, { titulo: 'Clean Code', autor: 'Robert C. Martin', qtd: 9 }],
  },
}

export const promocoesData = {
  livros: [
    { titulo: 'Design Patterns', autor: 'Gang of Four', alugueis: 1, preco: 89.90, desconto: 30 },
    { titulo: 'Redes de Computadores', autor: 'Tanenbaum', alugueis: 3, preco: 124.00, desconto: 25 },
    { titulo: 'JavaScript: O Guia Definitivo', autor: 'David Flanagan', alugueis: 5, preco: 149.90, desconto: 20 },
    { titulo: 'Arquitetura de Software', autor: 'Richards & Ford', alugueis: 7, preco: 99.00, desconto: 15 },
  ],
  vips: [
    { nome: 'Gabriel Silva', alugueis: 34, compras: 12 },
    { nome: 'Lucia Ferraz', alugueis: 28, compras: 19 },
    { nome: 'Ana Lima', alugueis: 22, compras: 15 },
    { nome: 'Bruno Alves', alugueis: 18, compras: 21 },
    { nome: 'Maria Costa', alugueis: 15, compras: 17 },
  ],
}
