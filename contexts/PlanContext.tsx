/**
 * ==============================================================================
 * FILE: contexts/PlanContext.tsx
 * 
 * DESCRIPTION:
 * THIS FILE IMPLEMENTS A REACT CONTEXT FOR GLOBAL STATE MANAGEMENT OF TASK
 * PLANS ACROSS THE APPLICATION. IT PROVIDES FUNCTIONS TO CREATE PLANS, TOGGLE
 * TASK COMPLETION, AND PERSIST DATA USING ASYNCSTORAGE. THIS CENTRALIZES PLAN
 * STATE MANAGEMENT AND MAKES IT ACCESSIBLE TO ALL COMPONENTS.
 * 
 * CUSTOM PROJECT IMPORTS: Task, Plan, Horizon, createPlan, savePlan, loadPlan,
 *                         saveTaskCompletion, loadCompletedTasks
 * ==============================================================================
 */

// IMPORT REACT HOOKS AND TYPES FOR CONTEXT CREATION
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

// IMPORT TYPE DEFINITIONS FOR PLAN DATA STRUCTURES
import { Horizon, Plan } from '@/types';

// IMPORT API CLIENT FOR PLAN GENERATION
import { createPlan as apiCreatePlan } from '@/services/api';

// IMPORT STORAGE UTILITIES FOR DATA PERSISTENCE
import {
  loadCompletedTasks,
  loadPlan,
  savePlan,
  saveTaskCompletion as saveTaskCompletionToStorage
} from '@/services/storage';


// INTERFACE DEFINING THE SHAPE OF THE PLAN CONTEXT VALUE
interface PlanContextValue {
  // CURRENT PLAN WITH ALL TASKS
  plan: Plan | null;
  
  // LOADING STATE INDICATOR FOR ASYNC OPERATIONS
  isLoading: boolean;
  
  // ERROR MESSAGE IF OPERATION FAILS
  error: string | null;
  
  // FUNCTION TO CREATE A NEW PLAN FROM USER GOAL
  createPlan: (goal: string, horizon: Horizon) => Promise<void>;
  
  // FUNCTION TO TOGGLE TASK COMPLETION STATUS
  toggleTaskCompletion: (taskId: string) => Promise<void>;
  
  // FUNCTION TO CLEAR ERROR STATE
  clearError: () => void;
}


// CREATE REACT CONTEXT WITH UNDEFINED INITIAL VALUE
const PlanContext = createContext<PlanContextValue | undefined>(undefined);


// INTERFACE FOR PROVIDER COMPONENT PROPS
interface PlanProviderProps {
  // CHILD COMPONENTS TO WRAP WITH CONTEXT
  children: ReactNode;
}


/**
 * PLAN CONTEXT PROVIDER COMPONENT THAT WRAPS THE APP AND PROVIDES PLAN STATE
 * 
 * @param children - CHILD COMPONENTS TO RENDER WITHIN PROVIDER
 * @returns PROVIDER COMPONENT WITH PLAN CONTEXT VALUE
 */
