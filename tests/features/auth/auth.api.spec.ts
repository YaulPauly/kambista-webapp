import { beforeEach, describe, expect, it, vi } from 'vitest'
import { apiRequest } from '../../../app/features/auth/services/api-client'
import { loginUser, registerUser } from '../../../app/features/auth/services/auth.api'

vi.mock('../../../app/features/auth/services/api-client', () => ({
  apiRequest: vi.fn(),
}))

const apiRequestMock = vi.mocked(apiRequest)

beforeEach(() => {
  apiRequestMock.mockReset()
})

describe('auth api', () => {
  it('sends the registration contract expected by the backend', async () => {
    apiRequestMock.mockResolvedValue({
      usuario: { id: 'user-id', nombre: 'Juan Pérez', email: 'juan@test.com', rol: 'user' },
    })

    await registerUser({
      fullName: ' Juan Pérez ',
      email: ' juan@test.com ',
      password: 'Kambista2026!',
      confirmPassword: 'Kambista2026!',
    })

    expect(apiRequestMock).toHaveBeenCalledWith('/v1/auth/register', {
      method: 'POST',
      body: { nombre: 'Juan Pérez', email: 'juan@test.com', password: 'Kambista2026!' },
    })
  })

  it('maps login tokens and user data into the persisted session contract', async () => {
    apiRequestMock.mockResolvedValue({
      access_token: 'access-token',
      refresh_token: 'refresh-token',
      usuario: { id: 'user-id', nombre: 'Juan Pérez', email: 'juan@test.com', rol: 'user' },
    })

    const session = await loginUser({ email: 'juan@test.com', password: 'Kambista2026!' })

    expect(session).toEqual({
      accessToken: 'access-token',
      refreshToken: 'refresh-token',
      user: { id: 'user-id', name: 'Juan Pérez', email: 'juan@test.com', role: 'user' },
    })
  })
})
