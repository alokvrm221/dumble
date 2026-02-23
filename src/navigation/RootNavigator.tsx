import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React, { useState } from "react";
import { ChatScreen, SettingsScreen } from "../screens";
import { PhoneLoginScreen } from "../screens/auth";
import { OnboardingFlow } from "../screens/onboarding";
import { useAuthStore } from "../store/useAuthStore";
import { useUserStore } from "../store/useUserStore";
import { colors } from "../theme";
import { RootStackParamList } from "../types";
import { TabNavigator } from "./TabNavigator";

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  const { isAuthenticated } = useAuthStore();
  const { isOnboarded } = useUserStore();
  const [showOnboarding, setShowOnboarding] = useState(false);

  const handleLoginSuccess = () => {
    setShowOnboarding(true);
  };

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
  };

  return (
    <NavigationContainer>
      {isAuthenticated ? (
        <PhoneLoginScreen onLoginSuccess={handleLoginSuccess} />
      ) : showOnboarding && !isOnboarded ? (
        <OnboardingFlow onComplete={handleOnboardingComplete} />
      ) : (
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.background },
            animation: "slide_from_right",
          }}
        >
          <Stack.Screen name="Main" component={TabNavigator} />
          <Stack.Screen
            name="Chat"
            component={ChatScreen}
            options={{
              animation: "slide_from_bottom",
            }}
          />
          <Stack.Screen name="Settings" component={SettingsScreen} />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
};
