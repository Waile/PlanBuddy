/**
 * ==============================================================================
 * FILE: app/index.tsx
 * 
 * DESCRIPTION:
 * CREATE PLAN SCREEN - REFACTORED WITH LOGIC/VIEW SEPARATION
 * HANDLES GOAL INPUT AND PLAN GENERATION WITH VALIDATION
 * 
 * CUSTOM PROJECT IMPORTS: usePlan, useTheme, CreatePlanView
 * ==============================================================================
 */

import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert } from 'react-native';

import { usePlan } from '@/contexts/PlanContext';
import { Horizon } from '@/types';
import { validateGoal } from '@/utils/helpers';

import { CreatePlanView } from './index/index.view';


/**
 * CREATE PLAN SCREEN CONTAINER COMPONENT
 * MANAGES STATE AND BUSINESS LOGIC FOR PLAN CREATION
 */
export default function CreatePlanScreen() {
  
  // CONTEXT AND NAVIGATION HOOKS
  const { createPlan, isLoading, error, clearError, plan } = usePlan();
  const router = useRouter();

  // LOCAL STATE
  const [goal, setGoal] = useState<string>('');
  const [horizon, setHorizon] = useState<Horizon>('today');


  /**
   * HANDLES FORM SUBMISSION TO CREATE NEW PLAN
   * VALIDATES INPUT AND NAVIGATES TO PLAN SCREEN ON SUCCESS
   */
  const handleCreatePlan = async () => {
    
    // CLEAR ANY PREVIOUS ERRORS
    clearError();

    // VALIDATE GOAL INPUT
    if (!validateGoal(goal)) {
      Alert.alert('Validation Error', 'Please enter a goal for your plan.');
      return;
    }

    // CREATE PLAN VIA API
    await createPlan(goal, horizon);

    // NAVIGATE TO PLAN SCREEN IF SUCCESSFUL
    if (!error) {
      router.push('/plan');
    }
  };


  /**
   * HANDLES HORIZON SELECTION CHANGE
   */
  const handleHorizonChange = (selectedHorizon: Horizon) => {
    setHorizon(selectedHorizon);
  };


  /**
   * NAVIGATES TO PLAN SCREEN TO VIEW EXISTING PLAN
   */
  const handleViewPlan = () => {
    router.push('/plan');
  };


  /**
   * HANDLES GOAL TEXT INPUT CHANGE
   */
  const handleGoalChange = (text: string) => {
    setGoal(text);
  };


  return (
    <CreatePlanView
      goal={goal}
      horizon={horizon}
      isLoading={isLoading}
      error={error}
      hasExistingPlan={!!plan}
      onGoalChange={handleGoalChange}
      onHorizonChange={handleHorizonChange}
      onGeneratePlan={handleCreatePlan}
      onViewPlan={handleViewPlan}
    />
  );
}

