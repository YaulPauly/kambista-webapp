import { describe, expect, it } from 'vitest'
import { useLoginForm } from '../../../app/features/auth/composables/useLoginForm'

describe('useLoginForm', () => {
  it('reports required field errors', async () => {
    const { errors, submit } = useLoginForm()

    await submit()

    expect(errors.value.email).toBe('Por favor ingresa un correo electrónico válido')
    expect(errors.value.password).toBe('Por favor ingresa tu contraseña')
  })

  it('submits valid credentials through the mock service', async () => {
    const { form, successMessage, submit } = useLoginForm()

    form.email = 'usuario@kambista.test'
    form.password = 'password'

    await submit()

    expect(successMessage.value).toBe('Sesión iniciada correctamente.')
  })
})
