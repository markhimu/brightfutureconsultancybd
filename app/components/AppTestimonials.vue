<template>
  <section class="section-padding bg-gray-50">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <span class="inline-block text-primary-500 font-semibold text-sm uppercase tracking-wider mb-3">Testimonials</span>
        <h2 class="section-title">What Our Students <span class="text-gradient">Say</span></h2>
        <p class="section-subtitle">Real stories from students who achieved their dreams with our guidance.</p>
      </div>

      <div class="grid md:grid-cols-3 gap-8">
        <div v-for="testimonial in testimonials" :key="testimonial.name" class="bg-white rounded-2xl p-8 shadow-lg shadow-gray-200/50 hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-500 hover:-translate-y-1 border border-gray-100">
          <div class="flex gap-1 mb-4">
            <svg v-for="n in 5" :key="n" class="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>
          <p class="text-gray-600 leading-relaxed mb-6 italic">"{{ testimonial.review }}"</p>
          <div class="flex items-center gap-4 pt-4 border-t border-gray-100">
            <div class="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 flex items-center justify-center text-white font-bold text-lg">
              {{ testimonial.name.charAt(0) }}
            </div>
            <div>
              <h4 class="font-bold text-navy-900">{{ testimonial.name }}</h4>
              <p class="text-sm text-gray-500">{{ testimonial.country }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const testimonials = [
  {
    name: 'Rafiq Ahmed',
    country: 'Studying in Hungary',
    review: 'Bright Future Consultancy guided me through every step of my journey. From selecting the right university to getting my visa approved, their support was incredible. Highly recommended!',
  },
  {
    name: 'Nusrat Jahan',
    country: 'Studying in Canada',
    review: 'I was confused about the entire process, but the team at Bright Future made everything so simple. My counselor was always available and helped me secure a scholarship too!',
  },
  {
    name: 'Tanvir Hasan',
    country: 'Studying in UK',
    review: 'The best consultancy in Dhaka! They handled my entire application and visa process professionally. I got admitted to my dream university thanks to their expert guidance.',
  },
]
</script>
