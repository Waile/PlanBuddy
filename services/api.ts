/**
 * ==============================================================================
 * FILE: services/api.ts
 * 
 * DESCRIPTION:
 * THIS FILE PROVIDES API CLIENT FUNCTIONS FOR COMMUNICATING WITH THE BACKEND
 * SERVER. IT HANDLES HTTP REQUESTS TO THE /PLAN ENDPOINT AND PROCESSES
 * RESPONSES WITH PROPER ERROR HANDLING AND TYPE SAFETY.
 * 
 * CUSTOM PROJECT IMPORTS: CreatePlanResponse, ApiError, Horizon
 * ==============================================================================
 */

// IMPORT TYPE DEFINITIONS FOR API REQUESTS AND RESPONSES
import { ApiError, CreatePlanResponse, Horizon } from '@/types';

// IMPORT API BASE URL FROM CONFIG
import { API_BASE_URL } from '@/constants/config';


/**
 * CREATES A NEW TASK PLAN BY SENDING USER GOAL AND TIME HORIZON TO THE BACKEND
 * 
 * @param goal - USER'S GOAL DESCRIPTION FOR PLAN GENERATION
 * @param horizon - TIME HORIZON FOR PLAN COMPLETION ('today' OR 'week')
 * @returns PROMISE RESOLVING TO PLAN WITH ARRAY OF TASKS
 * @throws ERROR IF REQUEST FAILS OR SERVER RETURNS ERROR RESPONSE
 */
export async function createPlan(
  goal: string,
  horizon: Horizon
): Promise<CreatePlanResponse> {
  
  // VALIDATE BASE URL IS CONFIGURED IN ENVIRONMENT
  if (!API_BASE_URL) {
    throw new Error('API base URL is not configured. Please set EXPO_PUBLIC_API_BASE_URL.');
  }

  try {
    // SEND POST REQUEST TO BACKEND /PLAN ENDPOINT
    const response = await fetch(`${API_BASE_URL}/plan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ goal, horizon })
    });

    // CHECK IF RESPONSE STATUS INDICATES SUCCESS
    if (!response.ok) {
      // ATTEMPT TO PARSE ERROR MESSAGE FROM RESPONSE BODY
      const errorData = await response.json().catch(() => ({})) as ApiError;
      
      // THROW ERROR WITH MESSAGE FROM SERVER OR DEFAULT MESSAGE
      throw new Error(errorData.error ?? 'Failed to create plan');
    }

    // PARSE AND RETURN SUCCESSFUL RESPONSE DATA
    return (await response.json()) as CreatePlanResponse;
    
  } catch (error) {
    // RE-THROW ERROR IF IT'S ALREADY AN ERROR OBJECT
    if (error instanceof Error) {
      throw error;
    }
    
    // CREATE NEW ERROR FOR UNEXPECTED ERROR TYPES
    throw new Error('An unexpected error occurred while creating the plan');
  }
}

