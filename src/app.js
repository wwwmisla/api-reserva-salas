import express from 'express';
import morgan from 'morgan';
import authRoutes from './routes/authRoutes.js';
import usersRoutes from './routes/usersRoutes.js';
import roomsRoutes from './routes/roomsRoutes.js';
import reservationsRoutes from './routes/reservationsRoutes.js';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger/config.js';

const app = express();

// Middlewares globais
app.use(express.json());
app.use(morgan('dev')); // serve para logs simples no console

// Rota da documentação
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rotas da API
app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/rooms', roomsRoutes);
app.use('/api/reservations', reservationsRoutes);

// Middleware para rota não encontrada
app.use((req, res) => {
  res.status(404).json({ message: 'Rota não encontrada.' }); 
  // Erro 404 serve para rota não encontrada
});

// Erro 500 serve em caso de erro no servidor
app.use((error, req, res, next) => { 
    const statusCode = error.statusCode || 500;
    const message = error.message || 'Erro interno do servidor.';
    res.status(statusCode).json({ message });
});

export default app;

