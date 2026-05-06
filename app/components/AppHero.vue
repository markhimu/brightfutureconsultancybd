<template>
  <section id="home" class="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-navy-950 via-primary-900 to-navy-900">
    <div class="absolute inset-0">
      <div class="absolute top-20 left-10 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl animate-float"></div>
      <div class="absolute bottom-20 right-10 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl animate-float" style="animation-delay: -3s;"></div>
      <div class="absolute inset-0 opacity-[0.03]" style="background-image: radial-gradient(circle, white 1px, transparent 1px); background-size: 40px 40px;"></div>
    </div>

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 md:pt-40 md:pb-28">
      <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div class="text-center lg:text-left">
          <div class="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full px-5 py-2 mb-8 shadow-sm">
            <span class="w-2 h-2 bg-secondary-400 rounded-full animate-pulse"></span>
            <span class="text-sm text-white/90 font-medium">Trusted by 500+ Students</span>
          </div>

          <h1 class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold font-heading text-white leading-tight">
            Study Abroad<br /><span class="text-transparent bg-clip-text bg-gradient-to-r from-secondary-300 to-primary-300">with Confidence</span>
          </h1>

          <p class="mt-6 text-lg md:text-xl text-white/70 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            We guide you to your dream university with expert support. From choosing the right course to securing your visa and scholarship, we're with you every step of the way.
          </p>

          <div class="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a href="#contact" class="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-500 font-bold rounded-xl hover:bg-gray-50 transition-all duration-300 shadow-lg shadow-black/5 hover:shadow-xl hover:-translate-y-1">
              Get Free Consultation
            </a>
            <a href="#contact" class="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-500 font-bold rounded-xl hover:bg-gray-50 transition-all duration-300 shadow-lg shadow-black/5 hover:shadow-xl hover:-translate-y-1">
              Apply Now →
            </a>
          </div>

          <div class="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div v-for="stat in stats" :key="stat.label" class="text-center lg:text-left">
              <div class="text-2xl md:text-3xl font-bold text-white font-heading">{{ stat.value }}</div>
              <div class="text-sm text-white/50 mt-1">{{ stat.label }}</div>
            </div>
          </div>
        </div>

        <div class="hidden lg:flex items-center justify-center">
          <div class="relative">
            <div class="w-[450px] h-[450px] rounded-full bg-gradient-to-br from-primary-500/10 to-secondary-500/10 backdrop-blur-md border border-white/10 flex items-center justify-center shadow-2xl shadow-primary-500/10">
              <div class="w-[350px] h-[350px] rounded-full bg-gradient-to-br from-white/5 to-white/10 border border-white/10 flex items-center justify-center shadow-inner">
                <div class="text-center">
                  <img src="/logo.png" alt="Bright Future Consultancy" class="w-40 h-40 mx-auto object-contain opacity-90" />
                  <p class="text-white/80 mt-4 text-lg font-medium">Your Future Starts Here</p>
                </div>
              </div>
            </div>
            <div class="absolute -top-4 right-8 bg-white/10 backdrop-blur-xl rounded-2xl px-5 py-3 border border-white/20 shadow-xl animate-float">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-primary-500/30 rounded-lg flex items-center justify-center">
                  <svg class="w-5 h-5 text-primary-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div><span class="text-white text-sm font-semibold">98%</span><p class="text-white/60 text-xs">Visa Success</p></div>
              </div>
            </div>
            <div class="absolute bottom-8 -left-8 bg-white/10 backdrop-blur-xl rounded-2xl px-5 py-3 border border-white/20 shadow-xl animate-float" style="animation-delay: -2s;">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-secondary-500/30 rounded-lg flex items-center justify-center">
                  <svg class="w-5 h-5 text-secondary-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div><span class="text-white text-sm font-semibold">15+</span><p class="text-white/60 text-xs">Countries</p></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="absolute bottom-0 left-0 right-0">
      <svg viewBox="0 0 1440 120" fill="none" class="w-full"><path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H0Z" fill="white"/></svg>
    </div>
  </section>
</template>

<script setup lang="ts">
const stats = [
  { value: '500+', label: 'Students Placed' },
  { value: '15+', label: 'Countries' },
  { value: '98%', label: 'Visa Success' },
  { value: '50+', label: 'Partner Universities' },
]
</script>
