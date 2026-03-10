import { beforeAll, afterAll, afterEach } from 'vitest';
import { createServer, type ViteDevServer } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { setupServer } from 'msw/node';

let viteServer: ViteDevServer;

/**
 * Base URL of the running dev server. Available to all tests via this module.
 */
export let testServerUrl: string;

/**
 * MSW server instance. Use `mswServer.use(handler)` in tests to mock requests,
 * and call `mswServer.resetHandlers()` in afterEach to restore defaults.
 */
export const mswServer = setupServer();

beforeAll(async () => {
	// Start MSW before the dev server so any fetch during startup is interceptable
	mswServer.listen({ onUnhandledRequest: 'bypass' });

	// Start the SvelteKit dev server programmatically.
	// configFile: false prevents reading vite.config.ts (avoids double-plugin issues
	// when vitest itself may already be processing the config).
	viteServer = await createServer({
		configFile: false,
		plugins: [await sveltekit()],
		server: {
			port: 0 // bind to a random available port
		},
		logLevel: 'silent'
	});

	await viteServer.listen();

	const address = viteServer.httpServer?.address();
	const port = typeof address === 'object' && address ? address.port : 5173;
	testServerUrl = `http://localhost:${port}`;

	console.log(`[setup] dev server running at ${testServerUrl}`);
}, 60_000);

afterEach(() => {
	// Clear per-test handler overrides after each test so they don't bleed
	// across tests. Applied globally here so test files don't need to repeat it.
	mswServer.resetHandlers();
});

afterAll(async () => {
	mswServer.close();
	await viteServer?.close();
});
