/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { createContext, useContext, useState } from 'react';
import { Doctor, Specialty, Room } from '../types';
import { MEDICAL_SPECIALTIES, DOCTORS, ROOMS, ACCORDION_FAQS, CLINICAL_METRICS } from '../data/hospitalData';

export type Language = 'en' | 'te';

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof UI_TRANSLATIONS['en']) => string;
  specialties: Specialty[];
  doctors: Doctor[];
  rooms: Room[];
  faqs: Array<{ question: string; answer: string }>;
  metrics: Array<{ value: string; label: string; desc: string }>;
}

const UI_TRANSLATIONS = {
  en: {
    // Nav & General
    navSpecialties: 'Clinical Specialties',
    navPhysicians: 'Surgical Specialists',
    navSuites: 'Recovery Rooms',
    navFAQ: 'Patient FAQ',
    bookAppointment: 'Call Reception',
    emergencyHelpline: '24/7 CASUALTY & SURGERY HELPLINE',
    emergencyPhone: 'EMERGENCY: +91 75697 11706',
    hospitalSub: 'Hospital, Narsipatnam',
    
    // Hero
    heroBadge: 'Pioneering Surgical Precision',
    heroTitle: 'Pioneering Laparoscopic & Laser Surgical Excellence',
    heroDesc: 'Specialized in High-Success Minimally Invasive Care, Laser Proctology, and 24/7 Trauma Services in Narsipatnam.',
    heroCTAEmergency: 'Call 24/7 Emergency Support',
    heroCTAExplore: 'Explore Specialties',
    hospitalName: 'Sharada Laparoscopy Hospital',

    // Specialties Section
    specialtiesSectionTitle: 'CLINICAL DEPARTMENTS',
    specialtiesSectionSub: 'Expert Minimally Invasive Care For Better Health',
    specialtiesSectionDesc: 'Our world-class clinical departments are led by highly trained surgical faculty who utilize high-precision medical machinery and procedures.',
    viewDetails: 'View Procedures & Equipment',
    availableProcedures: 'Available Procedures:',
    equippedTech: 'Equipped Technologies:',
    procBookSlot: 'Call to Consult',

    // Doctors Section
    doctorsSectionTitle: 'SURGICAL FACULTY',
    doctorsSectionSub: 'Renowned Surgical Experts with Impeccable Excellence',
    doctorsSectionDesc: 'Consult with celebrated laparoscopic, oncology, and laser proctology specialists dedicated to your complete recovery.',
    experienceEarned: 'High Surgical Rating',
    doctorEducation: 'Education & Fellowship Credentials',
    doctorAvailability: 'Scheduled Consultation Shifts',
    doctorRequestCTA: 'Call Specialist / Doctor',

    // Suites Section
    suitesSectionTitle: 'PATIENT COMFORT SUITES',
    suitesSectionSub: 'Our Recovery Rooms: Hygienic Comfort Designed for Healing',
    suitesSectionDesc: 'Post-surgical recovery is accelerated when framed by peaceful isolation, constant clinical care, and hygienic amenities. Our private recovery rooms are engineered to promote complete physical and biological rest.',
    sqftLabel: 'SQ FT',
    statusBadge: 'RECOVERY COMFORT STATUS',
    accentsLabel: 'STANDARD ROOM COMFORT ACCENTS',
    hospitalityTitle: 'Premium Clinical Hospitality Features',
    sterilityPromise: 'Clinical Sterility Promise: All surgical rooms are double-scrubbed daily and equipped with rapid air replacement systems to ensure perfect isolation levels and full comfort.',
    suiteCode: 'RECOVERY SUITE CODE',

    // FAQ Section
    faqSectionTitle: 'PATIENT INFORMATION FAQS',
    faqSectionSub: 'Administrative & Clinical Protocols Knowledgebase',
    faqSectionDesc: 'Review detailed operational, financial, and regulatory guidelines designed to assure clinical isolation, JCI safety compliance, and direct international billing.',
    pledgeTitle: 'Biometric Record Custody Pledge',
    pledgeDesc: 'We pledge 100% compliance with HIPAA/GDPR clinical isolation protocols. Patient treatment metadata is secured inside a secure offline vault, accessible only via on-duty clinical biometric multi-factor handshakes.',

    // Appointment Form
    formTitle: 'Secure Care Portal',
    formSub: 'Schedule Your Specialty Consultation',
    formDesc: 'Submit your patient contact details below. Our administrative registration desk will reach out in under 15 minutes to confirm your active booking slot.',
    formSelectDept: 'Select Specialty Department',
    formSelectDoc: 'Select Doctor / Surgeon',
    formPatientName: 'Patient Full Name',
    formPatientEmail: 'Email Address',
    formPatientPhone: 'Primary Phone Number (WhatsApp Enabled)',
    formPrefDate: 'Preferred Consultation Date',
    formPrefTime: 'Preferred Hours Slot',
    formOptNotes: 'Clinical Symptoms or Notes (Optional)',
    formPrefNotesPlaceholder: 'Briefly mention current pain symptoms, previous diagnostics, or medical referrals...',
    formCTAConfirm: 'Confirm Secure Booking',
    formCTAWriting: 'Securing Slot...',
    formSuccessTitle: 'Appointment Slot Reserved!',
    formSuccessDesc: 'Your medical booking request was registered successfully. Our on-duty clinical coordinator will call you shortly at:',
    formSuccessId: 'CONFIRMATION ID:',
    formSuccessButton: 'Proceed back to Portal',

    // Footer
    footerDesc: 'Providing world-class multi-specialty keyhole surgeries, advanced medical diode laser proctology, and 24/7 dedicated trauma critical care in Narsipatnam.',
    footerQuickLinks: 'Quick Navigation Links',
    footerClinicalRights: 'Sharada Clinical Excellence. All Rights Reserved.',
    footerLic: 'Registered under Dr. NTR University of Health Sciences guidelines.',

    // General Label Translation
    ratingLabel: 'Rating',
    specialtySelectPh: 'Select Doctor Default Option'
  },
  te: {
    // Nav & General
    navSpecialties: 'వైద్య విభాగాలు',
    navPhysicians: 'నిపుణులైన సర్జన్లు',
    navSuites: 'రికవరీ గదులు',
    navFAQ: 'రోగుల సందేహాలు',
    bookAppointment: 'రిసెప్షన్‌కు కాల్ చేయండి',
    emergencyHelpline: '24/7 అత్యవసర శస్త్రచికిత్స హెల్ప్‌లైన్',
    emergencyPhone: 'అత్యవసర విభాగం: +91 75697 11706',
    hospitalSub: 'హాస్పిటల్, నర్సీపట్నం',

    // Hero
    heroBadge: 'ఖచ్చితమైన శస్త్రచికిత్స విధానం',
    heroTitle: 'అత్యాధునిక లాపరోస్కోపిక్ & లేజర్ శస్త్రచికిత్స వైద్యం',
    heroDesc: 'నర్సీపట్నంలో 100% విజయవంతమైన కీహోల్ సర్జరీలు, నొప్పి లేని లేజర్ ప్రొక్టాలజీ మరియు 24/7 అత్యవసర ప్రమాద చికిత్స సేవలు.',
    heroCTAEmergency: 'అత్యవసర సహాయం (24/7)',
    heroCTAExplore: 'విభాగాలను పరిశీలించండి',
    hospitalName: 'శారద లాపరోస్కోపీ హాస్పిటల్',

    // Specialties Section
    specialtiesSectionTitle: 'వైద్య విభాగాలు',
    specialtiesSectionSub: 'సంపూర్ణ ఆరోగ్యం కొరకు అధునాతన కీహోల్ చికిత్సలు',
    specialtiesSectionDesc: 'మా ప్రపంచస్థాయి వైద్య విభాగాలు నైపుణ్యం కలిగిన సర్జన్ల బృందంచే నడపబడుతున్నాయి, వీరు ఆధునిక శస్త్రచికిత్సా పరికరాలను ఉపయోగిస్తారు.',
    viewDetails: 'వివరాలు & సాంకేతికత',
    availableProcedures: 'అందుబాటులో ఉన్న క్లినికల్ విధానాలు:',
    equippedTech: 'ఉపయోగించే వైద్య సాంకేతికత:',
    procBookSlot: 'కన్సల్ట్ చేయడానికి కాల్ చేయండి',

    // Doctors Section
    doctorsSectionTitle: 'నిపుణులైన సర్జన్లు',
    doctorsSectionSub: 'అపార అనుభవం గల శస్త్రచికిత్సా నిపుణులు',
    doctorsSectionDesc: 'లాపరోస్కోపీ, క్యాన్సర్ మరియు లేజర్ ప్రొక్టాలజీ విభాగాలలో ప్రముఖ వైద్యుల సలహాలు పొందండి.',
    experienceEarned: 'అత్యుత్తమ రేటింగ్',
    doctorEducation: 'విద్యార్హతలు మరియు అనుభవం',
    doctorAvailability: 'సలహాల సమయాలు',
    doctorRequestCTA: 'వైద్యుడిని సంప్రదించండి (కాల్)',

    // Suites Section
    suitesSectionTitle: 'సురక్షిత రికవరీ గదులు',
    suitesSectionSub: 'సురక్షిత హీలింగ్ రూములు: రోగుల సౌకర్యార్థం సదుపాయాలు',
    suitesSectionDesc: 'శస్త్రచికిత్స తర్వాత ప్రశాంతమైన వాతావరణం, నిరంతర సంరక్షణ మరియు పరిశుభ్రమైన వసతులు వేగంగా కోలుకోవడానికి సహాయపడతాయి. మా ప్రైవేట్ గదులు మీకు పూర్తి విశ్రాంతిని చేకూరుస్తాయి.',
    sqftLabel: 'చదరపు అడుగులు',
    statusBadge: 'రికవరీ గది యొక్క కార్యాచరణ',
    accentsLabel: 'రోగి గది నాణ్యత సదుపాయాలు',
    hospitalityTitle: 'ప్రీమియం క్లినికల్ హాస్పిటాలిటీ ఫీచర్లు',
    sterilityPromise: 'కృషిపూరిత పరిశుభ్రత భరోసా: సాధారణ గదులు, ఆపరేషన్ థియేటర్లలో తీవ్ర సంరక్షణ మరియు గాలి శుద్దీకరణ వేగవంతం చేయబడతాయి.',
    suiteCode: 'రికవరీ గది కోడ్',

    // FAQ Section
    faqSectionTitle: 'రోగుల సందేహాలు',
    faqSectionSub: 'ఆసుపత్రి పరిపాలన & చికిత్సల వివరాలు',
    faqSectionDesc: 'ఆపరేషన్లు, ఫైనాన్షియల్ అసిస్టెన్స్, భద్రతా ప్రమాణాలు మరియు ఇన్సూరెన్స్ క్లెయిమ్‌లకు సంబంధించిన ముఖ్యమైన వివరాలు కింద ఇవ్వబడ్డాయి.',
    pledgeTitle: 'కఠినమైన పేషెంట్ డేటా భద్రత ప్రమాణం',
    pledgeDesc: 'మేము HIPAA/GDPR నిబంధనలకు కట్టుబడి పనిచేస్తాము. రోగుల వైద్య వివరాలు మరియు గోప్య సమాచారం అత్యంత రక్షించబడతాయి.',

    // Appointment Form
    formTitle: 'అపాయింట్‌మెంట్ నిల్వ సేవ',
    formSub: 'మీ శస్త్రచికిత్స అపాయింట్‌మెంట్ సంప్రదింపు',
    formDesc: 'మీ వివరాలను కింద ఫారమ్‌లో పూరించండి. మా ఆసుపత్రి కోఆర్డినేటర్ మీకు కేవలం 15 నిమిషాల లోపు కాల్ చేసి సమయాన్ని నిర్ధారిస్తారు.',
    formSelectDept: 'చికిత్స విభాగం ఎంచుకోండి',
    formSelectDoc: 'సర్జన్‌ను ఎంచుకోండి',
    formPatientName: 'పేషెంట్ పూర్తి పేరు',
    formPatientEmail: 'ఈమెయిల్ చిరునామా',
    formPatientPhone: 'మొబైల్ నంబర్ (వాట్సాప్ సౌకర్యం గలది)',
    formPrefDate: 'అపాయింట్‌మెంట్ తేదీ',
    formPrefTime: 'అнуకూల సమయం',
    formOptNotes: 'లక్షణాలు మరియు వైద్య వివరాలు (ఆప్షనల్)',
    formPrefNotesPlaceholder: 'ప్రస్తుతం ఉన్న నొప్పి లేదా ఇతర వివరాలను క్లుప్తంగా ఇక్కడ రాయండి...',
    formCTAConfirm: 'బుకింగ్‌ను నిర్ధారించండి',
    formCTAWriting: 'బుకింగ్ అవుతోంది...',
    formSuccessTitle: 'అపాయింట్‌మెంట్ బుక్ అయింది!',
    formSuccessDesc: 'మీ బుకింగ్ విజయవంతంగా నమోదు చేయబడింది. మా ఆసుపత్రి సమన్వయకర్త త్వరలోనే మిమ్మల్ని సంప్రదిస్తారు:',
    formSuccessId: 'కన్ఫర్మేషన్ ఐడి:',
    formSuccessButton: 'తిరిగి హోమ్‌పేజీకి వెళ్ళండి',

    // Footer
    footerDesc: 'నర్సీపట్నంలో ప్రపంచస్థాయి లాపరోస్కోపిక్ సర్జరీలు, అత్యాధునిక హేమరాయిడ్ లేజర్ చికిత్సలు మరియు 24/7 అత్యవసర ప్రమాద వైద్య సేవలలో విశ్వసనీయ బ్రాండ్.',
    footerQuickLinks: 'లింకులు',
    footerClinicalRights: 'శారద సూపర్ స్పెషాలిటీ హాస్పిటల్. సర్వ హక్కులు ప్రత్యేకించబడ్డాయి.',
    footerLic: 'డాక్టర్ ఎన్టీఆర్ యూనివర్సిటీ ఆఫ్ హెల్త్ సైన్సెస్ సూచనలకు అనుగుణంగా రిజిస్టర్ చేయబడింది.',

    // General Label Translation
    ratingLabel: 'రేటింగ్',
    specialtySelectPh: 'వైద్యుడిని ఎంచుకోండి'
  }
};

