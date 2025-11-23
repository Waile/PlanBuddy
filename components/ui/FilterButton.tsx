/**
 * ==============================================================================
 * FILE: components/ui/FilterButton.tsx
 * 
 * DESCRIPTION:
 * REUSABLE FILTER BUTTON COMPONENT FOR PRIORITY FILTERING
 * SUPPORTS ACTIVE STATE WITH VISUAL FEEDBACK
 * ==============================================================================
 */

import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native';

import { useTheme } from '@/contexts/ThemeContext';


// PROPS INTERFACE FOR FILTER BUTTON
interface FilterButtonProps extends TouchableOpacityProps {
  label: string;
  active?: boolean;
}


/**
 * REUSABLE FILTER BUTTON WITH ACTIVE STATE STYLING
 * 
 * @param label - TEXT TO DISPLAY ON BUTTON
 * @param active - WHETHER BUTTON IS IN ACTIVE STATE
 */
export function FilterButton({
  label,
  active = false,
  style,
  ...props
}: FilterButtonProps) {
  
  // GET THEME COLORS
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: active ? colors.primary : colors.inputBackground,
          borderColor: active ? colors.primary : colors.border,
        },
        style,
      ]}
      activeOpacity={0.7}
      {...props}
    >
      <Text
        style={[
          styles.text,
          { color: active ? colors.white : colors.textSecondary },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}


// STYLESHEET FOR FILTER BUTTON
const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
  },
});

