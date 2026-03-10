# Svelte Kit Integration Testing PoC

Runs integration style tests with vitest by starting vite dev server and msw in the same process together and executes request against the in process dev server.

This makes msw mocking per request simple to embed within test scenarios in vitest.

run `npm run test:integration` to execute the tests
