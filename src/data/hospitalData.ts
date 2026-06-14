/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Doctor, Specialty, Room, HealthPackage, Testimonial } from '../types';

export const MEDICAL_SPECIALTIES: Specialty[] = [
  {
    id: 'laparoscopy',
    name: 'Center for Minimally Invasive Surgery & Laparoscopy',
    icon: 'Cpu',
    shortDesc: 'Pioneering keyhole surgeries with premium laparoscopic systems, minimizing pain and promoting rapid, same-day recovery.',
    longDesc: 'Our state-of-the-art Center for Minimally Invasive Surgery utilizes advanced robotic-assisted high-definition laparoscopy tower telemetry. We specialize in performing complex abdominal and visceral reconstructions with minimal incisions, ensuring excellent clinical safety, faster wound healing, and minimal scar tissue formation.',
    procedures: [
      'Laparoscopic Cholecystectomy (Gallbladder Removal)',
      'Laparoscopic Appendectomy & Hernia Repair (IPOM/TAPP)',
      'Single-Incision Keyhole Surgery',
      'Advanced Diagnostic & Therapeutic Laparoscopy'
    ],
    imagingTech: [
      'Ultra-HD video 4K Laparoscopic Towers',
      'Full Spectrum Intraoperative Imaging systems',
      'Advanced Vessel Sealing and Energy devices'
    ]
  },
  {
    id: 'gastroenterology',
    name: 'Surgical Gastroenterology & Gastro Care',
    icon: 'Brain', // Fits central digestive nervous alignment
    shortDesc: 'Comprehensive care for complex gastrointestinal tract issues, liver disease, and advanced bariatric clinical modalities.',
    longDesc: 'The Gastrointestinal Surgery wing offers world-class diagnostic, interventional, and therapeutic services for the entire digestive tract. Led by specialized hepatobiliary and surgical oncology faculty, the department handles complex metabolic restorations, bowel reconstructions, and severe acute abdominal pain emergencies with impeccable excellence.',
    procedures: [
      'Surgical Resection for Gastrointestinal Malignancies',
      'Anti-reflux (Nissen Fundoplication) surgery',
      'Bariatric & Metabolic Weight-loss surgery',
      'Complex Hepato-Pancreato-Biliary (HPB) surgery'
    ],
    imagingTech: [
      'High-resolution fMRI Contrast profiling',
      'Intraoperative Ultrasound systems',
      'Advanced tissue-perfused vascular mapping'
    ]
  },
  {
    id: 'endoscopy',
    name: 'Advanced Endoscopy & Diagnostic Suite',
    icon: 'ShieldAlert',
    shortDesc: 'Precision diagnostic and interventional endoscopy to treat internal gastrointestinal pathways without structural incisions.',
    longDesc: 'Using ultra-flexible, high-magnification narrow-band imaging (NBI) endoscopes, our specialist team performs pain-free endoscopic procedures. This allows for precise, ultra-early detection of organic tract lesions, polyps, and internal inflammation without requiring traditional surgical incisions.',
    procedures: [
      'Diagnostic Upper GI Endoscopy (Oesophago-Gastro-Duodenoscopy)',
      'Therapeutic Colonoscopy & Polypectomy',
      'Endoscopic Variceal Ligation (EVL) & Banding',
      'Foreign Body Extraction & Stricture Dilation'
    ],
    imagingTech: [
      'High-Definition Flexible Videoscopes',
      'Narrow-Band Imaging (NBI) Mucosal Profiling',
      'Precision Carbon Dioxide Insufflation devices'
    ]
  },
  {
    id: 'cancer-surgery',
    name: 'Cancer Surgery & Precision Surgical Oncology',
    icon: 'GitBranch',
    shortDesc: 'Organ-sparing oncological resections and targeted surgical care for solid tumors with high-precision resection standards.',
    longDesc: 'Our Integrated Surgical Oncology team follows strict international guidelines to ensure complete, margin-free oncological resections of solid organ tumors. We collaborate with precision oncology colleagues to offer combined intraoperative therapies, multi-disciplinary tumor board assessments, and premium post-operative healing paths.',
    procedures: [
      'Radical Gastrectomy & Esophagectomy',
      'Laparoscopic Colorectal Cancer Resection (Colectomy)',
      'Oncoplastic Breast-Conserving and Radical Surgeries',
      'Hepatic Metastasectomy & Complex Whipple Procedure'
    ],
    imagingTech: [
      'Molecular Tumor Biomaker Profiling',
      'Dynamic Intraoperative Fluoroscopy guidance',
      'High-Resolution Sentinel Node Mapping systems'
    ]
  },
  {
    id: 'laser-surgery',
    name: 'Advanced Laser Surgery & Proctology',
    icon: 'Heart',
    shortDesc: 'Incisionless, sutureless high-precision medical laser therapies for immediate relief from painful anorectal ailments.',
    longDesc: 'The Proctology Center at Sharada Laparoscopy Hospital leverages medical diode laser technology to deliver pain-free, scarless therapeutic solutions. Laser surgery avoids the need for traditional packing, reduces infection risk to near zero, and lets patients return to normal active life within 24 hours of treatment.',
    procedures: [
      'Laser Hemorrhoidoplasty (LHP) for severe Piles',
      'Laser Sphincterotomy for Anal Fissure',
      'Laser Ablation of Pilonidal Sinus (LHP/FiLaC)',
      'Advanced Laser Fistula Closure (FiLaC)'
    ],
    imagingTech: [
      'High-precision Medical Diode Lasers (1470nm wavelength)',
      'High-Definition Digital Anoscopy towers',
      'Transrectal high-frequency Ultrasound systems'
    ]
  },
  {
    id: 'general-trauma',
    name: 'General Surgery, Emergency & Trauma Care',
    icon: 'Bone',
    shortDesc: '24/7 dedicated acute general surgeries, critical trauma procedures, and comprehensive wound management services.',
    longDesc: 'Our primary general surgical trauma center operates 24 hours a day, 365 days a year to manage complex multi-system physical stresses, acute appendicitis, bowel perforations, and emergency organ failures. Our trauma resuscitation team is equipped with direct cardiac and vascular response suites to save lives in crucial golden hours.',
    procedures: [
      'Emergency Laparotomy and Visceral Repair',
      'Acute Hernia Strangulation Releases & Hernioplasty',
      'Complex Abscess Drainage and Advanced Wound Debridement',
      'Thyroidectomy and Soft Tissue Swelling Excision'
    ],
    imagingTech: [
      '24/7 Point-of-Care FAST Ultrasound diagnostics',
      'Dynamic High-Speed Digital Radiography system',
      'Continuous Bedside Multiparameter Vital Telemetry'
    ]
  },
  {
    id: 'urology',
    name: 'Center for Urology & Kidney Care',
    icon: 'Activity',
    shortDesc: 'Advanced urological diagnostics, laser stone removal, and high-precision kidney/prostate surgical treatment.',
    longDesc: 'Our Center for Urology & Kidney Care provides advanced treatments for kidney stones, prostate disorders, bladder issues, uro-oncology, and renal transplantation. Led by specialized urologists certified by premier institutions, we employ state-of-the-art lithotripsy and keyhole techniques to ensure rapid recovery.',
    procedures: [
      'Laparoscopic & Open Renal Surgery',
      'Laser Lithotripsy for Kidney Stones (URSL/RIRS)',
      'Transurethral Resection of Prostate (TURP)',
      'Uro-Oncological Cancer Surgeries & Transplant Support'
    ],
    imagingTech: [
      'Advanced Endourology Laser Towers',
      'High-Definition Flexible Cystoscopy',
      'Intraoperative Fluoroscopy Guidance'
    ]
  },
  {
    id: 'cardiology',
    name: 'Interventional Cardiology & Critical Heart Care',
    icon: 'Heart',
    shortDesc: 'State-of-the-art heart care led by renowned interventional cardiologist Dr. Attada Prudhvi Raj every Saturday.',
    longDesc: 'Our Interventional Cardiology department provides dedicated, comprehensive consultation and advanced therapy for heart-related clinical conditions. Expert care is offered under the leadership of renowned Interventional Cardiologist Dr. Attada Prudhvi Raj, utilizing modern clinical screening, cardiac monitoring protocols, and blood pressure/vessel mapping.',
    procedures: [
      'Comprehensive Cardiac Screening & Risk Assessment',
      'Hypertension & Coronary Artery Disease Management',
      'Clinical Electrocardiography (ECG) and Pulse Analysis',
      'Preventive Cardio-Metabolic Care & Treatment Protocols'
    ],
    imagingTech: [
      'High-Resolution Bedside ECG & Cardiac Monitors',
      'Advanced Point-of-Care Ultrasound & Echo Diagnostics',
      'Vascular Blood Pressure Telemetry Profiling systems'
    ]
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr_d_ajay_sravanth',
    name: 'Dr. D Ajay Sravanth',
    specialtyId: 'laparoscopy',
    specialtyName: 'Center for Minimally Invasive Surgery & Laparoscopy',
    role: 'Consultant General & Laparoscopic Surgeon',
    image: '/doctors/dr_ajay.jpeg',
    rating: 4.98,
    education: [
      'MBBS - Dr. NTR University of Health Sciences',
      'DNB (General Surgery) - National Board of Examinations, New Delhi',
      'FMAS (Fellowship in Minimal Access Surgery)',
      'Fellow in Surgical Gastroenterology'
    ],
    availability: ['Mon - Sat, 10:00 AM - 01:30 PM', 'Mon - Sat, 05:00 PM - 08:30 PM', '24/7 Emergency & Trauma Coverage'],
    bio: 'Dr. D Ajay Sravanth (MBBS, DNB, FMAS) is a highly distinguished and celebrated Consultant General and Laparoscopic Surgeon. Specializing in advanced minimally invasive keyhole procedures and surgical gastroenterology, Dr. Sravanth is recognized for his clinical precision, high surgical success rate, and friendly patient-first approach to recovery.',
    featured: true
  },
  {
    id: 'dr_p_sreenivasulu_reddy',
    name: 'Dr. P Sreenivasulu Reddy',
    specialtyId: 'cancer-surgery',
    specialtyName: 'Cancer Surgery & Precision Surgical Oncology',
    role: 'Cancer Specialist & Radiation Oncologist',
    image: '/doctors/dr_sreenivasulu.png',
    rating: 4.97,
    education: [
      'MBBS - Dr. NTR University of Health Sciences',
      'MD in Radiation Oncology',
      'DNB in Radiation Oncology'
    ],
    availability: ['Mon - Sat, 11:30 AM - 03:30 PM', 'Mon - Sat, 06:30 PM - 08:30 PM'],
    bio: 'Dr. P Sreenivasulu Reddy (MBBS, MD, DNB) is an exceptionally reputable Cancer Specialist & Radiation Oncologist. Specializing in advanced oncology, solid tumor diagnostics, target radiation designs, and multidisciplinary clinical treatments, Dr. Reddy combines supreme precision with compassionate clinical safety.',
    featured: true
  },
  {
    id: 'dr_sai_kishore_arigela',
    name: 'Dr. Sai Kishore Arigela',
    specialtyId: 'urology',
    specialtyName: 'Center for Urology & Kidney Care',
    role: 'Consultant Urologist, Uro Oncologist, Laparoscopic & Transplant Surgeon',
    image: '/doctors/dr_sai_kishore.jpeg',
    rating: 4.98,
    education: [
      'MCh Urology - Christian Medical College (CMC), Vellore',
      'MS (General Surgery)',
      'Fellow in Laparoscopic & Renal Transplant Surgery'
    ],
    availability: ['Mon - Sat, 10:00 AM - 01:30 PM', 'Mon - Sat, 05:00 PM - 08:30 PM'],
    bio: 'Dr. Sai Kishore Arigela (MCh Urology - CMC Vellore) is an exceptionally distinguished Consultant Urologist, Uro Oncologist, and Laparoscopic & Renal Transplant Surgeon. He holds his specialization from the premier Christian Medical College, Vellore and brings pristine clinical care to Narsipatnam.',
    featured: true
  },
  {
    id: 'dr_g_ghana_shyam',
    name: 'Dr. G Ghana Shyam',
    specialtyId: 'gastroenterology',
    specialtyName: 'Surgical Gastroenterology & Gastro Care',
    role: 'Consultant Gastroenterologist & Hepatologist',
    image: '/doctors/dr_ghana_shyam.png',
    rating: 4.96,
    education: [
      'DM in Gastroenterology',
      'MD in General Medicine',
      'Fellowship in Advanced Therapeutic Hepatology'
    ],
    availability: ['Mon - Sat, 10:00 AM - 01:30 PM', 'Mon - Sat, 05:00 PM - 08:30 PM'],
    bio: 'Dr. G Ghana Shyam (DM Gastroenterology) is a highly experienced Consultant Gastroenterologist & Hepatologist. He specializes in clinical gastroenterology, advanced liver disease treatments, therapeutic endoscopies, and comprehensive gastrointestinal diagnostics.',
    featured: true
  },
  {
    id: 'dr_attada_prudhvi_raj',
    name: 'Dr. Attada Prudhvi Raj',
    specialtyId: 'cardiology',
    specialtyName: 'Interventional Cardiology & Critical Heart Care',
    role: 'Interventional Cardiologist',
    image: '/doctors/dr_prudhvi_raj.png',
    rating: 4.99,
    education: [
      'MBBS - Recognized Medical Institution',
      'MD - Master of General Medicine',
      'DNB (Cardiology) - National Board of Examinations Specialization'
    ],
    availability: [
      'Every Saturday, 11:00 AM - Evening',
      'Appointments: +91 82979 87039, +91 75697 11706'
    ],
    bio: 'Dr. Attada Prudhvi Raj (MBBS, MD, DNB) is a highly accomplished Interventional Cardiologist. Specializing in coronary heart health, cardiac diagnostics, and clinical preventive therapies, he provides world-class diagnostic consults at Sharada Hospital in Narsipatnam every Saturday to support a healthy heart and active lifestyle.',
    featured: true
  }
];

