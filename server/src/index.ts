/**
 * ==============================================================================
 * FILE: server/src/index.ts
 * 
 * DESCRIPTION:
 * THIS IS THE MAIN EXPRESS SERVER ENTRY POINT THAT CREATES A REST API ENDPOINT
 * FOR GENERATING TASK PLANS USING OPENAI'S GPT-4O MODEL VIA CHAT COMPLETIONS
 * API. IT ACCEPTS A USER'S GOAL AND TIME HORIZON, THEN RETURNS A STRUCTURED
 * JSON PLAN WITH TASKS USING STRICT JSON SCHEMA VALIDATION.
 * 
 * CUSTOM PROJECT IMPORTS: None
 * ==============================================================================
 */

// IMPORT ENVIRONMENT VARIABLES FROM .ENV FILE FOR SECURE CONFIGURATION
import 'dotenv/config';

// IMPORT EXPRESS FRAMEWORK FOR CREATING THE REST API SERVER
import express from 'express';

// IMPORT CORS MIDDLEWARE TO ENABLE CROSS-ORIGIN REQUESTS FROM THE MOBILE APP
import cors from 'cors';

// IMPORT OPENAI SDK FOR INTERACTING WITH GPT-4O MODEL API
import OpenAI from 'openai';


// INITIALIZE EXPRESS APPLICATION INSTANCE
const app = express();

// ENABLE CORS FOR ALL ROUTES TO ALLOW MOBILE APP ACCESS
app.use(cors());

// ENABLE JSON BODY PARSING FOR POST REQUEST HANDLING
app.use(express.json());


// INITIALIZE OPENAI CLIENT WITH API KEY FROM ENVIRONMENT VARIABLES
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});


// DEFINE JSON SCHEMA FOR STRICT TASK PLAN STRUCTURE ENFORCEMENT
const planSchema = {
  name: 'task_plan',
  schema: {
    type: 'object',
    additionalProperties: false,
    required: ['tasks'],
    properties: {
      tasks: {
        type: 'array',
        items: {
          type: 'object',
          additionalProperties: false,
          required: ['id', 'title', 'dueDate', 'priority'],
          properties: {
            id: { type: 'string' },
            title: { type: 'string' },
            dueDate: {
              type: 'string',
              description: 'ISO date string YYYY-MM-DD',
              pattern: '^\\d{4}-\\d{2}-\\d{2}$'
            },
            priority: { type: 'string', enum: ['low', 'medium', 'high'] },
            notes: { type: 'string' },
            emoji: { type: 'string' }
          }
        }
      }
    }
  },
  strict: true
} as const;


// POST ENDPOINT TO GENERATE A TASK PLAN BASED ON USER GOAL AND TIME HORIZON
app.post('/plan', async (req, res) => {
  try {
    // EXTRACT AND TYPE-CHECK REQUEST BODY PARAMETERS
    const { goal, horizon } = req.body as { goal?: string; horizon?: 'today' | 'week' };
    
    // VALIDATE REQUIRED PARAMETERS ARE PRESENT
    if (!goal || !horizon) {
      return res.status(400).json({ error: 'goal and horizon are required' });
    }

    // CHECK IF DEMO MODE IS ENABLED
    if (isDemoMode) {
      // GENERATE MOCK PLAN WITHOUT CALLING OPENAI API
      console.log(`📝 Generating demo plan for: "${goal}" (${horizon})`);
      const mockPlan = generateMockPlan(goal, horizon);
      return res.json(mockPlan);
    }

    // CONVERT HORIZON VALUE TO HUMAN-READABLE TEXT FOR OPENAI PROMPT
    const horizonText = horizon === 'today' ? 'end of today' : 'end of this week';

    // CALL OPENAI CHAT COMPLETIONS API TO GENERATE STRUCTURED TASK PLAN
    const response = await client.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful planning assistant. Return only JSON that matches the provided schema.'
        },
        {
          role: 'user',
          content: `Create a concise, actionable task plan for the goal: "${goal}".
Spread tasks between now and the ${horizonText}.
Keep 4–10 tasks max. Include realistic due dates.`
        }
      ],
      response_format: { type: 'json_schema', json_schema: planSchema }
    });

    // EXTRACT JSON TEXT OUTPUT FROM OPENAI RESPONSE
    const jsonText = response.choices[0]?.message?.content ?? '';

    let data;
    try {
      // PARSE JSON STRING INTO JAVASCRIPT OBJECT
      data = JSON.parse(jsonText);
    } catch {
      // HANDLE RARE CASES WHERE MODEL RETURNS MALFORMED JSON
      return res.status(502).json({ 
        error: 'Model returned invalid JSON', 
        raw: jsonText 
      });
    }

    // RETURN SUCCESSFULLY PARSED TASK PLAN TO CLIENT
    return res.json(data);
    
  } catch (err: any) {
    // LOG ERROR DETAILS TO CONSOLE FOR DEBUGGING
    console.error(err);
    
    // RETURN ERROR RESPONSE TO CLIENT WITH ERROR MESSAGE
    res.status(500).json({ 
      error: 'Server error', 
      detail: err?.message 
    });
  }
});


