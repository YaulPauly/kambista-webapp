<script setup lang="ts">
import AppIcon from '~/components/ui/AppIcon.vue'
import AppLogo from '~/components/ui/AppLogo.vue'
</script>

<template>
  <header class="app-header">
    <div class="app-header-inner">
      <NuxtLink class="app-header-brand" to="/exchange" aria-label="Ir al cambio de divisas">
        <AppLogo />
      </NuxtLink>

      <nav class="app-header-nav" aria-label="Navegación principal">
        <NuxtLink class="app-nav-link is-active" to="/exchange">Cambiar divisas</NuxtLink>
        <a class="app-nav-link" href="/history">Historial de operaciones</a>
      </nav>

      <div class="app-header-account">
        <span class="app-account-name">Carlos Mendoza</span>
        <button class="app-logout-button" type="button" aria-label="Cerrar sesión">
          <AppIcon name="logout" :size="18" />
        </button>
      </div>
    </div>
  </header>
</template>
