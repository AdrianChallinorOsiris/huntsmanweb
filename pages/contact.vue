<script setup lang="ts">
import { computed, reactive } from 'vue'
import { CONTACT_EMAIL } from '~/data/application'

const form = reactive({ name: '', address: '', phone: '' })

const isReady = computed(() => Object.values(form).every((v) => v.trim() !== ''))

// Static site: the request is sent from the visitor's own email program.
const joinHref = computed(() => {
  const subject = 'Please add me to the Huntsman residents\u2019 WhatsApp group'
  const body = `Name: ${form.name.trim()}\nAddress: ${form.address.trim()}\nPhone: ${form.phone.trim()}\n\nI have read the privacy notice on the website and consent to my details being used to add me to the group.`
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
})

useHead({
  title: 'Contact | The Huntsman & Moorehead Way',
  meta: [{ name: 'description', content: 'Join the Huntsman residents\u2019 WhatsApp group.' }],
})
</script>

<template>
  <div class="py-12">
    <div class="container mx-auto px-4 max-w-2xl">
      <h1 class="text-3xl font-bold text-slate-800 mb-8">Contact us</h1>

      <div class="space-y-8">
        <div class="p-6 bg-slate-50 rounded-lg border border-slate-200">
          <h2 class="text-xl font-semibold text-slate-800 mb-4">Join the WhatsApp group</h2>

          <p class="text-slate-600 mb-6">
            This WhatsApp group is run by local residents as a forum for sharing information and discussing concerns about the proposed developments in our area. The group aims to keep residents informed, allow people to exchange views, and coordinate community responses where appropriate. Participation is voluntary and members are expected to engage respectfully.
          </p>

          <form class="space-y-4" @submit.prevent>
            <div>
              <label for="name" class="block text-sm font-medium text-slate-700 mb-1">Name</label>
              <input
                id="name"
                v-model="form.name"
                type="text"
                required
                class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                placeholder="Your name"
              />
            </div>
            <div>
              <label for="address" class="block text-sm font-medium text-slate-700 mb-1">Address</label>
              <textarea
                id="address"
                v-model="form.address"
                required
                rows="3"
                class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                placeholder="Your address"
              />
            </div>
            <div>
              <label for="phone" class="block text-sm font-medium text-slate-700 mb-1">Phone number</label>
              <input
                id="phone"
                v-model="form.phone"
                type="tel"
                required
                class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                placeholder="Your phone number"
              />
            </div>
            <a
              v-if="isReady"
              :href="joinHref"
              class="inline-block px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
            >
              Send request by email
            </a>
            <span v-else class="inline-block px-4 py-2 bg-slate-300 text-slate-600 rounded-lg font-medium cursor-not-allowed" aria-disabled="true">
              Send request by email
            </span>
            <p class="text-sm text-slate-500">
              This opens a pre-filled email in your own email program for you to check and send. Nothing is sent from this website.
              If no email opens, write to <a :href="`mailto:${CONTACT_EMAIL}`" class="text-amber-600 underline">{{ CONTACT_EMAIL }}</a> with your name, address and phone number.
            </p>
          </form>

          <div class="mt-6 p-4 bg-white rounded-lg border border-slate-200 text-xs text-slate-600 space-y-3">
            <h3 class="font-semibold text-slate-800">Privacy Notice</h3>
            <p>
              By sending this request you consent to us using your personal data to add you to the campaign WhatsApp group.
            </p>
            <p>
              We will collect your name, phone number, and address. Your name and phone number will be used to add you to the WhatsApp group, where your phone number may be visible to other members of the group.
            </p>
            <p>
              Your address will only be used to confirm that you are a local resident. We will not retain or store address information after this validation has been completed.
            </p>
            <p>
              Your information will only be used for the purposes of administering this campaign group and will not be shared with third parties except as required to provide the WhatsApp group service.
            </p>
            <p>
              You may leave the WhatsApp group or request removal of your information at any time.
            </p>
            <p>
              The Huntsman & Moorehead Way campaign group is the data controller for this information.
            </p>
          </div>
        </div>

        <div class="p-6 bg-slate-50 rounded-lg border border-slate-200">
          <h2 class="text-xl font-semibold text-slate-800 mb-2">Email</h2>
          <p class="text-slate-600 mb-2">
            This email is for website issues only, not for contact with the Huntsman campaign group. All contact with the Huntsman group should be via WhatsApp.
          </p>
          <a
            :href="`mailto:${CONTACT_EMAIL}`"
            class="text-amber-600 hover:text-amber-700 font-medium"
          >
            {{ CONTACT_EMAIL }}
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
