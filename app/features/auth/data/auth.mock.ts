import type { LoginForm, LoginResult } from '../types/auth'

export async function loginMock(_form: LoginForm): Promise<LoginResult> {
  await new Promise((resolve) => setTimeout(resolve, 450))

  return {
    success: true,
    message: 'Sesión iniciada correctamente.',
  }
}
