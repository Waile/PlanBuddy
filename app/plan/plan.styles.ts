/**
 * ==============================================================================
 * FILE: app/plan/plan.styles.ts
 * 
 * DESCRIPTION:
 * STYLESHEET FOR PLAN SCREEN
 * SEPARATED FROM VIEW LOGIC FOR BETTER ORGANIZATION
 * ==============================================================================
 */

import { StyleSheet } from 'react-native';


export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  filterScroll: {
    borderBottomWidth: 1,
  },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    width: '100%',
    alignItems: 'center',
    marginVertical: '3%',
    gap: 8,
    paddingHorizontal: 20,
  },
  listContent: {
    padding: 20,
    gap: 12,
  },
});