const MEDICAL_SPECIALTIES_TE: Specialty[] = [
  {
    id: 'laparoscopy',
    name: 'కీహోల్ & లాపరోస్కోపిక్ సర్జరీ విభాగం',
    icon: 'Cpu',
    shortDesc: 'తక్కువ నొప్పితో వేగంగా కోలుకోవడానికి అత్యాధునిక లాపరోస్కోపిక్ సిస్టమ్స్ ద్వారా కీహోల్ శస్త్రచికిత్సలు.',
    longDesc: 'మా అత్యుత్తమ లాపరోస్కోపిక్ శస్త్రచికిత్సా కేంద్రంలో 4K అల్ట్రా-హెచ్‌డి క్యామెరా టెక్నాలజీ ఉంది. మేము పిత్తాశయ సంభవ కణతులు, ఎపెండిసైటిస్ మంట, ప్రొస్టేట్ సమస్యలు మరియు సంక్లిష్ట రికన్స్ట్రక్షన్లను అతి చిన్న రంధ్రాల ద్వారా నొప్పిలేకుండా పరిష్కరిస్తాము.',
    procedures: [
      'లాపరోస్కోపిక్ పిత్తాశయ తొలగింపు (Cholecystectomy)',
      'లాపరోస్కోపిక్ అపెండిసైటిస్ చికిత్స & హెర్నియా రిペア (IPOM/TAPP)',
      'సింగిల్-పోర్ట్ కీహోల్ అత్యంత అధునాతన శస్త్రవైద్యం',
      'డయగ్నస్టిక్ లాపరోస్కోపిక్ అంతర్గత అవయవ నిర్ధారణ పరీక్షలు'
    ],
    imagingTech: [
      'అల్ట్రా-హెచ్‌డి (Ultra-HD) 4K లాపరోస్కోపీ టవర్లు',
      'ఇంట్రా-ఆపరేటివ్ రేдио సిగ్నల్ అసిస్ట్ ప్యానెల్స్',
      'అధునాతన రక్తనాళాల నియంత్రణ వెస్సల్ లీగేటింగ్ పరికరాలు'
    ]
  },
  {
    id: 'gastroenterology',
    name: 'జీర్ణకోశ & కాలేయ శస్త్రచికిత్స విభాగం (Gastro Care)',
    icon: 'Brain',
    shortDesc: 'జీర్ణకోశ వ్యాధులు, కాలేయ సమస్యలు మరియు బరువు తగ్గడానికి (బేరియాట్రిక్) అధునాతన చికిత్సలు.',
    longDesc: 'గ్యాస్ట్రో ఇంటెస్టైనల్ శస్త్రచికిత్స విభాగంలో నిపుణుల సమక్షంలో జీర్ణవ్యవస్థ వ్యాధులకు త్వరిత చికిత్స అందించబడుతుంది. కాలేయ లోపాలు, తీవ్రమైన ఉదర శూల (కడుపునొప్పి), క్లోమగ్రంధి గడ్డలను విజయవంతంగా నయం చేస్తాము.',
    procedures: [
      'జీర్ణకోశ మరియు పేగు సంబంధిత కణితుల తొలగింపు శస్త్రవైద్యం',
      'గుండెల్లో మంట, అసిడిటీ నివారణకు యాంటీ-రిఫ్లక్స్ (Nissen) సర్జరీ',
      'బేరియాట్రిక్ శస్త్రచికిత్స (బరువు నియంత్రణ చికిత్స)',
      'లివర్ మరియు పిత్తవాహిక సంబంధిత జటిల శస్త్రచికిత్సలు'
    ],
    imagingTech: [
      'హై-రిజల్యూషన్ కాంట్రాస్ట్ ప్రొఫైలింగ్',
      'ఇంట్రా-ఆపరేటివ్ అల్ట్రాసౌండ్ పరికరాలు',
      'రక్తప్రసరణ విశ్లేషణ ప్యాట్రన్ మ్యాపింగ్'
    ]
  },
  {
    id: 'endoscopy',
    name: 'అధునాతన ఎండోస్కోపీ & వ్యాధి నిర్ధారణ కేంద్రం',
    icon: 'ShieldAlert',
    shortDesc: 'ఎటువంటి శస్త్రచికిత్స కోతలు లేకుండా అంతర్గత జీర్ణకోశ నాలాన్ని పరీక్షించడానికి మరియు చికిత్స చేయడానికి ఖచ్చితమైన ఎండోస్కోపీ.',
    longDesc: 'ఖచ్చితమైన మరియు నొప్పిలేకుండా ఉండే ఎండోస్కోప్ ద్వారా జీర్ణాశయం, అన్నవాహిక మరియు పేగులలో క్యాన్సర్ గడ్డలు లేదా పూతలను అతి త్వరగా గుర్తిస్తాము, జీర్ణకోశ నరాల రక్తస్రావాన్ని తక్షణమే అరికడతాము.',
    procedures: [
      'సులువైన అప్పర్ జిఐ ఎండోస్కోపీ (UGI Endoscopy)',
      'కొలనోస్కోపీ మరియు పేగు లోపలి గడ్డల తొలగింపు (Polypectomy)',
      'ఎండోస్కోపిక్ వరిసెస్ బాండింగ్ (రక్తస్రావ నియంత్రణ)',
      'గ్రాసనాళంలో అడ్డుపడిన వస్తువుల సురక్షిత తొలగింపు'
    ],
    imagingTech: [
      'హై-డెఫినిషన్ ఫ్లెక్సిబుల్ వైడ్ ఆప్టిక్ ఎండోస్కోప్స్',
      'న్యారో-బ్యాండ్ ఇమేజింగ్ (NBI) ద్వారా సూక్ష్మ గడ్డల గుర్తింపు',
      'కార్బన్ డయాక్సైడ్ ఇన్సుఫ్లేషన్ రక్షణ వ్యవస్థలు'
    ]
  },
  {
    id: 'cancer-surgery',
    name: 'క్యాన్సర్ శస్త్రచికిత్స & సురక్షిత సర్జికల్ ఆంకాలజీ',
    icon: 'GitBranch',
    shortDesc: 'అవయవాలను కాపాడుతూ ఘన కణితుల (Solid Tumors) తొలగింపు మరియు క్యాన్సర్ నిర్మూలన శస్త్రచికిత్సలు.',
    longDesc: 'అంతర్జాతీయ క్యాన్సర్ నెట్వర్క్ గైడ్లైన్స్ ఆధారంగా మా ఆంకాలజీ బృందం రోగికి ఎంతో విశ్వాసాన్ని అందిస్తూ సంపూర్ణ శస్త్రవైద్య చికిత్స చేస్తుంది.',
    procedures: [
      'గ్యాస్ట్రెక్టమీ మరియు అన్నవాహిక క్యాన్సర్ తొలగింపు శస్త్రవైద్యం',
      'లాపరోస్కోపిక్ పేగు క్యాన్సర్ తొలగింపు (Colectomy)',
      'స్తన క్యాన్సర్లు మరియు ఆర్గాన్ స్పేరింగ్ అధునాతన సర్జరీలు',
      'క్లిష్టమైన విప్పిల్స్ (Whipple’s) జటిల సర్జికల్ ప్రొసీజర్స్'
    ],
    imagingTech: [
      'ట్యూమర్ బయోమార్కర్ అనలిస్ మ్యాపింగ్',
      'లైవ్ ఇంట్రా-ఆపరేటివ్ ఫ్లోరోస్కోపీ గైడెన్స్',
      'సెంటినెల్ గ్లాండ్ బయాప్సీ లోకేటింగ్ పరికరాలు'
    ]
  },
  {
    id: 'laser-surgery',
    name: 'లేజర్ ప్రొక్టాలజీ & అధునాతన లేజర్ చికిత్సలు',
    icon: 'Heart',
    shortDesc: 'నొప్పి, కోత మరియు కుట్లు లేని అత్యాధునిక డయోడ్ లేజర్ల ద్వారా పైల్స్, ఫిస్టులా మరియు ఫిషర్ల నుండి త్వరిత ఉపశమనం.',
    longDesc: 'తీవ్రమైన పైల్స్ మరియు భగందరం (Fistula) నరకం నుండి మా అల్ట్రా-మోడరన్ 1470nm లేజర్ పరికరం కాపాడుతుంది. సర్జరీ తరువాత నొప్పి ఏమాత్రం ఉండదు మరియు కేవలం 24 గంటల్లో డిశ్చార్జ్ అయ్యి పనులకు వెళ్ళవచ్చు.',
    procedures: [
      'లేజర్ ద్వారా హేమరాయిడ్ చికిత్స (LHP) - పైల్స్ సంపూర్ణ నివారణ',
      'ఫిషర్ చికిత్స కొరకు అంతర్గత సున్నిత లేజర్ స్పింక్టరోటమీ',
      'పైలోనిడల్ సైనస్ పూర్తి నివారణకు లేజర్ అబ్లేషన్',
      'ఫిస్టులా కుట్లు లేని క్లోజర్ (Laser FiLaC)'
    ],
    imagingTech: [
      'జర్మన్ టెక్నాలజీ గల 1470nm మెడికల్ డయోడ్ లేజర్',
      'డిజిటల్ అనోస్కోపీ స్పెక్ట్రమ్ వీడియో టవర్స్',
      'ట్రాన్స్‌రెక్టల్ హై-ఫ్రీక్వెన్సీ అల్ట్రాసౌండ్ ప్రోబ్స్'
    ]
  },
  {
    id: 'general-trauma',
    name: 'జనరల్ సర్జరీ, అత్యవసర వైద్యం & ట్రామా కేర్',
    icon: 'Bone',
    shortDesc: '24/7 గంటల అత్యవసర జనరల్ శస్త్రచికిత్సలు, ప్రమాద వైద్య సహాయం మరియు గాయాల సంరక్షణ సేవలు.',
    longDesc: 'శారద హాస్పిటల్ యొక్క అత్యవసర విభాగం ప్రతి క్షణం రోగుల ప్రాణ రక్షణకు కట్టుబడి ఉంటుంది. అకస్మాత్తుగా వచ్చే పేగు బిగుసుకుపోవడం, తీవ్రమైన రోడ్డు ప్రమాద గాయాల నుండి సమర్థవంతంగా రక్షిస్తాము.',
    procedures: [
      'అత్యవసర లాపరోటమీ మరియు పేగు రికన్స్ట్రక్షన్',
      'హఠాత్తుగా సంభవించే అత్యవసర హెర్నియా చికిత్స',
      'గాయాలకు అధునాతన వైద్య చికిత్స మరియు ప్లాస్టిక్ క్లోజర్',
      'థైరాయిడ్ తొలగింపు మరియు గ్రంధుల ఆపరేషన్లు'
    ],
    imagingTech: [
      '24/7 అందుబాటులో ఉండే పాయింట్-ఆఫ్-కేర్ ఆల్ట్రాసౌండ్ (FAST)',
      'హై-స్పీడ్ డిజిటల్ ఎక్స్-రే సేవలు',
      'లైవ్ మల్టీ-పారామీటర్ వైటల్స్ కార్డియాక్ డెక్స్'
    ]
  },
  {
    id: 'urology',
    name: 'యూరాలజీ & కిడ్నీ కేర్ విభాగం (Urology Care)',
    icon: 'Activity',
    shortDesc: 'కిడ్నీ స్టోన్స్, ప్రోస్టేట్ సమస్యలు మరియు కిడ్నీ మార్పిడి కొరకు అత్యుత్తమ వైద్య సేవలు.',
    longDesc: 'యూరాలజీ & కిడ్నీ కేర్ విభాగంలో కిడ్నీ రాళ్లను లేజర్ ద్వారా కరిగించడం, ప్రోస్టేట్ గడ్డల తొలగింపు మరియు జటిలమైన మూత్రపిండాల శస్త్రచికిత్సలు సురక్షితమైన మరియు నొప్పిలేకుండా ఉండే పద్ధతిలో నిపుణుల సమక్షంలో నిర్వహించబడుతాయి.',
    procedures: [
      'లాపరోస్కోపిక్ కిడ్నీ శస్త్రచికిత్స (Renal Surgery)',
      'లేజర్ ద్వారా కిడ్నీ స్టోన్స్ కరిగించడం (URSL/RIRS)',
      'ప్రోస్టేట్ గడ్డల సులువైన లేజర్ తొలగింపు (TURP)',
      'యూరో-ఆంకాలజీ క్యాన్సర్ శస్త్రవైద్య విభాగాలు'
    ],
    imagingTech: [
      'అధునాతన లేజర్ కిడ్నీ స్టోన్ టెక్నాలజీ',
      'హై-డెఫినిషన్ ఫ్లెక్సిబుల్ సిస్టోస్కోపీ',
      'ఇంట్రా-ఆపరేటివ్ ఫ్లోరోస్కోపీ రేడియేషన్ రక్షణ'
    ]
  },
  {
    id: 'cardiology',
    name: 'హార్ట్ కేర్ & కార్డియాలజీ విభాగం (Heart Care)',
    icon: 'Heart',
    shortDesc: 'ప్రతి శనివారం ప్రముఖ కార్డియాలజిస్ట్ డాక్టర్ అత్తాడ పృధ్వీ రాజ్ సమక్షంలో అత్యాధునిక గుండె వైద్యాన్ని సంప్రదించండి.',
    longDesc: 'మా హార్ట్ కేర్ & కార్డియాలజీ విభాగంలో నిపుణుల సమక్షంలో గుండె జబ్బులు, రక్తపోటు (బీపీ), గుండెపోటు సంబంధిత నివారణా చర్యల కొరకు అత్యుత్తమ వైద్యం అందించబడుతుంది. ప్రముఖ ఇంటర్వెన్షనల్ కార్డియాలజిస్ట్ డాక్టర్ అత్తాడ పృధ్వీ రాజ్ గారు ప్రతి శనివారం ఉదయం 11:00 నుండి సేవలు అందిస్తారు.',
    procedures: [
      'పూర్తి గుండె సంబంధిత స్క్రీనింగ్ మరియు రిస్క్ అసెస్‌మెంట్',
      'తీవ్రమైన రక్తపోటు (Hypertension) & గుండెపోటు నివారణా వైద్యం',
      'ఈసీజీ (ECG) మరియు పల్స్ రేట్ ఖచ్చితమైన విశ్లేషణ',
      'గుండె పనితీరు సంబంధిత లైఫ్‌స్టైల్ కౌన్సెలింగ్ విధానాలు'
    ],
    imagingTech: [
      'అధిక-నాణ్యత గల కార్డియాక్ మానిటర్లు మరియు ఈసీజీ టవర్స్',
      'అత్యాధునిక పాయింట్-ఆఫ్-కేర్ అల్ట్రాసౌండ్ & గుండె పరీక్షలు',
      'రక్తప్రసరణ నిరంతర వైటల్స్ టెలిమెట్రీ పరికరాలు'
    ]
  }
];

