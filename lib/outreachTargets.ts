/**
 * Ready-made client targets for Admin → Client Outreach. Pick one or more
 * instead of typing. Edit this list freely: each `target` is the sentence sent
 * to the AI finder, `group` is the heading the chip appears under.
 */
export interface OutreachTarget {
  label: string
  target: string
  group: string
}

export const OUTREACH_TARGETS: OutreachTarget[] = [
  // ProTrac — garments production tracking
  { group: 'ProTrac (Garments)', label: 'Garment factories · Gazipur', target: 'Garment manufacturing factories in Gazipur, Bangladesh that run sewing lines and could use production tracking software' },
  { group: 'ProTrac (Garments)', label: 'Garment factories · Dhaka', target: 'Garment and knitwear factories in Dhaka and Savar, Bangladesh with sewing and finishing floors' },
  { group: 'ProTrac (Garments)', label: 'Garment factories · Narayanganj', target: 'Garment and knit factories in Narayanganj, Bangladesh' },
  { group: 'ProTrac (Garments)', label: 'Garment factories · Chattogram', target: 'Garment factories in Chattogram, Bangladesh, including EPZ units' },
  { group: 'ProTrac (Garments)', label: 'Buying houses · Dhaka', target: 'Garment buying houses and sourcing offices in Dhaka that follow up factory production' },

  // Other software for local businesses
  { group: 'Business software (BD)', label: 'ERP / inventory for SMEs', target: 'Small and mid-size manufacturers and traders in Bangladesh that still use Excel for inventory and billing' },
  { group: 'Business software (BD)', label: 'Schools & coaching centers', target: 'Private schools and coaching centers in Dhaka or Chattogram without a student management or online admission system' },
  { group: 'Business software (BD)', label: 'Clinics & diagnostic centers', target: 'Clinics and diagnostic centers in Bangladesh without online appointment booking or report delivery' },
  { group: 'Business software (BD)', label: 'Ecommerce brands', target: 'Bangladeshi online shops and brands with a weak or slow website who need a custom ecommerce store' },

  // International web / SaaS / automation
  { group: 'International', label: 'UK dental / clinics', target: 'Dental and private clinics in the UK without online booking on their website' },
  { group: 'International', label: 'Small agencies (outsourcing)', target: 'Small digital agencies in the UK, Australia or Canada that outsource web and Next.js development' },
  { group: 'International', label: 'Startups needing MVP', target: 'Early-stage startups looking for a developer to build a web MVP with Next.js or Laravel' },
  { group: 'International', label: 'Automation / AI chatbot', target: 'Small businesses with high customer enquiry volume that could use an AI chatbot or workflow automation' },
]
