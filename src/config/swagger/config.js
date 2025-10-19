import swaggerJsdoc from 'swagger-jsdoc';
import { schemas } from './schemas.js';

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API de Reserva de Salas',
            version: '1.0.0',
            description: 'Documentação da API para o sistema de reserva de salas de reunião.',
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Servidor de Desenvolvimento'
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                }
            },
            schemas
        },
        security: [
            {
                bearerAuth: []
            }
        ]
    },
    apis: ['./src/routes/*.js'],
};

export const swaggerSpec = swaggerJsdoc(options);