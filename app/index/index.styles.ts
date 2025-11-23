/**
 * ==============================================================================
 * FILE: app/index/index.styles.ts
 * 
 * DESCRIPTION:
 * STYLESHEET FOR CREATE PLAN SCREEN
 * SEPARATED FROM VIEW LOGIC FOR BETTER ORGANIZATION
 * ==============================================================================
 */

import { StyleSheet } from 'react-native';


export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    marginTop: 60,
    marginBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
  },
  formContainer: {
    gap: 8,
  },
  buttonContainer: {
    marginTop: 16,
    gap: 12,
  },
});

