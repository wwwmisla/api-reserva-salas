import jwt from 'jsonwebtoken';
import db from '../config/database.js';

// Middleware que verifica o token e popula req.user com os dados do usuário (id, username, role)
export async function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Token não fornecido.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    // busca usuário no DB 
    // await db.read(); // no lowdb, não é necessário ler sempre, mas para garantir que temos os dados mais recentes
    const user = db.data.users.find(u => u.id === payload.id);
    if (!user) return res.status(401).json({ message: 'Usuário inexistente.' });

    // não retorne a senha
    const { password, ...rest } = user;
    req.user = rest; // id, username, role etc.
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Token inválido ou expirado.' });
  }
}

export default authMiddleware;