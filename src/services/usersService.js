import { UserResponseDTO } from '../dtos/usersDto.js';
import UserRepository from '../repositories/usersRepository.js';
import bcrypt from 'bcrypt';

class UserService {
    static async create(userData) {
        const { email, username, password } = userData;

        // Regra de Negócio 1: Verificar se o e-mail ou username já estão em uso.
        const existingUserByEmail = await UserRepository.findByEmail(email);
        if (existingUserByEmail) {
            const error = new Error('Este e-mail já está em uso.');
            error.statusCode = 409;
            throw error;
        }

        const existingUserByUsername = await UserRepository.findUsername(username);
        if (existingUserByUsername) {
            const error = new Error('Este nome de usuário já está em uso.');
            error.statusCode = 409;
            throw error;
        }

        // Regra de Negócio 2: Criptografar a senha antes de salvar.
        const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS, 10) || 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const dataToSave = {
            ...userData,
            password: hashedPassword,
            role: userData.role || process.env.DEFAULT_USER_ROLE || 'employee' // Define role padrão
        };

        const newUser = await UserRepository.create(dataToSave);

        // Nunca retornar a senha, mesmo que hasheada!
        //delete newUser.password;
        //return newUser;

        // Usando DTO para formatar a resposta
        return new UserResponseDTO(newUser);
    }

    // métodos de serviço: getAll, getById, update, delete)
    static async getByUsername(username) {
        const user = await UserRepository.findUsername(username);
        if (!user) {
            const error = new Error('Usuário não encontrado.');
            error.statusCode = 404;
            throw error;
        }
        //const { password, ...userWithoutPassword } = user;
        //return userWithoutPassword;

        return new UserResponseDTO(user);
    }

    static async getByEmail(email) {
        const user = await UserRepository.findByEmail(email);
        if (!user) {
            const error = new Error('Usuário não encontrado.');
            error.statusCode = 404;
            throw error;
        }
        //const { password, ...userWithoutPassword } = user;
        //return userWithoutPassword;

        return new UserResponseDTO(user);
    }

    static async getById(id) {
        const user = await UserRepository.findById(id);
        if (!user) {
            const error = new Error('Usuário não encontrado.');
            error.statusCode = 404;
            throw error;
        }
        //const { password, ...userWithoutPassword } = user;
        //return userWithoutPassword;

        return new UserResponseDTO(user);
    }

    static async getAll() {
        const users = await UserRepository.findAll();
        return users.map(user => {
            //const { password, ...userWithoutPassword } = user;
            //return userWithoutPassword;

            return new UserResponseDTO(user);
        });
    }

    static async getByRole(role) {
        const users = await UserRepository.findByRole(role);
        return users.map(user => {
            //const { password, ...userWithoutPassword } = user;
            //return userWithoutPassword;
            
            return new UserResponseDTO(user);
        });
    }

    static async update(id, updatedData) {
        if (updatedData.password) {
            const saltRounds = 10;
            updatedData.password = await bcrypt.hash(updatedData.password, saltRounds);
        }
        const updatedUser = await UserRepository.update(id, updatedData);
        //const { password, ...userWithoutPassword } = updatedUser;
        //return userWithoutPassword;

        return new UserResponseDTO(updatedUser);
    }

    static async delete(id) {
        await UserRepository.delete(id);
    }
}

export default UserService;