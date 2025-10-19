export const schemas = {
    Room: {
        type: 'object',
        properties: {
            id: { type: 'string', format: 'uuid' },
            name: { type: 'string' },
            capacity: { type: 'integer' },
            equipment: { type: 'array', items: { type: 'string' } },
            available: { type: 'boolean' }
        }
    },
    CreateRoomRequest: {
        type: 'object',
        required: ['name', 'capacity'],
        properties: {
            name: { type: 'string' },
            capacity: { type: 'integer' },
            equipment: { type: 'array', items: { type: 'string' } },
            available: { type: 'boolean' }
        }
    },
    UpdateRoomRequest: {
        type: 'object',
        properties: {
            name: { type: 'string' },
            capacity: { type: 'integer' },
            equipment: { type: 'array', items: { type: 'string' } },
            available: { type: 'boolean' }
        }
    },
    User: {
        type: 'object',
        properties: {
            id: { type: 'string', format: 'uuid' },
            username: { type: 'string' },
            email: { type: 'string', format: 'email' },
            role: { type: 'string' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
        }
    },
    CreateUserRequest: {
        type: 'object',
        required: ['username', 'email', 'password'],
        properties: {
            username: { type: 'string' },
            email: { type: 'string', format: 'email' },
            password: { type: 'string' }
        }
    },
    UpdateUserRequest: {
        type: 'object',
        properties: {
            username: { type: 'string' },
            email: { type: 'string', format: 'email' },
            password: { type: 'string' }
        }
    },
    LoginRequest: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
            email: { type: 'string', format: 'email' },
            password: { type: 'string' }
        }
    },
    TokenResponse: {
        type: 'object',
        properties: {
            token: { type: 'string' }
        }
    },
    Reservation: {
        type: 'object',
        properties: {
            id: { type: 'string', format: 'uuid' },
            title: { type: 'string' },
            roomId: { type: 'string', format: 'uuid' },
            userId: { type: 'string', format: 'uuid' },
            startTime: { type: 'string', format: 'date-time' },
            endTime: { type: 'string', format: 'date-time' },
            user: { type: 'object', properties: { id: { type: 'string', format: 'uuid' }, username: { type: 'string' } } },
            room: { type: 'object', properties: { id: { type: 'string', format: 'uuid' }, name: { type: 'string' } } }
        }
    },
    CreateReservationRequest: {
        type: 'object',
        required: ['roomId', 'title', 'startTime', 'endTime'],
        properties: {
            roomId: { type: 'string', format: 'uuid' },
            title: { type: 'string' },
            startTime: { type: 'string', format: 'date-time' },
            endTime: { type: 'string', format: 'date-time' }
        }
    }
};