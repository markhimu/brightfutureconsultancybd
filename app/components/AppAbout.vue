<template>
  <section id="about" class="section-padding bg-gray-50">
    <div class="max-w-7xl mx-auto">
      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span class="inline-block text-primary-500 font-semibold text-sm uppercase tracking-wider mb-3">About Us</span>
          <h2 class="section-title !text-left">Your Trusted Partner in <span class="text-gradient">Global Education</span></h2>
          <p class="text-gray-500 text-lg leading-relaxed mt-6">
            Bright Future Consultancy is a leading student consultancy dedicated to helping Bangladeshi students achieve their dreams of studying abroad. With years of experience and a passion for education, we provide personalized guidance every step of the way.
          </p>
          <p class="text-gray-500 leading-relaxed mt-4">
            Our team of expert advisors ensures that each student receives tailored support, from university selection to visa approval and pre-departure preparation.
          </p>

          <div class="mt-8 space-y-4">
            <div v-for="point in bulletPoints" :key="point" class="flex items-center gap-4">
              <div class="w-8 h-8 rounded-lg bg-secondary-100 flex items-center justify-center flex-shrink-0">
                <svg class="w-5 h-5 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span class="text-navy-800 font-medium">{{ point }}</span>
            </div>
          </div>

          <a href="#contact" class="btn-primary mt-10 inline-flex">
            Learn More About Us
            <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        <div class="relative">
          <div class="relative bg-gradient-to-br from-secondary-500 to-secondary-700 rounded-3xl p-10 text-white overflow-hidden">
            <div class="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div class="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
            <div class="relative">
              <h3 class="text-2xl font-bold font-heading mb-6">Our Mission</h3>
              <p class="text-white/80 leading-relaxed mb-8">
                To empower students with the knowledge, resources, and support they need to pursue world-class education and build a brighter future.
              </p>
              <div class="grid grid-cols-2 gap-6">
                <div v-for="missionStat in missionStats" :key="missionStat.label" class="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                  <div class="text-3xl font-bold font-heading">{{ missionStat.value }}</div>
                  <div class="text-sm text-white/70 mt-1">{{ missionStat.label }}</div>
                </div>
              </div>
            </div>
          </div>
          <div class="absolute -bottom-6 -right-6 w-24 h-24 bg-primary-500/20 rounded-2xl -z-10"></div>
          <div class="absolute -top-6 -left-6 w-16 h-16 bg-secondary-500/20 rounded-xl -z-10"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const bulletPoints = [
  'Trusted consultancy with proven track record',
  'Expert advisors with international experience',
  'High visa success rate (98%+)',
  'Personalized guidance for every student',
  'End-to-end support from application to arrival',
]

const missionStats = [
  { value: '5+', label: 'Years Experience' },
  { value: '500+', label: 'Happy Students' },
  { value: '50+', label: 'Universities' },
  { value: '98%', label: 'Success Rate' },
]
</script>
