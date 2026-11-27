<script setup lang="ts">
import type { PasswordStrength } from '../types/auth'

defineProps<{
  strength: PasswordStrength
}>()
</script>

<template>
  <div class="password-strength" aria-live="polite">
    <div class="password-strength-bars" aria-hidden="true">
      <span
        v-for="bar in 3"
        :key="bar"
        class="password-strength-bar"
        :class="{
          'is-active': bar <= strength.score && strength.score !== 2,
          'is-medium': bar <= strength.score && strength.score === 2,
        }"
      />
    </div>
    <div class="password-strength-labels">
      <span>{{ strength.label }}</span>
      <span>{{ strength.detail }}</span>
    </div>
  </div>
</template>