export function PlanProvider({ children }: PlanProviderProps) {
  
  // STATE FOR CURRENT PLAN DATA
  const [plan, setPlan] = useState<Plan | null>(null);
  
  // STATE FOR LOADING INDICATOR
  const [isLoading, setIsLoading] = useState<boolean>(false);
  
  // STATE FOR ERROR MESSAGES
  const [error, setError] = useState<string | null>(null);


  // LOAD SAVED PLAN FROM STORAGE ON COMPONENT MOUNT
  useEffect(() => {
    loadSavedPlan();
  }, []);


  /**
   * LOADS PREVIOUSLY SAVED PLAN AND COMPLETION STATES FROM ASYNCSTORAGE
   */
  const loadSavedPlan = async () => {
    try {
      // LOAD PLAN DATA FROM STORAGE
      const savedPlan = await loadPlan();
      
      // EXIT IF NO SAVED PLAN EXISTS
      if (!savedPlan) {
        return;
      }

      // LOAD TASK COMPLETION STATES
      const completedTasks = await loadCompletedTasks();

      // MERGE COMPLETION STATES INTO TASK OBJECTS
      const tasksWithCompletion = savedPlan.tasks.map(task => ({
        ...task,
        completed: completedTasks[task.id] ?? false
      }));

      // UPDATE STATE WITH LOADED PLAN
      setPlan({ tasks: tasksWithCompletion });
      
    } catch (err) {
      // LOG ERROR BUT DON'T SET ERROR STATE TO AVOID BLOCKING UI
      console.error('Error loading saved plan:', err);
    }
  };


  /**
   * CREATES A NEW PLAN BY CALLING API AND SAVING TO STORAGE
   * 
   * @param goal - USER'S GOAL DESCRIPTION
   * @param horizon - TIME HORIZON FOR PLAN COMPLETION
   */
  const createPlan = async (goal: string, horizon: Horizon) => {
    // RESET ERROR STATE BEFORE NEW OPERATION
    setError(null);
    
    // SET LOADING STATE TO TRUE
    setIsLoading(true);

    try {
      // CALL API TO GENERATE PLAN FROM GOAL
      const response = await apiCreatePlan(goal, horizon);

      // INITIALIZE ALL TASKS AS NOT COMPLETED
      const tasksWithCompletion = response.tasks.map(task => ({
        ...task,
        completed: false
      }));

      // CREATE NEW PLAN OBJECT
      const newPlan: Plan = { tasks: tasksWithCompletion };

      // UPDATE STATE WITH NEW PLAN
      setPlan(newPlan);

      // SAVE PLAN TO ASYNCSTORAGE FOR PERSISTENCE
      await savePlan(newPlan);
      
    } catch (err) {
      // EXTRACT ERROR MESSAGE FROM ERROR OBJECT
      let errorMessage = 'Failed to create plan';
      
      // PROVIDE MORE SPECIFIC ERROR MESSAGES FOR COMMON ISSUES
      if (err instanceof Error) {
        if (err.message.includes('Network request failed')) {
          errorMessage = 'Cannot connect to server. Make sure the backend server is running and your device is on the same network.';
        } else if (err.message.includes('Failed to fetch')) {
          errorMessage = 'Network error. Please check your internet connection and server status.';
        } else if (err.message.includes('quota exceeded')) {
          errorMessage = 'OpenAI API quota exceeded. Please check your OpenAI account billing.';
        } else if (err.message.includes('Invalid OpenAI API key')) {
          errorMessage = 'Server configuration error: Invalid OpenAI API key.';
        } else {
          errorMessage = err.message;
        }
      }
      
      // SET ERROR STATE TO DISPLAY TO USER
      setError(errorMessage);
      
      // LOG ERROR FOR DEBUGGING
      console.error('Error creating plan:', err);
      
    } finally {
      // RESET LOADING STATE REGARDLESS OF SUCCESS OR FAILURE
      setIsLoading(false);
    }
  };


  /**
   * TOGGLES COMPLETION STATUS FOR A SPECIFIC TASK
   * 
   * @param taskId - UNIQUE IDENTIFIER OF THE TASK TO TOGGLE
   */
  const toggleTaskCompletion = async (taskId: string) => {
    // EXIT IF NO PLAN EXISTS
    if (!plan) {
      return;
    }

    // UPDATE TASK COMPLETION STATE IN PLAN
    const updatedTasks = plan.tasks.map(task =>
      task.id === taskId
        ? { ...task, completed: !task.completed }
        : task
    );

    // CREATE UPDATED PLAN OBJECT
    const updatedPlan: Plan = { tasks: updatedTasks };

    // UPDATE STATE WITH MODIFIED PLAN
    setPlan(updatedPlan);

    // FIND THE UPDATED TASK TO GET NEW COMPLETION STATE
    const updatedTask = updatedTasks.find(task => task.id === taskId);
    
    // SAVE COMPLETION STATE TO STORAGE IF TASK EXISTS
    if (updatedTask) {
      await saveTaskCompletionToStorage(taskId, updatedTask.completed ?? false);
    }
  };


  /**
   * CLEARS THE CURRENT ERROR STATE
   */
  const clearError = () => {
    setError(null);
  };


  // CREATE CONTEXT VALUE OBJECT WITH STATE AND FUNCTIONS
  const value: PlanContextValue = {
    plan,
    isLoading,
    error,
    createPlan,
    toggleTaskCompletion,
    clearError
  };


  // RENDER PROVIDER WITH VALUE FOR CHILD COMPONENTS
  return (
    <PlanContext.Provider value={value}>
      {children}
    </PlanContext.Provider>
  );
}


/**
 * CUSTOM HOOK TO ACCESS PLAN CONTEXT IN COMPONENTS
 * 
 * @returns PLAN CONTEXT VALUE WITH STATE AND FUNCTIONS
 * @throws ERROR IF USED OUTSIDE OF PLANPROVIDER
 */
export function usePlan(): PlanContextValue {
  // GET CONTEXT VALUE FROM NEAREST PROVIDER
  const context = useContext(PlanContext);
  
  // THROW ERROR IF HOOK IS USED OUTSIDE PROVIDER
  if (context === undefined) {
    throw new Error('usePlan must be used within a PlanProvider');
  }
  
  // RETURN CONTEXT VALUE
  return context;
}

