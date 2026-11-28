import { describe, expect, it, vi } from 'vitest'
import { useRegisterForm } from '../../../app/features/auth/composables/useRegisterForm'
import { loginUser } from '../../../app/features/auth/services/auth.api'

vi.mock('../../../app/features/auth/services/auth.api', () => ({
  loginUser: vi.fn(async () => ({
    accessToken: 'access-token',
    refreshToken: 'refresh-token',
    user: { id: 'user-id', name: 'Juan Pérez Ramos', email: 'juan@kambista.test', role: 'user' },
  })),
  registerUser: vi.fn(async () => ({
    usuario: {
      id: 'user-id',
      nombre: 'Juan Pérez Ramos',
      email: 'juan@kambista.test',
      rol: 'user',
    },
  })),
}))

describe('useRegisterForm', () => {
  it('validates the registration fields', async () => {
    const { errors, submit } = useRegisterForm()

    await submit()

    expect(errors.value.fullName).toBe('Ingresa tu nombre y apellido')
    expect(errors.value.email).toBe('Ingresa un correo electrónico válido')
    expect(errors.value.password).toBe(
      'La contraseña debe tener al menos 8 caracteres y letras y números',
    )
    expect(errors.value.confirmPassword).toBe('Las contraseñas no coinciden')
  })

  it('calculates password strength and accepts a valid registration', async () => {
    const { form, passwordStrength, successMessage, submit } = useRegisterForm()

    form.password = 'Kambista2026!'
    expect(passwordStrength.value.score).toBe(3)

    form.fullName = 'Juan Pérez Ramos'
    form.email = 'juan@kambista.test'
    form.confirmPassword = form.password

    await submit()

    expect(loginUser).toHaveBeenCalledWith({
      email: 'juan@kambista.test',
      password: 'Kambista2026!',
    })
    expect(successMessage.value).toBe('Cuenta creada e iniciando sesión...')
  })
})
