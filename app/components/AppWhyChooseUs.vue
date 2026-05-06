<template>
  <section class="section-padding bg-white">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <span class="inline-block text-primary-500 font-semibold text-sm uppercase tracking-wider mb-3">Why Choose Us</span>
        <h2 class="section-title">Why Students Trust <span class="text-gradient">Bright Future</span></h2>
        <p class="section-subtitle">We go above and beyond to ensure your study abroad experience is seamless and successful.</p>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div v-for="benefit in benefits" :key="benefit.title" class="text-center group">
          <div class="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-secondary-50 to-secondary-100 flex items-center justify-center mb-6 group-hover:from-primary-500 group-hover:to-primary-600 transition-all duration-500 group-hover:shadow-xl group-hover:shadow-primary-500/20 group-hover:scale-110">
            <div v-html="benefit.icon" class="w-9 h-9 text-secondary-500 group-hover:text-white transition-colors duration-500"></div>
          </div>
          <h3 class="text-lg font-bold font-heading text-navy-900 mb-2">{{ benefit.title }}</h3>
          <p class="text-gray-500 text-sm leading-relaxed">{{ benefit.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const benefits = [
  {
    title: 'Personalized Support',
    description: 'Dedicated counselors who understand your unique goals and create a tailored plan just for you.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>',
  },
  {
    title: 'Fast Processing',
    description: 'Efficient application and visa processing with quick turnaround times to keep your plans on track.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>',
  },
  {
    title: 'Global Network',
    description: 'Partnerships with 50+ universities across 15+ countries giving you access to world-class education.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>',
  },
  {
    title: 'Proven Results',
    description: '98% visa success rate and hundreds of students successfully placed in top universities worldwide.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>',
  },
]
</script>
