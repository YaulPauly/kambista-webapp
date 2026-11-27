<script setup lang="ts">
import AppIcon from '~/components/ui/AppIcon.vue'
import AppLogo from '~/components/ui/AppLogo.vue'
import RegisterForm from './RegisterForm.vue'
</script>

<template>
  <div class="auth-page">
    <main class="auth-main">
      <section class="auth-card" aria-labelledby="register-title">
        <header class="auth-heading">
          <AppLogo />
          <h1 id="register-title">Crea tu cuenta</h1>
          <p>Empieza a cambiar divisas de forma rápida y segura</p>
        </header>

        <RegisterForm />

        <footer class="auth-footer registration-footer">
          <p>
            ¿Ya tienes una cuenta?
            <NuxtLink class="auth-link" to="/login">Iniciar sesión</NuxtLink>
          </p>
        </footer>
      </section>

      <p class="trust-footer">
        <AppIcon name="verified" :size="16" />
        <span>Registro regulado por la SBS (Resolución N° 03348-2017)</span>
      </p>
    </main>
  </div>
</template>
