import { computed, reactive, ref } from 'vue'
import { getApiErrorMessage } from '../services/api-client'
import { loginUser } from '../services/auth.api'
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
  const apiError = ref('')

  const hasErrors = computed(() => Object.keys(errors.value).length > 0)

  function clearFieldError(field: LoginField) {
    const nextErrors = { ...errors.value }

    if (field === 'email') delete nextErrors.email
    if (field === 'password') delete nextErrors.password

    errors.value = nextErrors
    successMessage.value = ''
    apiError.value = ''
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
    apiError.value = ''

    if (!validate()) return

    isLoading.value = true

    try {
      await loginUser({
        email: form.email.trim(),
        password: form.password,
      })

      successMessage.value = 'Sesión iniciada correctamente.'

      if (import.meta.client) {
        await navigateTo('/exchange')
      }
    } catch (error) {
      apiError.value = getApiErrorMessage(
        error,
        'No se pudo iniciar sesión. Verifica tus datos e intenta nuevamente.',
      )
    } finally {
      isLoading.value = false
    }
  }

  return {
    form,
    errors,
    hasErrors,
    apiError,
    isLoading,
    successMessage,
    clearFieldError,
    submit,
  }
}
