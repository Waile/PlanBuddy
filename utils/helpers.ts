/**
 * ==============================================================================
 * FILE: utils/helpers.ts
 * 
 * DESCRIPTION:
 * UTILITY HELPER FUNCTIONS USED THROUGHOUT THE APPLICATION
 * INCLUDES DATE FORMATTING AND STRING MANIPULATION
 * ==============================================================================
 */


/**
 * FORMATS DATE STRING TO MORE READABLE FORMAT
 * 
 * @param dateString - DATE IN YYYY-MM-DD FORMAT
 * @returns FORMATTED DATE STRING (E.G., "JAN 15, 2024")
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  };
  return date.toLocaleDateString('en-US', options);
}


/**
 * CAPITALIZES FIRST LETTER OF STRING
 * 
 * @param str - STRING TO CAPITALIZE
 * @returns STRING WITH FIRST LETTER CAPITALIZED
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}


/**
 * VALIDATES THAT GOAL TEXT IS NOT EMPTY OR WHITESPACE ONLY
 * 
 * @param goal - GOAL TEXT TO VALIDATE
 * @returns TRUE IF VALID, FALSE OTHERWISE
 */
export function validateGoal(goal: string): boolean {
  return goal.trim().length > 0;
}


/**
 * GENERATES UNIQUE ID FOR NEW TASKS
 * 
 * @returns UNIQUE STRING ID
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

