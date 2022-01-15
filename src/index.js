const express = require('express');
const { OpenAI } = require('openai');
const path = require('path');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json({ limit: '5mb' }));
app.use(express.static(path.join(__dirname, 'public')));

let openai = null;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

app.post('/api/format-json', async (req, res) => {
  const { rawJson, mockData } = req.body;

  if (!rawJson) {
    return res.status(400).json({ error: 'rawJson string is required.' });
  }

  // Fast path: if not mocking data, try to parse normally first.
  if (!mockData) {
    try {
      const parsed = JSON.parse(rawJson);
      return res.json({ result: parsed, healed: false });
    } catch (e) {
      // SyntaxError caught, proceed to LLM fallback
    }
  }

  // LLM Fallback (healing syntax errors) and/or Mock Data generation
  if (!openai) {
    return res.status(500).json({ error: 'OpenAI API key not configured, cannot heal JSON or mock data.' });
  }

  try {
    let systemInstruction = "You are an expert developer tool. The user will provide a raw, potentially malformed JSON string.";
    if (mockData) {
      systemInstruction += " Your task is to fix any syntax errors AND fill any empty strings, empty arrays, or null values with realistic mock data based on the key name.";
    } else {
      systemInstruction += " Your task is to ONLY fix any syntax errors (e.g. missing quotes, trailing commas) and return the valid JSON. Do not alter the existing data values.";
    }
    systemInstruction += " You MUST return a valid JSON object.";

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemInstruction },
        { role: 'user', content: rawJson }
      ],
      response_format: { type: 'json_object' }
    });

    const result = JSON.parse(completion.choices[0].message.content);
    res.json({ result, healed: true, mocked: mockData });
  } catch (error) {
    console.error('OpenAI API error:', error);
    res.status(500).json({ error: 'Failed to process JSON.' });
  }
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Smart JSON Formatter running at http://localhost:${port}`);
  });
}

module.exports = app;
