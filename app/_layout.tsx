/**
 * ==============================================================================
 * FILE: app/_layout.tsx
 * 
 * DESCRIPTION:
 * THIS IS THE ROOT LAYOUT COMPONENT THAT WRAPS THE ENTIRE APPLICATION. IT
 * PROVIDES THE NAVIGATION STACK CONFIGURATION AND WRAPS ALL SCREENS WITH THE
 * PLANPROVIDER CONTEXT TO ENABLE GLOBAL STATE MANAGEMENT ACROSS THE APP.
 * 
 * CUSTOM PROJECT IMPORTS: PlanProvider
 * ==============================================================================
 */

// IMPORT REACT FOR JSX RENDERING
import React from 'react';

// IMPORT EXPO ROUTER STACK COMPONENT FOR NAVIGATION
import { Stack } from 'expo-router';

// IMPORT PLAN CONTEXT PROVIDER FOR GLOBAL STATE MANAGEMENT
import { PlanProvider } from '@/contexts/PlanContext';

// IMPORT THEME CONTEXT PROVIDER FOR DARK/LIGHT MODE SUPPORT
import { ThemeProvider } from '@/contexts/ThemeContext';


/**
 * ROOT LAYOUT COMPONENT THAT CONFIGURES APP-WIDE NAVIGATION AND CONTEXT
 * 
 * @returns JSX ELEMENT WITH NAVIGATION STACK WRAPPED IN PLAN CONTEXT
 */
export default function RootLayout() {
  return (
    // WRAP ENTIRE APP WITH THEME PROVIDER FOR AUTOMATIC DARK/LIGHT MODE
    <ThemeProvider>
      {/* WRAP ENTIRE APP WITH PLAN CONTEXT PROVIDER */}
      <PlanProvider>
        {/* CONFIGURE NAVIGATION STACK WITH SCREEN OPTIONS */}
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: 'transparent' },
          }}
        >
        {/* HOME SCREEN (CREATE PLAN) */}
        <Stack.Screen
          name="index"
          options={{
            title: 'Create Plan',
          }}
        />
        
        {/* PLAN SCREEN (VIEW TASKS) */}
        <Stack.Screen
          name="plan"
          options={{
            title: 'Your Plan',
          }}
        />
      </Stack>
      </PlanProvider>
    </ThemeProvider>
  );
}
