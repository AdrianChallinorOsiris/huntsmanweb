<script setup lang="ts">
useHead({
  title: 'History of the site | The Huntsman & Moorehead Way',
  meta: [
    {
      name: 'description',
      content:
        'The history of the former Huntsman Sports Ground, Blackheath: the 1956 covenant, the 2014 and 2016 appeal decisions, the Upper Tribunal rulings and the 2026 application.',
    },
  ],
})

interface HistoryEvent {
  year: string
  what: string
  result: string
}

const events: HistoryEvent[] = [
  {
    year: '1956',
    what: 'Land sold with a covenant restricting it to a sports ground or detached houses.',
    result: 'The covenant still applies today.',
  },
  {
    year: '1998',
    what: 'Sports use ends.',
    result: 'The site has been open land ever since.',
  },
  {
    year: '2010–2014',
    what: 'Application 10/2706/F: 131 homes, with vehicle access from Manor Way / Brooklands Park.',
    result:
      'Appeal dismissed on 26 February 2014. The Inspector found the western access unsafe "particularly for pedestrians, including unaccompanied children", harmful to the estate\'s tranquil character, and two houses "unacceptably overbearing" on neighbours.',
  },
  {
    year: '2014',
    what: 'Application 14/1585/F: 130 homes, with vehicle access from the east (Kidbrooke) only.',
    result: 'The council resolved to grant permission, subject to a legal agreement.',
  },
  {
    year: '2015',
    what: 'Derreb asked the Upper Tribunal to rule that the 1956 covenant could no longer be enforced.',
    result: 'December 2015: the Tribunal ruled that BCER and neighbouring residents can enforce the covenant.',
  },
  {
    year: '2015–2016',
    what: 'Application 15/2819/F: 130 homes.',
    result: 'Appeal dismissed on 16 November 2016 because of the level of affordable housing.',
  },
  {
    year: '2017–2018',
    what: 'Derreb asked the Upper Tribunal to modify the covenant to allow the 130-home scheme.',
    result:
      'The Tribunal would only do so on strict terms: no more than 130 homes, no motor vehicles through the Cator Estate, and height limits near neighbours. Derreb refused the terms, no order was made, and Derreb was ordered to pay residents\' costs.',
  },
  {
    year: '2026',
    what: 'The council\'s draft Local Plan allocates the site (P8-KM2) for about 240 homes, with vehicle access from Moorehead Way and only a pedestrian link to the Cator Estate.',
    result: 'The Blackheath Society and many residents objected to the allocation.',
  },
  {
    year: '2026',
    what: 'Application 26/2314/F: 258 homes in blocks up to six storeys, with a vehicle link onto Manor Way / Brooklands Park.',
    result: 'Validated on 20 November 2026. Open for comment now.',
  },
]
</script>

<template>
  <div class="py-12">
    <div class="container mx-auto px-4 max-w-3xl">
      <h1 class="text-3xl font-bold text-slate-800 mb-6">History of the site</h1>
      <p class="text-lg text-slate-600 mb-8">
        The same developer, Derreb Ltd, has been trying to build on this site for more than 15 years. Each
        time, residents have won important protections. The current application asks for twice what was
        proposed before.
      </p>

      <ol class="relative border-l-2 border-amber-400 ml-3 space-y-8">
        <li v-for="(event, index) in events" :key="index" class="pl-6">
          <span class="absolute -left-[9px] mt-1.5 w-4 h-4 rounded-full bg-amber-400" aria-hidden="true" />
          <p class="text-sm font-semibold text-amber-700">{{ event.year }}</p>
          <p class="text-lg text-slate-800 font-medium">{{ event.what }}</p>
          <p class="text-slate-600">{{ event.result }}</p>
        </li>
      </ol>

      <p class="text-slate-600 mt-10">
        The appeal decisions and tribunal rulings are available on our
        <NuxtLink to="/documents" class="text-amber-600 hover:text-amber-700 underline">Documents</NuxtLink> page.
      </p>
      <p class="text-lg mt-4">
        <NuxtLink to="/why-object" class="text-amber-600 hover:text-amber-700 font-medium underline">
          <b>Read our grounds for objecting</b>
        </NuxtLink>
      </p>
    </div>
  </div>
</template>
