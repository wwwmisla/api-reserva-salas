import db from '../config/database.js';
import { v4 as uuidv4 } from 'uuid';

class ReservationRepository {
    static async create(reservationData) {
        const newReservation = {
            id: uuidv4(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            ...reservationData
        };
        db.data.reservations.push(newReservation);
        await db.write();
        return newReservation;
    }

    static async findById(id) {
        return db.data.reservations.find(r => r.id === id);
    }

    static async findAll() {
        return db.data.reservations;
    }

    static async findByUserId(userId) {
        return db.data.reservations.filter(r => r.userId === userId);
    }
    
    /**
     * Fazer: Deve encontrar reservas que conflitam com um determinado período de tempo para uma sala específica.
     * Esta é a consulta mais importante para a lógica de negócio!
     */
    static async findConflicts(roomId, startTime, endTime) {
        const start = new Date(startTime);
        const end = new Date(endTime);

        return db.data.reservations.filter(reservation =>
            reservation.roomId === roomId && // Apenas na sala desejada
            new Date(reservation.startTime) < end && // E a reserva existente começa antes do fim da nova
            new Date(reservation.endTime) > start      // E a reserva existente termina depois do início da nova
        );
    }

    static async delete(id) {
        const initialLength = db.data.reservations.length;
        db.data.reservations = db.data.reservations.filter(r => r.id !== id);
        if (db.data.reservations.length === initialLength) return false;

        await db.write();
        return true;
    }
}

export default ReservationRepository;