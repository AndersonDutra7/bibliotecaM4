const CHAVE_ACESSO = 'biblioteca-ralph-teddy';

const autenticar = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({
      erro: 'Acesso Negado: Usuário não identificado!',
    });
  }

  const token = authHeader.split(' ')[1];

  if (token !== CHAVE_ACESSO) {
    return res.status(403).json({
      erro: 'Acesso Proibido!',
    });
  }

  next();
};

module.exports = autenticar;
