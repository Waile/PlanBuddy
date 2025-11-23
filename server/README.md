# PlanBuddy Server

Express.js backend server that provides AI-powered task plan generation using OpenAI's GPT-4o API.

## 📋 Overview

This server acts as a secure proxy between the mobile app and OpenAI's API, ensuring API keys are never exposed in client-side code. It accepts user goals and time horizons, then generates structured task plans using OpenAI's Responses API with strict JSON schema validation.

## 🚀 Quick Start

1. **Install dependencies**
```bash
npm install
```

2. **Configure environment**
```bash
# Copy example environment file
cp .env.example .env

# Edit .env and add your OpenAI API key
# OPENAI_API_KEY=sk-proj-your-actual-key-here
```

3. **Run the server**

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will start on `http://localhost:8787`

## 🔌 API Endpoints

### POST /plan

Generate a structured task plan from a user goal.

**Request Body:**
```json
{
  "goal": "Launch an ecommerce store",
  "horizon": "week"
}
```

**Parameters:**
- `goal` (string, required): The user's goal description
- `horizon` (string, required): Time horizon - either "today" or "week"

**Response (200 OK):**
```json
{
  "tasks": [
    {
      "id": "1",
      "title": "Research ecommerce platforms",
      "dueDate": "2024-11-25",
      "priority": "high",
      "notes": "Compare Shopify, WooCommerce, and BigCommerce",
      "emoji": "🔍"
    }
  ]
}
```

**Error Responses:**

- `400 Bad Request`: Missing required parameters
- `500 Server Error`: OpenAI API error or server issue
- `502 Bad Gateway`: Malformed JSON from OpenAI (rare)

## 🛠️ Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **AI Model**: OpenAI GPT-4o (via Responses API)
- **Dependencies**:
  - `express`: Web server framework
  - `cors`: Cross-origin resource sharing
  - `openai`: Official OpenAI Node SDK
  - `dotenv`: Environment variable management
  - `tsx`: TypeScript execution engine

## 🔒 Security

- API keys are stored in `.env` file (gitignored)
- CORS is enabled for development (restrict in production)
- Input validation on all endpoints
- Error responses don't leak sensitive information

## 📝 Scripts

- `npm run dev`: Start development server with hot reload
- `npm start`: Start production server
- `npm run build`: Compile TypeScript to JavaScript

## 🏗️ Project Structure

```
server/
├── src/
│   └── index.ts          # Main Express server with OpenAI integration
├── .env                  # Environment variables (gitignored)
├── .env.example         # Example environment configuration
├── package.json         # Dependencies and scripts
└── tsconfig.json        # TypeScript configuration
```

## ⚙️ Configuration

Environment variables (`.env`):

```bash
# OpenAI API key for authentication
OPENAI_API_KEY=sk-proj-your-key-here

# Server port number (default: 8787)
PORT=8787
```

## 🧪 Testing Manually

Using curl:
```bash
curl -X POST http://localhost:8787/plan \
  -H "Content-Type: application/json" \
  -d '{"goal":"Learn TypeScript","horizon":"today"}'
```

## 📚 OpenAI Integration

This server uses OpenAI's **Responses API** (the primary text generation API) with:

- **Model**: GPT-4o
- **Structured Outputs**: JSON schema validation for reliable parsing
- **Response Format**: Strict JSON with predefined schema
- **Instructions**: Planning assistant persona

The schema ensures all responses include:
- Task ID (string)
- Title (string)
- Due date (YYYY-MM-DD format)
- Priority (low/medium/high)
- Optional notes and emoji

## 🐛 Troubleshooting

**Server won't start:**
- Check that port 8787 is not already in use
- Verify Node.js version (v18+)
- Ensure all dependencies are installed

**OpenAI API errors:**
- Verify your API key is valid and has credits
- Check OpenAI API status page
- Ensure `.env` file is in the server directory

**CORS errors:**
- Verify the mobile app is using the correct base URL
- Check CORS configuration in `index.ts`


