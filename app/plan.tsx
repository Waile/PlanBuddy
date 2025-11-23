/**
 * ==============================================================================
 * FILE: app/plan.tsx
 * 
 * DESCRIPTION:
 * PLAN SCREEN - REFACTORED WITH LOGIC/VIEW SEPARATION
 * DISPLAYS TASKS WITH FILTERING AND COMPLETION TOGGLE
 * 
 * CUSTOM PROJECT IMPORTS: usePlan, PlanView
 * ==============================================================================
 */

import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';

import { usePlan } from '@/contexts/PlanContext';
import { Priority } from '@/types';

import { PlanView } from './plan/plan.view';


// TYPE FOR FILTER OPTIONS INCLUDING ALL TASKS
type FilterOption = Priority | 'all';


/**
 * PLAN SCREEN CONTAINER COMPONENT
 * MANAGES STATE AND BUSINESS LOGIC FOR TASK DISPLAY
 */
export default function PlanScreen() {
  
  // CONTEXT AND NAVIGATION HOOKS
  const { plan, toggleTaskCompletion } = usePlan();
  const router = useRouter();

  // LOCAL STATE FOR FILTER
  const [filter, setFilter] = useState<FilterOption>('all');


  /**
   * FILTERS TASKS BASED ON SELECTED PRIORITY
   * USES USEMEMO FOR PERFORMANCE OPTIMIZATION
   */
  const filteredTasks = useMemo(() => {
    
    // RETURN EMPTY ARRAY IF NO PLAN EXISTS
    if (!plan) {
      return [];
    }

    // RETURN ALL TASKS IF FILTER IS 'ALL'
    if (filter === 'all') {
      return plan.tasks;
    }

    // FILTER TASKS BY SELECTED PRIORITY
    return plan.tasks.filter((task) => task.priority === filter);
  }, [plan, filter]);


  /**
   * HANDLES TASK COMPLETION TOGGLE
   */
  const handleTaskToggle = async (taskId: string) => {
    await toggleTaskCompletion(taskId);
  };


  /**
   * HANDLES FILTER CHANGE
   */
  const handleFilterChange = (selectedFilter: FilterOption) => {
    setFilter(selectedFilter);
  };


  /**
   * NAVIGATES TO CREATE PLAN SCREEN
   */
  const handleCreateNewPlan = () => {
    router.push('/');
  };


  return (
    <PlanView
      tasks={filteredTasks}
      filter={filter}
      hasNoPlan={!plan}
      onFilterChange={handleFilterChange}
      onTaskToggle={handleTaskToggle}
      onCreateNewPlan={handleCreateNewPlan}
    />
  );
}