const DOCTORS_TE: Doctor[] = [
  {
    id: 'dr_d_ajay_sravanth',
    name: 'డా. డి. అజయ్ స్రవంత్',
    specialtyId: 'laparoscopy',
    specialtyName: 'కీహోల్ & లాపరోస్కోపిక్ సర్జరీ విభాగం',
    role: 'కన్సల్టెంట్ జనరల్ & లాపరోస్కోపిక్ సర్జన్',
    image: '/doctors/dr_ajay.jpeg',
    rating: 4.98,
    education: [
      'MBBS - డాక్టర్ ఎన్టీఆర్ హెల్త్ యూనివర్సిటీ',
      'DNB (జనరల్ సర్జరీ) - న్యూ ఢిల్లీ బోర్డు స్థిరీకరణ',
      'FMAS (ఫెలోషిప్ ఇన్ మినిమల్ యాక్సెస్ సర్జరీ)',
      'ఫెలో ఇన్ సర్జికల్ గ్యాస్ట్రోఎంటరాలజీ'
    ],
    availability: ['సోమ - శని, ఉదయం 10:00 - మధ్యాహ్నం 01:30', 'సోమ - శని, సాయంత్రం 05:00 - రాత్రి 08:30', '24 గంటల అత్యవసర వైద్య సేవలు అందుబాటులో ఉన్నాయి'],
    bio: 'డాక్టర్ డి. అజయ్ స్రవంత్ గారు (రిజిస్టర్ నం. 91312) అత్యుత్తమ శస్త్రచికిత్స నైపుణ్యంతో మరియు ఎంతో ప్రసిద్ధి చెందిన లోకోపకారి కన్సల్టెంట్ సర్జన్. కనిష్ట కోత శబ్దాలు మరియు సక్సెస్ రేట్ అధికంగా కలిగి ఉండి నర్సీపట్నం ప్రజలకు నమ్మకమైన వైద్య సేవలందిస్తున్నారు.',
    featured: true
  },
  {
    id: 'dr_p_sreenivasulu_reddy',
    name: 'డా. పి. శ్రీనివాసులు రెడ్డి',
    specialtyId: 'cancer-surgery',
    specialtyName: 'క్యాన్సర్ శస్త్రచికిత్స & సురక్షిత సర్జికల్ ఆంకాలజీ',
    role: 'క్యాన్సర్ స్పెషలిస్ట్ & రేడియేషన్ ఆంకాలజిస్ట్',
    image: '/doctors/dr_sreenivasulu.png',
    rating: 4.97,
    education: [
      'MBBS - డాక్టర్ ఎన్టీఆర్ హెల్త్ యూనివర్సిటీ',
      'MD (రేడియేషన్ ఆంకాలజీ - క్యాన్సర్ విభాగం)',
      'DNB (రేడియేషన్ ఆంకాలజీ)'
    ],
    availability: ['సోమ - శని, ఉదయం 11:30 - మధ్యాహ్నం 03:30', 'సోమ - శని, సాయంత్రం 06:30 - రాత్రి 08:30'],
    bio: 'డాక్టర్ పి. శ్రీనివాసులు రెడ్డి (MBBS, MD, DNB) గారు అత్యంత కారుణ్య మరియు ఖచ్చితమైన క్యాన్సర్ సర్జికల్ స్పెషలిస్ట్. ఘన శస్త్రచికిత్స విశ్లేషణ, టార్గెటెడ్ రేడియేషన్లలో వీరి వైద్య అనుభవం రోగుల జీవితాలను కాపాడుతుంది.',
    featured: true
  },
  {
    id: 'dr_sai_kishore_arigela',
    name: 'డా. సాయి కిశోర్ అరిగెల',
    specialtyId: 'urology',
    specialtyName: 'యూరాలజీ & కిడ్నీ కేర్ విభాగం (Urology Care)',
    role: 'కన్సల్టెంట్ యూరాలజిస్ట్, యూరో ఆంకాలజిస్ట్ & ట్రాన్స్‌ప్లాంట్ సర్జన్',
    image: '/doctors/dr_sai_kishore.jpeg',
    rating: 4.98,
    education: [
      'MCh (యూరాలజీ) - క్రిస్టియన్ మెడికల్ కాలేజ్ (CMC), వెల్లూరు',
      'MS (జనరల్ సర్జరీ)',
      'ఫెలో ఇన్ లాపరోస్కోపిక్ & కిడ్నీ మార్పిడి శస్త్రవైద్యము'
    ],
    availability: ['సోమ - శని, ఉదయం 10:00 - మధ్యాహ్నం 01:30', 'సోమ - శని, సాయంత్రం 05:00 - రాత్రి 08:30'],
    bio: 'డాక్టర్ సాయి కిశోర్ అరిగెల (MCh Urology - CMC వెల్లూరు) ప్రసిద్ధ కన్సల్టెంట్ యూరాలజిస్ట్, యూరో ఆంకాలజిస్ట్ మరియు కిడ్నీ మార్పిడి సర్జన్. మూత్రపిండాల రక్షణ కొరకు వీరు అత్యాధునిక శస్త్రచికిత్సలతో నర్సీపట్నంలో సేవలు అందిస్తున్నారు.',
    featured: true
  },
  {
    id: 'dr_g_ghana_shyam',
    name: 'డా. జి. ఘన శ్యామ్',
    specialtyId: 'gastroenterology',
    specialtyName: 'జీర్ణకోశ & కాలేయ శస్త్రచికిత్స విభాగం (Gastro Care)',
    role: 'కన్సల్టెంట్ గ్యాస్ట్రోఎంటరాలజిస్ట్ & హెపటాలజిస్ట్',
    image: '/doctors/dr_ghana_shyam.png',
    rating: 4.96,
    education: [
      'DM (గ్యాస్ట్రోఎంటరాలజీ - కాలేయ వ్యాధుల నిపుణులు)',
      'MD (జనరల్ మెడిసిన్)',
      'అడ్వాన్స్డ్ హెపటాలజీ & డయాగ్నస్టిక్స్ ఫెలోషిప్'
    ],
    availability: ['సోమ - శని, ఉదయం 10:00 - మధ్యాహ్నం 01:30', 'సోమ - శని, సాయంత్రం 05:00 - రాత్రి 08:30'],
    bio: 'డాక్టర్ జి. ఘన శ్యామ్ (DM Gastroenterology) గారు ప్రముఖ జీర్ణకోశ మరియు కాలేయ నిపుణులు. తీవ్రమైన పేగు కాలేయ వ్యాధులను మరియు గ్యాస్ట్రిక్ శూలను త్వరిత నిర్ధారణల ద్వారా నివారిస్తారు.',
    featured: true
  },
  {
    id: 'dr_attada_prudhvi_raj',
    name: 'డా. అత్తాడ పృధ్వీ రాజ్',
    specialtyId: 'cardiology',
    specialtyName: 'హార్ట్ కేర్ & కార్డియాలజీ విభాగం (Heart Care)',
    role: 'కన్సల్టెంట్ ఇంటర్వెన్షనల్ కార్డియాలజిస్ట్',
    image: '/doctors/dr_prudhvi_raj.png',
    rating: 4.99,
    education: [
      'MBBS - మెడికల్ కౌన్సిల్ ఆమోదిత డిగ్రీ',
      'MD (జనరల్ మెడిసిన్ - పోస్ట్ గ్రాడ్యుయేషన్)',
      'DNB (కార్డియాలజీ) - అత్యున్నత గుండె వైద్య బోర్డు అత్యుత్తమ స్పెషలైజేషన్'
    ],
    availability: [
      'ప్రతి శనివారం, ఉదయం 11:00 నుండి సాయంత్రం వరకు',
      'బుకింగ్స్ కొరకు: +91 82979 87039, +91 75697 11706'
    ],
    bio: 'డాక్టర్ అత్తాడ పృధ్వీ రాజ్ గారు (MBBS, MD, DNB) ప్రసిద్ధ ఇంటర్వెన్షనల్ కార్డియాలజిస్ట్. గుండె సంబంధిత తీవ్ర లోపాలు, రక్తపోటు (బీపీ) నివారణ మరియు ఆరోగ్యకరమైన హార్ట్ జీవనశైలి కొరకు వీరు నర్సీపట్నంలో ప్రతి శనివారం సంప్రదింపులు జరుపుతారు.',
    featured: true
  }
];

