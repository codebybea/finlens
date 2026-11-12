import { v4 as uuidv4 } from 'uuid'
import bcrypt from 'bcrypt'
import { PostgresCreateUserRepository } from '../repositories/postgres/create-user.js'

export class CreateUserUseCase {
    async execute(createUserParams) {
        // gerar id do usuário
        const userId = uuidv4()

        // criptografar senha
        const hashedPassword = await bcrypt.hash(createUserParams.password, 10)

        // inserir usuário no banco de dados
        const user = {
            ...createUserParams,
            id: userId,
            password: hashedPassword,
        }

        // chamar o repositório
        const postgresCreateUserRepository = new PostgresCreateUserRepository()

        const createrUser = await postgresCreateUserRepository.execute(user)

        return createrUser
    }
}
