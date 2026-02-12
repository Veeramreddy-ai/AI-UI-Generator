# AI UI Generator

An AI-powered UI generator that converts natural language prompts into structured, deterministic React UI components with support for incremental edits and rollback.

This project demonstrates a planner–generator–explainer architecture similar to Claude-style UI generation.

---

## ✨ Features

- Natural language → UI generation
- Deterministic component output
- Planner that interprets user intent
- Generator that renders UI from a component schema
- Explanation of AI decisions
- Incremental UI updates (additive changes)
- Version history with rollback (undo)
- Live UI preview

---

## 🧠 Architecture Overview

The system is split into three core layers:

### 1. Planner
Analyzes the user prompt and current UI state to decide what components should be created or modified.

### 2. Generator
Takes the planner output and renders React components dynamically.

### 3. Explainer
Generates a human-readable explanation of what the AI built and why.

This separation ensures clarity, predictability, and safe iteration.

---

## 🛠 Tech Stack

- Next.js (App Router)
- React
- JavaScript
- Inline styling (for simplicity)

---

## 📂 Project Structure

---

## 🧪 Example Prompts and Usage

The user interacts with the system through the **AI Chat** input.

### Example 1: Create a UI

Prompt:
Create a settings page

Result:
- Navbar showing page context
- Card containing Username and Email inputs
- Save button

---

### Example 2: Modify Existing UI

Prompt:
Add a settings modal

Result:
- A modal is added to the existing UI
- Original settings page remains unchanged
- Modal contains:
  - Theme input
  - Save Theme button

---

### Example 3: Rollback (Undo)

Action:
- Click the **Roll Back** button

Result:
- The most recent UI change is undone
- Previous UI state is restored step-by-step

