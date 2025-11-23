/**
 * ==============================================================================
 * FILE: components/ui/Card.tsx
 * 
 * DESCRIPTION:
 * REUSABLE CARD COMPONENT WITH CONSISTENT SHADOW AND STYLING
 * USED FOR FORMS AND CONTENT CONTAINERS THROUGHOUT THE APP
 * ==============================================================================
 */

import React from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';

import { useTheme } from '@/contexts/ThemeContext';


/**
 * REUSABLE CARD COMPONENT WITH ELEVATION AND THEMING
 * 
 * @param children - REACT CHILDREN TO RENDER INSIDE CARD
 * @param style - ADDITIONAL STYLES TO APPLY
 */
export function Card({ children, style, ...props }: ViewProps) {
  
  // GET THEME COLORS
  const { colors } = useTheme();

  return (
    <View
      style={[styles.card, { backgroundColor: colors.surface }, style]}
      {...props}
    >
      {children}
    </View>
  );
}


// STYLESHEET FOR CARD COMPONENT
const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
});

