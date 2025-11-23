/**
 * ==============================================================================
 * FILE: components/ui/Input.tsx
 * 
 * DESCRIPTION:
 * REUSABLE TEXT INPUT COMPONENT WITH LABEL AND THEMING SUPPORT
 * PROVIDES CONSISTENT STYLING ACROSS THE APPLICATION
 * ==============================================================================
 */

import React from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    View,
} from 'react-native';

import { useTheme } from '@/contexts/ThemeContext';


// PROPS INTERFACE FOR INPUT COMPONENT
interface InputProps extends TextInputProps {
  label?: string;
}


/**
 * REUSABLE TEXT INPUT COMPONENT WITH OPTIONAL LABEL
 * 
 * @param label - OPTIONAL LABEL TEXT ABOVE INPUT
 * @param props - ALL STANDARD TEXTINPUT PROPS
 */
export function Input({ label, style, ...props }: InputProps) {
  
  // GET THEME COLORS
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      {label && (
        <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      )}
      <TextInput
        style={[
          styles.input,
          {
            borderColor: colors.border,
            backgroundColor: colors.inputBackground,
            color: colors.text,
          },
          style,
        ]}
        placeholderTextColor={colors.textSecondary}
        {...props}
      />
    </View>
  );
}


// STYLESHEET FOR INPUT COMPONENT
const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    minHeight: 48,
  },
});

