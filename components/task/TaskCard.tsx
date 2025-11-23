/**
 * ==============================================================================
 * FILE: components/task/TaskCard.tsx
 * 
 * DESCRIPTION:
 * TASK CARD COMPONENT THAT DISPLAYS INDIVIDUAL TASK INFORMATION
 * HANDLES TASK COMPLETION TOGGLE AND DISPLAYS ALL TASK DETAILS
 * ==============================================================================
 */

import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useTheme } from '@/contexts/ThemeContext';
import { Task } from '@/types';
import { formatDate } from '@/utils/helpers';
import { PriorityBadge } from './PriorityBadge';


// PROPS INTERFACE FOR TASK CARD
interface TaskCardProps {
  task: Task;
  onToggle: (taskId: string) => void;
}


/**
 * TASK CARD COMPONENT WITH CHECKBOX AND DETAILS
 * 
 * @param task - TASK OBJECT TO DISPLAY
 * @param onToggle - CALLBACK WHEN TASK IS TOGGLED
 */
export function TaskCard({ task, onToggle }: TaskCardProps) {
  
  // GET THEME COLORS
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.surface }]}
      onPress={() => onToggle(task.id)}
      activeOpacity={0.7}
    >
      {/* TASK HEADER WITH CHECKBOX AND TITLE */}
      <View style={styles.header}>
        
        {/* COMPLETION CHECKBOX */}
        <View
          style={[
            styles.checkbox,
            { borderColor: colors.border },
            task.completed && styles.checkboxCompleted,
          ]}
        >
          {task.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>

        {/* TASK TITLE */}
        <Text
          style={[
            styles.title,
            { color: colors.text },
            task.completed && {
              color: colors.textSecondary,
              textDecorationLine: 'line-through',
            },
          ]}
        >
          {task.emoji ? `${task.emoji} ` : ''}
          {task.title}
        </Text>
      </View>

      {/* TASK DETAILS SECTION */}
      <View style={styles.details}>
        
        {/* DUE DATE DISPLAY */}
        <View style={styles.detailItem}>
          <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
            Due:
          </Text>
          <Text style={[styles.detailValue, { color: colors.text }]}>
            {formatDate(task.dueDate)}
          </Text>
        </View>

        {/* PRIORITY BADGE */}
        <PriorityBadge priority={task.priority} />
      </View>

      {/* TASK NOTES IF AVAILABLE */}
      {task.notes && (
        <Text style={[styles.notes, { color: colors.textSecondary }]}>
          {task.notes}
        </Text>
      )}
    </TouchableOpacity>
  );
}


// STYLESHEET FOR TASK CARD
const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxCompleted: {
    backgroundColor: '#10b981',
    borderColor: '#10b981',
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 14,
    marginRight: 4,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  notes: {
    fontSize: 14,
    marginTop: 8,
    fontStyle: 'italic',
  },
});

