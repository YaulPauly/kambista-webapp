<script setup lang="ts">
import AppIcon from '~/components/ui/AppIcon.vue'
import AppLogo from '~/components/ui/AppLogo.vue'
import LoginForm from './LoginForm.vue'
</script>

<template>
  <div class="auth-page">
    <main class="auth-main">
      <section class="auth-card" aria-labelledby="login-title">
        <header class="auth-heading">
          <AppLogo />
          <h1 id="login-title">Iniciar sesión</h1>
          <p>Ingresa tus credenciales para acceder a tu cuenta</p>
        </header>

        <LoginForm />

        <footer class="auth-footer">
          <p>
            ¿No tienes una cuenta?
            <a class="auth-link" href="#registro">
              Regístrate
              <AppIcon name="arrow-right" :size="16" />
            </a>
          </p>
        </footer>
      </section>
    </main>
  </div>
</template>
