import { body, param } from 'express-validator';

export const roomIdValidator = [
    param('id').isUUID().withMessage('O ID da sala deve ser um UUID válido.')
];

export const createRoomValidator = [
    body('name')
        .notEmpty().withMessage('Nome da sala é obrigatório.')
        .isLength({ min: 3 }).withMessage('Nome deve ter no mínimo 3 caracteres.'),
    body('capacity')
        .notEmpty().withMessage('Capacidade é obrigatória.')
        .isInt({ min: 1 }).withMessage('Capacidade deve ser um número inteiro positivo.'),
    body('equipment')
        .optional()
        .isArray().withMessage('Equipamentos deve ser um array (lista).'),
    body('available')
        .optional()
        .isBoolean().withMessage('Disponível deve ser verdadeiro ou falso.')
];

export const updateRoomValidator = [
    body('name')
        .optional()
        .isLength({ min: 3 }).withMessage('Nome deve ter no mínimo 3 caracteres.'),
    body('capacity')
        .optional()
        .isInt({ min: 1 }).withMessage('Capacidade deve ser um número inteiro positivo.'),
    body('equipment')
        .optional()
        .isArray().withMessage('Equipamentos deve ser um array.'),
    body('available')
        .optional()
        .isBoolean().withMessage('Disponível deve ser verdadeiro ou falso.')
];