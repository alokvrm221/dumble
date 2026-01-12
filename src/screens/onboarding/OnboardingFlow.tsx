import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { BasicInfoScreen } from './BasicInfoScreen';
import { InterestsScreen } from './InterestsScreen';
import { ProfileDetailsScreen } from './ProfileDetailsScreen';
import { useAuthStore } from '../../store/useAuthStore';
import { useUserStore } from '../../store/useUserStore';
import { apiService } from '../../services/api';

interface OnboardingFlowProps {
  onComplete: () => void;
}

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [onboardingData, setOnboardingData] = useState<any>({});
  const { phoneNumber } = useAuthStore();
  const { setOnboarded } = useUserStore();

  const handleBasicInfoNext = (data: any) => {
    setOnboardingData((prev: any) => ({ ...prev, ...data }));
    setCurrentStep(1);
  };

  const handleInterestsNext = (data: any) => {
    setOnboardingData((prev: any) => ({ ...prev, ...data }));
    setCurrentStep(2);
  };

  const handleProfileDetailsNext = async (data: any) => {
    const finalData = { ...onboardingData, ...data };
    
    try {
      // Register user with all collected data
      const registrationData = {
        ...finalData,
        phoneNumber,
        password: 'TempPassword123!', // In production, handle this properly
        agreedToTerms: true,
        agreedToPrivacyPolicy: true,
      };

      await apiService.register(registrationData);
      
      // Mark onboarding as complete
      setOnboarded(true);
      onComplete();
    } catch (error) {
      console.error('Registration failed:', error);
      // In production, show error to user
      alert('Registration failed. Please try again.');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <View style={styles.container}>
      {currentStep === 0 && <BasicInfoScreen onNext={handleBasicInfoNext} />}
      {currentStep === 1 && (
        <InterestsScreen onNext={handleInterestsNext} onBack={handleBack} />
      )}
      {currentStep === 2 && (
        <ProfileDetailsScreen onNext={handleProfileDetailsNext} onBack={handleBack} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

