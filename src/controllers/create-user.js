import { CreateUserUseCase } from '../use-cases/create-user.js'
import { badRequest, created, serverError } from './helpers.js'
import validator from 'validator'

export class CreateUserController {
    async execute(httpRequest) {
        try {
            const params = httpRequest.body
            //  validar a requisição (campos obrigatorios, tamnho de senha e e-mail)
            const requiredFields = [
                'first_name',
                'last_name',
                'email',
                'password',
            ]

            for (const field of requiredFields) {
                if (
                    typeof params[field] !== 'string' ||
                    params[field].trim().length === 0
                ) {
                    return badRequest(`Missing param: ${field}`)
                }
            }

            const passwordIsValid = params.password.length < 6

            if (passwordIsValid) {
                return badRequest('Password must be at least 6 characters long')
            }

            const isValidEmail = validator.isEmail(params.email)

            if (!isValidEmail) {
                return badRequest('Invalid email')
            }

            // chamar o use case
            const createUserUseCase = new CreateUserUseCase()

            const createdUser = await createUserUseCase.execute(params)

            // retornar a resposta para o usuário (status code)
            return created(createdUser)
        } catch (error) {
            console.error(error)
            return serverError()
        }
    }
}
