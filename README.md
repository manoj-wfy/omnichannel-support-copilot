# 🤖 Omnichannel Support Copilot

An AI-powered customer support dashboard built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. It analyzes incoming customer tickets to determine sentiment and generates professional, empathetic replies for support agents.

## 🚀 Live Demo
[Click here to view the live demo](https://omnichannel-support-copilot.vercel.app) *(Apna Vercel link yahan daalein)*

## ✨ Features
- **Sentiment Analysis:** Automatically detects if the customer is Positive, Neutral, or Negative.
- **AI Reply Generation:** Drafts context-aware, professional replies for support agents.
- **Smart Fallback Architecture:** If the AI API fails or is unavailable, the app gracefully switches to a "Mock Mode" so the UI never crashes.
- **Server-Side Security:** API keys are secured using Next.js API Routes (never exposed to the browser).

## 🛠️ Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **AI Integration:** OpenAI SDK (configured with OpenRouter for free models)
- **Architecture:** Feature-based folder structure with separate Service Layer.

## 🧠 Architecture Decisions
1. **Next.js API Routes (`/api/generate-reply`):** I used API routes to hide the AI API key from the client. The frontend only talks to my own backend, which then talks to OpenRouter.
2. **Service Layer (`aiService.ts`):** All AI logic is separated from the UI to follow the Separation of Concerns principle. This makes the code testable and easy to swap AI providers in the future.
3. **Graceful Fallback:** The app checks if an API key exists. If not, it returns a smart mock response instead of crashing (Demo Mode).

## 🚶‍♂️ How it Works (Walkthrough)
1. User pastes a customer ticket into the text area.
2. The frontend sends the text to `/api/generate-reply`.
3. The API route calls `generateSupportReply` in `aiService.ts`.
4. The AI analyzes the text and returns a JSON object with `sentiment` and `suggestedReply`.
5. The UI displays the sentiment as a colored badge and the reply in a clean card.

## 💻 How to Run Locally
1. Clone the repository:
   ```bash
   git clone https://github.com/manoj-wfy/omnichannel-support-copilot.git



   The Omnichannel Support Copilot is a Next.js and TypeScript application designed to assist customer support agents by automating ticket analysis and response drafting. When a user pastes a customer's message, the frontend sends it to a Next.js API Route which securely communicates with the AI, ensuring the API key is never exposed to the browser. The system uses the OpenAI SDK configured with OpenRouter to analyze the text, returning a JSON response that includes the customer's sentiment (Positive, Neutral, or Negative) and a professional suggested reply. I separated the AI logic into a Service Layer (aiService.ts) to keep the codebase clean and testable. To make it production-ready, I implemented a Smart Fallback Architecture—if the API key is missing or the AI call fails, the app doesn't crash; instead, it gracefully switches to a Mock Mode, generating a realistic response based on keyword detection (like 'refund' or 'error'). The UI is built with Tailwind CSS, featuring real-time loading states and color-coded sentiment badges. If asked for code, the best places to look are aiService.ts for the AI/fallback logic, and the api/generate-reply/route.ts file to see how I secured the backend endpoint.