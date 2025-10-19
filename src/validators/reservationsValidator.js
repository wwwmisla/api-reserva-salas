import { body, param } from 'express-validator';

/**
 * Validador para a criação de uma nova reserva.
 */
export const createReservationValidator = [
    body('roomId').isUUID().withMessage('O ID da sala é inválido.'),
    body('title').notEmpty().withMessage('O título/motivo da reserva é obrigatório.'),
    body('startTime').isISO8601().toDate().withMessage('A data de início deve estar no formato de data válido (ISO8601).'),
    body('endTime').isISO8601().toDate().withMessage('A data de fim deve estar no formato de data válido (ISO8601).')
        .custom((endTime, { req }) => {
            // Regra de negócio na validação: a data de fim não pode ser anterior à de início.
            if (new Date(endTime) <= new Date(req.body.startTime)) {
                throw new Error('A data de fim deve ser posterior à data de início.');
            }
            return true;
        })
];

/**
 * Validador para o parâmetro de ID de uma reserva na URL.
 */
export const reservationIdValidator = [
    param('id').isUUID().withMessage('O ID da reserva deve ser um UUID válido.')
];