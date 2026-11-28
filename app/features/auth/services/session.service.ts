import type { AuthSession } from '../types/auth'

const SESSION_STORAGE_KEY = 'kambista.auth.session'

export function getStoredSession(): AuthSession | null {
  if (!import.meta.client) {
    return null
  }

  try {
    const serializedSession = window.localStorage.getItem(SESSION_STORAGE_KEY)

    if (!serializedSession) {
      return null
    }

    const session = JSON.parse(serializedSession) as AuthSession

    if (!session.accessToken || !session.refreshToken || !session.user?.id) {
      return null
    }

    return session
  } catch {
    return null
  }
}

export function saveSession(session: AuthSession): void {
  if (!import.meta.client) {
    return
  }

  window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session))
}

export function clearStoredSession(): void {
  if (!import.meta.client) {
    return
  }

  window.localStorage.removeItem(SESSION_STORAGE_KEY)
}
