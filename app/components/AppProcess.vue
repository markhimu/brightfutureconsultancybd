<template>
  <section class="section-padding bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-700 relative overflow-hidden">
    <div class="absolute inset-0 opacity-[0.03]" style="background-image: radial-gradient(circle, white 1px, transparent 1px); background-size: 40px 40px;"></div>
    <div class="relative max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <span class="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-3">How It Works</span>
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-white mb-4">Your Journey in <span class="text-gradient">4 Simple Steps</span></h2>
        <p class="text-lg text-white/50 max-w-2xl mx-auto">From your first consultation to departure, we make every step effortless.</p>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div v-for="(step, index) in steps" :key="step.title" class="relative text-center group">
          <div v-if="index < steps.length - 1" class="hidden lg:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-primary-500/50 to-transparent"></div>

          <div class="relative z-10">
            <div class="w-20 h-20 mx-auto rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center mb-6 group-hover:bg-primary-500/20 group-hover:border-primary-400/30 transition-all duration-500 group-hover:scale-110">
              <span class="text-3xl font-bold font-heading text-white">{{ String(index + 1).padStart(2, '0') }}</span>
            </div>
            <h3 class="text-xl font-bold font-heading text-white mb-3">{{ step.title }}</h3>
            <p class="text-white/50 text-sm leading-relaxed">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  { title: 'Consultation', description: 'Free one-on-one session to understand your goals, budget, and academic background.' },
  { title: 'Application', description: 'We prepare your documents, SOP, and submit applications to the best universities for you.' },
  { title: 'Visa Processing', description: 'Our experts handle your complete visa application with meticulous document preparation.' },
  { title: 'Departure', description: 'Pre-departure briefing, ticketing assistance, and accommodation support for a smooth start.' },
]
</script>
