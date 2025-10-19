import { RoomResponseDTO } from '../dtos/roomsDto.js';
import RoomRepository from '../repositories/roomsRepository.js';

class RoomsService {
    static async create(roomData) {
        const newRoom = await RoomRepository.create(roomData);
        return new RoomResponseDTO(newRoom);
    }

    static async getById(id) {
        const room = await RoomRepository.findById(id);
        if (!room) {
            const error = new Error('Sala não encontrada.');
            error.statusCode = 404;
            throw error;
        }
        return new RoomResponseDTO(room);
    }

    static async getAll() {
        const rooms = await RoomRepository.findAll();
        return rooms.map(room => new RoomResponseDTO(room));
    }

    static async update(id, updatedData) {
        const updatedRoom = await RoomRepository.update(id, updatedData);
        return new RoomResponseDTO(updatedRoom);
    }

    static async delete(id) {
        await RoomRepository.delete(id);
    }
}

export default RoomsService;