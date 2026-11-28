<script setup lang="ts">
import AppIcon from '~/components/ui/AppIcon.vue'
import AuthField from './AuthField.vue'
import PasswordStrengthMeter from './PasswordStrengthMeter.vue'
import { useRegisterForm } from '../composables/useRegisterForm'

const {
  form,
  errors,
  apiError,
  isLoading,
  successMessage,
  passwordStrength,
  isNameValid,
  isEmailValid,
  isConfirmPasswordValid,
  clearFieldError,
  submit,
} = useRegisterForm()
</script>

<template>
  <form class="auth-form registration-form" novalidate @submit.prevent="submit">
    <AuthField
      field="fullName"
      label="Nombre completo"
      :model-value="form.fullName"
      placeholder="Ej. Juan Pérez Ramos"
      autocomplete="name"
      input-type="text"
      surface
      :valid="isNameValid"
      :error="errors.fullName"
      @update:model-value="form.fullName = $event"
      @input="clearFieldError('fullName')"
    />

    <AuthField
      field="email"
      label="Correo electrónico"
      :model-value="form.email"
      placeholder="juan.perez@empresa.com"
      autocomplete="email"
      input-type="email"
      surface
      :valid="isEmailValid"
      :error="errors.email"
      @update:model-value="form.email = $event"
      @input="clearFieldError('email')"
    />

    <div>
      <AuthField
        field="password"
        label="Contraseña"
        :model-value="form.password"
        placeholder="Crea una contraseña segura"
        autocomplete="new-password"
        toggleable
        surface
        :error="errors.password"
        @update:model-value="form.password = $event"
        @input="clearFieldError('password')"
      />
      <PasswordStrengthMeter :strength="passwordStrength" />
    </div>

    <AuthField
      field="confirmPassword"
      label="Confirmación de contraseña"
      :model-value="form.confirmPassword"
      placeholder="Repite tu contraseña"
      autocomplete="new-password"
      toggleable
      surface
      :valid="isConfirmPasswordValid"
      status-text="Coinciden"
      :error="errors.confirmPassword"
      @update:model-value="form.confirmPassword = $event"
      @input="clearFieldError('confirmPassword')"
    />

    <p class="registration-legal">
      Al registrarte, aceptas nuestros
      <a href="#terminos">Términos de servicio</a> y
      <a href="#privacidad">Políticas de privacidad</a>.
    </p>

    <button class="auth-submit" type="submit" :disabled="isLoading">
      <AppIcon v-if="isLoading" name="spinner" :size="20" />
      <span>{{ isLoading ? 'Creando cuenta...' : 'Crear cuenta' }}</span>
    </button>

    <p v-if="successMessage" class="auth-feedback" role="status">{{ successMessage }}</p>
    <p v-if="apiError" class="auth-error auth-form-error" role="alert">{{ apiError }}</p>
  </form>
</template>
