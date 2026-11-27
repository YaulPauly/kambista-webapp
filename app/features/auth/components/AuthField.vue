<script setup lang="ts">
import { computed, ref } from 'vue'
import AppIcon from '~/components/ui/AppIcon.vue'
import type { LoginField } from '../types/auth'

const props = withDefaults(
  defineProps<{
    field: LoginField
    label: string
    modelValue: string
    placeholder: string
    icon: 'email' | 'lock'
    error?: string
    autocomplete: string
    toggleable?: boolean
  }>(),
  {
    error: '',
    toggleable: false,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  input: []
}>()

const showPassword = ref(false)
const inputType = computed(() => (props.toggleable && showPassword.value ? 'text' : 'password'))

function handleInput(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).value)
  emit('input')
}
</script>

<template>
  <div class="auth-field">
    <label class="auth-label" :for="`${field}-input`">{{ label }}</label>
    <div class="auth-input-shell">
      <span class="auth-input-icon">
        <AppIcon :name="icon" :size="20" />
      </span>
      <input
        :id="`${field}-input`"
        :type="toggleable ? inputType : 'email'"
        :value="modelValue"
        :autocomplete="autocomplete"
        :placeholder="placeholder"
        :aria-invalid="Boolean(error)"
        :aria-describedby="error ? `${field}-error` : undefined"
        class="auth-input"
        :class="{ 'has-toggle': toggleable }"
        @input="handleInput"
      />
      <button
        v-if="toggleable"
        type="button"
        class="auth-toggle-password"
        :aria-label="showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'"
        @click="showPassword = !showPassword"
      >
        <AppIcon :name="showPassword ? 'eye-off' : 'eye'" :size="20" />
      </button>
    </div>
    <p v-if="error" :id="`${field}-error`" class="auth-error" role="alert">
      <AppIcon name="error" :size="14" />
      <span>{{ error }}</span>
    </p>
  </div>
</template>
