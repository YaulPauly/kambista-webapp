import type { RegisterForm, LoginResult } from '../types/auth'

export async function registerMock(_form: RegisterForm): Promise<LoginResult> {
  await new Promise((resolve) => setTimeout(resolve, 550))

  return {
    success: true,
    message: 'Cuenta creada con éxito. Puedes iniciar sesión.',
  }
}
