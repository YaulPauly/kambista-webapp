export interface LoginForm {
  email: string
  password: string
}

export interface LoginResult {
  success: boolean
  message: string
}

export type UserRole = 'user' | 'admin'

export interface AuthUser {
  id: string
  name: string
  email: string
  role: UserRole
}

export interface AuthSession {
  accessToken: string
  refreshToken: string
  user: AuthUser
}

export type LoginField = keyof LoginForm

export interface RegisterForm {
  fullName: string
  email: string
  password: string
  confirmPassword: string
}

export type RegisterField = keyof RegisterForm

export interface PasswordStrength {
  score: 0 | 1 | 2 | 3
  label: string
  detail: string
}
