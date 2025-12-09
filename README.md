# PakStudy Portal

A comprehensive education portal for Pakistani students covering all major boards (Punjab, Sindh, KPK, Balochistan, etc.) with study resources, past papers, video guides, and an AI tutor.

## How to get the full project folder locally

Since this is a web-based preview, you can create the project folder on your computer by following these steps:

### Prerequisites
- Node.js (version 16 or higher) installed on your computer.

### Step 1: Create a new Vite Project
Open your terminal (Command Prompt or PowerShell) and run:

```bash
npm create vite@latest pakstudy-portal -- --template react-ts
cd pakstudy-portal
```

### Step 2: Install Dependencies
Install the required packages:

```bash
npm install lucide-react react-router-dom @google/genai
```

### Step 3: Copy Files
Copy the content of the files provided in the editor into your local `src` folder:

- `src/App.tsx`
- `src/index.tsx` (rename to `main.tsx` if using standard Vite template)
- `src/types.ts`
- `src/constants.ts`
- `src/components/Layout.tsx`
- `src/components/Chatbot.tsx`
- `src/services/geminiService.ts`

**Note:** You will need to create the folders `src/components` and `src/services` first.

### Step 4: Configure Environment Variables
Create a file named `.env` in the root folder and add your Gemini API Key:

```env
VITE_API_KEY=your_gemini_api_key_here
```

*Update `services/geminiService.ts` to use `import.meta.env.VITE_API_KEY` instead of `process.env.API_KEY` if using Vite.*

### Step 5: Run the Project
Start the development server:

```bash
npm run dev
```

Open your browser at `http://localhost:5173`.

## Features
- **Multi-Board Support:** Covers BISE Lahore, Karachi, Federal, etc.
- **Subject Resources:** Video lectures, past papers, and notes.
- **AI Chatbot:** "PakStudy AI" powered by Google Gemini for instant help.
- **Responsive Design:** Works on mobile, tablet, and desktop.
- **Dark Mode:** Built-in theme switcher.
