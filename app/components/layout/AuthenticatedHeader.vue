<script setup lang="ts">
import AppIcon from '~/components/ui/AppIcon.vue'
import AppLogo from '~/components/ui/AppLogo.vue'
import { clearStoredSession, getStoredSession } from '~/features/auth/services/session.service'

const session = getStoredSession()

async function handleLogout(): Promise<void> {
  clearStoredSession()
  await navigateTo('/login')
}

withDefaults(
  defineProps<{
    active?: 'exchange' | 'history'
  }>(),
  {
    active: 'exchange',
  },
)
</script>

<template>
  <header class="app-header">
    <div class="app-header-inner">
      <NuxtLink class="app-header-brand" to="/exchange" aria-label="Ir al cambio de divisas">
        <AppLogo />
      </NuxtLink>

      <nav class="app-header-nav" aria-label="Navegación principal">
        <NuxtLink
          class="app-nav-link"
          :class="{ 'is-active': active === 'exchange' }"
          to="/exchange"
        >
          Cambiar divisas
        </NuxtLink>
        <NuxtLink class="app-nav-link" :class="{ 'is-active': active === 'history' }" to="/history">
          Historial de operaciones
        </NuxtLink>
      </nav>

      <div class="app-header-account">
        <span class="app-account-name">{{ session?.user.name || 'Usuario' }}</span>
        <button
          class="app-logout-button"
          type="button"
          aria-label="Cerrar sesión"
          @click="handleLogout"
        >
          <AppIcon name="logout" :size="18" />
        </button>
      </div>
    </div>
  </header>
</template>
