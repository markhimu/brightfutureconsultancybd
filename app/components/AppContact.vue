<template>
  <section id="contact" class="section-padding bg-white">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <span class="inline-block text-primary-500 font-semibold text-sm uppercase tracking-wider mb-3">Get In Touch</span>
        <h2 class="section-title">Contact <span class="text-gradient">Us</span></h2>
        <p class="section-subtitle">Have questions? Reach out to us and we'll get back to you shortly.</p>
      </div>

      <div class="grid lg:grid-cols-5 gap-12">
        <div class="lg:col-span-3">
          <form @submit.prevent="handleSubmit" class="bg-gray-50 rounded-2xl p-8 md:p-10 border border-gray-100">
            <div class="grid sm:grid-cols-2 gap-6">
              <div>
                <label for="contact-name" class="block text-sm font-semibold text-navy-900 mb-2">Full Name</label>
                <input id="contact-name" v-model="form.name" type="text" placeholder="Your full name" class="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-navy-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent transition-all duration-300" required />
              </div>
              <div>
                <label for="contact-email" class="block text-sm font-semibold text-navy-900 mb-2">Email Address</label>
                <input id="contact-email" v-model="form.email" type="email" placeholder="your@email.com" class="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-navy-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent transition-all duration-300" required />
              </div>
            </div>
            <div class="mt-6">
              <label for="contact-phone" class="block text-sm font-semibold text-navy-900 mb-2">Phone Number</label>
              <input id="contact-phone" v-model="form.phone" type="tel" placeholder="+880 1XXX XXXXXX" class="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-navy-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent transition-all duration-300" />
            </div>
            <div class="mt-6">
              <label for="contact-message" class="block text-sm font-semibold text-navy-900 mb-2">Message</label>
              <textarea id="contact-message" v-model="form.message" rows="5" placeholder="Tell us about your study abroad plans..." class="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-navy-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent transition-all duration-300 resize-none" required></textarea>
            </div>
            <button type="submit" class="w-full mt-6 text-base !py-4 bg-black text-white font-bold rounded-xl hover:bg-gray-900 transition-all duration-300 shadow-lg shadow-black/20 flex items-center justify-center">
              Send Message
              <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
            </button>
          </form>
        </div>

        <div class="lg:col-span-2 space-y-6">
          <div v-for="info in contactInfo" :key="info.title" class="flex gap-5 p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-secondary-50 hover:border-secondary-100 transition-all duration-300 group">
            <div class="w-12 h-12 rounded-xl bg-secondary-100 flex items-center justify-center flex-shrink-0 group-hover:bg-secondary-500 transition-colors duration-300">
              <div v-html="info.icon" class="w-6 h-6 text-secondary-600 group-hover:text-white transition-colors duration-300"></div>
            </div>
            <div>
              <h4 class="font-bold text-navy-900 mb-1">{{ info.title }}</h4>
              <p class="text-gray-500 text-sm leading-relaxed">{{ info.detail }}</p>
            </div>
          </div>

          <div class="bg-gradient-to-br from-secondary-100 to-primary-50 rounded-2xl p-8 text-center">
            <svg class="w-12 h-12 text-secondary-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <h4 class="font-bold text-navy-900 mb-1">Visit Our Office</h4>
            <p class="text-gray-600 text-sm">Eastern Trade Centre, 9th Floor<br>56 VIP Road, Naya Paltan, Dhaka</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const form = reactive({ name: '', email: '', phone: '', message: '' })

const contactInfo = [
  {
    title: 'Email Us',
    detail: 'rakib240198@gmail.com',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>',
  },
  {
    title: 'Call Us',
    detail: '+880 1326 875500',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>',
  },
  {
    title: 'Office Address',
    detail: 'Eastern Trade Centre - 9th Floor, 56 VIP Road, Naya Paltan, Dhaka',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>',
  },
]

function handleSubmit() {
  alert('Thank you! We will contact you soon.')
  form.name = ''; form.email = ''; form.phone = ''; form.message = ''
}
</script>