export const ROOMS: Room[] = [
  {
    id: 'deluxe-private',
    name: 'Private Clinical Recovery Room',
    description: 'A cozy, fully private recovery room designed for patient healing and direct clinical monitoring. Fully sterile with clean ventilation, advanced patient adjustment controls, and comfortable companion seating.',
    image: '/rooms/private_suite.jpg',
    amenities: [
      'Fully adjustable recovery bed with customizable medical support',
      'Adjacent rest seating for family members or patient companion',
      'Centrally air-conditioned with clean air circulation filters',
      'Bedside nurse call panel and vital indicators',
      'Private clean en-suite washroom and diagnostic monitoring support'
    ],
    sqft: 380,
    tier: 'Private Room'
  },
  {
    id: 'semi-private-room',
    name: 'Shared Healing Room',
    description: 'A hygienic, spacious shared chamber styled to optimize cost-efficiency without compromising medical tracking, infection control, or general clinical safety.',
    image: '/rooms/shared_suite.jpg',
    amenities: [
      'Advanced manual-crank therapeutic adjustable beds',
      'Opaque privacy dividers and acoustic baffle panels',
      'Independent bedside console cabinets and nurse indicators',
      'Access to hygienic shared clinical restroom',
      'Ambient lighting tuned to stress-free natural wavelengths'
    ],
    sqft: 320,
    tier: 'Shared Room'
  }
];

