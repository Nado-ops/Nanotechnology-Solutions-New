export const company = {
  name: 'Nanotechnology IT Solutions',
  shortName: 'Nanotechnology',
  tagline: 'Connect. Secure. Support. Transform.',
  phone: '087 265 3701',
  phoneHref: 'tel:+27872653701',
  whatsapp: '072 825 4536',
  whatsappNumber: '27728254536',
  whatsappUrl: 'https://wa.me/27728254536',
  email: 'info@nanotechnology6.co.za',
  address: '409 Imam Haron Road, Lansdowne, Cape Town',
  hours: 'Monday–Friday, 08:00–17:00',
  serviceArea: 'South Africa Nationwide',
  headOfficeCity: 'Cape Town',
  country: 'South Africa',
  nationwideSupport: true,
  serviceAreaStatement: 'Serving schools, universities, colleges, QCTO-accredited providers, training organisations and skills-development institutions across South Africa.',
  nationwideServicesStatement: 'Nationwide IT infrastructure, education technology, cloud, software and creative services.',
  website: 'https://nanotechnology6.co.za',
  supportEmail: '',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=409+Imam+Haron+Road+Lansdowne+Cape+Town',
  social: { facebook: '', linkedin: '', instagram: '' },
} as const

/** What a consultation costs. Shown on the booking page before people fill in the form. */
export const consultation = {
  fee: 'R750',
  length: 'one hour',
} as const

/**
 * Contact and support forms send each enquiry to the Work Hub CRM as a new lead.
 * The form key comes from Work Hub → CRM pipeline → Website forms → "Get form code" (the part after key=).
 * It is not a secret: it only works for forms on this website's own domain.
 */
export const workHub = {
  leadsUrl: 'https://workhub.nadeemariefdien374.workers.dev/api/leads',
  formKey: '815cf514-a4ce-47f2-bd1c-2228a8347086',
} as const
