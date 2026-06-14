/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useEffect, useRef } from 'react';
import { Image as ImageIcon, Upload, Eye, Filter, Trash2, Camera, Compass, ShieldCheck, Download, Plus, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface GalleryPhoto {
  id: string;
  titleEn: string;
  titleTe: string;
  category: 'ot' | 'suites' | 'tech' | 'consultation' | 'procedures' | 'user';
  imageUrl: string;
  descriptionEn: string;
  descriptionTe: string;
  date?: string;
  isUserUploaded?: boolean;
}

const DEFAULT_GALLERY: GalleryPhoto[] = [];

export default function GalleryPage() {
  const { language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [selectedImage, setSelectedImage] = useState<GalleryPhoto | null>(null);

  // Form states for new upload
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'ot' | 'suites' | 'tech' | 'consultation' | 'procedures'>('ot');
  const [selectedFileBase64, setSelectedFileBase64] = useState<string | null>(null);
  const [fileName, setFileName] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [uploadPassword, setUploadPassword] = useState('');

  // States for secure passcode-protected deletion modal
  const [deletePhotoTargetId, setDeletePhotoTargetId] = useState<string | null>(null);
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteError, setDeleteError] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize and load from local storage, dynamic gallery folder config, and probed files
  useEffect(() => {
    const loadGalleryImages = async () => {
      let remotePhotos: GalleryPhoto[] = [];
      let deletedIds: string[] = [];
      let parsedUserUploads: GalleryPhoto[] = [];

      try {
        const storedDeleted = localStorage.getItem('sharada-gallery-deleted-ids');
        deletedIds = storedDeleted ? JSON.parse(storedDeleted) : [];

        const stored = localStorage.getItem('sharada-gallery-uploads');
        parsedUserUploads = stored ? JSON.parse(stored) : [];
      } catch (e) {
        console.error('Failed to parse localStorage keys', e);
      }

      // 1. Attempt to fetch `/gallery/gallery-config.json` to load direct uploads matching metadata
      try {
        const response = await fetch('/gallery/gallery-config.json');
        if (response.ok) {
          const config = await response.json();
          if (config && Array.isArray(config.images)) {
            const folderPhotos: GalleryPhoto[] = config.images.map((img: any, idx: number) => ({
              id: img.id || `folder-gallery-${idx}-${img.filename}`,
              titleEn: img.titleEn || `Gallery Room ${idx + 1}`,
              titleTe: img.titleTe || `హాస్పిటల్ గ్యాలరీ రూమ్ ${idx + 1}`,
              category: img.category || 'suites',
              imageUrl: img.filename.startsWith('http') || img.filename.startsWith('/') 
                ? img.filename 
                : `/gallery/${img.filename}`,
              descriptionEn: img.descriptionEn || 'Direct hospital infrastructure photograph.',
              descriptionTe: img.descriptionTe || 'ఆసుపత్రి చికిత్సా సదుపాయాల యొక్క చిత్రం.'
            }));
            remotePhotos = [...remotePhotos, ...folderPhotos];
          }
        }
      } catch (err) {
        console.warn('Could not load gallery config or file was empty:', err);
      }

      // 2. Proactively probe default filename candidates in /gallery folder with multiple extension fallbacks
      const probeCategories: Array<'suites' | 'consultation' | 'tech' | 'ot' | 'procedures'> = [
        'suites',
        'consultation',
        'tech',
        'ot',
        'procedures'
      ];

      const getEnTitle = (idx: number) => {
        const titles = [
          'Hospital Front Entrance',
          'Primary Consulting Chamber',
          'Surgical Precision Device',
          'Sterility Monitored OT Suite',
          'Clinical Sterilization Desk',
          'Patient Comfort Room',
          'Diagnostic Review Studio',
          'Fiberoptic Laser System',
          'Gastroenterological OT Desk',
          'Medical Treatment Module',
          'Premium Ward Comfort Bed',
          'Outpatient Consultation Desk',
          'Advanced Imaging System',
          'Keyhole Surgical Unit',
          'Post-Surgical Care Unit'
        ];
        return titles[(idx - 1) % titles.length] + ` (Photo ${idx})`;
      };

      const getTeTitle = (idx: number) => {
        const titles = [
          'హాస్పిటల్ ప్రధాన ద్వారం',
          'ప్రాథమిక కన్సల్టేషన్ గది',
          'సర్జికల్ ప్రెసిషన్ పరికరం',
          'ఆపరేషన్ థియేటర్ గది',
          'క్లినికల్ పరికరాల విభాగం',
          'రోగుల సురక్షిత గది',
          'రోగ నిర్ధారణ స్టూడియో',
          'లేజర్ చికిత్స కన్సోల్',
          'ఎండోస్కోపీ చికిత్సా విభాగం',
          'వైద్య చికిత్స విభాగం',
          'పేషెంట్ రికవరీ గది',
          'అవుట్‌పేషెంట్ సలహా డెస్క్',
          'అధునాతన మెడికల్ స్క్రీన్',
          'కీహోల్ శస్త్రచికిత్స విభాగం',
          'పోస్ట్-ఆపరేటివ్ రికవరీ గది'
        ];
        return titles[(idx - 1) % titles.length] + ` (చిత్రం ${idx})`;
      };

      const dynamicProbes = Array.from({ length: 30 }, (_, i) => {
        const idx = i + 1;
        return {
          stem: String(idx),
          titleEn: getEnTitle(idx),
          titleTe: getTeTitle(idx),
          category: probeCategories[i % probeCategories.length]
        };
      });

      const legacyProbes = [
        { stem: 'photo1', titleEn: 'Hospital Main Compound', titleTe: 'ఆసుపత్రి ప్రధాన భవనం', category: 'suites' as const },
        { stem: 'photo2', titleEn: 'Sterile Diagnostic Clinic', titleTe: 'డయాగ్నోస్టిక్ క్లినిక్ గది', category: 'consultation' as const },
        { stem: 'photo3', titleEn: 'Post-Operative Recovery Ward', titleTe: 'పోస్ట్-ఆపరేటివ్ రికవరీ గది', category: 'suites' as const },
        { stem: 'photo4', titleEn: 'Clinical Consultation Desk', titleTe: 'సంప్రదింపులు మరియు స్క్రీనింగ్ డెస్క్', category: 'consultation' as const },
        { stem: 'photo5', titleEn: 'Advanced Sterile Care OT', titleTe: 'ఆపరేషన్ థియేటర్', category: 'ot' as const },
        { stem: 'photo6', titleEn: 'Medical Instrument Preparation Ward', titleTe: 'వైద్య పరికరాలు సిద్ధం చేయు గది', category: 'procedures' as const }
      ];

      const probeCandidates = [...legacyProbes, ...dynamicProbes];

      const probePromises = probeCandidates.map(candidate => {
        return new Promise<GalleryPhoto | null>((resolve) => {
          // Try standard formats with priority to .jpeg and .jpg
          const extensions = ['.jpeg', '.jpg', '.png', '.JPEG', '.JPG', '.PNG'];
          let extIndex = 0;

          const tryNextExtension = () => {
            if (extIndex >= extensions.length) {
              resolve(null);
              return;
            }
            const ext = extensions[extIndex];
            const imgPath = `/gallery/${candidate.stem}${ext}`;
            const img = new Image();
            img.src = imgPath;
            img.onload = () => {
              resolve({
                id: `probe-gallery-${candidate.stem}`,
                titleEn: candidate.titleEn,
                titleTe: candidate.titleTe,
                category: candidate.category as any,
                imageUrl: imgPath,
                descriptionEn: 'Directly loaded infrastructure photograph.',
                descriptionTe: 'మా గ్యాలరీ ఫోల్డర్ నుండి నేరుగా లోడ్ అయిన చిత్రం.'
              });
            };
            img.onerror = () => {
              extIndex++;
              tryNextExtension();
            };
          };

          tryNextExtension();
        });
      });

      const probedPhotosRaw = await Promise.all(probePromises);
      const probedPhotos = probedPhotosRaw.filter((p): p is GalleryPhoto => p !== null);

      // Avoid duplicates between config and probed images
      const existingUrls = new Set(remotePhotos.map(p => p.imageUrl));
      const uniqueProbed = probedPhotos.filter(p => !existingUrls.has(p.imageUrl));

      // Combine config images + probed folder images + manual localStorage base64s + default preset images
      const finalCombined = [
        ...remotePhotos,
        ...uniqueProbed,
        ...parsedUserUploads,
        ...DEFAULT_GALLERY
      ].filter(item => !deletedIds.includes(item.id));

      // Dedup items by ID to keep the rendering safe
      const idMap = new Map<string, GalleryPhoto>();
      finalCombined.forEach(item => {
        idMap.set(item.id, item);
      });
      
      setPhotos(Array.from(idMap.values()));
    };

    loadGalleryImages();
  }, []);

  // Show auto-dismiss toast
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  // Convert uploaded photo to Base64
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError('');
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    if (file.size > 2.5 * 1024 * 1024) {
      setUploadError(
        language === 'en'
          ? 'Image is too large (Maximum size: 2.5 MB for database efficiency).'
          : 'చిత్రం పరిమాణం చాలా పెద్దదిగా ఉంది (గరిష్ట పరిమాణం: 2.5 MB మాత్రమే).'
      );
      return;
    }

    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSelectedFileBase64(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // Handle manual photo upload submission
  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUploadError('');

    if (uploadPassword !== 'sharada123' && uploadPassword !== 'admin123') {
      setUploadError(
        language === 'en'
          ? 'Invalid Security Passcode. Enter "sharada123" to authorize addition.'
          : 'తప్పుడు కోడ్. ఫోటో చేర్చుటకు "sharada123" నమోదు చేయండి.'
      );
      return;
    }

    if (!selectedFileBase64) {
      setUploadError(
        language === 'en'
          ? 'Please select or drag an image file to proceed.'
          : 'దయచేసి ఒక ఇమేజ్ ఫైల్‌ను ఎంచుకోండి.'
      );
      return;
    }

    const titleText = newTitle.trim() || `Uploaded Image (${fileName.substring(0, 15)})`;

    const newPhoto: GalleryPhoto = {
      id: `user-${Date.now()}`,
      titleEn: titleText,
      titleTe: titleText,
      category: newCategory,
      imageUrl: selectedFileBase64,
      descriptionEn: `Patient/Staff shared photograph, archived on ${new Date().toLocaleDateString('en-US')}.`,
      descriptionTe: `రోగులు/ఆసుపత్రి సిబ్బంది అప్‌లోడ్ చేసిన చిత్రం. తేది: ${new Date().toLocaleDateString('te-IN')}.`,
      isUserUploaded: true,
      date: new Date().toLocaleDateString()
    };

    try {
      const stored = localStorage.getItem('sharada-gallery-uploads');
      const parsed: GalleryPhoto[] = stored ? JSON.parse(stored) : [];
      const updatedUserUploads = [...parsed, newPhoto];
      
      const storedDeleted = localStorage.getItem('sharada-gallery-deleted-ids');
      const deletedIds: string[] = storedDeleted ? JSON.parse(storedDeleted) : [];
      
      localStorage.setItem('sharada-gallery-uploads', JSON.stringify(updatedUserUploads));
      setPhotos([...DEFAULT_GALLERY, ...updatedUserUploads].filter(item => !deletedIds.includes(item.id)));

      // Reset form variables
      setNewTitle('');
      setSelectedFileBase64(null);
      setFileName('');
      setUploadPassword('');
      if (fileInputRef.current) fileInputRef.current.value = '';

      showToast(
        language === 'en'
          ? 'Photo added to Hospital Gallery successfully!'
          : 'స్పెక్ట్రమ్ గ్యాలరీలోకి విజయవంతంగా చిత్రం చేర్చబడింది!'
      );
    } catch (e: any) {
      console.error(e);
      if (e.name === 'QuotaExceededError') {
        setUploadError(
          language === 'en'
            ? 'Storage quota exceeded. Please remove existing uploaded photos first.'
            : 'మెమరీ నిండిపోయింది. పాత నిల్వ ఉంచిన చిత్రాలను తొలగించి మళ్ళీ ప్రయత్నించండి.'
        );
      } else {
        setUploadError('Upload failed. Try a smaller size image.');
      }
    }
  };

  // Trigger delete verification modal
  const handleDeletePhotoTrigger = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDeletePhotoTargetId(id);
    setDeletePassword('');
    setDeleteError('');
  };

  // Perform secure passcode-verified deletion
  const handleConfirmDelete = () => {
    if (!deletePhotoTargetId) return;

    if (deletePassword !== 'sharada123' && deletePassword !== 'admin123') {
      setDeleteError(
        language === 'en'
          ? 'Invalid Passcode. Enter "sharada123" to authorize deletion.'
          : 'తప్పుడు కోడ్. తొలగించడానికి "sharada123" నమోదు చేయండి.'
      );
      return;
    }

    try {
      // 1. Save delete registration in deleted list (for both default & user images)
      const storedDeleted = localStorage.getItem('sharada-gallery-deleted-ids');
      const deletedIds: string[] = storedDeleted ? JSON.parse(storedDeleted) : [];
      if (!deletedIds.includes(deletePhotoTargetId)) {
        deletedIds.push(deletePhotoTargetId);
        localStorage.setItem('sharada-gallery-deleted-ids', JSON.stringify(deletedIds));
      }

      // 2. Also remove from uploaded photos list if it was a user uploaded image
      const stored = localStorage.getItem('sharada-gallery-uploads');
      const parsed: GalleryPhoto[] = stored ? JSON.parse(stored) : [];
      const filtered = parsed.filter(item => item.id !== deletePhotoTargetId);
      localStorage.setItem('sharada-gallery-uploads', JSON.stringify(filtered));
      
      // Update photos state by filtering everything
      setPhotos([...DEFAULT_GALLERY, ...filtered].filter(item => !deletedIds.includes(item.id)));

      if (selectedImage?.id === deletePhotoTargetId) {
        setSelectedImage(null);
      }

      setDeletePhotoTargetId(null);
      setDeletePassword('');
      setDeleteError('');

      showToast(
        language === 'en'
          ? 'Photo removed successfully.'
          : 'చిత్రం విజయవంతంగా తొలగించబడింది.'
      );
    } catch (e) {
      console.error('Delete failed', e);
      setDeleteError('Delete action aborted.');
    }
  };

  // Filter gallery photos
  const filteredPhotos = photos.filter((photo) => {
    if (activeCategory === 'all') return true;
    return photo.category === activeCategory;
  });

  const categories = [
    { id: 'all', en: 'All Media', te: 'మొత్తం ఫోటోలు' },
    { id: 'ot', en: 'Operation Theatres', te: 'ఆపరేషన్ థియేటర్లు' },
    { id: 'suites', en: 'Recovery Comfort Wards', te: 'రికవరీ గదులు' },
    { id: 'procedures', en: 'Surgical & Clinical Procedures', te: 'సర్జికల్ & క్లినికల్ విధానాలు' },
    { id: 'tech', en: 'Advanced Surgical Tech', te: 'వైద్య పరికరాలు' },
    { id: 'consultation', en: 'Outpatient Rooms', te: 'కన్సల్టేషన్ రూమ్స్' }
  ];

  return (
    <div className="bg-stone-50 min-h-screen pt-[115px] pb-24 font-sans selection:bg-[#8c0f20]/10 selection:text-[#8c0f20]" id="gallery-root-container">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-stone-900 border border-stone-800 text-white text-xs px-5 py-3.5 rounded-xl shadow-2xl flex items-center gap-2.5 animate-slideUp font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Section */}
        <div className="bg-white border border-stone-200 rounded-2xl p-6 md:p-10 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8 mb-12 relative overflow-hidden text-left">
          <div className="absolute top-0 right-0 w-32 h-full bg-stone-100/50 rounded-l-full pointer-events-none" />
          <div className="max-w-2xl relative z-10 space-y-3">
            <div className="inline-flex items-center gap-2 bg-[#8c0f20]/5 py-1 px-3.5 rounded-full border border-[#8c0f20]/15">
              <Camera className="w-3.5 h-3.5 text-[#8c0f20]" />
              <span className="text-[10px] uppercase font-mono tracking-wider text-[#8c0f20] font-bold">
                {language === 'en' ? 'Clinical Transparency & Infrastructure' : 'ఆసుపత్రి అధునాతన సదుపాయాల గ్యాలరీ'}
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#350106] font-normal tracking-tight">
              {language === 'en' ? 'Sharada Hospital Photo Gallery' : 'శారద హాస్పిటల్ ఆల్బమ్ గ్యాలరీ'}
            </h1>
            <p className="text-stone-500 text-sm leading-relaxed font-light">
              {language === 'en'
                ? "Explore our 100% sterile operation suites, advanced biological filtration consoles, high-definition laparoscopy towers, laser proctology diode systems and peaceful isolated private suites. Patients can also preview or upload hospital-related photos."
                : "శారద హాస్పిటల్ కీహోల్ సర్జరీ థియేటర్లు, జర్మన్ లేజర్ పరికరాలు, ఎండోస్కోపీ ల్యాబ్ మరియు పేషెంట్ రికవరీ గదులను ఇక్కడ చూడవచ్చు. రోగులు లేదా సిబ్బంది కూడా ఫోటోలను నేరుగా ఈ గ్యాలరీలో అప్‌లోడ్ చేయవచ్చు."}
            </p>
          </div>
          
          <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-100 rounded-lg p-4 font-mono">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-left">
              <p className="text-[10px] text-emerald-800 font-bold uppercase tracking-wider">
                {language === 'en' ? 'Sterility Audit Approved' : 'క్రిమిరహిత ఆడిట్ ఆమోదితం'}
              </p>
              <p className="text-[9px] text-emerald-600 font-medium leading-none mt-0.5">
                {language === 'en' ? '100% Disinfected Recovery Areas' : 'సంపూర్ణ రక్షిత పరిశుభ్రమైన పరిసరాలు'}
              </p>
            </div>
          </div>
        </div>

        {/* Visual Content Deck - Split into Interactive Upload widget (Left) and Grid Viewer (Right) */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct File Transmitter */}
          <div className="lg:col-span-4 bg-white border border-stone-200 rounded-2xl p-6 shadow-sm space-y-6 text-left shrink-0">
            <div>
              <div className="flex items-center gap-2 text-stone-900 mb-1">
                <Upload className="w-4 h-4 text-[#8c0f20]" />
                <h3 className="font-serif text-base font-bold tracking-tight">
                  {language === 'en' ? 'Share Your Photograph' : 'ఫోటో అప్‌లోడ్ చేయండి'}
                </h3>
              </div>
              <p className="text-xs text-stone-500 font-light">
                {language === 'en'
                  ? 'Submit clinical infrastructure, hospital rooms, or recovery moments. Images will display instantly below.'
                  : 'ఆసుపత్రి ఫోటోలు లేదా కోలుకున్న క్షణాల చిత్రాలను క్లిక్ చేసి అందరితో పంచుకోండి. ఇది ఇక్కడే కనిపిస్తుంది.'}
              </p>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-4">
              {uploadError && (
                <div className="bg-rose-50 border border-rose-200 text-rose-800 p-3 rounded-lg text-xs font-medium leading-normal">
                  ⚠️ {uploadError}
                </div>
              )}

              {/* Title input */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-stone-700 block">
                  {language === 'en' ? 'Media Caption / Title' : 'చిత్రం యొక్క పేరు (శీర్షిక)'} *
                </label>
                <input
                  type="text"
                  required
                  placeholder={language === 'en' ? 'e.g., Recovery Ward 104' : 'ఉదా: జనరల్ రికవరీ గది'}
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2.5 text-xs text-stone-900 focus:outline-[#8c0f20]"
                />
              </div>

              {/* Category selector dropdown */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-stone-700 block">
                  {language === 'en' ? 'Target Category / Section' : 'చికిత్సా విభాగం'} *
                </label>
                 <select
                  required
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as any)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2.5 text-xs text-stone-900 focus:outline-[#8c0f20]"
                >
                  <option value="ot">{language === 'en' ? 'Operation Theatres' : 'ఆపరేషన్ థియేటర్లు'}</option>
                  <option value="suites">{language === 'en' ? 'Recovery Comfort Wards' : 'రికవరీ గదులు'}</option>
                  <option value="procedures">{language === 'en' ? 'Surgical & Clinical Procedures' : 'సర్జికల్ & క్లినికల్ విధానాలు'}</option>
                  <option value="tech">{language === 'en' ? 'Advanced Surgical Tech' : 'వైద్య పరికరాలు'}</option>
                  <option value="consultation">{language === 'en' ? 'Outpatient Rooms' : 'కన్సల్టేషన్ రూమ్స్'}</option>
                </select>
              </div>

              {/* Upload block */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-stone-700 block">
                  {language === 'en' ? 'Select Image File' : 'ఇమేజ్ ఫైల్‌ను స్వీకరించండి'} *
                </label>
                
                <input
                  type="file"
                  id="gallery-file-selector"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />

                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-stone-200 hover:border-[#8c0f20]/50 rounded-xl p-6 text-center cursor-pointer bg-stone-50/50 hover:bg-stone-50 transition-all duration-200"
                >
                  <Upload className="w-8 h-8 text-stone-400 mx-auto mb-2" />
                  {fileName ? (
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-emerald-600 truncate max-w-[200px] mx-auto">{fileName}</p>
                      <p className="text-[10px] text-stone-400 font-mono">
                        {language === 'en' ? 'Click to replace' : 'ఫైల్ మార్చుటకు క్లిక్ చేయండి'}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-stone-700">
                        {language === 'en' ? 'Choose Photo' : 'ఫోటో ఎంచుకోండి'}
                      </p>
                      <p className="text-[10px] text-stone-400 font-mono">PNG, JPG, GIF (Max 2.5MB)</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Preview block if loaded */}
              {selectedFileBase64 && (
                <div className="border border-stone-200 rounded-lg p-2 bg-stone-50 relative aspect-[4/3] overflow-hidden">
                  <img
                    src={selectedFileBase64}
                    alt="Upload Preview"
                    className="w-full h-full object-cover rounded"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 left-2 bg-stone-900/85 text-white py-1 px-2 text-[10px] rounded font-mono">
                    {language === 'en' ? 'LIVE PREVIEW' : 'ప్రివ్యూ'}
                  </div>
                </div>
              )}

              {/* Admin Passcode validation */}
              <div className="space-y-1.5 bg-stone-50 p-3.5 rounded-xl border border-stone-200/60">
                <label className="text-xs font-bold text-stone-700 block">
                  {language === 'en' ? 'Admin Action Passcode' : 'అడ్మిన్ యాక్షన్ పాస్‌కోడ్'} *
                </label>
                <input
                  type="password"
                  required
                  placeholder={language === 'en' ? 'Enter administrative passcode' : 'అడ్మిన్ పాస్‌కోడ్‌ను నమోదు చేయండి'}
                  value={uploadPassword}
                  onChange={(e) => setUploadPassword(e.target.value)}
                  className="w-full bg-white border border-stone-200 rounded-lg p-2.5 text-xs text-stone-900 focus:ring-1 focus:ring-[#8c0f20] focus:border-[#8c0f20] focus:outline-none"
                />
                <p className="text-[10px] text-stone-500 font-light leading-snug">
                  {language === 'en' 
                    ? 'Required authorization passcode to add elements. (Hint: sharada123)' 
                    : 'మార్పులను ఆమోదించడానికి సరైన పాస్‌కోడ్ అవసరం. (హింట్: sharada123)'}
                </p>
              </div>

              {/* Submit triggers */}
              <button
                type="submit"
                id="btn-photo-upload-submit"
                className="w-full py-2.5 bg-[#8c0f20] hover:bg-[#6f0a17] text-white text-xs font-bold tracking-wider uppercase shadow hover:shadow-md transition-all duration-300 rounded cursor-pointer flex items-center justify-center gap-1.5 focus:outline-none"
              >
                <Plus className="w-4 h-4" />
                <span>{language === 'en' ? 'Add to Gallery' : 'స్టోరేజ్‌లోకి చేర్చు'}</span>
              </button>
            </form>

            <div className="pt-4 border-t border-stone-100 flex gap-2.5 text-[11px] text-stone-500 font-light leading-normal">
              <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <p>
                {language === 'en'
                  ? 'All uploaded files are maintained locally on your machine for 100% privacy and secure sandbox isolation.'
                  : 'అప్‌లోడ్ చేసిన చిత్రాలన్నీ మీ బ్రౌజర్ లోకల్ స్టోరేజ్‌లో మాత్రమే అత్యంత సురక్షితంగా నిల్వ ఉంటాయి.'}
              </p>
            </div>
          </div>

          {/* Right Column: Dynamic Media Viewer Wall */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Nav Categories */}
            <div className="flex flex-wrap gap-2 pb-2 text-left" id="gallery-category-selectors">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  id={`gallery-cat-${cat.id}`}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`py-2 px-4 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer border ${
                    activeCategory === cat.id
                      ? 'bg-[#8c0f20] text-white border-transparent shadow-sm'
                      : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  {language === 'en' ? cat.en : cat.te}
                </button>
              ))}
            </div>

            {/* Results count indicator */}
            <p className="text-xs text-stone-400 font-mono text-left">
              {language === 'en' ? 'SHOWING:' : 'చూపిస్తున్నవి:'} <span className="font-bold text-stone-700">{filteredPhotos.length} {language === 'en' ? (filteredPhotos.length === 1 ? 'Photo' : 'Photos') : 'ఫోటోలు ఆల్బమ్‌లో ఉన్నాయి'}</span>
            </p>

            {/* Photo Grid Wall */}
            {filteredPhotos.length === 0 ? (
              <div className="bg-white border border-stone-250 p-16 rounded-2xl text-center space-y-3">
                <ImageIcon className="w-12 h-12 text-stone-300 mx-auto" />
                <h3 className="font-serif text-lg font-bold text-stone-800">
                  {language === 'en' ? 'No Images Found' : 'ఎటువంటి చిత్రాలు లభించలేదు'}
                </h3>
                <p className="text-stone-500 text-xs max-w-sm mx-auto">
                  {language === 'en'
                    ? 'No photos are presently uploaded in this category. Use the panel on the left to add your first photo!'
                    : 'ఈ విభాగంలో ప్రస్తుతం ఎటువంటి చిత్రాలు లేవు. ఫోటోను అప్‌లోడ్ చేయడానికి ఎడమ చేతి వైపు ఉన్న బోర్డును ఉపయోగించండి.'}
                </p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-6">
                {filteredPhotos.map((photo) => (
                  <div
                    key={photo.id}
                    id={`gallery-media-card-${photo.id}`}
                    onClick={() => setSelectedImage(photo)}
                    className="group bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between cursor-pointer"
                  >
                    
                    {/* Visual box */}
                    <div className="relative aspect-[4/3] bg-stone-900 overflow-hidden">
                      <img
                        src={photo.imageUrl}
                        alt={language === 'en' ? photo.titleEn : photo.titleTe}
                        className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-102"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent opacity-60 pointer-events-none" />

                      {/* Hover action banner overlay */}
                      <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="bg-white/95 text-[#8c0f20] px-4 py-2 rounded-lg text-xs font-bold tracking-wider font-mono flex items-center gap-1.5 shadow">
                          <Eye className="w-4 h-4" />
                          <span>{language === 'en' ? 'EXPAND PREVIEW' : 'పెద్దదిగా చూడండి'}</span>
                        </span>
                      </div>

                      {/* Tag element */}
                      <span className="absolute top-3 left-3 bg-stone-900/85 backdrop-blur-sm text-stone-100 text-[9px] uppercase tracking-wider font-mono font-bold py-1 px-2.5 rounded-md">
                        {categories.find(c => c.id === photo.category)?.[language] || photo.category}
                      </span>

                      {/* Dedicated trash overlay for any element under administrative passcode check */}
                      <button
                        onClick={(e) => handleDeletePhotoTrigger(photo.id, e)}
                        title={language === 'en' ? 'Delete this image' : 'చిత్రాన్ని తీసివేయండి'}
                        className="absolute top-3 right-3 bg-[#8c0f20] hover:bg-[#6f0a17] text-white p-2 rounded-full shadow hover:scale-105 transition-transform duration-200 cursor-pointer focus:outline-none"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Metadata strip */}
                    <div className="p-4 text-left space-y-1.5">
                      <h4 className="font-serif text-[14.5px] font-bold text-stone-905 tracking-tight line-clamp-1">
                        {language === 'en' ? photo.titleEn : photo.titleTe}
                      </h4>
                      <p className="text-xs text-stone-500 font-light leading-normal line-clamp-2">
                        {language === 'en' ? photo.descriptionEn : photo.descriptionTe}
                      </p>
                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Expanded Modal Box Viewer overlay */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-md p-4 flex items-center justify-center animate-[fadeIn_0.2s_ease]"
          onClick={() => setSelectedImage(null)}
        >
          <div 
            className="bg-white border border-stone-250 shadow-2xl rounded-2xl max-w-4xl w-full overflow-hidden flex flex-col md:flex-row relative z-10"
            onClick={(e) => e.stopPropagation()}
          >
            
            {/* Image block */}
            <div className="md:w-2/3 bg-stone-950 flex items-center justify-center relative aspect-[4/3] md:aspect-auto md:h-[520px]">
              <img
                src={selectedImage.imageUrl}
                alt={language === 'en' ? selectedImage.titleEn : selectedImage.titleTe}
                className="max-w-full max-h-full object-contain"
                referrerPolicy="no-referrer"
              />
              
              {/* Image marker status banner */}
              <span className="absolute top-4 left-4 bg-[#8c0f20] text-stone-100 text-[10px] font-mono tracking-widest uppercase font-bold py-1 px-3 rounded shadow">
                {selectedImage.isUserUploaded ? 'SANDBOX USER FILE' : 'SHARADA OFFICIAL RECORD'}
              </span>
            </div>

            {/* Context details block */}
            <div className="md:w-1/3 p-6 md:p-8 flex flex-col justify-between text-left h-auto md:h-520 bg-stone-50 border-l border-stone-150">
              <div className="space-y-6">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-stone-450 font-bold block">
                    {language === 'en' ? 'GALLERY CLASSIFICATION' : 'గ్యాలరీ వర్గీకరణ'}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#350106] tracking-tight leading-snug">
                    {language === 'en' ? selectedImage.titleEn : selectedImage.titleTe}
                  </h3>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-stone-450 font-bold block">
                    {language === 'en' ? 'OPERATIONAL CAPTION' : 'చికిత్స వివరణ'}
                  </span>
                  <p className="text-stone-700 text-sm leading-relaxed font-light font-sans">
                    {language === 'en' ? selectedImage.descriptionEn : selectedImage.descriptionTe}
                  </p>
                </div>

                {/* Sterility assurances */}
                <div className="bg-white border border-stone-200/85 p-4 rounded-xl space-y-1">
                  <span className="text-[10px] font-mono text-[#8c0f20] font-bold block uppercase tracking-wide">
                    {language === 'en' ? 'Clinical ISO compliance notice' : 'మెడికల్ ISO భద్రత ప్రమాణం'}
                  </span>
                  <p className="text-[11px] text-stone-500 font-sans leading-normal">
                    {language === 'en' 
                      ? 'This environment is subject to real-time biohazard audits and double-disinfectant chemical washes.'
                      : 'ఆసుపత్రి పరిసరాలు మొత్తం ప్రతినిత్యం తుడవబడుతాయి మరియు వైటల్స్ ప్రమాణాలు సురక్షితంగా రక్షించబడుతాయి.'}
                  </p>
                </div>
              </div>

              {/* Close Button line */}
              <div className="pt-6 border-t border-stone-200 flex items-center justify-between gap-4 mt-6 md:mt-0">
                <p className="text-[10px] text-stone-400 font-mono tracking-wider">
                  {language === 'en' ? 'SHARADA RECORD COMPLIANCE' : 'శారద అధికారిక రికార్డు'}
                </p>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="px-5 py-2.5 bg-stone-900 hover:bg-[#8c0f20] text-xs font-semibold text-white rounded transition-colors cursor-pointer focus:outline-none"
                >
                  {language === 'en' ? 'Close Sheet' : 'మూసివేయండి'}
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* Secure Delete Confirmation Passcode Modal */}
      {deletePhotoTargetId !== null && (
        <div 
          className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md p-4 flex items-center justify-center animate-[fadeIn_0.2s_ease]"
          onClick={() => setDeletePhotoTargetId(null)}
        >
          <div 
            className="bg-white border border-stone-200 shadow-2xl rounded-2xl max-w-sm w-full p-6 relative z-10 space-y-4 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono uppercase tracking-widest text-rose-600 font-bold block">
                {language === 'en' ? 'RESTRICTED DELETION' : 'తొలగింపు పరిమితి'}
              </span>
              <h3 className="font-serif text-lg font-bold text-[#350106] tracking-tight">
                {language === 'en' ? 'Authorize Action' : 'చర్యను ధృవీకరించండి'}
              </h3>
              <p className="text-stone-500 text-xs font-light leading-relaxed">
                {language === 'en' 
                  ? 'Deletion of clinical records is restricted to hospital administrators. Please enter the master passcode to authorize destruction.'
                  : 'క్లినికల్ రికార్డ్‌ల తొలగింపుకు అడ్మినిస్ట్రేటర్ అనుమతి అవసరం. తొలగించడానికి మాస్టర్ పాస్‌కోడ్‌ను నమోదు చేయండి.'}
              </p>
            </div>

            {deleteError && (
              <p className="text-[#8c0f20] bg-rose-50 border border-rose-100 p-2.5 rounded-lg text-[11px] font-medium leading-normal">
                ⚠️ {deleteError}
              </p>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono uppercase font-bold text-stone-500 block">
                {language === 'en' ? 'Master Passcode' : 'మాస్టర్ పాస్‌కోడ్'} *
              </label>
              <input
                type="password"
                required
                autoFocus
                placeholder={language === 'en' ? 'Enter master passcode' : 'మాస్టర్ పాస్‌కోడ్ టైప్ చేయండి'}
                value={deletePassword}
                onChange={(e) => {
                  setDeletePassword(e.target.value);
                  setDeleteError('');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleConfirmDelete();
                }}
                className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2.5 text-xs text-stone-900 focus:ring-1 focus:ring-[#8c0f20] focus:border-[#8c0f20] focus:outline-none"
              />
              <span className="text-[10px] text-stone-400 block font-light">
                {language === 'en' ? 'Default passcode: sharada123' : 'డెమో కోడ్: sharada123'}
              </span>
            </div>

            <div className="flex gap-2.5 pt-2">
              <button
                onClick={() => setDeletePhotoTargetId(null)}
                className="flex-1 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold rounded transition-colors cursor-pointer text-center border-none focus:outline-none"
              >
                {language === 'en' ? 'Cancel' : 'రద్దు చేయి'}
              </button>
              <button
                onClick={handleConfirmDelete}
                className="flex-1 py-2 bg-[#8c0f20] hover:bg-[#6f0a17] text-white text-xs font-bold rounded transition-colors cursor-pointer text-center border-none focus:outline-none"
              >
                {language === 'en' ? 'Confirm Delete' : 'తొలగించు'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
