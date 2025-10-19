import ReservationsService from '../services/reservationsService.js';

class ReservationsController {
    static async create(req, res, next) {
        try {
            const userId = req.user.id; // ID vem do token, populado pelo authMiddleware
            const newReservation = await ReservationsService.create(req.body, userId);
            res.status(201).json(newReservation);
        } catch (error) { next(error); }
    }

    static async delete(req, res, next) {
        try {
            const reservationId = req.params.id;
            const user = req.user; // Objeto user completo vem do token
            await ReservationsService.delete(reservationId, user);
            res.status(204).send();
        } catch (error) { next(error); }
    }

    static async getById(req, res, next) {
        try {
            const reservation = await ReservationsService.getById(req.params.id);
            res.status(200).json(reservation);
        } catch (error) { next(error); }
    }

    // Método para o admin ver todas as reservas
    static async getAll(req, res, next) {
        try {
            const reservations = await ReservationsService.getAll();
            res.status(200).json(reservations);
        } catch (error) { next(error); }
    }

    // Método para o usuário logado ver suas próprias reservas
    static async getMyReservations(req, res, next) {
        try {
            const userId = req.user.id;
            const reservations = await ReservationsService.getByUserId(userId);
            res.status(200).json(reservations);
        } catch (error) { next(error); }
    }
}

export default ReservationsController;