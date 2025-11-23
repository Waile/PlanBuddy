/**
 * ==============================================================================
 * FILE: constants/config.ts
 * 
 * DESCRIPTION:
 * APPLICATION CONFIGURATION CONSTANTS
 * INCLUDES API ENDPOINTS AND APP SETTINGS
 * ==============================================================================
 */


/**
 * API BASE URL FROM ENVIRONMENT VARIABLE
 * DEFAULTS TO LOCALHOST FOR IOS SIMULATOR
 */
export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:8787';


/**
 * ASYNCSTORAGE KEY FOR PLAN DATA
 */
export const STORAGE_KEYS = {
  PLAN: '@planbuddy:plan',
  COMPLETED_TASKS: '@planbuddy:completed_tasks',
} as const;


/**
 * APP CONFIGURATION CONSTANTS
 */
export const APP_CONFIG = {
  APP_NAME: 'PlanBuddy',
  APP_TAGLINE: 'Turn your goals into actionable plans',
  MAX_GOAL_LENGTH: 500,
  MIN_GOAL_LENGTH: 3,
} as const;


/**
 * UI CONSTANTS
 */
export const UI_CONSTANTS = {
  MIN_TOUCH_TARGET: 44,
  CARD_BORDER_RADIUS: 12,
  BUTTON_BORDER_RADIUS: 8,
  INPUT_BORDER_RADIUS: 8,
} as const;

