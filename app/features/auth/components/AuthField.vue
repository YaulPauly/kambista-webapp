<script setup lang="ts">
import { computed, ref } from 'vue'
import AppIcon from '~/components/ui/AppIcon.vue'

const props = withDefaults(
  defineProps<{
    field: string
    label: string
    modelValue: string
    placeholder: string
    icon?: 'email' | 'lock'
    error?: string
    autocomplete: string
    inputType?: 'email' | 'password' | 'text'
    surface?: boolean
    toggleable?: boolean
    valid?: boolean
    statusText?: string
  }>(),
  {
    error: '',
    icon: undefined,
    inputType: 'text',
    surface: false,
    toggleable: false,
    valid: false,
    statusText: '',
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  input: []
}>()

const showPassword = ref(false)
const inputType = computed(() =>
  props.toggleable && showPassword.value ? 'text' : props.toggleable ? 'password' : props.inputType,
)

function handleInput(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).value)
  emit('input')
}
</script>

<template>
  <div class="auth-field">
    <label class="auth-label-row" :for="`${field}-input`">
      <span class="auth-label">{{ label }}</span>
      <span v-if="valid" class="auth-valid">
        <AppIcon name="check" :size="14" />
        <span v-if="statusText">{{ statusText }}</span>
      </span>
    </label>
    <div class="auth-input-shell">
      <span v-if="icon" class="auth-input-icon">
        <AppIcon :name="icon" :size="20" />
      </span>
      <input
        :id="`${field}-input`"
        :type="inputType"
        :value="modelValue"
        :autocomplete="autocomplete"
        :placeholder="placeholder"
        :aria-invalid="Boolean(error)"
        :aria-describedby="error ? `${field}-error` : undefined"
        class="auth-input"
        :class="{ 'has-icon': icon, 'has-toggle': toggleable, 'is-surface': surface }"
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
