<script setup lang="ts">
import { application } from '~/data/application'
import { letterTemplates } from '~/data/letters'

useHead({
  title: 'Write your objection | The Huntsman & Moorehead Way',
  meta: [
    {
      name: 'description',
      content:
        'Ready-made letters objecting to planning application 26/2314/F at the former Huntsman Sports Ground. Add your details, edit, and send to the council.',
    },
  ],
})
</script>

<template>
  <div class="py-12">
    <div class="container mx-auto px-4 max-w-3xl">
      <h1 class="text-3xl font-bold text-slate-800 mb-4">Write your objection</h1>

      <DeadlineBanner />

      <div class="text-lg text-slate-600 mb-8 space-y-4">
        <p>
          There are two ways to object to application <strong>{{ application.reference }}</strong>:
        </p>
        <ol class="list-decimal pl-6 space-y-2">
          <li>
            <strong>Online:</strong> go to the
            <a :href="application.portalUrl" target="_blank" rel="noopener noreferrer" class="text-amber-600 hover:text-amber-700 underline">Royal Borough of Greenwich planning website</a>,
            search for {{ application.reference }} and click "Comment". You can paste in a letter from below.
          </li>
          <li>
            <strong>By email:</strong> use a letter below. It opens in your own email program, addressed to
            the case officer, {{ application.caseOfficer }} ({{ application.caseOfficerEmail }}).
          </li>
        </ol>
        <p class="text-base">
          <strong>Tips:</strong> include your full name and postal address, or your comment may not count.
          Personal objections in your own words carry more weight than identical copies. Stick to planning
          reasons. Loss of property value and private legal disputes do not count. See
          <NuxtLink to="/why-object" class="text-amber-600 hover:text-amber-700 underline">Why object?</NuxtLink>
          for the full grounds.
        </p>
      </div>

      <div class="space-y-10">
        <LetterEditor v-for="template in letterTemplates" :key="template.id" :template="template" />
      </div>
    </div>
  </div>
</template>
