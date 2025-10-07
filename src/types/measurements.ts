export interface UserMeasurements {
  height: number; // cm
  weight: number; // kg
  chest: number; // cm
  waist: number; // cm
  hips: number; // cm
}

export type SizeRecommendation = 'P' | 'M' | 'G' | 'GG' | 'XGG';

export const calculateRecommendedSize = (measurements: UserMeasurements): SizeRecommendation => {
  const { height, weight, chest, waist } = measurements;
  
  // BMI calculation
  const bmi = weight / Math.pow(height / 100, 2);
  
  // Size logic based on measurements
  if (chest < 90 && waist < 75 && height < 170) {
    return 'P';
  } else if (chest < 98 && waist < 85 && height < 180) {
    return 'M';
  } else if (chest < 106 && waist < 95 && height < 190) {
    return 'G';
  } else if (chest < 114 && waist < 105) {
    return 'GG';
  }
  
  return 'XGG';
};
