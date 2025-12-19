# SkillGap

**Know what’s missing. Learn what matters.**

SkillGap is an Electron-based desktop application that helps users identify skill gaps for a target role by comparing job requirements with their current skills. It uses local LLMs (via Ollama) to explain why skills utilize/matter and generate personalized learning roadmaps, ensuring complete privacy.

## Features

-   **Role Analysis**: Compare your profile against predefined roles (SDE, Data Analyst, etc.).
-   **Skill Gap Detection**: Instant visual breakdown of Matched, Partial, and Missing skills.
-   **Local AI Integration**: Powered by Ollama. Get explanations and study plans without data leaving your device.
-   **Personalized Roadmap**: Step-by-step learning path for your missing skills.
-   **Privacy First**: No cloud dependencies for analysis.

## Prerequisites

-   **Node.js** (v18+)
-   **Ollama**: Install from [ollama.com](https://ollama.com).
    -   Ensure you have a model pulled (e.g., `ollama pull llama3-gradient`).

## Installation

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```

## Running Locally

1.  Start the development server:
    ```bash
    npm run dev
    ```
2.  The Electron window should open.

## Configuration

-   Go to **Settings** (Gear icon on Home screen).
-   Set your **Ollama URL** (default: `http://localhost:11434`).
-   Enter the **Model Name** you have installed (default: `llama3`).

## Testing

Run unit tests for the analysis engine:
```bash
npm run test
```

## Tech Stack

-   **Frontend**: React, TypeScript, TailwindCSS, Framer Motion
-   **Backend**: Electron, Better-SQLite3
-   **AI**: Ollama (Local LLM)
