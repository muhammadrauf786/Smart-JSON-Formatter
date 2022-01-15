# Day 094 - Smart JSON Formatter

A next-generation JSON formatter that not only indents your JSON but acts as an error boundary to "heal" syntax errors automatically using Artificial Intelligence.

## Features
- **Syntax Healing:** Automatically fixes trailing commas, unquoted keys, missing brackets, and more. If `JSON.parse` fails, the LLM fallback takes over.
- **Mock Data Generation:** Check the box and the AI will auto-fill any empty fields, empty arrays, or `null` values with realistic mock data based on the field name.
- **Interactive Tree View:** Clean, syntax-highlighted, collapsible DOM tree generated purely in Vanilla JS.
- **XSS Secure:** Strict HTML escaping prevents malicious script injection from rogue JSON values.

## Setup
1. Clone this repository.
2. Run `npm install` to install dependencies.
3. Create a `.env` file and add your `OPENAI_API_KEY`:
   ```
   OPENAI_API_KEY=your_sk_key_here
   ```
4. Run `npm start` to launch the server on port 3000.
5. Open your browser to `http://localhost:3000`.

## Testing
Run `npm test` to execute the Jest test suite, verifying the fast-path parser works without invoking the LLM API unnecessarily.

---

### White-Hat Educational Disclaimer
*This project is built for educational and productivity purposes as part of a 365-day AI project challenge. It demonstrates secure data handling and LLM fallbacks for developer utilities.*
