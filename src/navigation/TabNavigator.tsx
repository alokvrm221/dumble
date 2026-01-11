import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { SwipeScreen, MatchesScreen, ProfileScreen } from '../screens';
import { colors, spacing } from '../theme';
import { MainTabParamList } from '../types';
import { useMatchStore } from '../store';

const Tab = createBottomTabNavigator<MainTabParamList>();

interface TabIconProps {
  name: keyof typeof Ionicons.glyphMap;
  focused: boolean;
  badge?: number;
}

const TabIcon: React.FC<TabIconProps> = ({ name, focused, badge }) => (
  <View>
    <Ionicons
      name={name}
      size={28}
      color={focused ? colors.primary : colors.textTertiary}
    />
    {badge !== undefined && badge > 0 && (
      <View style={styles.badge}>
        <Ionicons name="ellipse" size={10} color={colors.primary} />
      </View>
    )}
  </View>
);

export const TabNavigator: React.FC = () => {
  const { matches, conversations } = useMatchStore();
  
  const unreadCount = conversations.reduce((sum, conv) => sum + conv.unreadCount, 0);
  const newMatchesCount = matches.filter((m) => m.isNew).length;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textTertiary,
      }}
    >
      <Tab.Screen
        name="Swipe"
        component={SwipeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              name={focused ? 'flame' : 'flame-outline'}
              focused={focused}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Matches"
        component={MatchesScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              name={focused ? 'chatbubbles' : 'chatbubbles-outline'}
              focused={focused}
              badge={unreadCount + newMatchesCount}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              name={focused ? 'person' : 'person-outline'}
              focused={focused}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    height: 60,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -4,
  },
});

