import UserRepository from '../repositories/usersRepository.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

class AuthService {
    static async login(email, password) {
        // 1. Verificar se o usuário existe
        const user = await UserRepository.findByEmail(email);
        
        // 2. ADICIONAR ESTA VERIFICAÇÃO!
        // Se o usuário não for encontrado, ou se a senha estiver incorreta,
        // retorne o mesmo erro genérico por segurança.
        if (!user) {
            const error = new Error('Credenciais inválidas.');
            error.statusCode = 401; // Unauthorized
            throw error;
        }

        // 3. Verificar se a senha está correta
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            const error = new Error('Credenciais inválidas.');
            error.statusCode = 401;
            throw error;
        }

        // 4. Gerar o token JWT
        const payload = { id: user.id, username: user.username, role: user.role };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '8h' });
        return token;
    }
}

export default AuthService;