// Re-using HealthPackage interface schema for diagnostic scan reference, though we will remove pricing section
export const HEALTH_PACKAGES: HealthPackage[] = [
  {
    id: 'preventive-gastric',
    name: 'Basic Health Package',
    price: '$75',
    description: 'A foundational preventative health profiling protocol assessing vital liver markers, biochemical status, and general digestion safety.',
    features: [
      'Complete Blood Picture (CBP)',
      'Liver Function Tests (LFT)',
      'Blood Urea & Serum Creatinine checks',
      'Doctor Consultation & Lifestyle advisory'
    ],
    targetAudience: 'Recommended for annual preventive tracking in adult patients.'
  }
];

export const CLINICAL_METRICS = [
  { value: '10,000+', label: 'Successful Procedures', desc: 'Over a decade of clinical surgical precision, bringing optimal outcomes to thousands.' },
  { value: '24/7', label: 'Emergency & Trauma Care', desc: 'Continuous surgical, anesthesiology, and triage presence to manage severe acute crises.' },
  { value: '100%', label: 'Incisionless Laser Support', desc: 'Equipped with direct high-end 1470nm laser generators for sutureless proctology care.' },
  { value: 'Zero', label: 'Compromise on Safety', desc: 'Double-scrubbed sterility theatres and isolated recovery wards protecting our patients.' }
];

