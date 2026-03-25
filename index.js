const express = require('express');
const routes = require('./src/routes/index.routes');
const { logger } = require('./src/middlewares/main.middlewares');
const app = express();

app.use(express.json());

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

routes.use(logger);

// Utilizando as rotas
app.use(routes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`[SERVIDOR]: Biblioteca online em http://localhost:${PORT}`);
});
