import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';
// import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import { fileURLToPath } from 'url';

// 1.1. Configurar o diretório atual para resolver o caminho do arquivo JSON.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 1.2. Caminho completo para o arquivo db.json
const dbFilePath = process.env.DB_FILE_PATH ? path.resolve(process.env.DB_FILE_PATH) : path.join(__dirname, 'db.json');

// 1. Definir a estrutura de dados padrão para o banco.
const defaultData = {
    users: [
        {
            id: "f47ac10b-58cc-4372-a567-0e02b2c3d479", // UUID único para cada usuário -> uuidv4()
            username: 'admin', // Nome de usuário 
            email: process.env.DEFAULT_ADMIN_EMAIL || 'admin@admin.com', // Email
            // Colar o hash gerado aqui pelo script generate-hash.js
            password: '$2b$10$Dgi7/egmn8FmK.8LcssDluQrp1ttWmfjjyr7sz5rqPLmFZMRxgNna', // Exemplo de hash para 'admin123'
            role: 'admin', // Pode ser 'admin' ou 'user'
            createdAt: new Date().toISOString(), // Data de criação
            updatedAt: new Date().toISOString() // Data de atualização
        }
    ],
    rooms: [], // Inicialmente vazio, mas deve ter uuid, nome, capacidade, equipamentos, createdAt, updatedAt
    reservations: [] // Inicialmente vazio, mas deve ter uuid, userId, roomId, startTime, endTime, createdAt, updatedAt         
};

// 2. Configurar o adaptador para usar um arquivo JSON.
const adapter = new JSONFile(dbFilePath);

// 3. Criar a instância do LowDB com o adaptador.
const db = new Low(adapter, defaultData);

// 4.1. Ler os dados do arquivo db.json para a memória. 
await db.read();

// 4.2. Garantir que os dados padrão sejam escritos se o arquivo estiver vazio.
db.data ||= defaultData;
await db.write();

// 5. Exportar a instância do banco de dados para uso em outras partes da aplicação.
export default db;