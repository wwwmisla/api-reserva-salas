import { Router } from 'express';
import ReservationsController from '../controllers/reservationsController.js';
import { createReservationValidator, reservationIdValidator } from '../validators/reservationsValidator.js';
import { handleValidationErrors } from '../middlewares/validationMiddleware.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import { checkRole } from '../middlewares/permissionsMiddleware.js';

const router = Router();

// Lembrar que todas as rotas de reserva exigem que o usuário esteja logado!
router.use(authMiddleware);

/**
 * @swagger
 * tags:
 *   name: Reservas
 *   description: Endpoints para gerenciar reservas de salas
 */

/**
 * @swagger
 * /api/reservations:
 *   get:
 *     summary: Lista todas as reservas do sistema (admin)
 *     tags: [Reservas]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista completa de reservas
 *         content:
 *           application/json:
    *             schema:
    *               type: array
    *               items:
    *                 $ref: '#/components/schemas/Reservation'
 *       401:
 *         description: Não autorizado
 *       403:
 *         description: Sem permissão (apenas admin)
 */
// --- Rota Exclusiva para Admin ---

// Listar TODAS as reservas do sistema
router.get(
    '/',
    checkRole('admin'), // Apenas admins podem acessar esta rota
    ReservationsController.getAll
);

// --- Rotas para Usuários Logados (employee e admin) ---

// Criar uma nova reserva
router.post(
    '/',
    createReservationValidator,
    handleValidationErrors,
    ReservationsController.create
);

/**
 * @swagger
 * /api/reservations:
 *   post:
 *     summary: Cria uma nova reserva (usuários autenticados)
 *     tags: [Reservas]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
    *           schema:
    *             $ref: '#/components/schemas/CreateReservationRequest'
    *           examples:
    *             exemploReserva:
    *               summary: Reserva de 1 hora
    *               value:
    *                 roomId: "f47ac10b-58cc-4372-a567-0e02b2c3d479"
    *                 title: "Reunião de Projeto"
    *                 startTime: "2025-10-20T10:00:00Z"
    *                 endTime: "2025-10-20T11:00:00Z"
 *     responses:
 *       201:
 *         description: Reserva criada com sucesso
 *         content:
 *           application/json:
    *             schema:
    *               $ref: '#/components/schemas/Reservation'
 *       400:
 *         description: Dados inválidos
 *       409:
 *         description: Conflito de horário (sobreposição de reservas)
 */

// Listar as minhas próprias reservas
router.get(
    '/me',
    ReservationsController.getMyReservations
);

/**
 * @swagger
 * /api/reservations/me:
 *   get:
 *     summary: Lista as reservas do usuário autenticado
 *     tags: [Reservas]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de reservas do usuário
 *         content:
 *           application/json:
    *             schema:
    *               type: array
    *               items:
    *                 $ref: '#/components/schemas/Reservation'
 */

// Buscar uma reserva específica pelo ID
router.get(
    '/:id',
    reservationIdValidator,
    handleValidationErrors,
    ReservationsController.getById
);

/**
 * @swagger
 * /api/reservations/{id}:
 *   get:
 *     summary: Busca uma reserva por ID
 *     tags: [Reservas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID da reserva
 *     responses:
 *       200:
 *         description: Reserva encontrada
 *       400:
 *         description: ID inválido
 *       404:
 *         description: Reserva não encontrada
 */

// Deletar/Cancelar uma reserva (a lógica de permissão está no serviço)
router.delete(
    '/:id',
    reservationIdValidator,
    handleValidationErrors,
    ReservationsController.delete
);

/**
 * @swagger
 * /api/reservations/{id}:
 *   delete:
 *     summary: Deleta/Cancel a reserva (usuário ou admin conforme regras)
 *     tags: [Reservas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID da reserva a ser deletada
 *     responses:
 *       204:
 *         description: Reserva deletada com sucesso
 *       400:
 *         description: ID inválido
 *       403:
 *         description: Não autorizado para deletar esta reserva
 *       404:
 *         description: Reserva não encontrada
 */

export default router;