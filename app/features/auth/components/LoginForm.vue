<script setup lang="ts">
import AppIcon from '~/components/ui/AppIcon.vue'
import AuthField from './AuthField.vue'
import { useLoginForm } from '../composables/useLoginForm'

const { apiError, form, errors, isLoading, successMessage, clearFieldError, submit } =
  useLoginForm()
</script>

<template>
  <form class="auth-form" novalidate @submit.prevent="submit">
    <AuthField
      field="email"
      label="Correo electrónico"
      :model-value="form.email"
      placeholder="nombre@ejemplo.com"
      icon="email"
      input-type="email"
      autocomplete="email"
      :error="errors.email"
      @update:model-value="form.email = $event"
      @input="clearFieldError('email')"
    />

    <AuthField
      field="password"
      label="Contraseña"
      :model-value="form.password"
      placeholder="••••••••••••"
      icon="lock"
      input-type="password"
      autocomplete="current-password"
      toggleable
      :error="errors.password"
      @update:model-value="form.password = $event"
      @input="clearFieldError('password')"
    />

    <button class="auth-submit" type="submit" :disabled="isLoading">
      <AppIcon v-if="isLoading" name="spinner" :size="20" />
      <span>{{ isLoading ? 'Iniciando sesión...' : 'Iniciar sesión' }}</span>
    </button>

    <p v-if="successMessage" class="auth-feedback" role="status">{{ successMessage }}</p>
    <p v-if="apiError" class="auth-error auth-form-error" role="alert">{{ apiError }}</p>
  </form>
</template>
