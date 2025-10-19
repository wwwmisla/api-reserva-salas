import db from '../config/database.js';
import { v4 as uuidv4 } from 'uuid';

// id, nome, capacidade, equipamentos, disponível
class RoomRepository {
    static async create(roomData) {
        const newRoom = {
            id: uuidv4(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            ...roomData
        };
        db.data.rooms.push(newRoom);
        await db.write();
        return newRoom;
    }

    static async findById(id) {
        return db.data.rooms.find(room => room.id === id);
    }

    static async findAll() {
        return db.data.rooms;
    }

    static async update(id, updatedData) {
        const roomIndex = db.data.rooms.findIndex(room => room.id === id);
        if (roomIndex === -1) {
            throw new Error('Sala não encontrada');
        }
        const updatedRoom = {
            ...db.data.rooms[roomIndex],
            ...updatedData,
            updatedAt: new Date().toISOString()
        };
        db.data.rooms[roomIndex] = updatedRoom;
        await db.write();
        return updatedRoom;
    }

    static async delete(id) {
        const roomIndex = db.data.rooms.findIndex(room => room.id === id);
        if (roomIndex === -1) {
            throw new Error('Sala não encontrada');
        }
        db.data.rooms.splice(roomIndex, 1);
        await db.write();
    }
}

export default RoomRepository;