# Rayeva – AI Systems for Sustainable Commerce

Rayeva is a production-ready AI engine designed to reduce manual catalog effort, automate impact reporting, and enhance customer trust in sustainable commerce.

## 🚀 Architecture Overview

The system follows a clean, layered architecture ensuring strict separation of AI logic from business operations.

```mermaid
graph TD
    Client[React / Next.js Frontend] --> API[Next.js API Routes]
    API --> AIService[AI Service Layer]
    API --> BLL[Business Logic Layer]
    AIService --> PromptBuilder[Prompt Builder]
    AIService --> Groq[Groq AI / Llama 3]
    AIService --> Validator[Zod Schema Validator]
    BLL --> DB[(Mock Database)]
```

### 1. Client Layer (React / Next.js)
- **Visuals**: Premium glassmorphism design using Vanilla CSS.
- **Interactivity**: Dynamic forms and real-time AI response rendering.

### 2. API Layer (Node.js)
- Handles request routing and basic validation.
- Orchestrates the flow between AI services and the database.

### 3. AI Service Layer
- **Prompt Isolation**: System prompts are isolated from the rest of the application.
- **Response Validation**: Every AI response is strictly validated against a **Zod schema** before execution. This prevents hallucinations and ensures the system only processes valid structured JSON.
- **Logging**: Every prompt and response is logged for transparency and debugging.

### 4. Business Logic Layer (BLL)
- **Grounding**: AI outputs are grounded in hardcoded business rules (e.g., carbon calculation factors).
- **Persistence**: Final results are stored in a structured format in the database.

---

## 🧠 AI Prompt Design Strategy

### Module 1: AI Auto-Category & Tag Generator
- **Role**: AI Sustainability Commerce Engine.
- **Strictness**: Uses predefined lists for primary categories to ensure catalog consistency.
- **Sustainability Focus**: Explicitly instructed to filter for eco-credentials like "Plastic-Free" and "Compostable".

### Module 3: AI Impact Reporting Generator
- **Logic Mix**: Combines AI natural language generation with fixed mathematical assumptions.
- **Assumptions**: 
    - 1 Lunch Box = 1 plastic container avoided.
    - 1 Paper Straw = 1 plastic straw replaced.
    - 1 plastic straw = 0.001 kg CO2.
    - 1 plastic container = 0.02 kg CO2.
- **Output**: Generates both raw metrics and a human-readable impact statement for customer engagement.

---

## 🏗️ Architecture Outlines for Remaining Modules

### Module 2: AI B2B Proposal Generator
- **Input**: Budget limit + Desired product categories.
- **AI Task**: Suggest an optimized product mix that maximizes sustainability impact while staying within budget.
- **Output**: JSON with index of products, allocation percentages, and cost breakdown.

### Module 4: AI WhatsApp Support Bot
- **Pipeline**: WhatsApp (Twilio/Meta API) -> Webhook -> AI Agent.
- **Knowledge Base**: AI has access to a `ReadOnly` DB connection to query order status and return policies.
- **Safety**: Escalation logic for "high-severity" keywords (e.g., "refund", "broken package") to human support.

---

## 🛠️ Tech Stack & Setup

1. **Next.js 15 (App Router)**
2. **Groq Cloud Infrastructure** (Llama 3.3 70B)
3. **Zod** (Schema Validation)
4. **Vanilla CSS** (Custom Design System)

### Local Setup
1. Clone the repo.
2. Run `npm install`.
3. Create `.env.local` with `GROQ_API_KEY`.
4. Run `npm run dev`.
