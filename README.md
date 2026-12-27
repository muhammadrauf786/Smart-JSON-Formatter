# Smart JSON Formatter: JSON Tree Viewer With Syntax Healing Sketch

A dual pane JSON tool sketch: paste a payload, read a collapsible escaped tree with a VALID, HEALED or MOCKED badge, with a model fallback for broken syntax and optional mock filling.

Write-up with honest limits: https://muhammadrauf.com/smart-json-formatter-json-validator/

## Honest scope

- Valid JSON with mock mode off takes a fast server parse path and never calls a model. Keys, values and error messages are escaped before tree rendering, and the badge separates valid, healed and mocked results.
- Healing is an unverified model rewrite. There is no diff, repair list, original error location, or check that existing values survived. The instruction not to alter values is a prompt request, not code validation, and ambiguous truncation heals with the same confident badge.
- Mock mode skips the fast path even for valid JSON with nothing empty, so every request is billed. The mock instruction does not protect existing values, invented fields are not marked in the tree, and copy mixes real and fabricated data with only a badge as warning.
- Healing and mocking force an object response, so broken top level arrays and scalars cannot keep their shape. A valid null result enables the copy button but the handler refuses to copy null.
- Every paste is uploaded to the server, including valid JSON the browser could parse locally, and broken or mocked text goes to a third party model with no privacy notice, secret warning or redaction. The route is unauthenticated with no rate limit, quota, timeout or cost ceiling, and input type is unchecked.
- Duplicate keys collapse, large integers can lose precision, and number spellings normalise without notice. No indent choices, minify, sort keys, download, upload, tree search, expand all or node path copy. Recursive tree rendering has no node cap or depth guard for huge payloads. Toggles are spans, textarea unlabelled, badge and toast unannounced, copy toast unconfirmed, empty input silent.

## Installation

```bash
git clone https://github.com/muhammadrauf786/Smart-JSON-Formatter.git
cd Smart-JSON-Formatter
npm install
# Create a .env file with OPENAI_API_KEY, then:
npm start
```

## Usage

Paste disposable JSON, format, and read every healed or mocked value before copying. Do not paste secrets, tokens or customer records, and do not expose the endpoint publicly until deterministic repair, diff display, value checks, privacy notice and rate limits exist.

## Testing

Syntax checks passed on all three JavaScript files on 28 December 2026. The existing Jest and Supertest suite covers missing input, the valid fast path and static file serving, but was not run in this check because dependencies are not installed. No server, browser or model was run. This README is based on a static trace of the committed source.

## Build order

1. Deterministic local repair first, with locations.
2. Show a diff and repair list always.
3. Verify values survive healing unchanged.
4. Mark every mocked field in place.
5. Support arrays and scalars in healing.
6. Parse valid JSON in the browser only.
7. Privacy notice and secret warning.
8. Rate limit, quota, timeout, type checks.
9. Indent, minify, sort, download, search.
10. Keyboard toggles, labels, confirmed copy.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Treat healed and mocked output as untrusted until checked.

## License

MIT, see [LICENSE](LICENSE).