// HELPER FUNCTION TO GENERATE MOCK PLAN DATA FOR DEMO MODE
function generateMockPlan(goal: string, horizon: 'today' | 'week') {
  const today = new Date();
  const endDate = horizon === 'today' 
    ? new Date(today)
    : new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

  // GENERATE TASKS BASED ON GOAL KEYWORDS
  const isEcommerce = goal.toLowerCase().includes('ecommerce') || goal.toLowerCase().includes('store');
  const isLearning = goal.toLowerCase().includes('learn') || goal.toLowerCase().includes('study');
  const isFitness = goal.toLowerCase().includes('fit') || goal.toLowerCase().includes('exercise') || goal.toLowerCase().includes('workout');
  
  let tasks;
  
  if (isEcommerce) {
    tasks = [
      { id: '1', title: 'Research product niche and competitors', dueDate: formatDate(addDays(today, 0)), priority: 'high', emoji: '🔍', notes: 'Identify target market and analyze competition' },
      { id: '2', title: 'Select ecommerce platform (Shopify/WooCommerce)', dueDate: formatDate(addDays(today, 1)), priority: 'high', emoji: '🛒', notes: 'Compare features and pricing' },
      { id: '3', title: 'Source products and suppliers', dueDate: formatDate(addDays(today, 2)), priority: 'medium', emoji: '📦', notes: 'Contact potential vendors' },
      { id: '4', title: 'Create store design and branding', dueDate: formatDate(addDays(today, 3)), priority: 'medium', emoji: '🎨', notes: 'Logo, colors, and theme' },
      { id: '5', title: 'Set up payment gateway', dueDate: formatDate(addDays(today, 4)), priority: 'high', emoji: '💳', notes: 'Stripe or PayPal integration' },
      { id: '6', title: 'Upload product listings', dueDate: formatDate(addDays(today, 5)), priority: 'medium', emoji: '📝', notes: 'Photos and descriptions' },
      { id: '7', title: 'Test checkout process', dueDate: formatDate(addDays(today, 6)), priority: 'high', emoji: '✅', notes: 'End-to-end testing' }
    ];
  } else if (isLearning) {
    tasks = [
      { id: '1', title: 'Define learning goals and objectives', dueDate: formatDate(addDays(today, 0)), priority: 'high', emoji: '🎯', notes: 'What do you want to achieve?' },
      { id: '2', title: 'Find quality learning resources', dueDate: formatDate(addDays(today, 1)), priority: 'high', emoji: '📚', notes: 'Courses, books, tutorials' },
      { id: '3', title: 'Create study schedule', dueDate: formatDate(addDays(today, 2)), priority: 'medium', emoji: '📅', notes: 'Allocate daily time slots' },
      { id: '4', title: 'Complete first learning module', dueDate: formatDate(addDays(today, 3)), priority: 'high', emoji: '📖', notes: 'Take notes while learning' },
      { id: '5', title: 'Practice with exercises', dueDate: formatDate(addDays(today, 4)), priority: 'medium', emoji: '💪', notes: 'Apply what you learned' },
      { id: '6', title: 'Review and summarize concepts', dueDate: formatDate(addDays(today, 5)), priority: 'medium', emoji: '📝', notes: 'Create summary notes' }
    ];
  } else if (isFitness) {
    tasks = [
      { id: '1', title: 'Set fitness goals and baseline', dueDate: formatDate(addDays(today, 0)), priority: 'high', emoji: '🎯', notes: 'Measure current fitness level' },
      { id: '2', title: 'Create workout plan', dueDate: formatDate(addDays(today, 1)), priority: 'high', emoji: '📋', notes: 'Schedule exercises for the week' },
      { id: '3', title: 'Morning cardio session', dueDate: formatDate(addDays(today, 2)), priority: 'medium', emoji: '🏃', notes: '30 minutes running or cycling' },
      { id: '4', title: 'Strength training workout', dueDate: formatDate(addDays(today, 3)), priority: 'medium', emoji: '💪', notes: 'Focus on major muscle groups' },
      { id: '5', title: 'Meal prep for healthy eating', dueDate: formatDate(addDays(today, 4)), priority: 'high', emoji: '🥗', notes: 'Prepare nutritious meals' },
      { id: '6', title: 'Rest and recovery day', dueDate: formatDate(addDays(today, 5)), priority: 'low', emoji: '😴', notes: 'Stretching and light activity' }
    ];
  } else {
    // GENERIC TASKS FOR OTHER GOALS
    tasks = [
      { id: '1', title: 'Break down goal into smaller tasks', dueDate: formatDate(addDays(today, 0)), priority: 'high', emoji: '🎯', notes: 'Create actionable steps' },
      { id: '2', title: 'Research and gather information', dueDate: formatDate(addDays(today, 1)), priority: 'high', emoji: '🔍', notes: 'Learn about best practices' },
      { id: '3', title: 'Create action plan', dueDate: formatDate(addDays(today, 2)), priority: 'medium', emoji: '📋', notes: 'Define timeline and milestones' },
      { id: '4', title: 'Start first task', dueDate: formatDate(addDays(today, 3)), priority: 'high', emoji: '🚀', notes: 'Take the first step' },
      { id: '5', title: 'Review progress', dueDate: formatDate(addDays(today, 4)), priority: 'medium', emoji: '📊', notes: 'Check what is working' },
      { id: '6', title: 'Adjust plan if needed', dueDate: formatDate(addDays(today, 5)), priority: 'low', emoji: '🔄', notes: 'Make improvements' }
    ];
  }

  // FILTER TASKS BASED ON HORIZON
  if (horizon === 'today') {
    tasks = tasks.slice(0, 3);
  }

  return { tasks };
}

// HELPER FUNCTION TO ADD DAYS TO A DATE
function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

// HELPER FUNCTION TO FORMAT DATE AS YYYY-MM-DD
function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

// EXTRACT PORT NUMBER FROM ENVIRONMENT OR USE DEFAULT 8787
const port = process.env.PORT ?? 8787;

// CHECK IF DEMO MODE IS ENABLED
const isDemoMode = process.env.DEMO_MODE === 'true';

// START EXPRESS SERVER AND LISTEN ON SPECIFIED PORT
app.listen(port, () => {
  console.log(`PlanBuddy API listening on http://localhost:${port}`);
  if (isDemoMode) {
    console.log('🎭 DEMO MODE ENABLED - Using mock responses (no OpenAI API calls)');
  }
});

