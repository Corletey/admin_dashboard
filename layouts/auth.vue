<template>
  <div class="flex min-h-screen">
    <!-- ─── Left panel — branding ─────────────────────── -->
    <div
      class="anim-fade-in hidden lg:flex lg:w-[45%] flex-col items-center justify-center bg-aau-navy px-12 relative overflow-hidden"
    >
      <!-- Decorative circles (subtle, not gradient) -->
      <div class="absolute -top-24 -left-24 h-72 w-72 rounded-full border border-white/[0.04]" />
      <div class="absolute -bottom-32 -right-32 h-96 w-96 rounded-full border border-white/[0.04]" />
      <div class="absolute top-1/2 left-1/4 h-48 w-48 rounded-full border border-white/[0.03]" />

      <!-- Logo -->
      <img
        src="~/assets/img/aau-logo.png"
        alt="Association of African Universities"
        class="h-36 w-36 object-contain mb-8 drop-shadow-lg"
      />

      <!-- Tagline -->
      <h2 class="text-white text-xl font-semibold text-center leading-relaxed">
        Voice of Higher Education<br />in Africa
      </h2>
      <div class="mt-4 h-0.5 w-12 bg-aau-gold rounded-full" />
      <p class="mt-4 text-white/50 text-sm text-center max-w-xs">
        Administration Dashboard
      </p>
    </div>

    <!-- ─── Right panel — form ────────────────────────── -->
    <div class="flex flex-1 flex-col">
      <!-- Mobile-only top bar -->
      <div class="flex items-center gap-3 p-4 lg:hidden bg-aau-navy">
        <img
          src="~/assets/img/aau-logo.png"
          alt="AAU"
          class="h-10 w-10 object-contain"
        />
        <span class="text-white font-semibold">AAU Admin</span>
      </div>

      <!-- Centered form area -->
      <div class="flex flex-1 items-center justify-center px-6 py-12 sm:px-12">
        <div class="anim-slide-in w-full max-w-md">
          <slot />
        </div>
      </div>
    </div>
  </div>
</template>
