const usuariosService = require('../services/usuarios.services');

// GET /usuarios — Lista todos os livros
const listarUsuarios = async (req, res) => {
  try {
    const usuarios = await usuariosService.listarTodosUsuarios();
    res.status(200).json({ total: usuarios.length, usuarios });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro interno ao listar usuarios.' });
  }
};

// GET /usuarios/:id
const buscarUsuarioPorId = async (req, res) => {
  try {
    // Extrai o parâmetro da URL — essa é a responsabilidade do Controller
    const { id } = req.params;
    const usuario = await usuariosService.buscarUsuarioPorId(id);

    // Se o Service retornou null, o usuario não existe
    if (!usuario) {
      return res.status(404).json({ erro: `Usuario ${id} não encontrado.` });
    }

    res.status(200).json({ usuario });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro interno ao buscar usuario.' });
  }
};

// POST /usuarios
const criarUsuario = async (req, res) => {
  try {
    // Extrai os dados do corpo da requisição
    const { nome, email } = req.body;
    const novoUsuario = await usuariosService.criarUsuario({ nome, email });

    // 201 = Created — status correto para criação bem-sucedida
    res.status(201).json({
      mensagem: 'Usuaário cadastrado com sucesso!',
      usuario: novoUsuario,
    });
  } catch (erro) {
    // Se o Service lançou um erro de validação, retornamos 400
    res.status(400).json({ erro: erro.message });
  }
};

module.exports = { listarUsuarios, buscarUsuarioPorId, criarUsuario };
