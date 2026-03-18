const acervo = [
  {
    id: 1,
    titulo: 'O Senhor dos Anéis',
    autor: 'J.R.R. Tolkien',
    disponivel: true,
  },
  {
    id: 2,
    titulo: 'Altered Carbon',
    autor: 'Richard K. Morgan',
    disponivel: true,
  },
  {
    id: 3,
    titulo: 'Assassin"s Creed',
    autor: 'Oliver Bowden',
    disponivel: true,
  },
];

//Listar todos os livros
const listarTodosLivros = async () => {
  return acervo;
};

//Buscar livro pelo id
const buscarLivroPorId = async (id) => {
  const livro = acervo.find((item) => item.id === Number(id));
  return livro || null;
};

module.exports = { listarTodosLivros, buscarLivroPorId };
