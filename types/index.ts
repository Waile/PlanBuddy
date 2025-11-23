/**
 * ==============================================================================
 * FILE: types/index.ts
 * 
 * DESCRIPTION:
 * THIS FILE DEFINES ALL TYPESCRIPT TYPE DEFINITIONS AND INTERFACES USED ACROSS
 * THE PLANBUDDY APPLICATION FOR TYPE SAFETY AND CONSISTENCY. IT INCLUDES TASK,
 * PLAN, PRIORITY, AND TIME HORIZON TYPES MATCHING THE API CONTRACT.
 * 
 * CUSTOM PROJECT IMPORTS: None
 * ==============================================================================
 */


// PRIORITY LEVEL TYPE DEFINITION FOR TASK CATEGORIZATION
export type Priority = 'low' | 'medium' | 'high';


// TIME HORIZON TYPE FOR PLAN GENERATION TIMEFRAME
export type Horizon = 'today' | 'week';


// TASK INTERFACE REPRESENTING A SINGLE ACTIONABLE ITEM IN A PLAN
export interface Task {
  // UNIQUE IDENTIFIER FOR THE TASK
  id: string;
  
  // TASK TITLE OR DESCRIPTION
  title: string;
  
  // DUE DATE IN YYYY-MM-DD FORMAT
  dueDate: string;
  
  // PRIORITY LEVEL OF THE TASK
  priority: Priority;
  
  // OPTIONAL ADDITIONAL NOTES OR CONTEXT
  notes?: string;
  
  // OPTIONAL EMOJI FOR VISUAL REPRESENTATION
  emoji?: string;
  
  // COMPLETION STATUS (CLIENT-SIDE ONLY, NOT FROM API)
  completed?: boolean;
}


// PLAN INTERFACE REPRESENTING A COLLECTION OF TASKS
export interface Plan {
  // ARRAY OF TASKS IN THE PLAN
  tasks: Task[];
}


// API RESPONSE TYPE FOR PLAN CREATION ENDPOINT
export interface CreatePlanResponse {
  // ARRAY OF TASKS RETURNED FROM THE API
  tasks: Task[];
}


// API REQUEST TYPE FOR PLAN CREATION ENDPOINT
export interface CreatePlanRequest {
  // USER'S GOAL DESCRIPTION
  goal: string;
  
  // TIME HORIZON FOR PLAN COMPLETION
  horizon: Horizon;
}


// API ERROR RESPONSE TYPE FOR ERROR HANDLING
export interface ApiError {
  // ERROR MESSAGE DESCRIBING WHAT WENT WRONG
  error: string;
  
  // OPTIONAL ADDITIONAL ERROR DETAILS
  detail?: string;
  
  // OPTIONAL RAW RESPONSE DATA FOR DEBUGGING
  raw?: string;
}

