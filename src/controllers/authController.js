import AuthService from '../services/authService.js';
import UserService from '../services/usersService.js';

class AuthController {
    static async login(req, res, next) {
        try {
            const { email, password } = req.body;
            const token = await AuthService.login(email, password);
            res.status(200).json({ token });
        } catch (error) {
            next(error);
        }
    }

    static async getProfile(req, res, next) {
        try {
            // O ID do usuário vem do token, que foi adicionado à req pelo authMiddleware
            const userId = req.user.id;
            
            // Busca os dados mais recentes do usuário usando o serviço
            const userProfile = await UserService.getById(userId);
            
            // O UserService já retorna o DTO, então os dados estão seguros
            res.status(200).json(userProfile);
        } catch (error) {
            next(error);
        }
    }
}

export default AuthController; 