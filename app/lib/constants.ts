export const BUSINESS = {
  name: 'RJP Farriery Ltd',
  owner: 'Richard Phillips DWCF',
  qualification: 'DWCF',
  qualificationFull:
    'Diploma of the Worshipful Company of Farriers — the highest UK farriery qualification',
  location: 'Bromsgrove, West Midlands, UK',
  phone: '+44 7957 269113',
  phoneTel: 'tel:+447957269113',
  whatsapp: 'https://wa.me/447957269113',
  rating: 5.0,
  serviceAreas: [
    'Bromsgrove',
    'Birmingham',
    'Worcestershire',
    'Warwickshire',
    'Staffordshire',
  ],
  workingHours: 'Monday – Saturday, 7am – 6pm',
} as const;

export const SERVICE_TYPES = [
  'Hot Shoeing',
  'Cold Shoeing',
  'Trimming',
  'Corrective',
  'Emergency',
  'Other',
] as const;

export type ServiceType = (typeof SERVICE_TYPES)[number];