const ROOMS_TE: Room[] = [
  {
    id: 'deluxe-private',
    name: 'ప్రత్యేక ప్రైవేట్ రికవరీ గది',
    description: 'శస్త్రచికిత్స అనంతరం త్వరితగతిన కోలుకునేలా, నిరంతర క్లినికల్ పర్యవేక్షణ మరియు ప్రశాంతమైన వాతావరణం ఉండేలా రూపొందించబడిన ప్రత్యేక ప్రైవేట్ క్యాబిన్.',
    image: '/rooms/private_suite.jpg',
    amenities: [
      'సులభంగా సర్దుబాటు చేయగల వైద్య బెడ్‌ సదుపాయం',
      'రోగి సహాయకులు కూర్చోవడానికి మరియు విశ్రాంతి తీసుకోవడానికి ప్రత్యేక ఆసనాలు',
      'నిరంతర గాలి శుద్దీకరణ ఫిల్టర్లు మరియు క్లీన్ ఏసీ సదుపాయం',
      'బెడ్‌సైడ్ నర్సింగ్ కాల్ ప్యానెల్ మరియు వైటల్స్ ఇండికేటర్స్',
      'ప్రత్యేక పరిశుభ్రమైన అటాచ్డ్ వాషింగ్ రూమ్ మరియు నిరంతర పర్యవేక్షణ'
    ],
    sqft: 380,
    tier: 'ప్రైవేట్ రూమ్'
  },
  {
    id: 'semi-private-room',
    name: 'సాధారణ రికవరీ రూమ్ (భాగస్వామ్య)',
    description: 'వైద్య పర్యవేక్షణ, ఇన్ఫెక్షన్ నియంత్రణ లేదా సాధారణ క్లినికల్ భద్రతలో రాజీ పడకుండా తక్కువ ఖర్చుతో కూడిన విశాలమైన గది.',
    image: '/rooms/shared_suite.jpg',
    amenities: [
      'అడ్జస్టబుల్ మాన్యువల్ బెడ్స్',
      'సౌకర్యవంతమైన ప్రైవసీ కర్టన్లు మరియు నిశ్శబ్ద వాతావరణం',
      'వ్యక్తిగత కాలింగ్ కాన్సోల్ మరియు ఇండికేటర్ లాంప్',
      'పరిశుభ్రమైన క్లినికల్ ప్రత్యేక వాషింగ్ రూమ్స్',
      'ప్రశాంతతను అందించే లైటింగ్ విద్యుద్దీకరణ'
    ],
    sqft: 320,
    tier: 'భాగస్వామ్య గది (Shared)'
  }
];

