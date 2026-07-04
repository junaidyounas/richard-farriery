export const BUSINESS = {
  name: 'Rowland Farriers Ltd',
  owner: 'Pip Rowland',
  ownerFirstName: 'Pip',
  qualification: 'WCF Prize Winner',
  qualificationFull:
    'Winner of 2 national Worshipful Company of Farriers prizes',
  qualificationShort: '2× National WCF Prize Winner',
  location: 'Badsey Lane, Evesham WR11 7EL',
  phone: '+44 7922 456442',
  phoneTel: 'tel:+447922456442',
  whatsapp: 'https://wa.me/447922456442',
  serviceAreas: [
    'Evesham',
    'Pershore',
    'Broadway',
    'Worcester',
    'Worcestershire',
  ],
  workingHours: '6-day working week',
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
