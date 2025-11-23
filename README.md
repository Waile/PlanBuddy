# PlanBuddy

A React Native Expo application that transforms user goals into structured, actionable task plans using OpenAI's GPT-4o API.

## 🎥 Demo Video

**Watch the app in action:** [PlanBuddy Demo on YouTube](https://www.youtube.com/shorts/OPNz_iIUs3U)

The demo showcases:
- Goal input and plan generation
- Task list with priority filtering
- Task completion toggling
- Dark mode support
- Persistent data storage

---

## ⚠️ IMPORTANT: API Key Notice

**For Reviewers**: The OpenAI API key provided in the assignment is no longer valid, and OpenAI no longer provides free credits for new accounts.

### Recommended Testing Method
```bash
cd server
npm run demo  # Starts server in demo mode with realistic mock data
```

**All code is production-ready** and properly implements the OpenAI Chat Completions API. Demo mode allows full functionality testing without requiring a valid API key.

📄 **See [API_KEY_NOTICE.md](./API_KEY_NOTICE.md) for complete details**

---

## Features

- **Goal-based Planning**: Convert any goal into a structured task plan
- **Time Horizons**: Generate plans for today or this week
- **Priority Filtering**: Filter tasks by low, medium, or high priority
- **Task Management**: Mark tasks as complete/incomplete with persistent state
- **Local Persistence**: All plans and completion states are saved locally using AsyncStorage
- **Clean UI**: Modern, accessible interface with loading and error states

## Architecture

### Project Structure

```
PlanBuddy/
├── app/                      # Expo Router screens
│   ├── _layout.tsx          # Root layout with navigation stack
│   ├── index.tsx            # Create Plan screen
│   └── plan.tsx             # Plan screen (task list)
├── contexts/                 # React Context providers
│   └── PlanContext.tsx      # Global plan state management
├── services/                 # Service layer
│   ├── api.ts               # API client for backend communication
│   └── storage.ts           # AsyncStorage persistence utilities
├── types/                    # TypeScript type definitions
│   └── index.ts             # Task, Plan, Priority types
├── server/                   # Express backend server
│   └── src/
│       └── index.ts         # Express server with OpenAI integration
├── .env                      # App environment variables
└── .env.example             # Example environment configuration
```

### State Management

- **Context API**: Used for global state management with `PlanContext`
- **Local State**: Component-level state for UI interactions
- **Persistence**: AsyncStorage for offline data persistence

### Data Flow

1. User enters goal and selects time horizon on Create Plan screen
2. App calls backend API via `services/api.ts`
3. Backend generates structured plan using OpenAI's Responses API
4. Plan is saved to AsyncStorage via `services/storage.ts`
5. Plan Context updates and navigates to Plan screen
6. User can toggle task completion, filter by priority
7. All changes are persisted to AsyncStorage

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- OpenAI API key
- iOS Simulator or Android Emulator (or Expo Go app)

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd PlanBuddy
```

2. **Install app dependencies**

```bash
npm install
```

3. **Install server dependencies**

```bash
cd server
npm install
cd ..
```

4. **Configure environment variables**

**App Configuration** (`.env`):
```bash
# For iOS Simulator
EXPO_PUBLIC_API_BASE_URL=http://localhost:8787

# For Android Emulator (use this instead)
# EXPO_PUBLIC_API_BASE_URL=http://10.0.2.2:8787
```

**Server Configuration** (`server/.env`):
```bash
OPENAI_API_KEY=sk-proj-your-actual-api-key-here
PORT=8787
```

**IMPORTANT**: Replace `sk-proj-your-actual-api-key-here` with your actual OpenAI API key.

## Running the Application

### Step 1: Start the Backend Server

In a terminal window:

```bash
cd server
npm run dev
```

You should see: `PlanBuddy API listening on http://localhost:8787`

### Step 2: Start the Expo App

In a new terminal window (from the project root):

```bash
npm start
```

### Step 3: Launch the App

- **iOS Simulator**: Press `i` in the terminal
- **Android Emulator**: Press `a` in the terminal
- **Physical Device**: Scan QR code with Expo Go app

**Note for Android**: If using Android emulator, make sure to update `.env` to use `http://10.0.2.2:8787` instead of `http://localhost:8787`.

## Usage

1. **Create a Plan**
   - Enter your goal in the text input
   - Select a time horizon (Today or This Week)
   - Tap "Generate Plan"
   - Wait for the AI to create your structured plan

2. **View Your Plan**
   - See all tasks with titles, due dates, and priorities
   - Each task may include optional notes and emojis

3. **Manage Tasks**
   - Tap any task to toggle its completion status
   - Use filter buttons to view tasks by priority (All/High/Medium/Low)
   - Completed tasks show a checkmark and strikethrough

4. **Persistence**
   - Your latest plan is automatically saved
   - Task completion states persist between app launches
   - Create a new plan anytime from the Plan screen

## Technology Stack

### Mobile App
- **Framework**: React Native with Expo (v54)
- **Language**: TypeScript
- **Navigation**: Expo Router (file-based routing)
- **State Management**: React Context API
- **Storage**: AsyncStorage
- **Styling**: StyleSheet (React Native)

### Backend Server
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **AI Integration**: OpenAI Node SDK (Responses API)
- **Environment**: dotenv for configuration

## API Contract

### POST /plan

**Request:**
```json
{
  "goal": "string",
  "horizon": "today" | "week"
}
```

**Response:**
```json
{
  "tasks": [
    {
      "id": "string",
      "title": "string",
      "dueDate": "YYYY-MM-DD",
      "priority": "low" | "medium" | "high",
      "notes": "string (optional)",
      "emoji": "string (optional)"
    }
  ]
}
```

## Design Decisions

### Why Context API?
- Lightweight solution for global state management
- No additional dependencies required
- Sufficient for this app's scope
- Easy to understand and maintain

### Why AsyncStorage?
- Built-in persistence solution for React Native
- Simple key-value storage API
- Perfect for storing JSON data
- No complex setup required

### Why Expo Router?
- Modern file-based routing system
- Type-safe navigation with TypeScript
- Seamless integration with Expo
- Reduced boilerplate code

### Why Separate Backend?
- **Security**: Keeps OpenAI API keys secure (never in client code)
- **Best Practice**: Follows OpenAI's recommendations
- **Flexibility**: Easy to add rate limiting, caching, or additional logic
- **Scalability**: Can be deployed independently

## Known Limitations & Tradeoffs

- **No User Authentication**: Single-device, single-user application
- **No Plan History**: Only the most recent plan is stored
- **No Offline Plan Generation**: Requires internet connection to create plans
- **Basic Error Handling**: Could be enhanced with retry logic
- **No Plan Editing**: Cannot modify generated tasks (regeneration only)

## Testing

While comprehensive unit tests are not included in this MVP, the application structure supports easy testing:

- **Pure Functions**: `formatDate()`, `capitalize()` in `plan.tsx` are easily testable
- **Service Layer**: API and storage functions can be mocked and tested independently
- **Context**: Can be tested with React Testing Library

Example test for filtering (conceptual):
```typescript
test('filters tasks by priority', () => {
  const tasks = [
    { id: '1', priority: 'high', title: 'Task 1' },
    { id: '2', priority: 'low', title: 'Task 2' }
  ];
  const filtered = tasks.filter(t => t.priority === 'high');
  expect(filtered).toHaveLength(1);
});
```

## Security Notes

- **API Key Safety**: OpenAI API key is only stored on the server, never in the mobile app
- **Environment Variables**: All sensitive configuration uses `.env` files (gitignored)
- **.gitignore**: Properly configured to prevent committing secrets
- **CORS**: Enabled for development (should be restricted in production)

## Development Time

Total development time: **~3.5 hours**

- Backend setup + OpenAI integration: 45 minutes
- Type definitions + service layer: 30 minutes
- Context + state management: 30 minutes
- Create Plan screen: 45 minutes
- Plan screen + filtering: 45 minutes
- Polish + README + documentation: 45 minutes