const ACCORDION_FAQS_TE = [
  {
    question: 'లాపరోస్కోపిక్ (కీహోల్) శస్త్రచికిత్స వల్ల కలిగే లాభాలు ఏమిటి?',
    answer: 'లాపరోస్కోపిక్ సర్జరీ సాధారణ కోతలా కాకుండా కేవలం 5-10 మి.మీ చిన్న రంధ్రాల ద్వారా చేయబడుతుంది. దీనివల్ల నొప్పి చాలా తక్కువగా ఉంటుంది, రక్తం అసలు నష్టపోదు, గాయాలు అత్యంత వేగంగా మానిపోతాయి మరియు రోగి శీఘ్రంగా కోలుకుని కేవలం 24 గంటల్లోనే ఇంటికి వెళ్ళవచ్చు.'
  },
  {
    question: 'పైల్స్, ఫిస్టులా మరియు ఫిషర్‌లకు లేజర్ చికిత్స నొప్పిగా ఉంటుందా?',
    answer: 'లేదు, లేజర్ ఆపరేషన్ చాలా అధునాతనమైనది మరియు సురక్షితమైనది. ఎటువంటి కోతలు లేదా కుట్లు ఉండవు. అనస్థీషియా సమక్షంలో లేజర్ కిరణాలు కేవలం అసాధారణ గడ్డలను తొలగిస్తాయి. సర్జరీ తరువాత నొప్పి అస్సలు ఉండదు మరియు కొద్ది గంటల్లోనే రోగి నడవగలడు.'
  },
  {
    question: 'అత్యవసర చికిత్స లేదా ప్రమాదం జరిగినప్పుడు ఎలా సంప్రదించాలి?',
    answer: 'మా అత్యవసర ప్రమాద చికిత్స విభాగం రోజుకు 24 గంటలు, వారంలో 7 రోజులు సదా అందుబాటులో ఉంటుంది. మా ఆసుపత్రిలోని అంబులెన్స్ మరియు ఎమర్జెన్సీ బెడ్లను తక్షణమే వినియోగించుకోవచ్చు. ఆన్-డ్యూటీ సర్జన్లు నిరంతరం సిద్ధంగా ఉంటారు.'
  },
  {
    question: 'శారద హాస్పిటల్‌లో ఇన్సూరెన్స్ లేదా ఆరోగ్యశ్రీ సదుపాయాలు ఉన్నాయా?',
    answer: 'అవును, మేము క్యాష్ లెస్ కార్పొరేట్ ఇన్సూరెన్స్ సౌకర్యాలను కల్పిస్తాము మరియు ప్రభుత్వ ఆరోగ్య భీమాలకు సంబంధించిన సేవలను అందిస్తాము. పేషెంట్లకు ఎటువంటి ఇబ్బంది లేకుండా చేయుటకు మా ప్రత్యేకాధికారి సదా సహాయం అందిస్తారు.'
  }
];

