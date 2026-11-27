import { computed, reactive, ref } from 'vue'
import { registerMock } from '../data/register.mock'
import type { PasswordStrength, RegisterField, RegisterForm } from '../types/auth'

type RegisterErrors = Partial<Record<RegisterField, string>>

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getPasswordStrength(password: string): PasswordStrength {
  const hasLetters = /[a-zA-Z]/.test(password)
  const hasNumbers = /\d/.test(password)
  const hasSpecialCharacters = /[^a-zA-Z\d]/.test(password)

  if (!password || password.length < 8) {
    return {
      score: password ? 1 : 0,
      label: 'Seguridad: Mínimo 8 caracteres',
      detail: 'Letras y números',
    }
  }

  if (hasLetters && hasNumbers && hasSpecialCharacters && password.length >= 12) {
    return { score: 3, label: 'Seguridad: Fuerte', detail: 'Buena combinación' }
  }

  if (hasLetters && hasNumbers) {
    return { score: 2, label: 'Seguridad: Media', detail: 'Letras y números' }
  }

  return { score: 1, label: 'Seguridad: Débil', detail: 'Agrega letras y números' }
}

export function useRegisterForm() {
  const form = reactive<RegisterForm>({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const errors = ref<RegisterErrors>({})
  const isLoading = ref(false)
  const successMessage = ref('')

  const passwordStrength = computed(() => getPasswordStrength(form.password))
  const isNameValid = computed(() => form.fullName.trim().split(/\s+/).length >= 2)
  const isEmailValid = computed(() => emailPattern.test(form.email.trim()))
  const isPasswordValid = computed(() => passwordStrength.value.score >= 2)
  const isConfirmPasswordValid = computed(
    () => Boolean(form.confirmPassword) && form.password === form.confirmPassword,
  )
  const hasErrors = computed(() => Object.keys(errors.value).length > 0)

  function clearFieldError(field: RegisterField) {
    const nextErrors = { ...errors.value }

    if (field === 'fullName') delete nextErrors.fullName
    if (field === 'email') delete nextErrors.email
    if (field === 'password') delete nextErrors.password
    if (field === 'confirmPassword') delete nextErrors.confirmPassword

    errors.value = nextErrors
    successMessage.value = ''
  }

  function validate() {
    errors.value = {}

    if (!isNameValid.value) {
      errors.value.fullName = 'Ingresa tu nombre y apellido'
    }

    if (!isEmailValid.value) {
      errors.value.email = 'Ingresa un correo electrónico válido'
    }

    if (!isPasswordValid.value) {
      errors.value.password = 'La contraseña debe tener al menos 8 caracteres y letras y números'
    }

    if (!isConfirmPasswordValid.value) {
      errors.value.confirmPassword = 'Las contraseñas no coinciden'
    }

    return !hasErrors.value
  }

  async function submit() {
    successMessage.value = ''

    if (!validate()) return

    isLoading.value = true

    try {
      const result = await registerMock({ ...form })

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
    isLoading,
    successMessage,
    passwordStrength,
    isNameValid,
    isEmailValid,
    isPasswordValid,
    isConfirmPasswordValid,
    clearFieldError,
    submit,
  }
}
