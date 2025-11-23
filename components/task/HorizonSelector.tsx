/**
 * ==============================================================================
 * FILE: components/task/HorizonSelector.tsx
 * 
 * DESCRIPTION:
 * HORIZON SELECTOR COMPONENT FOR CHOOSING TIME HORIZON (TODAY OR WEEK)
 * PROVIDES SEGMENTED CONTROL-STYLE INTERFACE
 * ==============================================================================
 */

import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useTheme } from '@/contexts/ThemeContext';
import { Horizon } from '@/types';


// PROPS INTERFACE FOR HORIZON SELECTOR
interface HorizonSelectorProps {
  value: Horizon;
  onChange: (horizon: Horizon) => void;
  disabled?: boolean;
}


/**
 * HORIZON SELECTOR WITH TODAY AND WEEK OPTIONS
 * 
 * @param value - CURRENTLY SELECTED HORIZON
 * @param onChange - CALLBACK WHEN HORIZON CHANGES
 * @param disabled - DISABLES SELECTOR WHEN TRUE
 */
export function HorizonSelector({
  value,
  onChange,
  disabled = false,
}: HorizonSelectorProps) {
  
  // GET THEME COLORS
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      
      {/* TODAY BUTTON */}
      <TouchableOpacity
        style={[
          styles.button,
          {
            borderColor: colors.border,
            backgroundColor: colors.surface,
          },
          value === 'today' && {
            borderColor: colors.primary,
            backgroundColor: colors.primary,
          },
        ]}
        onPress={() => onChange('today')}
        disabled={disabled}
      >
        <Text
          style={[
            styles.buttonText,
            { color: colors.textSecondary },
            value === 'today' && { color: colors.white },
          ]}
        >
          Today
        </Text>
      </TouchableOpacity>

      {/* THIS WEEK BUTTON */}
      <TouchableOpacity
        style={[
          styles.button,
          {
            borderColor: colors.border,
            backgroundColor: colors.surface,
          },
          value === 'week' && {
            borderColor: colors.primary,
            backgroundColor: colors.primary,
          },
        ]}
        onPress={() => onChange('week')}
        disabled={disabled}
      >
        <Text
          style={[
            styles.buttonText,
            { color: colors.textSecondary },
            value === 'week' && { color: colors.white },
          ]}
        >
          This Week
        </Text>
      </TouchableOpacity>
    </View>
  );
}


// STYLESHEET FOR HORIZON SELECTOR
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

