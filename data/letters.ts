import { application } from './application'

export interface LetterTemplate {
  id: string
  title: string
  description: string
  subject: string
  // Placeholders: {{name}}, {{address}}, {{email}}
  body: string
}

const header = `To: ${application.caseOfficer}, Case Officer
${application.councilAddress}

Application ref: ${application.reference}
Site: ${application.site}
Proposal: ${application.homes} dwellings (${application.flats} apartments and ${application.houses} houses). Applicant: ${application.applicant}.`

const signOff = `Yours sincerely,

{{name}}
{{address}}
{{email}}`

export const letterTemplates: LetterTemplate[] = [
  {
    id: 'objection',
    title: 'Objection to the application',
    description:
      'A short objection covering the main planning grounds. Please edit it: add how the scheme would affect you personally, and delete anything you do not agree with.',
    subject: `Objection to planning application ${application.reference}, The Huntsman Sports Club, Manor Way`,
    body: `${header}

Dear Mr Harris,

I object to this application and ask the Council to refuse it, for the following planning reasons.

1. Density and character. ${application.homes} homes on ${application.siteHectares} hectares is about ${application.densityPerHectare} homes per hectare, almost double any previous scheme for this site and above the 240 indicated in the draft Local Plan allocation P8-KM2. The Kidbrooke SPD (para 3.8) says the lowest density should be adjacent to the Blackheath Conservation Area. The scheme is out of character with the Cator Estate and harms the setting of the Blackheath Park Conservation Area, contrary to Core Strategy Policies DH1, DH3 and DH(h).

2. Height and loss of daylight. Blocks of up to six storeys would overbear on neighbouring two-storey homes. The applicant's own daylight report records about 107 neighbouring windows failing BRE guidance. No home on the Cator Estate was tested, and there are no verified views from the conservation area.

3. Unsafe access. The proposed vehicle link onto Manor Way / Brooklands Park is at the same narrow, right-angled bend that the Inspector found unsafe in appeal APP/E5330/A/13/2198251 (2014, paras 36 and 40), for a scheme half this size. No road safety audit or junction assessment has been provided, and the application documents contradict each other on who could use this access. The draft Local Plan allocation provides only a pedestrian connection here.

4. Private estate roads and parking. The Cator Estate roads are private and have not been assessed at all. Only ${application.parkingSpaces} parking spaces are proposed for ${application.homes} homes, with no visitor parking, so overspill parking and through-traffic on the estate are likely.

5. Environment. The applicant's own Biodiversity Net Gain report shows a net habitat loss of about 30% and admits the scheme does not meet the Environment Act 2021. 20 trees and 3 tree groups would be removed.

[Add here, in your own words, how the development would affect you: your outlook, light, privacy, road or walk to school.]

Please notify me of the committee date.

${signOff}`,
  },
  {
    id: 'extension',
    title: 'Request to extend the consultation period',
    description:
      'Asks the council to extend the comment period to 31 January 2027, given the size of the application and the Christmas holidays.',
    subject: `Request to extend consultation period: application ${application.reference}`,
    body: `${header}

Dear Mr Harris,

I ask the Council to extend the period for public comments on this application to no earlier than 31 January 2027, and to confirm this in writing.

- The application comprises 80 documents running to about 2,900 pages, including two transport assessments and a 125-page daylight report. No resident can read and respond to this properly in 21 days.
- At least seven key documents, including the Deed of Grant of Vehicular Right of Way and the Proposed Visuals, are scanned images with no searchable text, which disadvantages older and disabled residents.
- The application was validated on ${application.validatedOn}. A 21-day period would close in mid-December and run into Christmas and New Year.
- The determination date is ${application.decisionDueBy}, so an extension to 31 January 2027 would not delay the Council's decision.

I also ask the Council to publish searchable versions of the scanned documents, and to re-consult neighbours in full if amended documents are submitted.

${signOff}`,
  },
]
