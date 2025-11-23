/**
 * ==============================================================================
 * FILE: app/plan/plan.view.tsx
 * 
 * DESCRIPTION:
 * VIEW COMPONENT FOR PLAN SCREEN
 * SEPARATED FROM LOGIC FOR BETTER TESTABILITY AND ORGANIZATION
 * ==============================================================================
 */

import React from 'react';
import { FlatList, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TaskCard } from '@/components/task';
import { Button, EmptyState, FilterButton } from '@/components/ui';
import { useTheme } from '@/contexts/ThemeContext';
import { Priority, Task } from '@/types';

import { styles } from './plan.styles';


// TYPE FOR FILTER OPTIONS
type FilterOption = Priority | 'all';


// PROPS INTERFACE FOR PLAN VIEW
interface PlanViewProps {
  tasks: Task[];
  filter: FilterOption;
  hasNoPlan: boolean;
  onFilterChange: (filter: FilterOption) => void;
  onTaskToggle: (taskId: string) => void;
  onCreateNewPlan: () => void;
}


/**
 * PLAN SCREEN VIEW COMPONENT
 * DISPLAYS TASK LIST WITH FILTERING CAPABILITIES
 */
export function PlanView({
  tasks,
  filter,
  hasNoPlan,
  onFilterChange,
  onTaskToggle,
  onCreateNewPlan,
}: PlanViewProps) {
  
  // GET THEME COLORS
  const { colors } = useTheme();

  /**
   * RENDERS INDIVIDUAL TASK ITEM
   */
  const renderTask = ({ item }: { item: Task }) => (
    <TaskCard task={item} onToggle={onTaskToggle} />
  );

  /**
   * RENDERS EMPTY STATE WHEN NO TASKS
   */
  const renderEmptyState = () => (
    <EmptyState
      message={
        hasNoPlan
          ? 'No plan created yet'
          : 'No tasks match the selected filter'
      }
      actionLabel={hasNoPlan ? 'Create a Plan' : undefined}
      onAction={hasNoPlan ? onCreateNewPlan : undefined}
    />
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      
      {/* HEADER SECTION */}
      <View
        style={[
          styles.header,
          {
            backgroundColor: colors.surface,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <Text style={[styles.title, { color: colors.primary }]}>
          Your Plan
        </Text>

        <Button
          title="+ New Plan"
          variant="primary"
          onPress={onCreateNewPlan}
          style={{ paddingHorizontal: 16, paddingVertical: 8 }}
        />
      </View>

      {/* FILTER BUTTONS */}
      <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={[
          styles.filterScroll,
          {
            backgroundColor: colors.surface,
            borderBottomColor: colors.border,
          },
        ]}
        contentContainerStyle={styles.filterContainer}
      >
        <FilterButton
          label="All"
          active={filter === 'all'}
          onPress={() => onFilterChange('all')}
        />
        <FilterButton
          label="High"
          active={filter === 'high'}
          onPress={() => onFilterChange('high')}
        />
        <FilterButton
          label="Medium"
          active={filter === 'medium'}
          onPress={() => onFilterChange('medium')}
        />
        <FilterButton
          label="Low"
          active={filter === 'low'}
          onPress={() => onFilterChange('low')}
        />
      </ScrollView>
      </View>

      {/* TASK LIST */}
      <FlatList
        data={tasks}
        renderItem={renderTask}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmptyState}
      />
    </SafeAreaView>
  );
}

