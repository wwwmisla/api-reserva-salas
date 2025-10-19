import UserService from '../services/usersService.js';

class UserController {
    static async create(req, res, next) {
        try {
            const newUser = await UserService.create(req.body);
            res.status(201).json(newUser);
        } catch (error) {
            next(error);
        }
    }

    // métodos de controlador
    static async getByUsername(req, res, next) {
        try {
            const user = await UserService.getByUsername(req.params.username);
            res.status(200).json(user);
        } catch (error) {
            next(error);
        }
    }

    static async getByEmail(req, res, next) {
        try {
            const user = await UserService.getByEmail(req.params.email);
            res.status(200).json(user);
        } catch (error) {
            next(error);
        }
    }

    static async getById(req, res, next) {
        try {
            const user = await UserService.getById(req.params.id);
            res.status(200).json(user);
        } catch (error) {
            next(error);
        }
    }

    static async getAll(req, res, next) {
        try {
            const users = await UserService.getAll();
            res.status(200).json(users);
        } catch (error) {
            next(error);
        }
    }

    static async getByRole(req, res, next) {
        try {
            const users = await UserService.getByRole(req.params.role);
            res.status(200).json(users);
        } catch (error) {
            next(error);
        }
    }

    static async update(req, res, next) {
        try {
            const updatedUser = await UserService.update(req.params.id, req.body);
            res.status(200).json(updatedUser);
        } catch (error) {
            next(error);
        }
    }

    static async delete(req, res, next) {
        try {
            await UserService.delete(req.params.id);
            res.status(204).send();
        } catch (error) {
            next(error);
        }
    }
}

export default UserController;