/**
 * ==============================================================================
 * FILE: components/ui/EmptyState.tsx
 * 
 * DESCRIPTION:
 * REUSABLE EMPTY STATE COMPONENT FOR DISPLAYING NO DATA MESSAGES
 * OPTIONALLY INCLUDES AN ACTION BUTTON
 * ==============================================================================
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/contexts/ThemeContext';
import { Button } from './Button';


// PROPS INTERFACE FOR EMPTY STATE
interface EmptyStateProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}


/**
 * REUSABLE EMPTY STATE DISPLAY COMPONENT
 * 
 * @param message - MESSAGE TO DISPLAY WHEN NO DATA
 * @param actionLabel - OPTIONAL BUTTON LABEL
 * @param onAction - OPTIONAL BUTTON CALLBACK
 */
export function EmptyState({
  message,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  
  // GET THEME COLORS
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.text, { color: colors.textSecondary }]}>
        {message}
      </Text>
      {actionLabel && onAction && (
        <Button
          title={actionLabel}
          variant="primary"
          onPress={onAction}
          style={styles.button}
        />
      )}
    </View>
  );
}


// STYLESHEET FOR EMPTY STATE
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  text: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    minWidth: 150,
  },
});

