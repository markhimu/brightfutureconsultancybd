<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
    :class="scrolled ? 'bg-white/95 backdrop-blur-xl shadow-lg shadow-primary-500/5' : 'bg-transparent'"
  >
    <!-- Top info bar -->
    <div
      class="hidden md:block transition-all duration-500 overflow-hidden"
      :class="scrolled ? 'max-h-0 opacity-0' : 'max-h-12 opacity-100'"
    >
      <div class="bg-secondary-800 text-white/80 text-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-2">
          <div class="flex items-center gap-6">
            <a href="mailto:rakib240198@gmail.com" class="flex items-center gap-2 hover:text-white transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              rakib240198@gmail.com
            </a>
            <a href="tel:+8801326875500" class="flex items-center gap-2 hover:text-white transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +880 1326 875500
            </a>
          </div>
          <div class="flex items-center gap-4">
            <span class="text-white/60">Sat - Thu: 10AM - 7PM</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Main navbar -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 md:h-20">
        <!-- Logo -->
        <a href="#home" class="flex items-center gap-3 group">
          <img
            src="/logo.png"
            alt="Bright Future Consultancy"
            width="200"
            height="90"
            class="w-[150px] md:w-[200px] h-auto object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </a>

        <!-- Desktop Menu -->
        <div class="hidden lg:flex items-center gap-1">
          <a
            v-for="item in menuItems"
            :key="item.href"
            :href="item.href"
            class="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-primary-500/10"
            :class="scrolled ? 'text-gray-700 hover:text-primary-600' : 'text-white/90 hover:text-white'"
          >
            {{ item.label }}
          </a>
          <a
            href="#contact"
            class="ml-4 inline-flex items-center justify-center bg-white text-primary-500 font-bold rounded-xl hover:bg-gray-50 transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 text-sm !px-6 !py-2.5"
          >
            Apply Now
          </a>
        </div>

        <!-- Mobile menu button -->
        <button
          class="lg:hidden p-2 rounded-lg transition-colors"
          :class="scrolled ? 'text-navy-900 hover:bg-gray-100' : 'text-white hover:bg-white/10'"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <svg v-if="!mobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div v-if="mobileMenuOpen" class="lg:hidden bg-white shadow-xl rounded-b-2xl border-t border-gray-100">
        <div class="px-4 py-4 space-y-1">
          <a
            v-for="item in menuItems"
            :key="item.href"
            :href="item.href"
            class="block px-4 py-3 text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-xl font-medium transition-all duration-200"
            @click="mobileMenuOpen = false"
          >
            {{ item.label }}
          </a>
          <a
            href="#contact"
            class="block bg-white text-primary-500 font-bold rounded-xl hover:bg-gray-50 transition-all duration-300 shadow-sm py-3 text-center mt-3 border border-gray-100"
            @click="mobileMenuOpen = false"
          >
            Apply Now
          </a>
        </div>
      </div>
    </transition>
  </nav>
</template>

<script setup lang="ts">
const scrolled = ref(false)
const mobileMenuOpen = ref(false)

const menuItems = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

function handleScroll() {
  scrolled.value = window.scrollY > 50
}
</script>
