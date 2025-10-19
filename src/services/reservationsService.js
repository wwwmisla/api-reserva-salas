import { ReservationResponseDTO } from '../dtos/reservationsDto.js';
import ReservationRepository from '../repositories/reservationsRepository.js';
import RoomRepository from '../repositories/roomsRepository.js';
import UserRepository from '../repositories/usersRepository.js';

class ReservationsService {
    static async create(reservationData, userId) {
        const { roomId, startTime, endTime } = reservationData;

        // Regra de Negócio 1: Verificar se a sala existe.
        const roomExists = await RoomRepository.findById(roomId);
        if (!roomExists) {
            const error = new Error('A sala solicitada para reserva não existe.');
            error.statusCode = 404;
            throw error;
        }

        // Regra de Negócio 2: Verificar se há conflitos de horário.
        const conflictingReservations = await ReservationRepository.findConflicts(roomId, startTime, endTime);
        if (conflictingReservations.length > 0) {
            const error = new Error('Este horário já está reservado para a sala selecionada.');
            error.statusCode = 409;
            throw error;
        }

        const dataToSave = { ...reservationData, userId };
        const newReservation = await ReservationRepository.create(dataToSave);

        // Resposta formatada pelo DTO.
        const user = await UserRepository.findById(newReservation.userId);
        const room = await RoomRepository.findById(newReservation.roomId);
        const enrichedReservation = {
            ...newReservation,
            user,
            room
        };

        // Deve retornar a nova reserva formatada pelo DTO.
        return new ReservationResponseDTO(enrichedReservation);
    }

    /**
     * Deleta uma reserva do sistema
     * 
     * LEMBRAR:
     * o ideal seria não deletar as reservas,
     * mas sim implementar um sistema de status (pendente, aprovada, cancelada, etc).
     * Isso permitiria manter um histórico completo e fazer análises futuras.
     * 
     * A implementação atual com DELETE foi mantida para atender ao requisito
     * específico de ter um CRUD completo (Create, Read, Update, Delete).
     */
    static async delete(reservationId, user) {
        const reservation = await ReservationRepository.findById(reservationId);
        if (!reservation) {
            const error = new Error('Reserva não encontrada.');
            error.statusCode = 404;
            throw error;
        }

        // Regra de Negócio 3: Um usuário só pode deletar sua própria reserva (a menos que seja admin!).
        if (reservation.userId !== user.id && user.role !== 'admin') {
            const error = new Error('Você não tem permissão para cancelar esta reserva.');
            error.statusCode = 403;
            throw error;
        }

        await ReservationRepository.delete(reservationId);
    }

    // --- MÉTODOS DE LEITURA ---
    static async getById(reservationId) {
        const reservation = await ReservationRepository.findById(reservationId);
        if (!reservation) {
            const error = new Error('Reserva não encontrada.');
            error.statusCode = 404;
            throw error;
        }

        // Busca dados de outros repositórios para enriquecer a resposta.
        const user = await UserRepository.findById(reservation.userId);
        const room = await RoomRepository.findById(reservation.roomId);
        // Cria um objeto combinado para passar ao DTO.
        const enrichedReservation = {
            ...reservation,
            user,
            room
        };

        return new ReservationResponseDTO(enrichedReservation);
    }

    static async getAll() {
        const reservations = await ReservationRepository.findAll();
        // return reservations.map(r => new ReservationResponseDTO(r));
        const enrichedReservations = await Promise.all(
            reservations.map(async (reservation) => {
                const user = await UserRepository.findById(reservation.userId);
                const room = await RoomRepository.findById(reservation.roomId);
                return {
                    ...reservation,
                    user,
                    room
                };
            })
        );
        return enrichedReservations.map(r => new ReservationResponseDTO(r));    
    }

    static async getByUserId(userId) {
        const reservations = await ReservationRepository.findByUserId(userId);
        // return reservations.map(r => new ReservationResponseDTO(r));

        const enrichedReservations = await Promise.all(
            reservations.map(async (reservation) => {
                // Não precisa buscar o usuário, pois já temos o userId que foi passado.
                const user = await UserRepository.findById(userId);
                const room = await RoomRepository.findById(reservation.roomId);
                return {
                    ...reservation,
                    user,
                    room
                };
            })
        );
        return enrichedReservations.map(r => new ReservationResponseDTO(r));
    }
}

export default ReservationsService;