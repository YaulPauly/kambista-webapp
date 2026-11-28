<script setup lang="ts">
import { onMounted, ref } from 'vue'
import AppIcon from '~/components/ui/AppIcon.vue'

defineProps<{
  appliedRate: string
  fromAmount: string
  fromCurrency: string
  isSubmitting: boolean
  receivedAmount: string
  toCurrency: string
}>()

const emit = defineEmits<{
  cancel: []
  confirm: []
}>()

const confirmButton = ref<HTMLButtonElement | null>(null)

onMounted(() => {
  confirmButton.value?.focus()
})
</script>

<template>
  <div class="exchange-modal-backdrop" @click.self="emit('cancel')">
    <section
      class="exchange-confirmation-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exchange-confirmation-title"
      aria-describedby="exchange-confirmation-description"
      @keydown.esc="emit('cancel')"
    >
      <div class="exchange-confirmation-icon" aria-hidden="true">
        <AppIcon name="currency-exchange" :size="24" />
      </div>
      <h2 id="exchange-confirmation-title">¿Confirmas el cambio?</h2>
      <p id="exchange-confirmation-description">
        Revisa los datos antes de registrar tu solicitud.
      </p>

      <dl class="exchange-confirmation-details">
        <div>
          <dt>Envías</dt>
          <dd>{{ fromAmount }} {{ fromCurrency }}</dd>
        </div>
        <div>
          <dt>Recibes</dt>
          <dd>{{ receivedAmount }} {{ toCurrency }}</dd>
        </div>
        <div>
          <dt>Tipo de cambio</dt>
          <dd>1 {{ fromCurrency }} = {{ appliedRate }} {{ toCurrency }}</dd>
        </div>
      </dl>

      <div class="exchange-confirmation-actions">
        <button
          class="exchange-confirmation-cancel"
          type="button"
          :disabled="isSubmitting"
          @click="emit('cancel')"
        >
          Cancelar
        </button>
        <button
          ref="confirmButton"
          class="exchange-confirmation-confirm"
          type="button"
          :disabled="isSubmitting"
          @click="emit('confirm')"
        >
          <AppIcon v-if="isSubmitting" class="is-spinning" name="spinner" :size="18" />
          {{ isSubmitting ? 'Registrando…' : 'Confirmar cambio' }}
        </button>
      </div>
    </section>
  </div>
</template>
