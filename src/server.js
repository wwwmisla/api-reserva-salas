// Carregar variáveis de ambiente antes de qualquer outro import
import dotenv from 'dotenv';

// Configura o dotenv e verifica se o arquivo .env existe
const result = dotenv.config();
if (result.error) {
  throw new Error('Arquivo .env não encontrado. Copie o .env.example para .env e configure as variáveis.');
}

// Verifica variáveis obrigatórias
const requiredEnvVars = ['JWT_SECRET', 'PORT'];
for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    throw new Error(`Variável de ambiente ${envVar} não definida no arquivo .env`);
  }
}

import app from './app.js';

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT} em modo ${NODE_ENV}`);
});