const CLINICAL_METRICS_TE = [
  { value: '10,000+', label: 'విజయవంతమైన చికిత్సలు', desc: 'దశాబ్దానికి పైగా అత్యుత్తమ శస్త్రచికిత్స అనుభవంతో రోగులకు ఆరోగ్యాన్ని చేకూర్చాము.' },
  { value: '24/7', label: 'అత్యవసర & ప్రమాద విభాగం', desc: 'అత్యవసర జటిల చికిత్సలకు మరియు రక్షణకు నిరంతరం నిపుణుల సమక్షం.' },
  { value: '100%', label: 'కోత లేని లేజర్ సేవలు', desc: 'అత్యాధునిక 1470nm లేజర్ పరికరాల ద్వారా కుట్లు మరియు మచ్చలు లేని సురక్షిత ప్రొక్టాలజీ వైద్యం.' },
  { value: 'సున్నా', label: 'భద్రతలో రాజీ లేదు', desc: 'పూర్తి సురక్షిత ప్రమాణాలు, డబుల్ స్టెరిలైజేషన్ థియేటర్లు మరియు క్లీన్ రికవరీ విభాగాలు.' }
];

const import_data = {
  en: {
    specialties: MEDICAL_SPECIALTIES || [],
    doctors: DOCTORS || [],
    rooms: ROOMS || [],
    faqs: ACCORDION_FAQS || [],
    metrics: CLINICAL_METRICS || []
  }
};

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('sharada-locale-key');
    return (saved === 'te' || saved === 'en') ? (saved as Language) : 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('sharada-locale-key', lang);
    
    // Smooth page re-scroll translation updates
    document.documentElement.lang = lang;
  };

  const t = (key: keyof typeof UI_TRANSLATIONS['en']): string => {
    return UI_TRANSLATIONS[language]?.[key] || UI_TRANSLATIONS['en']?.[key] || '';
  };

  const getClinicalData = () => {
    if (language === 'te') {
      return {
        specialties: MEDICAL_SPECIALTIES_TE,
        doctors: DOCTORS_TE,
        rooms: ROOMS_TE,
        faqs: ACCORDION_FAQS_TE,
        metrics: CLINICAL_METRICS_TE,
      };
    }
    
    // Otherwise fallback to existing data
    return {
      specialties: import_data.en.specialties,
      doctors: import_data.en.doctors,
      rooms: import_data.en.rooms,
      faqs: import_data.en.faqs,
      metrics: import_data.en.metrics,
    };
  };

  const clinicalData = getClinicalData();

  return (
    <LanguageContext.Provider value={{
      language,
      setLanguage,
      t,
      ...clinicalData
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used inside a LanguageProvider');
  }
  return context;
};
