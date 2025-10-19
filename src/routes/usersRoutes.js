import { Router } from 'express';
import UserController from '../controllers/usersController.js';
import { createUserValidator, updateUserValidator, userIdValidator } from '../validators/usersValidator.js';
import { handleValidationErrors } from '../middlewares/validationMiddleware.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import { checkRole } from '../middlewares/permissionsMiddleware.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Usuários
 *   description: Endpoints para gerenciamento de usuários
 */

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Cria um novo usuário (registro público)
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateUserRequest'
 *           examples:
 *             cadastroSimples:
 *               summary: Cadastro padrão
 *               value:
 *                 username: "usuario1"
 *                 email: "user@example.com"
 *                 password: "secret123"
 *     responses:
 *       201:
 *         description: Usuário criado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: Dados de validação inválidos
 */
router.post(
    '/',
    createUserValidator,
    handleValidationErrors,
    UserController.create
);

// --- Rotas Protegidas (Requerem Autenticação) ---
router.use(authMiddleware);

// --- Rotas de Admin ---
// Listar todos os usuários
router.get('/', checkRole('admin'), UserController.getAll);

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Lista todos os usuários (admin)
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de usuários
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 *       401:
 *         description: Não autorizado
 */

// Buscar um usuário por ID
router.get(
    '/:id',
    checkRole('admin'),
    userIdValidator,
    handleValidationErrors,
    UserController.getById
);

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Busca um usuário por ID (admin)
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID do usuário
 *     responses:
 *       200:
 *         description: Usuário encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: ID inválido
 *       404:
 *         description: Usuário não encontrado
 */

// Atualizar um usuário
router.put(
    '/:id',
    checkRole('admin'),
    userIdValidator,
    updateUserValidator,
    handleValidationErrors,
    UserController.update
);

/**
 * @swagger
 * /api/users/{id}:
 *   put:
 *     summary: Atualiza um usuário (admin)
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID do usuário
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateUserRequest'
 *           examples:
 *             exemploAtualizacao:
 *               summary: Atualiza email
 *               value:
 *                 email: "novo@example.com"
 *     responses:
 *       200:
 *         description: Usuário atualizado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: Dados inválidos
 */

// Deletar um usuário
router.delete(
    '/:id',
    checkRole('admin'),
    userIdValidator,
    handleValidationErrors,
    UserController.delete
);

/**
 * @swagger
 * /api/users/{id}:
 *   delete:
 *     summary: Deleta um usuário (admin)
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID do usuário
 *     responses:
 *       204:
 *         description: Usuário deletado com sucesso (sem conteúdo)
 *       400:
 *         description: ID inválido
 *       404:
 *         description: Usuário não encontrado
 */

export default router;