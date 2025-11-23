/**
 * ==============================================================================
 * FILE: services/storage.ts
 * 
 * DESCRIPTION:
 * THIS FILE PROVIDES PERSISTENT STORAGE UTILITIES USING ASYNCSTORAGE TO SAVE
 * AND RETRIEVE TASK PLANS AND COMPLETION STATES LOCALLY ON THE DEVICE. THIS
 * ENSURES DATA PERSISTS BETWEEN APP LAUNCHES FOR BETTER USER EXPERIENCE.
 * 
 * CUSTOM PROJECT IMPORTS: Task, Plan
 * ==============================================================================
 */

// IMPORT ASYNCSTORAGE FOR LOCAL DATA PERSISTENCE
import AsyncStorage from '@react-native-async-storage/async-storage';

// IMPORT TYPE DEFINITIONS FOR TASK AND PLAN DATA STRUCTURES
import { Plan } from '@/types';

// IMPORT STORAGE KEY CONSTANTS
import { STORAGE_KEYS } from '@/constants/config';


/**
 * SAVES THE CURRENT PLAN TO ASYNCSTORAGE FOR PERSISTENCE
 * 
 * @param plan - PLAN OBJECT CONTAINING ARRAY OF TASKS TO SAVE
 * @returns PROMISE THAT RESOLVES WHEN SAVE OPERATION COMPLETES
 */
export async function savePlan(plan: Plan): Promise<void> {
  try {
    // SERIALIZE PLAN OBJECT TO JSON STRING FOR STORAGE
    const jsonValue = JSON.stringify(plan);
    
    // SAVE JSON STRING TO ASYNCSTORAGE UNDER PLAN KEY
    await AsyncStorage.setItem(STORAGE_KEYS.PLAN, jsonValue);
  } catch (error) {
    // LOG ERROR FOR DEBUGGING BUT DON'T THROW TO PREVENT APP CRASH
    console.error('Error saving plan to storage:', error);
  }
}


/**
 * LOADS THE SAVED PLAN FROM ASYNCSTORAGE
 * 
 * @returns PROMISE RESOLVING TO PLAN OBJECT OR NULL IF NO PLAN EXISTS
 */
export async function loadPlan(): Promise<Plan | null> {
  try {
    // RETRIEVE JSON STRING FROM ASYNCSTORAGE
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.PLAN);
    
    // RETURN NULL IF NO SAVED PLAN EXISTS
    if (jsonValue === null) {
      return null;
    }
    
    // PARSE JSON STRING BACK TO PLAN OBJECT AND RETURN
    return JSON.parse(jsonValue) as Plan;
  } catch (error) {
    // LOG ERROR FOR DEBUGGING
    console.error('Error loading plan from storage:', error);
    
    // RETURN NULL ON ERROR TO PREVENT APP CRASH
    return null;
  }
}


/**
 * SAVES THE COMPLETION STATE FOR A SPECIFIC TASK BY ID
 * 
 * @param taskId - UNIQUE IDENTIFIER OF THE TASK
 * @param completed - BOOLEAN INDICATING WHETHER TASK IS COMPLETED
 * @returns PROMISE THAT RESOLVES WHEN SAVE OPERATION COMPLETES
 */
export async function saveTaskCompletion(
  taskId: string,
  completed: boolean
): Promise<void> {
  try {
    // LOAD EXISTING COMPLETION STATES
    const completedTasks = await loadCompletedTasks();
    
    // UPDATE COMPLETION STATE FOR SPECIFIC TASK
    completedTasks[taskId] = completed;
    
    // SERIALIZE UPDATED STATES TO JSON STRING
    const jsonValue = JSON.stringify(completedTasks);
    
    // SAVE BACK TO ASYNCSTORAGE
    await AsyncStorage.setItem(STORAGE_KEYS.COMPLETED_TASKS, jsonValue);
  } catch (error) {
    // LOG ERROR FOR DEBUGGING
    console.error('Error saving task completion:', error);
  }
}


/**
 * LOADS ALL TASK COMPLETION STATES FROM ASYNCSTORAGE
 * 
 * @returns PROMISE RESOLVING TO OBJECT MAPPING TASK IDS TO COMPLETION STATUS
 */
export async function loadCompletedTasks(): Promise<Record<string, boolean>> {
  try {
    // RETRIEVE JSON STRING FROM ASYNCSTORAGE
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.COMPLETED_TASKS);
    
    // RETURN EMPTY OBJECT IF NO COMPLETION DATA EXISTS
    if (jsonValue === null) {
      return {};
    }
    
    // PARSE AND RETURN COMPLETION STATES OBJECT
    return JSON.parse(jsonValue) as Record<string, boolean>;
  } catch (error) {
    // LOG ERROR FOR DEBUGGING
    console.error('Error loading completed tasks:', error);
    
    // RETURN EMPTY OBJECT ON ERROR
    return {};
  }
}


/**
 * CLEARS ALL SAVED PLAN DATA FROM ASYNCSTORAGE
 * 
 * @returns PROMISE THAT RESOLVES WHEN CLEAR OPERATION COMPLETES
 */
export async function clearPlan(): Promise<void> {
  try {
    // REMOVE BOTH PLAN AND COMPLETION DATA FROM STORAGE
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.PLAN,
      STORAGE_KEYS.COMPLETED_TASKS
    ]);
  } catch (error) {
    // LOG ERROR FOR DEBUGGING
    console.error('Error clearing plan from storage:', error);
  }
}

