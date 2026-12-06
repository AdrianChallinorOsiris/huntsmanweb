export interface Document {
  id: string
  title: string
  summary: string
  url: string
  type?: string
}

export const documents: Document[] = [
  {
    id: 'application-2026',
    title: 'Planning application 26/2314/F (2026): council website',
    summary:
      'The full application: about 80 documents, including drawings, the transport assessment, the daylight report and the planning statement. Search for 26/2314/F on the Royal Borough of Greenwich planning website.',
    url: 'https://planning.royalgreenwich.gov.uk/online-applications/',
    type: 'link',
  },
  {
    id: 'appeal-2014',
    title: 'Appeal decision, February 2014 (application 10/2706/F)',
    summary:
      'Planning Inspector dismisses Derreb’s 131-home scheme. The access from Manor Way / Brooklands Park was found unsafe "particularly for pedestrians, including unaccompanied children" (paras 36–40). It would harm the estate’s "calm, almost cloistered tranquillity" (para 49), and two houses were "unacceptably overbearing" on neighbours (para 75).',
    url: '/documents/10_2706_F-DECISION_NOTICE-567752.pdf',
    type: 'pdf',
  },
  {
    id: 'tribunal-2015',
    title: 'Upper Tribunal decision, December 2015 ([2015] UKUT 667 (LC))',
    summary:
      'Derreb argued that the 1956 covenant had been released. The Tribunal disagreed: BCER and neighbouring residents are entitled to enforce the covenant, and Derreb is bound by it (para 36).',
    url: '/documents/Upper_Tribunal_Dec_2015.pdf',
    type: 'pdf',
  },
  {
    id: 'appeal-2016',
    title: 'Appeal decision, November 2016 (application 15/2819/F)',
    summary:
      'Planning Inspector dismisses Derreb’s 130-home scheme because it would not make adequate provision for affordable housing.',
    url: '/documents/15_2819_F-APPEAL_DECISION-403977.pdf',
    type: 'pdf',
  },
  {
    id: 'tribunal-2017',
    title: 'Upper Tribunal decision, 2017–2018 ([2017] UKUT 209 (LC))',
    summary:
      'The Tribunal would relax the covenant only on strict terms: no more than 130 homes, no motor vehicles through the Cator Estate (pedestrians, cycles and mobility scooters only) and height limits near neighbours (para 135). Derreb refused those terms, no order relaxing the covenant was made (para 156), and Derreb was ordered to pay residents’ costs (para 158).',
    url: '/documents/Upper_Tribunal.pdf',
    type: 'pdf',
  },
  {
    id: 'mol-review',
    title: 'RBG Metropolitan Open Land review (November 2025)',
    summary:
      'The council’s review of Metropolitan Open Land (MOL) in the borough, for reference. The Huntsman site is not designated MOL.',
    url: '/documents/RBG_MOL_REVIEW.pdf',
    type: 'pdf',
  },
]
