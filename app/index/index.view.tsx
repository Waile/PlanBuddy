/**
 * ==============================================================================
 * FILE: app/index/index.view.tsx
 * 
 * DESCRIPTION:
 * VIEW COMPONENT FOR CREATE PLAN SCREEN
 * SEPARATED FROM LOGIC FOR BETTER TESTABILITY AND ORGANIZATION
 * ==============================================================================
 */

import React from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    View,
} from 'react-native';

import { HorizonSelector } from '@/components/task';
import { Button, Card, ErrorMessage, Input } from '@/components/ui';
import { APP_CONFIG } from '@/constants/config';
import { useTheme } from '@/contexts/ThemeContext';
import { Horizon } from '@/types';

import { styles } from './index.styles';


// PROPS INTERFACE FOR CREATE PLAN VIEW
interface CreatePlanViewProps {
  goal: string;
  horizon: Horizon;
  isLoading: boolean;
  error: string | null;
  hasExistingPlan: boolean;
  onGoalChange: (text: string) => void;
  onHorizonChange: (horizon: Horizon) => void;
  onGeneratePlan: () => void;
  onViewPlan: () => void;
}


/**
 * CREATE PLAN SCREEN VIEW COMPONENT
 * DISPLAYS FORM FOR GOAL INPUT AND PLAN GENERATION
 */
export function CreatePlanView({
  goal,
  horizon,
  isLoading,
  error,
  hasExistingPlan,
  onGoalChange,
  onHorizonChange,
  onGeneratePlan,
  onViewPlan,
}: CreatePlanViewProps) {
  
  // GET THEME COLORS
  const { colors } = useTheme();

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* HEADER SECTION */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.primary }]}>
            {APP_CONFIG.APP_NAME}
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {APP_CONFIG.APP_TAGLINE}
          </Text>
        </View>

        {/* FORM SECTION */}
        <Card style={styles.formContainer}>
          
          {/* GOAL INPUT */}
          <Input
            label="What's your goal?"
            placeholder="e.g., Get ready to launch an ecommerce store"
            value={goal}
            onChangeText={onGoalChange}
            multiline
            numberOfLines={3}
            editable={!isLoading}
            textAlignVertical="top"
            style={{ minHeight: 80 }}
            maxLength={APP_CONFIG.MAX_GOAL_LENGTH}
          />

          {/* HORIZON SELECTOR */}
          <View>
            <Text style={[{ color: colors.text, fontSize: 16, fontWeight: '600', marginBottom: 8 }]}>
              Time horizon
            </Text>
            <HorizonSelector
              value={horizon}
              onChange={onHorizonChange}
              disabled={isLoading}
            />
          </View>

          {/* ERROR MESSAGE */}
          {error && <ErrorMessage message={error} />}

          {/* ACTION BUTTONS */}
          <View style={styles.buttonContainer}>
            <Button
              title="Generate Plan"
              variant="primary"
              loading={isLoading}
              onPress={onGeneratePlan}
              fullWidth
            />

            {hasExistingPlan && !isLoading && (
              <Button
                title="View Current Plan"
                variant="secondary"
                onPress={onViewPlan}
                fullWidth
              />
            )}
          </View>
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

