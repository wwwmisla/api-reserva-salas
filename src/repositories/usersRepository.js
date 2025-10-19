import db from '../config/database.js';
import { v4 as uuidv4 } from 'uuid';

class UserRepository {
    static async create(userData) { // serve para criar um novo usuário
        const newUser = {
            id: uuidv4(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            ...userData
        };
        db.data.users.push(newUser);
        await db.write();
        return newUser;
    }

    // métodos para buscar usuários por diferentes critérios
    static async findUsername(username) {
        return db.data.users.find(user => user.username === username);
    }

    static async findByEmail(email) {
        return db.data.users.find(user => user.email === email);
    }

    static async findById(id) {
        return db.data.users.find(user => user.id === id);
    }

    static async findAll() {
        return db.data.users;
    }

    static async findByRole(role) {
        return db.data.users.filter(user => user.role === role);
    }

    // método para atualizar um usuário existente
    static async update(id, updatedData) {
        const userIndex = db.data.users.findIndex(user => user.id === id);
        if (userIndex === -1) {
            throw new Error('Usuário não encontrado');
        }
        const updatedUser = {
            ...db.data.users[userIndex],
            ...updatedData,
            updatedAt: new Date().toISOString()
        };
        db.data.users[userIndex] = updatedUser;
        await db.write();
        return updatedUser;
    }

    // método para deletar um usuário
    static async delete(id) {
        const userIndex = db.data.users.findIndex(user => user.id === id);
        if (userIndex === -1) {
            throw new Error('Usuário não encontrado');
        }
        db.data.users.splice(userIndex, 1);
        await db.write();
    }
}

export default UserRepository;