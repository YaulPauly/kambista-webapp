import { describe, expect, it } from 'vitest'
import { useRegisterForm } from '../../../app/features/auth/composables/useRegisterForm'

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

    expect(successMessage.value).toBe('Cuenta creada con éxito. Puedes iniciar sesión.')
  })
})
