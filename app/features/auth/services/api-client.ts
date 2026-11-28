import { clearStoredSession, getStoredSession, saveSession } from './session.service'
import type { AuthSession, AuthUser, UserRole } from '../types/auth'

export interface ApiErrorPayload {
  message?: string | string[]
  error?: string
  statusCode?: number
}

export class ApiError extends Error {
  readonly status: number
  readonly payload: unknown

  constructor(message: string, status: number, payload?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.payload = payload
  }
}

interface AuthApiResponse {
  access_token?: string
  refresh_token?: string
  usuario?: {
    id: string
    nombre: string
    email: string
    rol: UserRole
  }
}

interface ApiRequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown
  retryOnUnauthorized?: boolean
}

let refreshInFlight: Promise<AuthSession | null> | null = null

function getApiBaseUrl(): string {
  const config = useRuntimeConfig()
  return String(config.public.apiBaseUrl || 'http://localhost:3000').replace(/\/$/, '')
}

function getErrorMessage(payload: unknown, status: number): string {
  if (payload && typeof payload === 'object') {
    const data = payload as ApiErrorPayload
    const message = Array.isArray(data.message) ? data.message.join(' ') : data.message

    if (message) {
      return message
    }

    if (data.error) {
      return data.error
    }
  }

  if (status === 401) return 'Tu sesión ha expirado. Inicia sesión nuevamente.'
  if (status === 403) return 'No tienes permisos para realizar esta acción.'
  if (status === 409) return 'La información enviada ya está registrada.'
  if (status >= 500) return 'El servicio no está disponible. Intenta nuevamente.'

  return 'No se pudo completar la solicitud.'
}

async function parseResponse(response: Response): Promise<unknown> {
  if (response.status === 204) {
    return undefined
  }

  const contentType = response.headers.get('content-type') || ''

  if (!contentType.includes('application/json')) {
    return undefined
  }

  try {
    return await response.json()
  } catch {
    return undefined
  }
}

async function rawApiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
  includeAccessToken = true,
): Promise<T> {
  const headers = new Headers(options.headers)
  headers.set('Accept', 'application/json')

  if (options.body !== undefined) {
    headers.set('Content-Type', 'application/json')
  }

  if (includeAccessToken) {
    const accessToken = getStoredSession()?.accessToken

    if (accessToken) {
      headers.set('Authorization', `Bearer ${accessToken}`)
    }
  }

  const { body, retryOnUnauthorized: _retryOnUnauthorized, ...requestOptions } = options
  let response: Response

  try {
    response = await fetch(`${getApiBaseUrl()}${path}`, {
      ...requestOptions,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError('No se pudo conectar con el backend. Verifica que esté activo.', 0)
  }

  const payload = await parseResponse(response)

  if (!response.ok) {
    throw new ApiError(getErrorMessage(payload, response.status), response.status, payload)
  }

  return payload as T
}

function mapAuthSession(response: AuthApiResponse, previousUser?: AuthUser): AuthSession {
  if (!response.access_token || !response.refresh_token) {
    throw new ApiError('El backend devolvió una sesión incompleta.', 502, response)
  }

  const user = response.usuario
    ? {
        id: response.usuario.id,
        name: response.usuario.nombre,
        email: response.usuario.email,
        role: response.usuario.rol,
      }
    : previousUser

  if (!user) {
    throw new ApiError('El backend no devolvió los datos del usuario.', 502, response)
  }

  return {
    accessToken: response.access_token,
    refreshToken: response.refresh_token,
    user,
  }
}

async function refreshSession(): Promise<AuthSession | null> {
  const currentSession = getStoredSession()

  if (!currentSession?.refreshToken) {
    return null
  }

  if (!refreshInFlight) {
    refreshInFlight = rawApiRequest<AuthApiResponse>(
      '/v1/auth/refresh',
      {
        method: 'POST',
        body: { refresh_token: currentSession.refreshToken },
      },
      false,
    )
      .then((response) => {
        const nextSession = mapAuthSession(response, currentSession.user)
        saveSession(nextSession)
        return nextSession
      })
      .catch(() => {
        clearStoredSession()
        return null
      })
      .finally(() => {
        refreshInFlight = null
      })
  }

  return refreshInFlight
}

export async function ensureAccessToken(): Promise<AuthSession | null> {
  const session = getStoredSession()

  if (!session) {
    return null
  }

  const tokenParts = session.accessToken.split('.')

  if (tokenParts.length !== 3) {
    return session
  }

  const encodedPayload = tokenParts[1]

  if (!encodedPayload) {
    return session
  }

  try {
    const base64Payload = encodedPayload.replace(/-/g, '+').replace(/_/g, '/')
    const paddedPayload = base64Payload.padEnd(Math.ceil(base64Payload.length / 4) * 4, '=')
    const payload = JSON.parse(atob(paddedPayload)) as { exp?: number }
    const expiresAt = payload.exp ? payload.exp * 1000 : 0

    if (!expiresAt || expiresAt > Date.now() + 30_000) {
      return session
    }
  } catch {
    return session
  }

  return refreshSession()
}

export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const retryOnUnauthorized = options.retryOnUnauthorized !== false

  try {
    return await rawApiRequest<T>(path, options)
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401 || !retryOnUnauthorized) {
      throw error
    }

    const refreshedSession = await refreshSession()

    if (!refreshedSession) {
      throw error
    }

    return rawApiRequest<T>(path, { ...options, retryOnUnauthorized: false })
  }
}

export function getApiErrorMessage(error: unknown, fallback: string): string {
  return error instanceof ApiError ? error.message : fallback
}
