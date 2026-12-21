export const CLINIC_INFO = {
  name: 'SANAP DENTAL CLINIC',
  displayName: 'Sanap Dental Clinic',
  location: 'Nairobi, Kenya',
  phoneDisplay: '0701140301',
  phoneHref: 'tel:+254701140301',
  whatsappNumber: '254701140301',
  whatsappBaseUrl: 'https://wa.me/254701140301',
  defaultWhatsappMessage:
    'Hello Sanap Dental Clinic. I have seen your website and would like to enquire about your dental services and book an appointment.',
  // Update these fields once the exact clinic street address and Google Maps embed URL are ready.
  mapAddressLabel: 'Exact street address to be added — Nairobi, Kenya',
  mapEmbedUrl: '',
};

export function buildWhatsAppUrl(message: string): string {
  return `${CLINIC_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const CLINIC_IMAGES = {
  heroDentist: '/src/assets/images/hero_dentist_patient_1797840053138.jpg',
  treatmentRoom: '/src/assets/images/clinic_treatment_room_1797840052805.jpg',
  equipmentXray: '/src/assets/images/dental_equipment_xray_1797840054362.jpg',
  teethCleaning: '/src/assets/images/teeth_cleaning_care_1797840053841.jpg',
  smilingPatient: '/src/assets/images/smiling_patient_result_1797840052631.jpg',
  receptionLounge: '/src/assets/images/dental_reception_lounge_1797840053500.jpg',
} as const;

export interface PriceItem {
  id: string;
  service: string;
  price: string;
  summary: string;
}

export const PRICE_LIST: PriceItem[] = [
  {
    id: 'consultation',
    service: 'Dental Consultation',
    price: 'KES 1,000–2,000',
    summary: 'Full oral examination and personalised care discussion',
  },
  {
    id: 'xray',
    service: 'Dental X-ray',
    price: 'KES 1,000–2,500',
    summary: 'Clear diagnostic imaging to assess teeth and roots',
  },
  {
    id: 'scaling',
    service: 'Scaling & Polishing',
    price: 'KES 3,000–6,000',
    summary: 'Professional plaque removal and smooth polishing',
  },
  {
    id: 'filling',
    service: 'Dental Filling',
    price: 'KES 4,000–7,000',
    summary: 'Durable restoration for chipped or decayed teeth',
  },
  {
    id: 'extraction',
    service: 'Tooth Extraction',
    price: 'KES 3,000–5,000',
    summary: 'Gentle removal with attentive comfort care',
  },
  {
    id: 'root-canal',
    service: 'Root Canal Treatment',
    price: 'KES 15,000–30,000',
    summary: 'Relief from deep tooth pain while preserving your tooth',
  },
  {
    id: 'whitening',
    service: 'Teeth Whitening',
    price: 'KES 10,000–20,000',
    summary: 'Brightening treatment for a confident, fresh smile',
  },
  {
    id: 'braces',
    service: 'Dental Braces',
    price: 'From KES 80,000',
    summary: 'Teeth alignment plans tailored to your bite goals',
  },
  {
    id: 'pharmacy',
    service: 'Pharmacy / Dental Medication',
    price: 'Depends on prescription',
    summary: 'Prescribed oral medications and supportive care items',
  },
];

export type ServiceCategory = 'all' | 'preventive' | 'restorative' | 'cosmetic' | 'specialized';

export interface DentalServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  description: string;
  priceNote?: string;
  iconName:
    | 'stethoscope'
    | 'clipboard'
    | 'sparkles'
    | 'shield'
    | 'heart-handshake'
    | 'activity'
    | 'sun'
    | 'smile'
    | 'scan'
    | 'droplets'
    | 'baby'
    | 'pill';
  image?: string;
}

export const DENTAL_SERVICES: DentalServiceItem[] = [
  {
    id: 'general-consultation',
    number: '01',
    title: 'General Dental Consultation',
    category: 'preventive',
    categoryLabel: 'Preventive',
    description:
      'A thorough, unhurried assessment of your teeth, gums, and jaw with clear guidance on your best treatment options.',
    priceNote: 'KES 1,000–2,000',
    iconName: 'stethoscope',
  },
  {
    id: 'dental-checkups',
    number: '02',
    title: 'Dental Checkups',
    category: 'preventive',
    categoryLabel: 'Preventive',
    description:
      'Routine oral health visits designed to catch minor concerns early and help you maintain a comfortable, healthy smile.',
    priceNote: 'KES 1,000–2,000',
    iconName: 'clipboard',
  },
  {
    id: 'teeth-cleaning',
    number: '03',
    title: 'Teeth Cleaning and Scaling',
    category: 'preventive',
    categoryLabel: 'Preventive',
    description:
      'Gentle removal of plaque, tartar, and surface stains followed by polishing to leave your teeth feeling clean and fresh.',
    priceNote: 'KES 3,000–6,000',
    iconName: 'sparkles',
    image: CLINIC_IMAGES.teethCleaning,
  },
  {
    id: 'dental-fillings',
    number: '04',
    title: 'Dental Fillings',
    category: 'restorative',
    categoryLabel: 'Restorative',
    description:
      'Strong, natural-looking restorations that repair cavities and protect vulnerable teeth from further wear or sensitivity.',
    priceNote: 'KES 4,000–7,000',
    iconName: 'shield',
  },
  {
    id: 'tooth-extractions',
    number: '05',
    title: 'Tooth Extractions',
    category: 'restorative',
    categoryLabel: 'Restorative',
    description:
      'Safe and gentle removal of severely damaged or problematic teeth with careful aftercare instructions for smooth recovery.',
    priceNote: 'KES 3,000–5,000',
    iconName: 'heart-handshake',
  },
  {
    id: 'root-canal',
    number: '06',
    title: 'Root Canal Treatment',
    category: 'restorative',
    categoryLabel: 'Restorative',
    description:
      'Targeted endodontic care to eliminate infection, soothe discomfort, and preserve your natural tooth structure.',
    priceNote: 'KES 15,000–30,000',
    iconName: 'activity',
  },
  {
    id: 'teeth-whitening',
    number: '07',
    title: 'Teeth Whitening',
    category: 'cosmetic',
    categoryLabel: 'Cosmetic & Alignment',
    description:
      'Safe in-clinic brightening designed to gently lift everyday staining and refresh the natural radiance of your smile.',
    priceNote: 'KES 10,000–20,000',
    iconName: 'sun',
  },
  {
    id: 'dental-braces',
    number: '08',
    title: 'Dental Braces',
    category: 'cosmetic',
    categoryLabel: 'Cosmetic & Alignment',
    description:
      'Structured orthodontic alignment for teens and adults seeking straighter teeth and improved bite comfort.',
    priceNote: 'From KES 80,000',
    iconName: 'smile',
  },
  {
    id: 'dental-xrays',
    number: '09',
    title: 'Dental X-rays',
    category: 'specialized',
    categoryLabel: 'Diagnostics & Care',
    description:
      'Accurate diagnostic imaging to inspect roots, bone support, and hidden cavities before recommending any procedure.',
    priceNote: 'KES 1,000–2,500',
    iconName: 'scan',
    image: CLINIC_IMAGES.equipmentXray,
  },
  {
    id: 'gum-disease',
    number: '10',
    title: 'Gum Disease Treatment',
    category: 'preventive',
    categoryLabel: 'Preventive',
    description:
      'Focused care for bleeding, swollen, or tender gums along with practical daily hygiene steps to protect your gums long term.',
    iconName: 'droplets',
  },
  {
    id: 'paediatric-dentistry',
    number: '11',
    title: 'Paediatric Dentistry',
    category: 'specialized',
    categoryLabel: 'Diagnostics & Care',
    description:
      'Calm, patient-friendly visits tailored for children to build positive dental habits from their very first checkup.',
    iconName: 'baby',
  },
  {
    id: 'dental-pharmacy',
    number: '12',
    title: 'Dental Pharmacy and Medication',
    category: 'specialized',
    categoryLabel: 'Diagnostics & Care',
    description:
      'Convenient access to prescribed dental medications and oral care essentials recommended during your clinic visit.',
    priceNote: 'Depends on prescription',
    iconName: 'pill',
  },
];

export const SERVICE_FILTER_OPTIONS: { key: ServiceCategory; label: string }[] = [
  { key: 'all', label: 'All Services' },
  { key: 'preventive', label: 'Preventive' },
  { key: 'restorative', label: 'Restorative' },
  { key: 'cosmetic', label: 'Cosmetic & Alignment' },
  { key: 'specialized', label: 'Diagnostics & Care' },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Affordable Dental Care',
    description:
      'Upfront indicative pricing in Kenyan Shillings so you can plan your visit clearly before treatment begins.',
  },
  {
    number: '02',
    title: 'Patient Comfort & Satisfaction',
    description:
      'Every consultation and procedure is paced gently with calm communication to keep you relaxed throughout your visit.',
  },
  {
    number: '03',
    title: 'Professional Approach',
    description:
      'Clean, well-maintained treatment spaces and attentive oral care focused on long-term comfort and clarity.',
  },
  {
    number: '04',
    title: 'Friendly Service',
    description:
      'A welcoming team ready to answer your questions patiently—whether in person, by phone, or on WhatsApp.',
  },
  {
    number: '05',
    title: 'Convenient Appointment Booking',
    description:
      'Pick your preferred date and time online and send your request directly to our WhatsApp line in seconds.',
  },
  {
    number: '06',
    title: 'Commitment to Oral Health',
    description:
      'Practical oral health guidance alongside every visit so you leave confident about caring for your smile at home.',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  src: string;
  alt: string;
  featured?: boolean;
  cropClass?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'treatment-room',
    title: 'Modern Treatment Suite',
    category: 'Treatment Room',
    caption: 'Bright, spotless dental treatment room designed around hygiene and calm patient comfort.',
    src: CLINIC_IMAGES.treatmentRoom,
    alt: 'Modern clean dental treatment room with white and turquoise ergonomic dental chair',
    featured: true,
  },
  {
    id: 'patient-consultation',
    title: 'Patient-Centred Care',
    category: 'Consultation',
    caption: 'Friendly dentist guiding a patient through treatment comfortably in our Nairobi clinic.',
    src: CLINIC_IMAGES.heroDentist,
    alt: 'Friendly dentist attending to a smiling patient inside Sanap Dental Clinic',
  },
  {
    id: 'diagnostic-tools',
    title: 'Digital Diagnostics & Sterilised Tools',
    category: 'Equipment',
    caption: 'Well-prepared instruments and clear digital imaging to support thorough dental assessments.',
    src: CLINIC_IMAGES.equipmentXray,
    alt: 'Sterilised stainless steel dental instruments beside a digital X-ray screen',
  },
  {
    id: 'oral-education',
    title: 'Oral Health Guidance',
    category: 'Dental Care',
    caption: 'Clear, hands-on explanations so patients understand every step of their daily care and treatment.',
    src: CLINIC_IMAGES.teethCleaning,
    alt: 'Dentist explaining daily oral care with a dental model to a smiling patient',
  },
  {
    id: 'confident-smile',
    title: 'Healthy, Confident Smiles',
    category: 'Smiling Patient',
    caption: 'Dedicated to helping every visitor leave feeling reassured, comfortable, and confident.',
    src: CLINIC_IMAGES.smilingPatient,
    alt: 'Smiling young Kenyan woman seated comfortably in a bright modern clinic lounge',
    cropClass: 'object-[35%_42%] scale-[1.68] origin-[35%_42%]',
  },
  {
    id: 'reception-area',
    title: 'Welcoming Reception Lounge',
    category: 'Clinic Space',
    caption: 'A serene, airy waiting lounge that makes every visit feel relaxed from the moment you arrive.',
    src: CLINIC_IMAGES.receptionLounge,
    alt: 'Clean modern dental clinic reception desk and calm waiting lounge with natural light',
    featured: true,
  },
];

export const ABOUT_HIGHLIGHTS = [
  'Patient-centred care tailored to your comfort',
  'Professional dental services in a calm setting',
  'Affordable, clearly shared treatment options',
  'Clean and comfortable clinic surroundings',
  'Friendly customer service from arrival to follow-up',
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Our Prices', href: '#prices' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact Us', href: '#contact' },
];
