/**
 * ==============================================================================
 * FILE: components/task/PriorityBadge.tsx
 * 
 * DESCRIPTION:
 * PRIORITY BADGE COMPONENT THAT DISPLAYS TASK PRIORITY WITH COLOR CODING
 * SUPPORTS HIGH, MEDIUM, AND LOW PRIORITY LEVELS
 * ==============================================================================
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Priority } from '@/types';
import { capitalize } from '@/utils/helpers';


// PROPS INTERFACE FOR PRIORITY BADGE
interface PriorityBadgeProps {
  priority: Priority;
}


/**
 * PRIORITY BADGE WITH COLOR-CODED STYLING
 * 
 * @param priority - PRIORITY LEVEL (HIGH, MEDIUM, LOW)
 */
export function PriorityBadge({ priority }: PriorityBadgeProps) {
  
  // DETERMINE BACKGROUND COLOR BASED ON PRIORITY
  const getBackgroundColor = () => {
    switch (priority) {
      case 'high':
        return '#fee2e2';
      case 'medium':
        return '#fef3c7';
      case 'low':
        return '#dbeafe';
    }
  };

  // DETERMINE TEXT COLOR BASED ON PRIORITY
  const getTextColor = () => {
    switch (priority) {
      case 'high':
        return '#dc2626';
      case 'medium':
        return '#d97706';
      case 'low':
        return '#2563eb';
    }
  };

  return (
    <View style={[styles.badge, { backgroundColor: getBackgroundColor() }]}>
      <Text style={[styles.text, { color: getTextColor() }]}>
        {capitalize(priority)}
      </Text>
    </View>
  );
}


// STYLESHEET FOR PRIORITY BADGE
const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
});

