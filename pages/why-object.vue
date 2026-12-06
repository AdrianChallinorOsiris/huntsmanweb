<script setup lang="ts">
import { application } from '~/data/application'

// Source citations shown in footnote pop-ups. All paragraph numbers verified against the PDFs in /documents.
const APPEAL_2014 =
  'Appeal decision APP/E5330/A/13/2198251, 26 February 2014 (application 10/2706/F, 131 homes). Available on our Documents page: /documents/10_2706_F-DECISION_NOTICE-567752.pdf'

const fn = {
  spd: 'Kidbrooke Development Area Supplementary Planning Document (2008), para 3.8: "The lowest density residential development will be adjacent to the Blackheath Conservation Area". The Planning Statement (para 03.5.2) accepts that the SPD "assumes lower density development on the application site".',
  density:
    'Comparison: 2014 appeal scheme 131 homes (about 65/ha); 2014–2017 scheme 130 homes; draft Local Plan allocation P8-KM2 indicative 240 homes; current application 258 homes on 2.2 ha (about 117/ha). The Planning Statement (para 04.3.4) concedes the scheme is "very slightly over the 240 homes indicative" figure.',
  daylight:
    'Daylight and Sunlight Report (Neighbouring Properties), Right of Light Consulting, 24 June 2026, submitted with application 26/2314/F.',
  access2014: `${APPEAL_2014}. Para 36: the access would be "immediately adjacent to a narrow, acutely right angled bend". Para 40: the Inspector was not satisfied "that the western access would be acceptably safe… it would pose significant risks particularly for pedestrians, including unaccompanied children".`,
  tranquillity: `${APPEAL_2014}. Para 49: "calm, almost cloistered tranquillity" of the Cator Estate roads.`,
  overbearing: `${APPEAL_2014}. Para 75: two houses in the 131-home scheme would have "an unacceptably overbearing" effect on 83 and 83A Brooklands Park.`,
  accessContradictions:
    'Transport Assessment paras 1.5 and 8.4 (vehicle access from Moorehead Way only); Parking Management Plan para 2.2 ("a gated access from Manor Way"); Planning Statement para 02.4.12 ("vehicular, pedestrian, cycle and mobility scooter link to the Cator Estate"); Landscape Design Statement p.18 (bollard "gives access for refuse collection and residents vehicles"); Access Plan 7637-24N.',
  localPlan:
    'Royal Greenwich draft Local Plan (Regulation 18), site allocation P8-KM2: "A pedestrian connection to Manor Way and Brookland Park should be integrated into the scheme." Vehicle access, servicing and deliveries are shown from Moorehead Way.',
  bng: 'Biodiversity Net Gain report submitted with application 26/2314/F: net loss of 30.04% in habitat units; the report states the scheme "does not meet the requirements set by The Environment Act 2021". Tree Survey para 5.2: 20 trees and 3 tree groups to be removed.',
  tribunal135:
    'Derreb Ltd v Blackheath Cator Estate Residents Ltd & Ors [2017] UKUT 209 (LC), 5 September 2017, para 135. https://www.bailii.org/uk/cases/UKUT/LC/2017/209.html',
  tribunalOutcome:
    '[2017] UKUT 209 (LC), addendum: Derreb notified the Tribunal on 13 September 2018 that it would not accept the proposed terms (para 140). Para 156: "no order modifying or discharging this restriction has been made". Para 158: Derreb was ordered to pay the costs of BCER and the neighbouring objectors.',
  tribunalRoads:
    '[2017] UKUT 209 (LC), para 120: the Tribunal considered "justified" BCER\'s concern about increased use of its roads.',
} as const

useHead({
  title: 'Why Object? | The Huntsman & Moorehead Way',
  meta: [
    {
      name: 'description',
      content:
        'The planning grounds for refusing application 26/2314/F at the former Huntsman Sports Ground: density, height, daylight, unsafe access, private roads, parking and ecology.',
    },
  ],
})
</script>

