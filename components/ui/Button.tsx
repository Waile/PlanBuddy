/**
 * ==============================================================================
 * FILE: components/ui/Button.tsx
 * 
 * DESCRIPTION:
 * REUSABLE BUTTON COMPONENT WITH MULTIPLE VARIANTS (PRIMARY, SECONDARY, OUTLINE)
 * SUPPORTS LOADING STATES AND DISABLED STATES WITH PROPER STYLING
 * ==============================================================================
 */

import React from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableOpacityProps,
} from 'react-native';

import { useTheme } from '@/contexts/ThemeContext';


// TYPE DEFINITION FOR BUTTON VARIANTS
type ButtonVariant = 'primary' | 'secondary' | 'outline';

// PROPS INTERFACE FOR BUTTON COMPONENT
interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: ButtonVariant;
  loading?: boolean;
  fullWidth?: boolean;
}


/**
 * REUSABLE BUTTON COMPONENT WITH THEMING SUPPORT
 * 
 * @param title - TEXT TO DISPLAY ON BUTTON
 * @param variant - BUTTON STYLE VARIANT
 * @param loading - SHOWS LOADING INDICATOR WHEN TRUE
 * @param fullWidth - MAKES BUTTON FULL WIDTH WHEN TRUE
 * @param disabled - DISABLES BUTTON WHEN TRUE
 * @param onPress - CALLBACK WHEN BUTTON IS PRESSED
 */
export function Button({
  title,
  variant = 'primary',
  loading = false,
  fullWidth = false,
  disabled,
  style,
  ...props
}: ButtonProps) {
  
  // GET THEME COLORS
  const { colors } = useTheme();

  // DETERMINE BUTTON COLORS BASED ON VARIANT
  const getButtonStyle = () => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: colors.primary,
          borderColor: colors.primary,
        };
      case 'secondary':
        return {
          backgroundColor: colors.surface,
          borderColor: colors.primary,
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          borderColor: colors.border,
        };
    }
  };

  // DETERMINE TEXT COLOR BASED ON VARIANT
  const getTextColor = () => {
    switch (variant) {
      case 'primary':
        return colors.white;
      case 'secondary':
      case 'outline':
        return colors.primary;
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        getButtonStyle(),
        fullWidth && styles.fullWidth,
        (disabled || loading) && styles.disabled,
        style,
      ]}
      disabled={disabled || loading}
      activeOpacity={0.7}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <Text style={[styles.text, { color: getTextColor() }]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}


// STYLESHEET FOR BUTTON COMPONENT
const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.6,
  },
});

