export interface LoginForm {
  email: string
  password: string
}

export interface LoginResult {
  success: boolean
  message: string
}

export type LoginField = keyof LoginForm