<template>
  <div class="py-12">
    <div class="container mx-auto px-4 max-w-3xl">
      <h1 class="text-3xl font-bold text-slate-800 mb-6">Why object?</h1>
      <div class="prose prose-slate max-w-none">
        <p class="text-lg text-slate-600 mb-8">
          The council can only refuse an application for planning reasons. These are the main planning
          grounds for refusing application {{ application.reference }}. Much of the evidence comes from the
          developer's own reports. Use these points in your own words when you
          <NuxtLink to="/letters" class="text-amber-600 hover:text-amber-700 underline">write your objection</NuxtLink>.
        </p>

        <h2 class="text-xl font-bold text-slate-800 mb-3">1. Far too dense for this location</h2>
        <p class="text-lg text-slate-600 mb-4">
          {{ application.homes }} homes on {{ application.siteHectares }} hectares is about
          {{ application.densityPerHectare }} homes per hectare. That is almost double any previous scheme for
          this site, and more than the council's own draft figure of 240<Footnote :text="fn.density" />.
          The council's Kidbrooke guidance says the lowest density should be next to the Blackheath
          conservation area<Footnote :text="fn.spd" />. This scheme does the opposite.
        </p>
        <p class="text-lg text-slate-600 mb-4">
          The Cator Estate has around 1,500 homes across 282 acres, mostly detached houses in generous plots.
          The picture below shows how out of keeping a block of 238 flats would be. Kidbrooke Village, under
          construction when the photograph was taken, is to the right of the red outline.
        </p>
        <img src="/images/OurMap.jpg" alt="Aerial view of the Huntsman site outlined in red, between the low-density Cator Estate and Kidbrooke Village" class="w-full h-auto rounded-lg mb-8">

        <h2 class="text-xl font-bold text-slate-800 mb-3">2. Too tall, too close: loss of daylight and privacy</h2>
        <p class="text-lg text-slate-600 mb-4">
          Blocks of 5 and 6 storeys would stand next to two-storey homes on Weigall Road, Richmount Gardens and
          Brooklands Park, which have looked over open land for more than 25 years. The developer's own
          daylight report records about 107 neighbouring windows that fail national (BRE) daylight
          guidance. Two bedroom windows at 104 Manor Way would lose about 87% of their daylight<Footnote :text="fn.daylight" />.
        </p>
        <p class="text-lg text-slate-600 mb-8">
          No home on the Cator Estate was tested, and there are no verified views from the conservation area.
          In 2014 a Planning Inspector found just two houses in a much smaller scheme "unacceptably
          overbearing" on their neighbours<Footnote :text="fn.overbearing" />.
        </p>

        <h2 class="text-xl font-bold text-slate-800 mb-3">3. Unsafe vehicle access at Manor Way and Brooklands Park</h2>
        <div class="not-prose flex flex-col sm:flex-row gap-4 mb-4">
          <img src="/Brooklands%20Park.jpeg" alt="Brooklands Park approaching the Huntsman site" class="flex-1 min-w-0 rounded-lg object-cover">
          <img src="/Manor%20Way.jpeg" alt="The narrow right-angled bend where Brooklands Park meets Manor Way" class="flex-1 min-w-0 rounded-lg object-cover">
        </div>
        <p class="text-lg text-slate-600 mb-4">
          The plans include a link for vehicles onto the narrow, right-angled bend where Brooklands Park meets
          Manor Way. In 2014 a Planning Inspector dismissed the same developer's 131-home scheme with access at
          this corner. The Inspector found it would "pose significant risks particularly for pedestrians,
          including unaccompanied children"<Footnote :text="fn.access2014" />. The road layout has not changed,
          and the new scheme is twice the size.
        </p>
        <p class="text-lg text-slate-600 mb-8">
          The developer has provided no safety audit, visibility splays, speed survey or traffic count for this
          junction. Its own documents contradict each other on whether residents' cars, refuse lorries and
          delivery vans would use it<Footnote :text="fn.accessContradictions" />. The council's own draft Local
          Plan provides only a pedestrian connection here<Footnote :text="fn.localPlan" />.
        </p>

        <h2 class="text-xl font-bold text-slate-800 mb-3">4. Private estate roads, through-traffic and overspill parking</h2>
        <p class="text-lg text-slate-600 mb-4">
          Manor Way and Brooklands Park are private roads owned and maintained by residents through Blackheath
          Cator Estate Residents Ltd (BCER). They were built for low-density detached housing. The developer's
          transport study does not assess them at all, although the developer forecasts about 870 person trips
          a day and 30 to 35 delivery vehicles.
        </p>
        <p class="text-lg text-slate-600 mb-4">
          With only {{ application.parkingSpaces }} parking spaces for {{ application.homes }} homes and no
          visitor parking, cars are likely to overflow onto the estate. Any opening for vehicles would also
          create a likely short cut between Kidbrooke and Blackheath.
        </p>
        <p class="text-lg text-slate-600 mb-8">
          In 2014 the Inspector found that just 23 to 26 extra peak-hour trips would harm the estate's "calm,
          almost cloistered tranquillity"<Footnote :text="fn.tranquillity" />. In 2017 the Upper Tribunal agreed
          that BCER's concern about more traffic on its roads was "justified"<Footnote :text="fn.tribunalRoads" />.
        </p>

        <h2 class="text-xl font-bold text-slate-800 mb-3">5. Loss of trees and wildlife habitat</h2>
        <p class="text-lg text-slate-600 mb-8">
          20 trees and 3 tree groups would be removed, including boundary trees. The developer's own report shows
          a net loss of about 30% of wildlife habitat, and admits the scheme does not meet the requirements of
          the Environment Act 2021<Footnote :text="fn.bng" />.
        </p>

        <h2 class="text-xl font-bold text-slate-800 mb-3">6. Too little affordable housing to justify the harm</h2>
        <p class="text-lg text-slate-600 mb-8">
          Only {{ application.affordablePercent }}% of the homes would be affordable, against 35% in the Local
          Plan and 50% sought on greenfield sites in the Kidbrooke guidance. The scheme brings neither the low
          density the location requires nor the affordable housing that might be used to justify departing from it.
        </p>

        <h2 class="text-xl font-bold text-slate-800 mb-3">7. Incomplete and contradictory application</h2>
        <p class="text-lg text-slate-600 mb-8">
          The application documents disagree on height (5 or 6 storeys), parking (94, 95 or 97 spaces), floor
          area and the number of affordable homes. Several key documents are unsearchable scans. The council
          cannot properly assess an application on this basis.
        </p>

        <h2 class="text-xl font-bold text-slate-800 mb-3">Background: the 1956 covenant and the 2017 Upper Tribunal</h2>
        <p class="text-lg text-slate-600 mb-4">
          A 1956 covenant restricts the land to use as a sports ground or for detached houses. This is a private
          legal matter rather than a planning one, but it shows the scheme may never be deliverable.
        </p>
        <p class="text-lg text-slate-600 mb-4">
          In 2017 the Upper Tribunal (Lands Chamber) said it would relax the covenant only on strict terms:
          no more than 130 homes; no motor vehicles in or out through the Cator Estate (pedestrians, cycles and
          mobility scooters only); and height limits near neighbours<Footnote :text="fn.tribunal135" />.
        </p>
        <p class="text-lg text-slate-600 mb-4">
          The developer refused those terms. As a result, no order was made relaxing the covenant, and the
          developer was ordered to pay residents' costs<Footnote :text="fn.tribunalOutcome" />. The current
          scheme asks for twice the number of homes the Tribunal would have allowed, and brings back the vehicle
          access it ruled out.
        </p>
        <p class="text-lg text-slate-600">
          <NuxtLink to="/history-of-the-site" class="text-amber-600 hover:text-amber-700 underline">Read the full history of the site</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>
