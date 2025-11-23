/**
 * ==============================================================================
 * FILE: components/ui/ErrorMessage.tsx
 * 
 * DESCRIPTION:
 * REUSABLE ERROR MESSAGE COMPONENT WITH CONSISTENT STYLING
 * DISPLAYS ERROR MESSAGES WITH PROPER THEMING
 * ==============================================================================
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/contexts/ThemeContext';


// PROPS INTERFACE FOR ERROR MESSAGE
interface ErrorMessageProps {
  message: string;
}


/**
 * REUSABLE ERROR MESSAGE DISPLAY COMPONENT
 * 
 * @param message - ERROR MESSAGE TEXT TO DISPLAY
 */
export function ErrorMessage({ message }: ErrorMessageProps) {
  
  // GET THEME COLORS
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.errorBackground }]}>
      <Text style={[styles.text, { color: colors.error }]}>{message}</Text>
    </View>
  );
}


// STYLESHEET FOR ERROR MESSAGE
const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  text: {
    fontSize: 14,
  },
});

