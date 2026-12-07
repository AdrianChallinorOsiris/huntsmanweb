<script setup lang="ts">
import { application } from '~/data/application'
</script>

<template>
  <section class="bg-amber-50 border-y-4 border-amber-400 py-10">
    <div class="container mx-auto px-4 max-w-4xl">
      <h2 class="text-2xl md:text-3xl font-bold text-slate-800 mb-3">Object now</h2>
      <p class="text-lg text-slate-700 mb-4">
        The planning application has been submitted and is open for public comment. Every individual
        objection counts, so please comment as soon as possible. The formal comment period is short and
        runs into the Christmas holidays.
      </p>

      <p
        role="alert"
        class="mb-6 rounded-lg bg-red-700 text-white px-5 py-4 text-xl md:text-2xl font-bold text-center shadow-lg ring-4 ring-red-300"
      >
        ⚠ Objections must be raised by {{ application.objectionDeadline }}
      </p>

      <dl class="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-slate-700 mb-6">
        <div><dt class="inline font-semibold">Application reference:</dt> <dd class="inline">{{ application.reference }}</dd></div>
        <div>
          <dt class="inline font-semibold">Case officer:</dt>
          <dd class="inline">
            {{ application.caseOfficer }},
            <a :href="`mailto:${application.caseOfficerEmail}`" class="text-amber-700 underline">{{ application.caseOfficerEmail }}</a>
          </dd>
        </div>
        <div><dt class="inline font-semibold">Applicant:</dt> <dd class="inline">{{ application.applicant }}</dd></div>
      </dl>

      <div class="flex flex-col sm:flex-row gap-3">
        <NuxtLink
          to="/letters"
          class="px-5 py-3 bg-amber-600 text-white rounded-lg font-semibold text-center hover:bg-amber-700 transition-colors"
        >
          Write your objection
        </NuxtLink>
        <a
          :href="application.portalUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="px-5 py-3 bg-white border border-amber-600 text-amber-700 rounded-lg font-semibold text-center hover:bg-amber-100 transition-colors"
        >
          Comment on the council website ({{ application.reference }})
        </a>
      </div>

      <p class="text-sm text-slate-600 mt-4">
        Always include your full name and postal address, or your comment may not be counted. Use your own
        words where you can, and stick to planning reasons: density, height, daylight, character, road
        safety, parking and the effect on the conservation area.
      </p>
    </div>
  </section>
</template>
