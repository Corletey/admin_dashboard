<template>
  <div class="min-h-screen bg-gradient-to-br from-aau-navy to-aau-navy-dark flex items-center justify-center px-4">
    <div class="w-full max-w-md">
      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-aau-gold mb-4">
          <span class="text-aau-navy font-bold text-xl">AAU</span>
        </div>
        <h1 class="text-2xl font-bold text-white">AAU Admin Dashboard</h1>
        <p class="text-white/60 text-sm mt-1">Association of African Universities</p>
      </div>

      <!-- Page content (login/register form) -->
      <div class="bg-white rounded-2xl shadow-xl p-8">
        <slot />
      </div>
    </div>
  </div>
</template>
