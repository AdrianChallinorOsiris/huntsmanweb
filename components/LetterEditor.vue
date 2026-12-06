<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import type { LetterTemplate } from '~/data/letters'
import { application } from '~/data/application'

const props = defineProps<{
  template: LetterTemplate
}>()

const details = reactive({ name: '', address: '', email: '' })
const draft = ref(props.template.body)
const copyStatus = ref<'idle' | 'copied' | 'failed'>('idle')

const isReady = computed(() => details.name.trim() !== '' && details.address.trim() !== '')

// Substitute the sender's details into the editable draft.
const letter = computed(() =>
  draft.value
    .replaceAll('{{name}}', details.name.trim())
    .replaceAll('{{address}}', details.address.trim())
    .replaceAll('{{email}}', details.email.trim())
    .trimEnd(),
)

const mailtoHref = computed(
  () =>
    `mailto:${application.caseOfficerEmail}?subject=${encodeURIComponent(props.template.subject)}&body=${encodeURIComponent(letter.value)}`,
)

async function copyLetter(): Promise<void> {
  try {
    await navigator.clipboard.writeText(letter.value)
    copyStatus.value = 'copied'
  } catch {
    copyStatus.value = 'failed'
  }
}
</script>

<template>
  <section class="p-6 bg-slate-50 rounded-lg border border-slate-200">
    <h2 class="text-2xl font-semibold text-slate-800 mb-2">{{ template.title }}</h2>
    <p class="text-slate-600 mb-6">{{ template.description }}</p>

    <div class="grid sm:grid-cols-2 gap-4 mb-4">
      <div>
        <label :for="`${template.id}-name`" class="block text-sm font-medium text-slate-700 mb-1">Full name (required)</label>
        <input :id="`${template.id}-name`" v-model="details.name" type="text" autocomplete="name"
          class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500">
      </div>
      <div>
        <label :for="`${template.id}-email`" class="block text-sm font-medium text-slate-700 mb-1">Email (optional)</label>
        <input :id="`${template.id}-email`" v-model="details.email" type="email" autocomplete="email"
          class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500">
      </div>
      <div class="sm:col-span-2">
        <label :for="`${template.id}-address`" class="block text-sm font-medium text-slate-700 mb-1">Postal address including postcode (required)</label>
        <textarea :id="`${template.id}-address`" v-model="details.address" rows="2" autocomplete="street-address"
          class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500" />
      </div>
    </div>

    <label :for="`${template.id}-body`" class="block text-sm font-medium text-slate-700 mb-1">Your letter (edit freely)</label>
    <textarea :id="`${template.id}-body`" v-model="draft" rows="18"
      class="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 mb-4" />

    <div class="flex flex-col sm:flex-row gap-3 items-start">
      <a v-if="isReady" :href="mailtoHref"
        class="px-5 py-3 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700 transition-colors">
        Open in my email
      </a>
      <span v-else class="px-5 py-3 bg-slate-300 text-slate-600 rounded-lg font-semibold cursor-not-allowed" aria-disabled="true">
        Open in my email
      </span>
      <button type="button" :disabled="!isReady"
        class="px-5 py-3 bg-white border border-amber-600 text-amber-700 rounded-lg font-semibold hover:bg-amber-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        @click="copyLetter">
        Copy letter
      </button>
    </div>
    <p v-if="!isReady" class="text-sm text-slate-500 mt-2">Enter your name and postal address first. The council needs both for your comment to count.</p>
    <p v-if="copyStatus === 'copied'" class="text-sm text-green-700 mt-2">Copied. Paste it into an email to {{ application.caseOfficerEmail }} or into the council's comment form.</p>
    <p v-if="copyStatus === 'failed'" class="text-sm text-red-700 mt-2">Your browser blocked copying. Please select the letter text and copy it manually.</p>
    <p class="text-sm text-slate-500 mt-4">
      Nothing is sent from this website. "Open in my email" opens a draft in your own email program for you to check and send.
      If it doesn't open, use "Copy letter" instead.
    </p>
  </section>
</template>
