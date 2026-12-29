import heroArchitectureBackdrop from './images/hero_architecture_backdrop_1798451099879.jpg';
import heroClinicalStage from './images/hero_clinical_stage_1798457276902.jpg';
import heroMedicalArchitecture from './images/hero_medical_architecture_1798457977397.jpg';
import endoscopySuiteLuxury from './images/endoscopy_suite_luxury_1798451097375.jpg';
import bentoEndoscopyMacro from './images/bento_endoscopy_macro_1798457274761.jpg';
import bentoGastroClinical from './images/bento_gastro_clinical_1798457276682.jpg';
import bentoMetabolicHealth from './images/bento_metabolic_health_1798457275833.jpg';
import liverAnatomyEditorial from './images/liver_anatomy_editorial_1798451101293.jpg';
import hospitalOpdExterior from './images/hospital_opd_exterior_1798451100176.jpg';
import weightManagementLifestyle from './images/weight_management_lifestyle_1798451101758.jpg';
import medicalResearchEditorial from './images/medical_research_editorial_1798451100300.jpg';
import biliaryErcpVisual from './images/biliary_ercp_visual_1798452314102.jpg';
import digestiveWellnessTea from './images/digestive_wellness_tea_1798452316098.jpg';
import clinicConsultationLounge from './images/clinic_consultation_lounge_1798452317313.jpg';
import metabolicLiverEditorial from './images/metabolic_liver_editorial_1798452315624.jpg';
import digestiveAtlasPlate from './images/digestive_atlas_plate_1798455749316.jpg';
import specialistDeskEditorial from './images/specialist_desk_editorial_1798455750411.jpg';
import endoscopyOpticsMacro from './images/endoscopy_optics_macro_1798455750083.jpg';

/**
 * Verified original doctor photography & clinic branding stored in /public/uploads
 * (never modified or regenerated — preserves exact likeness and official brand mark).
 */
export const DOCTOR_PORTRAIT_PRIMARY =
  '/uploads/ChatGPT_Image_Aug_10__2026__01-1789382536410-a7d16807.png';

/**
 * True transparent cutout extracted directly from the unmodified original portrait pixels.
 */
export const DOCTOR_PORTRAIT_CUTOUT_WEBP = '/uploads/doctor_akash_cutout.png';
export const DOCTOR_PORTRAIT_CUTOUT_PNG = '/uploads/doctor_akash_cutout.png';

export const CLINIC_LOGO_MARK =
  '/uploads/WhatsApp_Image_2026-09-14_at_1-1789382569277-1ac6122c.jpeg';

/**
 * Bundled bespoke architectural, anatomical, clinical, and editorial visuals.
 */
export const MEDIA = {
  heroMedicalArchitecture,
  heroClinicalStage,
  heroArchitectureBackdrop,
  bentoEndoscopyMacro,
  bentoGastroClinical,
  bentoMetabolicHealth,
  endoscopySuiteLuxury,
  liverAnatomyEditorial,
  hospitalOpdExterior,
  weightManagementLifestyle,
  medicalResearchEditorial,
  biliaryErcpVisual,
  digestiveWellnessTea,
  clinicConsultationLounge,
  metabolicLiverEditorial,
  digestiveAtlasPlate,
  specialistDeskEditorial,
  endoscopyOpticsMacro,
  doctorPortrait: DOCTOR_PORTRAIT_PRIMARY,
  doctorCutoutWebp: DOCTOR_PORTRAIT_CUTOUT_WEBP,
  doctorCutoutPng: DOCTOR_PORTRAIT_CUTOUT_PNG,
  clinicLogo: CLINIC_LOGO_MARK,
} as const;

export const VIDEO_THUMBNAIL_BY_TOPIC = [
  metabolicLiverEditorial,
  bentoEndoscopyMacro,
  bentoGastroClinical,
  biliaryErcpVisual,
  bentoMetabolicHealth,
  endoscopySuiteLuxury,
] as const;

export const BLOG_COVER_BY_TOPIC = [
  metabolicLiverEditorial,
  bentoGastroClinical,
  bentoEndoscopyMacro,
  bentoMetabolicHealth,
  biliaryErcpVisual,
  medicalResearchEditorial,
] as const;

export const CONDITION_VISUALS: Record<string, string> = {
  liver: liverAnatomyEditorial,
  fatty: metabolicLiverEditorial,
  hepatitis: metabolicLiverEditorial,
  jaundice: biliaryErcpVisual,
  gerd: bentoGastroClinical,
  gastritis: bentoGastroClinical,
  ibs: bentoMetabolicHealth,
  ibd: medicalResearchEditorial,
  gallbladder: biliaryErcpVisual,
  pancreas: biliaryErcpVisual,
  endoscopy: bentoEndoscopyMacro,
};

export function resolveSafeImageUrl(url: string | undefined | null, fallback: string): string {
  if (!url || typeof url !== 'string') return fallback;
  const trimmed = url.trim();
  if (!trimmed) return fallback;
  if (
    trimmed.includes('images.unsplash.com') ||
    trimmed.includes('images__17_-1789382522219-facb8258.jpg')
  ) {
    return fallback;
  }
  return trimmed;
}

export function resolveConditionVisual(title: string, category: string, index: number): string {
  const hay = `${title} ${category}`.toLowerCase();
  if (hay.includes('fatty') || hay.includes('masld') || hay.includes('hepatitis')) return metabolicLiverEditorial;
  if (hay.includes('cirrhosis') || hay.includes('liver')) return liverAnatomyEditorial;
  if (hay.includes('gall') || hay.includes('biliary') || hay.includes('pancrea') || hay.includes('jaundice')) return biliaryErcpVisual;
  if (hay.includes('gerd') || hay.includes('acid') || hay.includes('gastr') || hay.includes('ulcer')) return bentoGastroClinical;
  if (hay.includes('ibs') || hay.includes('bloat') || hay.includes('weight') || hay.includes('metabol')) return bentoMetabolicHealth;
  if (hay.includes('ibd') || hay.includes('bowel')) return medicalResearchEditorial;
  if (hay.includes('endoscop') || hay.includes('ercp') || hay.includes('eus')) return bentoEndoscopyMacro;
  return VIDEO_THUMBNAIL_BY_TOPIC[index % VIDEO_THUMBNAIL_BY_TOPIC.length];
}
