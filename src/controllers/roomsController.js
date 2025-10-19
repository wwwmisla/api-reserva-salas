import RoomService from '../services/roomsService.js';

class RoomsController {
    static async create(req, res, next) {
        try {
            const newRoom = await RoomService.create(req.body);
            res.status(201).json(newRoom);
        } catch (error) {
            next(error);
        }
    }

    static async getById(req, res, next) {
        try {
            const room = await RoomService.getById(req.params.id);
            res.status(200).json(room);
        } catch (error) {
            next(error);
        }
    }

    static async getAll(req, res, next) {
        try {
            const rooms = await RoomService.getAll();
            res.status(200).json(rooms);
        } catch (error) {
            next(error);
        }
    }

    static async update(req, res, next) {
        try {
            const updatedRoom = await RoomService.update(req.params.id, req.body);
            res.status(200).json(updatedRoom);
        } catch (error) {
            next(error);
        }
    }

    static async delete(req, res, next) {
        try {
            await RoomService.delete(req.params.id);
            res.status(204).send();
        } catch (error) {
            next(error);
        }
    }
}

export default RoomsController;