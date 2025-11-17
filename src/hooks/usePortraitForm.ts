import { useState, useCallback, useEffect } from 'react';

export interface PhotoFormData {
  image: File | null;
  imageName: string;
  template: string;
  customPrompt: string;
}

const STORAGE_KEY = 'babyaura_form_state';

export function usePortraitForm() {
  const [formData, setFormData] = useState<PhotoFormData>(() => {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    return stored
      ? JSON.parse(stored)
      : { image: null, imageName: '', template: '', customPrompt: '' };
  });

  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
      ...formData,
      image: null
    }));
  }, [formData]);

  const setImage = useCallback((file: File | null, name?: string) => {
    setFormData(prev => ({
      ...prev,
      image: file,
      imageName: name || file?.name || ''
    }));
  }, []);

  const setTemplate = useCallback((template: string) => {
    setFormData(prev => ({ ...prev, template }));
  }, []);

  const setCustomPrompt = useCallback((prompt: string) => {
    setFormData(prev => ({ ...prev, customPrompt: prompt }));
  }, []);

  const clearForm = useCallback(() => {
    setFormData({ image: null, imageName: '', template: '', customPrompt: '' });
    setCurrentStep(1);
    sessionStorage.removeItem(STORAGE_KEY);
  }, []);

  const isStepComplete = useCallback((step: number): boolean => {
    switch (step) {
      case 1:
        return !!formData.image;
      case 2:
        return !!formData.template;
      case 3:
        return formData.template === 'custom' ? !!formData.customPrompt : true;
      default:
        return false;
    }
  }, [formData]);

  return {
    formData,
    currentStep,
    setCurrentStep,
    setImage,
    setTemplate,
    setCustomPrompt,
    clearForm,
    isStepComplete,
    isFormValid: formData.image && formData.template && (formData.template !== 'custom' || formData.customPrompt)
  };
}
