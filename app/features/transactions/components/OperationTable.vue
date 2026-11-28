<script setup lang="ts">
import type { Operation } from '../types/operation'

defineProps<{
  operations: Operation[]
}>()
</script>

<template>
  <div class="history-table-scroll">
    <table class="history-table">
      <caption class="sr-only">
        Historial de operaciones de cambio de divisas
      </caption>
      <thead>
        <tr>
          <th scope="col">Fecha y hora</th>
          <th scope="col">Monto enviado</th>
          <th scope="col">Monto recibido</th>
          <th scope="col">Tipo de cambio aplicado</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="operation in operations" :key="operation.id">
          <td>
            <span class="history-date">{{ operation.dateLabel }}</span>
            <span class="history-time">{{ operation.timeLabel }}</span>
          </td>
          <td>
            <span class="history-money">
              {{ operation.sent.amount }} {{ operation.sent.currency }}
            </span>
          </td>
          <td>
            <span class="history-money is-received">
              {{ operation.received.amount }} {{ operation.received.currency }}
            </span>
          </td>
          <td>
            <span class="history-rate">{{ operation.appliedRate }}</span>
          </td>
        </tr>
        <tr v-if="operations.length === 0">
          <td class="history-empty" colspan="4">No encontramos operaciones con estos filtros.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
