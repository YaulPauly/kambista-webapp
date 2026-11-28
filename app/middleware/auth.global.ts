import { ensureAccessToken } from '~/features/auth/services/api-client'
import { getStoredSession } from '~/features/auth/services/session.service'

const publicRoutes = new Set(['/login', '/register'])

export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) {
    return
  }

  const session = await ensureAccessToken()
  const isPublicRoute = publicRoutes.has(to.path)

  if (isPublicRoute && session) {
    return navigateTo('/exchange')
  }

  if (!isPublicRoute && !session && !getStoredSession()) {
    return navigateTo('/login')
  }
})
