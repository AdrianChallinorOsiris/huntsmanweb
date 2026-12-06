<script setup lang="ts">
import { application } from '~/data/application'

useHead({
  title: 'About the proposals | The Huntsman & Moorehead Way',
  meta: [
    {
      name: 'description',
      content:
        'Planning application 26/2314/F: 258 homes in blocks up to six storeys on the former Huntsman Sports Ground, Blackheath. The site and what is proposed.',
    },
  ],
})

const facts: ReadonlyArray<[string, string]> = [
  ['Application number', `${application.reference} (Royal Borough of Greenwich)`],
  ['Site', `${application.site} (${application.siteHectares} hectares)`],
  ['Developer', application.applicant],
  ['Homes', `${application.homes} in total: ${application.flats} flats and ${application.houses} three-storey houses`],
  ['Buildings', '11 buildings of 3 to 6 storeys, including blocks of flats 5 and 6 storeys tall'],
  ['Density', `About ${application.densityPerHectare} homes per hectare`],
  ['Parking', `${application.parkingSpaces} car spaces for ${application.homes} homes, and no visitor parking`],
  ['Main car entrance', 'Moorehead Way (Kidbrooke Village side)'],
  ['Second entrance', 'A gated link onto Manor Way / Brooklands Park, inside the Cator Estate, controlled by bollards'],
  ['Affordable homes', `${application.affordablePercent}%`],
  ['Application validated', application.validatedOn],
  ['Council decision due by', application.decisionDueBy],
  ['Case officer', `${application.caseOfficer}, ${application.caseOfficerEmail}`],
]
</script>

<template>
  <div class="py-12">
    <div class="container mx-auto px-4 max-w-3xl">
      <h1 class="text-3xl font-bold text-slate-800 mb-6">About the proposals</h1>
      <div class="prose prose-slate max-w-none">
        <h2 class="text-2xl font-bold text-slate-800 mb-4">The site</h2>
        <p class="text-lg text-slate-600 mb-6">
          The site of the proposed Moorehead Way development is the former Huntsman Sports Ground, about
          {{ application.siteHectares }} hectares (5.4 acres) of open land. It has been open land since sports
          use ended in 1998. It borders the Blackheath Park Conservation Area on its north and west sides,
          homes on Weigall Road and Richmount Gardens to the south, and Kidbrooke Village to the east.
        </p>
        <p class="text-lg text-slate-600 mb-6">
          The Cator Estate is a quiet, low-traffic neighbourhood of largely detached houses on private roads,
          with around 1,500 homes across 282 acres. The site's north-west corner meets the estate where
          Brooklands Park and Manor Way join, at a narrow right-angled bend with very poor visibility.
        </p>

        <h2 class="text-2xl font-bold text-slate-800 mb-4">The application</h2>
        <img src="/images/Mooreplan.jpg" alt="Developer's site plan for the Moorehead Way development" class="w-full h-auto rounded-lg mb-6">
        <p class="text-lg text-slate-600 mb-6">
          Derreb Ltd, which owns the land, has submitted planning application {{ application.reference }}.
          The council validated it on {{ application.validatedOn }}, and it is now open for public comment.
        </p>

        <div class="not-prose overflow-x-auto mb-6">
          <table class="w-full text-left border border-slate-200 rounded-lg">
            <tbody>
              <tr v-for="[label, value] in facts" :key="label" class="border-b border-slate-200 last:border-0">
                <th scope="row" class="p-3 bg-slate-50 font-semibold text-slate-800 align-top w-1/3">{{ label }}</th>
                <td class="p-3 text-slate-700">{{ value }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p class="text-lg text-slate-600 mb-6">
          This is almost double the 130 homes proposed for the site between 2014 and 2017, and more than the
          240 homes the council's own draft Local Plan suggests. It also brings back vehicle access through the
          Cator Estate, at the same corner a Planning Inspector found unsafe in 2014.
        </p>

        <p class="text-lg text-slate-600 mb-6">
          <NuxtLink to="/why-object" class="text-amber-600 hover:text-amber-700 font-medium underline">
            Read why we believe the application should be refused
          </NuxtLink>
          or go straight to
          <NuxtLink to="/letters" class="text-amber-600 hover:text-amber-700 font-medium underline">
            write your objection</NuxtLink>.
        </p>
      </div>
    </div>
  </div>
</template>
