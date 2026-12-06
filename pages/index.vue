<script setup lang="ts">
import { application, VIMEO_VIDEO_ID } from '~/data/application'

useHead({
  title: 'The Huntsman Sports Ground & Moorehead Way Development | Object to 26/2314/F',
  meta: [
    {
      name: 'description',
      content:
        'Residents objecting to planning application 26/2314/F: 258 homes in blocks up to six storeys on the former Huntsman Sports Ground, Manor Way, Blackheath. Find out how to object.',
    },
  ],
})

const exploreLinks = [
  { to: '/about-the-proposals', title: 'About the proposals', text: 'What the developer wants to build, and where.' },
  { to: '/why-object', title: 'Why object?', text: 'The planning grounds for refusing this application.' },
  { to: '/letters', title: 'Letters', text: 'Ready-made letters to the council. Add your details and send.' },
  { to: '/history-of-the-site', title: 'History of the site', text: 'Fifteen years of applications, appeals and tribunal decisions.' },
  { to: '/documents', title: 'Documents', text: 'Appeal decisions, tribunal rulings and reference material.' },
  { to: '/news', title: 'News', text: 'Latest updates on the application.' },
  { to: '/contact', title: 'Contact', text: 'Join the residents’ WhatsApp group.' },
]
</script>

<template>
  <div>
    <section class="bg-slate-100 py-14">
      <div class="container mx-auto px-4 text-center max-w-4xl">
        <h1 class="text-3xl md:text-4xl font-bold text-slate-800 mb-3">
          The Huntsman Sports Ground &amp; Moorehead Way Development
        </h1>
        <p class="text-xl text-slate-700 mb-4">Manor Way and Brooklands Park, Blackheath Cator Estate</p>
        <p class="text-lg text-slate-600">
          Derreb Ltd wants to build {{ application.homes }} homes, in blocks up to six storeys high, on the
          former Huntsman Sports Ground at the bottom of Brooklands Park where it meets Manor Way. The
          developer calls it the Moorehead Way development. We are local residents, and we are objecting.
        </p>
      </div>
    </section>

    <ObjectNow />

    <section class="py-12">
      <div class="container mx-auto px-4 max-w-4xl">
        <h2 class="text-2xl font-bold text-slate-800 mb-4">Watch: what is at stake</h2>
        <a
          :href="`https://vimeo.com/${VIMEO_VIDEO_ID}`"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-5 py-3 bg-slate-800 text-white rounded-lg font-semibold hover:bg-slate-700 transition-colors"
        >
          ▶ Watch the video on Vimeo
          <span class="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </section>

    <section class="py-12 bg-slate-50">
      <div class="container mx-auto px-4 max-w-4xl">
        <h2 class="text-2xl font-bold text-slate-800 mb-4">The proposal in brief</h2>
        <ul class="list-disc pl-6 space-y-2 text-lg text-slate-700 mb-8">
          <li>
            {{ application.homes }} homes ({{ application.flats }} flats and {{ application.houses }} houses) on
            {{ application.siteHectares }} hectares, about {{ application.densityPerHectare }} homes per hectare.
          </li>
          <li>11 buildings of 3 to 6 storeys, next to two-storey family homes and the Blackheath Park Conservation Area.</li>
          <li>Only {{ application.parkingSpaces }} parking spaces for {{ application.homes }} homes, and no visitor parking.</li>
          <li>A vehicle link onto the narrow right-angled bend at Manor Way and Brooklands Park.</li>
          <li>Almost double the 130 homes proposed for this site in 2014 to 2017.</li>
        </ul>

        <div class="flex flex-col md:flex-row gap-4 justify-center items-center">
          <div class="w-full md:flex-[9] md:max-w-md h-72 md:h-96 flex items-center justify-center">
            <img src="/images/OurMap.jpg" alt="Aerial view of the Huntsman site outlined in red, between the Cator Estate and Kidbrooke Village" class="max-w-full max-h-full w-auto h-auto object-contain">
          </div>
          <div class="w-full md:flex-[2] md:max-w-md h-72 md:h-96 flex items-center justify-center">
            <img src="/images/Mooreplan.jpg" alt="Developer's site plan for the Moorehead Way development" class="max-w-full max-h-full w-auto h-auto object-contain">
          </div>
        </div>
      </div>
    </section>

    <section class="py-12">
      <div class="container mx-auto px-4">
        <h2 class="text-2xl font-bold text-slate-800 mb-8 text-center">Explore</h2>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <NuxtLink
            v-for="link in exploreLinks"
            :key="link.to"
            :to="link.to"
            class="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-slate-200"
          >
            <h3 class="text-xl font-semibold text-slate-800 mb-2">{{ link.title }}</h3>
            <p class="text-slate-600">{{ link.text }}</p>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
