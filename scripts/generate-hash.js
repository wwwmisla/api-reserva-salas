import bcrypt from 'bcrypt';

async function hashPassword() {
    const password = 'admin123'; // Senha do nosso usuário admin
    const saltRounds = 10; // Fator de custo para o hash

    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Fazer o output do hash no console
    console.log('--- Hash para o usuário Admin ---');
    console.log(`Senha Original: ${password}`);
    console.log(`Hash Gerado: ${hashedPassword}`);
    console.log('------------------------------------');
    console.log('Copie o hash gerado e cole no arquivo src/config/database.js');
}

hashPassword();