export const ACCORDION_FAQS = [
  {
    question: 'What advantages does Laparoscopic (Keyhole) Surgery offer over open surgery?',
    answer: 'Laparoscopic surgery is performed through tiny 5-10mm keyhole incisions instead of large open cuts. This translates dramatically to less post-operative pain, negligible blood loss, faster wound healing, exceptionally short hospital stay (often discharged within 24 hours), and minimal outer scarring.'
  },
  {
    question: 'Are Laser treatments for Piles, Fissures, and Fistulas painful?',
    answer: 'No. Laser surgeries are advanced, minimally invasive treatments that do not require any cutting or heavy suturing. Under sedation or local anesthesia, the laser target energy seals the abnormal tissues instantly. Post-operative pain is minimal, there are no open wounds, and patients can typically stand up and go home the same afternoon.'
  },
  {
    question: 'How do I schedule an emergency consultation or trauma admission?',
    answer: 'Our Emergency and Trauma Desk is open 24 hours a day, 7 days a week, 365 days a year. You can bring any acute patient directly to our casualty wing. Our on-duty surgeons are continuously on standby to perform life-saving surgeries immediately.'
  },
  {
    question: 'Does Sharada Laparoscopy Hospital accept cashless insurance panel networks?',
    answer: 'Yes. We participate heavily in cashless corporate hospitalization claims and government-approved welfare networks. Our dedicated insurance desk handles all document submissions, pre-authorizations, and standard billing clearances to keep your experience stress-free.'
  }
];
