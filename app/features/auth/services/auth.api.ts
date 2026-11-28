import { apiRequest } from './api-client'
import { saveSession } from './session.service'
import type { AuthSession, AuthUser, LoginForm, RegisterForm, UserRole } from '../types/auth'

interface RegisterApiResponse {
  usuario: {
    id: string
    nombre: string
    email: string
    rol: UserRole
  }
}

interface LoginApiResponse {
  access_token: string
  refresh_token: string
  usuario: {
    id: string
    nombre: string
    email: string
    rol: UserRole
  }
}

function mapUser(user: LoginApiResponse['usuario']): AuthUser {
  return {
    id: user.id,
    name: user.nombre,
    email: user.email,
    role: user.rol,
  }
}

export async function registerUser(form: RegisterForm): Promise<RegisterApiResponse> {
  return apiRequest<RegisterApiResponse>('/v1/auth/register', {
    method: 'POST',
    body: {
      nombre: form.fullName.trim(),
      email: form.email.trim(),
      password: form.password,
    },
  })
}

export async function loginUser(form: LoginForm): Promise<AuthSession> {
  const response = await apiRequest<LoginApiResponse>('/v1/auth/login', {
    method: 'POST',
    body: {
      email: form.email.trim(),
      password: form.password,
    },
  })

  const session: AuthSession = {
    accessToken: response.access_token,
    refreshToken: response.refresh_token,
    user: mapUser(response.usuario),
  }

  saveSession(session)
  return session
}
