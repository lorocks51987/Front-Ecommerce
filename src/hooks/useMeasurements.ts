import { useState, useEffect } from 'react';
import { UserMeasurements, calculateRecommendedSize, SizeRecommendation } from '@/types/measurements';

const STORAGE_KEY = 'user_measurements';

export const useMeasurements = () => {
  const [measurements, setMeasurements] = useState<UserMeasurements | null>(null);
  const [recommendedSize, setRecommendedSize] = useState<SizeRecommendation | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as UserMeasurements;
      setMeasurements(parsed);
      setRecommendedSize(calculateRecommendedSize(parsed));
    }
  }, []);

  const saveMeasurements = (newMeasurements: UserMeasurements) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newMeasurements));
    setMeasurements(newMeasurements);
    setRecommendedSize(calculateRecommendedSize(newMeasurements));
  };

  const clearMeasurements = () => {
    localStorage.removeItem(STORAGE_KEY);
    setMeasurements(null);
    setRecommendedSize(null);
  };

  return {
    measurements,
    recommendedSize,
    hasMeasurements: measurements !== null,
    saveMeasurements,
    clearMeasurements,
  };
};
