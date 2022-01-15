# Product Requirements Document (PRD)

**Project Title:** Day 094 - Smart JSON Formatter
**Category:** Vanilla JS & Node.js - AI Frontend/Backend Utilities
**Target Audience:** Backend Developers, API Engineers.

## 1. Executive Summary & Objective
A standard JSON formatter just adds indents. The "Smart JSON Formatter" takes an ugly, unformatted JSON string, formats it, but also uses AI to *fix* syntax errors (like missing commas, unquoted keys, or trailing commas) that usually break standard `JSON.parse()`.

## 2. Core Features & Capabilities
- **Syntax Healing:** If `JSON.parse()` fails, the raw string is sent to the LLM to fix the syntax errors and return a valid JSON object.
- **Data Mocking:** If the user checks a "Mock Data" box, the AI will fill empty fields or `null` values with realistic mock data based on the key name.
- **Tree View:** A collapsible DOM tree view of the JSON data built purely in Vanilla JS.

## 3. Technical Specifications & Architecture
- **Language:** HTML, CSS, Vanilla JS, Node.js.
- **Paradigm:** Error boundary fallback.
- **Dependencies (Backend):** `express`, `openai`.

### 3.1 Required Directory Structure
```text
Day_094_Smart_JSON_Formatter/
├── Day_094_Smart_JSON_Formatter_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── index.js
│   ├── public/
│   │   ├── index.html
│   │   ├── style.css
│   │   └── app.js
└── tests/
    └── test.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Developer Utility" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Start Smart JSON Formatter`.
  - **Commit 2:** Message: `Add vanilla JS tree view rendering`.
  - **Commit 3:** Message: `Add LLM fallback for fixing broken JSON syntax`.

## 5. Security & Edge Cases
- **XSS Attacks:** Rendering JSON keys/values directly into the DOM can lead to Cross-Site Scripting if the JSON contains `<script>` tags. All keys and values must be strictly HTML-escaped before rendering the Tree View.
