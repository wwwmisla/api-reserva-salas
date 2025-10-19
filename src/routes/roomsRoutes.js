import { Router } from 'express';
import RoomsController from '../controllers/roomsController.js';
import { createRoomValidator, updateRoomValidator, roomIdValidator } from '../validators/roomsValidator.js';
import { handleValidationErrors } from '../middlewares/validationMiddleware.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import { checkRole } from '../middlewares/permissionsMiddleware.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Salas
 *   description: Endpoints para gerenciar salas
 */

/**
 * @swagger
 * /api/rooms:
 *   get:
 *     summary: Lista todas as salas (visível publicamente)
 *     tags: [Salas]
 *     responses:
 *       200:
 *         description: Lista de salas retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Room'
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/', RoomsController.getAll);

router.get(
    '/:id',
    roomIdValidator,
    handleValidationErrors,
    RoomsController.getById
);

/**
 * @swagger
 * /api/rooms/{id}:
 *   get:
 *     summary: Busca uma sala por ID
 *     tags: [Salas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID da sala
 *     responses:
 *       200:
 *         description: Sala encontrada
 *         content:
 *           application/json:
  *             schema:
  *               $ref: '#/components/schemas/Room'
 *       400:
 *         description: ID inválido
 *       404:
 *         description: Sala não encontrada
 */

// --- Rotas Protegidas ---
router.use(authMiddleware);

// --- Rotas de Admin (Apenas administradores podem gerenciar salas) ---
router.post(
    '/',
    checkRole('admin'),
    createRoomValidator,
    handleValidationErrors,
    RoomsController.create
);

/**
 * @swagger
 * /api/rooms:
 *   post:
 *     summary: Cria uma nova sala (admin)
 *     tags: [Salas]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
  *           schema:
  *             $ref: '#/components/schemas/CreateRoomRequest'
  *           examples:
  *             exemplo1:
  *               summary: Sala com equipamentos
  *               value:
  *                 name: "Sala 101"
  *                 capacity: 10
  *                 equipment: ["Projetor", "Mesa"]
  *                 available: true
 *     responses:
 *       201:
 *         description: Sala criada com sucesso
  *         content:
  *           application/json:
  *             schema:
  *               $ref: '#/components/schemas/Room'
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Não autorizado
 */

router.put(
    '/:id',
    checkRole('admin'),
    roomIdValidator,
    updateRoomValidator,
    handleValidationErrors,
    RoomsController.update
);

/**
 * @swagger
 * /api/rooms/{id}:
 *   put:
 *     summary: Atualiza uma sala (admin)
 *     tags: [Salas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID da sala
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
  *           schema:
  *             $ref: '#/components/schemas/UpdateRoomRequest'
  *           examples:
  *             exemploAlteracao:
  *               summary: Atualiza capacidade e disponibilidade
  *               value:
  *                 capacity: 20
  *                 available: false
 *     responses:
 *       200:
 *         description: Sala atualizada com sucesso
  *         content:
  *           application/json:
  *             schema:
  *               $ref: '#/components/schemas/Room'
 *       400:
 *         description: Dados inválidos
 *       404:
 *         description: Sala não encontrada
 */

router.delete(
    '/:id',
    checkRole('admin'),
    roomIdValidator,
    handleValidationErrors,
    RoomsController.delete
);  

/**
 * @swagger
 * /api/rooms/{id}:
 *   delete:
 *     summary: Deleta uma sala (admin)
 *     tags: [Salas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID da sala
 *     responses:
 *       204:
 *         description: Sala deletada com sucesso (sem conteúdo)
 *       400:
 *         description: ID inválido
 *       404:
 *         description: Sala não encontrada
 */

export default router;