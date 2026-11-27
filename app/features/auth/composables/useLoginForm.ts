import { computed, reactive, ref } from 'vue'
import { loginMock } from '../data/auth.mock'
import type { LoginField, LoginForm } from '../types/auth'

type LoginErrors = Partial<Record<LoginField, string>>

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function useLoginForm() {
  const form = reactive<LoginForm>({
    email: '',
    password: '',
  })
  const errors = ref<LoginErrors>({})
  const isLoading = ref(false)
  const successMessage = ref('')

  const hasErrors = computed(() => Object.keys(errors.value).length > 0)

  function clearFieldError(field: LoginField) {
    const nextErrors = { ...errors.value }

    if (field === 'email') delete nextErrors.email
    if (field === 'password') delete nextErrors.password

    errors.value = nextErrors
    successMessage.value = ''
  }

  function validate() {
    errors.value = {}

    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      errors.value.email = 'Por favor ingresa un correo electrónico válido'
    }

    if (!form.password) {
      errors.value.password = 'Por favor ingresa tu contraseña'
    }

    return !hasErrors.value
  }

  async function submit() {
    successMessage.value = ''

    if (!validate()) return

    isLoading.value = true

    try {
      const result = await loginMock({
        email: form.email.trim(),
        password: form.password,
      })

      if (result.success) {
        successMessage.value = result.message
      }
    } finally {
      isLoading.value = false
    }
  }

  return {
    form,
    errors,
    hasErrors,
    isLoading,
    successMessage,
    clearFieldError,
    submit,
  }
}
