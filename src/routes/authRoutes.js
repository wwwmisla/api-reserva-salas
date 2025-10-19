import { Router } from 'express';
import AuthController from '../controllers/authController.js';
import { loginValidator } from '../validators/usersValidator.js';
import { handleValidationErrors } from '../middlewares/validationMiddleware.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Autenticação
 *   description: Endpoints para login e gerenciamento de perfil
 */

/**
 * @swagger
 * /api/auth/login:
 *  post:
 *    summary: Autentica um usuário e retorna um token JWT
 *    tags: [Autenticação]
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/schemas/LoginRequest'
 *          examples:
 *            exemploLogin:
 *              summary: Credenciais de exemplo
 *              value:
 *                email: "admin@admin.com"
 *                password: "admin123"
 *    responses:
 *      200:
 *        description: Login bem-sucedido
 *        content:
 *          application/json:
     *            schema:
     *              $ref: '#/components/schemas/TokenResponse'
 *      400:
 *        description: Dados de validação inválidos
 *      401:
 *        description: Credenciais inválidas
 */

// Rota de Login (Pública)
router.post(
    '/login',
    loginValidator,
    handleValidationErrors,
    AuthController.login
);

/**
 * @swagger
 * /api/auth/me:
 *   get:
 *     summary: Obtém o perfil do usuário autenticado
 *     tags: [Autenticação]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Perfil do usuário obtido com sucesso
 *         content:
 *           application/json:
    *             schema:
    *               $ref: '#/components/schemas/User'
 *       401:
 *         description: Não autorizado. Token não fornecido ou inválido.
 */

// Rota para obter o perfil do usuário autenticado (Protegida)
router.get(
    '/me',
    authMiddleware,
    AuthController.getProfile
);

export default router;