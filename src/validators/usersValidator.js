import { body, param } from 'express-validator';

export const createUserValidator = [
    body('username')
        .notEmpty().withMessage('O nome de usuário é obrigatório.')
        .isLength({ min: 3 }).withMessage('O nome de usuário deve ter no mínimo 3 caracteres.'),
    body('email').isEmail().withMessage('Forneça um e-mail válido.'),
    body('password').isLength({ min: 6 }).withMessage('A senha deve ter no mínimo 6 caracteres.')
];

export const updateUserValidator = [
    body('username').optional().isLength({ min: 3 }).withMessage('O nome de usuário deve ter no mínimo 3 caracteres.'),
    body('email').optional().isEmail().withMessage('Forneça um e-mail válido.'),
    body('password').optional().isLength({ min: 6 }).withMessage('A senha deve ter no mínimo 6 caracteres.')
];

export const loginValidator = [
    body('email').isEmail().withMessage('Forneça um e-mail válido.'),
    body('password').notEmpty().withMessage('A senha é obrigatória.')
];

export const userIdValidator = [
    param('id').isUUID().withMessage('O ID do usuário deve ser um UUID válido.')
];